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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 7eb661a36e0b0da101b8366a34ef09508a4ddc3e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 7eb661a36e0b0da101b8366a34ef09508a4ddc3e"
 }
]
```

## lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37

- inputSha256: `c7e26b00e866603c2e0f4550a0cdcd06d6b1ff398f2a192e5ff359dbe2aa39f7`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a52a327e2e055e740903b4bb (context), flemish-enforcement-framework-decree-2023/p-4afd6041582b60248bdea64e (cited), flemish-enforcement-framework-decree-2023/p-f744e31c03d8860b622c3226 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37","kind":"obligation","title":"Flemish enforcement decree art. 85 § 4: on a transfer of a real right the notary records in a separate deed that final public restoration measures rest on the property, as long as no certificate of cancellation is registered; the transferor pays","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht."}],"actor":{"text":"The officer who draws up the authentic deed ('instrumenterende ambtenaar', such as a notary).","evidenceIds":["e1"]},"action":{"text":"Records in a separate deed, on the occasion of an authentic deed transferring a real right, that final public restoration measures rest on the property or right to be transferred; sends a copy to the competent restoration authority.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"No certificate of cancellation has been registered under the registration of the final decision.","evidenceIds":["e4"]},{"text":"Where the document is in the register of measures and was therefore not transcribed, the duty remains until the certificate of cancellation is in that register (§ 5, third paragraph).","evidenceIds":["e5"]}],"quantities":[{"text":"The costs of the separate deed are always borne by the transferor of the real right.","evidenceIds":["e6"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The deed gives the restoration authority the right to carry out the measures in place of the new holder and at its cost, under the conditions of § 4; that effect is not worked out here.","Split on 23 December 2026 from lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f; this record states only the notary's separate deed on a transfer (art. 85 § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f","evidenceIds":["e1"],"note":"Atomic successor: the notary's separate deed on a transfer (art. 85 § 4)."}]}
```

## lk-19c45514-4f95-44f9-9623-12566348beed

- inputSha256: `59ab69ee94bd3ee3bd752b95465e993f1db9e7d41e2d3aa480827e76c4101c97`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-e570d89e0b52a657cfb5da18 (context), flemish-enforcement-framework-decree-2023/p-cdbf79913782c39f7e1094a7 (cited), flemish-enforcement-framework-decree-2023/p-7f1f87e79c4e28b5046e569c (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19c45514-4f95-44f9-9623-12566348beed","kind":"exception","title":"Flemish enforcement decree art. 51: administratively imposed public restoration measures may be lifted or changed; once final, only if ineffective, no longer current or needing adaptation to changed circumstances","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"Bestuurlijk opgelegde publieke herstelmaatregelen kunnen worden opgeheven of gewijzigd door een bevoegde herstelinstantie van hetzelfde bestuursniveau als de herstelinstantie die de maatregel heeft opgelegd."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"Wanneer de maatregelen, vermeld in het eerste lid, zijn opgenomen in een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep, kunnen de maatregelen enkel nog worden opgeheven of gewijzigd in een van de volgende omstandigheden:"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"1° de maatregel blijkt niet werkzaam;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"2° de maatregel is niet langer actueel;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-cdbf79913782c39f7e1094a7","quote":"3° de maatregel moet worden aangepast aan gewijzigde omstandigheden."}],"actor":{"text":"A competent restoration authority of the same administrative level as the authority that imposed the measure.","evidenceIds":["e1"]},"action":{"text":"May lift or change administratively imposed public restoration measures.","evidenceIds":["e1"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e2"]},{"text":"If the measures are in a decision that is no longer open to an organised administrative appeal or a judicial appeal, they may be lifted or changed only if the measure proves ineffective, is no longer current, or must be adapted to changed circumstances.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only lifting or changing an administrative restoration measure (art. 51).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e1"],"note":"Atomic successor: lifting or changing an administrative restoration measure (art. 51)."}]}
```

## lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a

- inputSha256: `04ea226390fb03cb0d2cf4d0ab450aa8b8b1c4b5640fa94df96760c65108dedd`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-9456c4936951d8bfa76902fd (context), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a","kind":"prohibition","title":"Social Penal Code art. 233 §§ 2-3: intentionally failing to declare that one is no longer (fully) entitled to a social benefit is a level 3 offence, unless the institution already excluded the person","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"in paragraaf 2 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e24","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e27","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e28","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e29","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e38","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e39","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"}],"actor":{"text":"Anyone receiving a social benefit, for example a worker receiving unemployment benefits.","evidenceIds":["e1","e2"]},"action":{"text":"Commits a level 3 offence by intentionally failing to declare that he is no longer, even partly, entitled to a social benefit, in order to keep it wrongly.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e18","e19","e20","e21","e22","e33","e34","e35","e36","e37"]}],"exceptions":[{"text":"§§ 1 and 2 do not apply to a social insured person whom the granting institution has already excluded from the benefit for those reasons and also excluded from entitlement for a set period.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"§ 3 was inserted with effect from 1 July 2024. Until 31 August 2026 the § 2 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e6","e7","e10","e11","e12","e23","e24"]},{"text":"For offences from 1 July 2024 to 31 August 2026 art. 101 applies as replaced by art. 45 of the Act of 15 May 2024, in force 1 July 2024, subject to the rule on the most favourable provision in the next claim: level 3 was a criminal fine of EUR 200 to 2,000 or an administrative fine of EUR 100 to 1,000, before surcharge. The Act of 16 March 2026 replaced that article. The wording of art. 101 before 1 July 2024 is not archived, so the amounts for earlier offences are UNKNOWN here; § 3 of art. 233 also dates from 1 July 2024.","evidenceIds":["e13","e14","e39","e38"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e25","e26","e22","e31","e32"]}],"quantities":[{"text":"Level 3 fines: criminal EUR 1,600-16,000 or administrative EUR 800-8,000 (probation, community service or benefit-based fines are alternatives).","evidenceIds":["e8","e9"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts from 1 July 2024 to 31 January 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e15","e16","e17","e27","e28","e29","e30","e38"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-e88ae434c4427dac8975636b). Context passages: p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","The archived Act of 15 May 2024 delays only art. 101/1 (art. 138); art. 101 itself follows the general start of 1 July 2024 in the Justel header.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the earlier amounts and the factor 8 now start on 1 July 2024, and the rule on the most favourable provision is named."]}
```

## lk-2c646927-3d97-4588-bb72-4c4d832e8508

- inputSha256: `bff70a22e43fc496e65775ab2f0f2f58c495cfd2c5ffb85ab2488986d282b1d4`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-e05b88dc9164b3bf1f964522 (context), flemish-enforcement-framework-decree-2023/p-e6c5e12176069f9491049034 (cited), flemish-enforcement-framework-decree-2023/p-0c0612d99b277d19ae818b93 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2c646927-3d97-4588-bb72-4c4d832e8508","kind":"financial","title":"Flemish enforcement decree art. 28 (version before 8 September 2026): range of the alternative administrative fine for offences: up to EUR 1,000 per month of maximum imprisonment, or half of the criminal fine for offences that carry only a fine","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"1° van maximaal 1000 euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, maar niet lager dan de strafrechtelijke maximumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"2° van minimaal 250 euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de vrijheidsstraf, vermeld in het eerste lid, lager is dan één maand, wordt het basisbedrag van respectievelijk 1000 en 250 euro niet vermenigvuldigd."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Behalve in de gevallen waar de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, wordt de helft van het maximum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen;"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"maar niet lager dan de helft van de strafrechtelijke minimumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen."},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, of toelaat dat alleen die straf wordt opgelegd, wordt de helft van het minimum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Bij het bepalen van de maximumgeldboete conform het eerste lid gelden de bepalingen van artikel 69 van het Strafwetboek, behalve voor de Vlaamse regelgeving waar de toepassing van dat artikel wordt uitgesloten."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-e6c5e12176069f9491049034","quote":"Als de Vlaamse regelgeving bij de vaststelling van verzwarende omstandigheden voorziet in een verhoging van het minimum of het maximum van de vrijheidsstraf of de strafrechtelijke geldboete, wordt met die verhoging rekening gehouden bij het bepalen van het minimum en het maximum van de alternatieve bestuurlijke geldboete conform het eerste lid."}],"actor":{"text":"Fining authority sanctioning an offence administratively.","evidenceIds":["e1"]},"action":{"text":"Imposes an alternative administrative fine within the range derived from the criminal penalties.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e5"]},{"text":"For the maximum, art. 69 of the Criminal Code applies, except for Flemish regulation that excludes that article.","evidenceIds":["e9"]},{"text":"Where Flemish regulation raises the minimum or maximum imprisonment or criminal fine for aggravating circumstances, that increase counts for the minimum and maximum of the administrative fine.","evidenceIds":["e10"]}],"exceptions":[{"text":"Unless the sectoral Flemish regulation itself sets the minima and maxima.","evidenceIds":["e4"]}],"timing":[{"text":"Justel's current version (not 'TOEKOMSTIG RECHT'); replaced from 8 September 2026 (separate proposition).","evidenceIds":["e1"]}],"quantities":[{"text":"Offence with imprisonment, maximum: EUR 1,000 x the number of months of the maximum imprisonment, but not lower than the criminal maximum fine for the offence, plus the surcharge decimes.","evidenceIds":["e1"]},{"text":"Offence that carries only a criminal fine, maximum: half of the maximum criminal fine, plus the surcharge decimes.","evidenceIds":["e6"]},{"text":"Offence with imprisonment, minimum: EUR 250 x the number of months of the minimum imprisonment, but not lower than half of the criminal minimum fine, plus the surcharge decimes.","evidenceIds":["e2","e7"]},{"text":"Offence that carries only a criminal fine, or for which that penalty alone may be imposed, minimum: half of the minimum criminal fine, plus the surcharge decimes.","evidenceIds":["e8"]},{"text":"If the imprisonment is shorter than one month, the basic amounts of EUR 1,000 and EUR 250 are not multiplied.","evidenceIds":["e3"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","The text of art. 69 of the Criminal Code to which art. 28 refers was not read.","Article 28, version before the decree of 5 June 2026. For facts before 8 September 2026 the transitional rules (and the criminal-law principle of the milder law) need checking.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the separate calculation for offences that carry only a fine, art. 69 of the Criminal Code, aggravating circumstances and the scope rule of art. 3 are now stated."]}
```

## lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5

- inputSha256: `1af0408fd46ad6ae223527772f290426afeaea95692a4da1c2e6e8d9ffd0ad6b`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-bdb5ca319102f305c092fca8 (cited), brussels-air-climate-energy-code-2013/p-6cc1afaef22c59eee8353d41 (cited), brussels-air-climate-energy-code-2013/p-480c8c445af5c648fba1ccdc (context), brussels-air-climate-energy-code-2013/p-8370bc61bc79b883f4bbefa9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5","kind":"obligation","title":"COBRACE arts. 2.2.9 § 4 and 2.2.10 § 1: the declarant gives the EPB adviser or the architect all data needed to calculate the energy performance and follow up the EPB requirements, gives the EPB adviser every document and all information needed for the EPB declaration, and informs the adviser in writing of every change to the project","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cc1afaef22c59eee8353d41","quote":"De aangever informeert de EPB-adviseur of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-bdb5ca319102f305c092fca8","quote":"De aangever verstrekt de EPB-adviseur elk document en alle nodige informatie voor de follow-up van het project en de opstelling van de EPB-aangifte. Vanaf de aanvang van zijn opdracht wordt de EPB-adviseur schriftelijk ingelicht over alle wijzigingen die aan het project worden aangebracht."}],"actor":{"text":"The declarant (aangever) of EPB units in the Brussels-Capital Region.","evidenceIds":["e1","e2"]},"action":{"text":"Supply the EPB adviser or architect with the data for the energy performance calculation and the follow-up of the EPB requirements; supply the EPB adviser with every document and all information needed to follow up the project and draw up the EPB declaration.","evidenceIds":["e1","e2"]},"conditions":[{"text":"On the basis of these data the adviser or architect makes a calculation and gives it to the declarant before the site starts.","evidenceIds":["e1"]}],"timing":[{"text":"The data must allow a calculation before the site starts. From the start of the adviser's assignment, every change to the project is notified to the adviser in writing.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (source brussels-air-climate-energy-code-2013, SHA-256 3ecf26ae…), arts. 2.2.9 § 4 and 2.2.10 § 1, first paragraph. Later amendments and whether this wording is in force on 23 December 2026 were not verified. The equally authentic French text of the same provisions (source brussels-air-climate-energy-code-2013-fr) was read alongside and says the same. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The Dutch current text of arts. 2.2.8 and 2.2.10 says 'EPB-adviseur' (adviser); the version Justel heads as future law says 'EPB-deskundige' (expert), with a footnote that gives 1 April 2024. Which term is the one in force could not be settled from this copy; the duty is the same in both.","Art. 2.2.10 § 1 names the adviser or the architect; art. 2.2.9 § 4 names only the EPB adviser.","Possible Flie function (REG-4819b631): per site, collect the technical sheets and photos the adviser asks for during the works and let the office note the date the start notice was sent; Flie does not calculate EPB and must not show the site as EPB-compliant.","Split on 23 December 2026 from lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e; this record states only the declarant's duty to give the EPB adviser or architect data and documents (arts. 2.2.9 § 4 and 2.2.10 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6e336f4e-29f5-4926-b0b8-48fb076d3d2e","evidenceIds":["e1"],"note":"Atomic successor: the declarant's duty to give the EPB adviser or architect data and documents (arts. 2.2.9 § 4 and 2.2.10 § 1)."}]}
```

## lk-4dc44abd-3c08-42b0-8132-5d2065b715b3

- inputSha256: `c9e0b6c33c65d9e70ae11f145834d80c35dcb49a7e0aee2f8c095d7704445553`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-5546674b7bfa8a1a76c7b8d5 (context), construction-liability-insurance-act-2019/p-893d9d1ad9451b3191a4c9f1 (cited), construction-liability-insurance-act-2019/p-1bfecd6ae9e1585825b27295 (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4dc44abd-3c08-42b0-8132-5d2065b715b3","kind":"financial","title":"Professional insurance criminal fine for specified non-architect professionals","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-893d9d1ad9451b3191a4c9f1","quote":"De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro."},{"id":"e2","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1."},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e7","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing."},{"id":"e8","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e9","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e10","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e11","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"}],"actor":{"text":"Surveyor-expert, safety and health coordinator or other construction service provider within the provision.","evidenceIds":["e1"]},"action":{"text":"Infringements of the Act or its implementing decrees are punishable by a criminal fine; since the Criminal Code of 29 February 2024 took effect on 1 September 2026, that penalty is read as a level 1 penalty.","evidenceIds":["e1"]},"timing":[{"text":"Criminal Code Book I reading applies from 1 September 2026; for facts before that date the base fine is increased by the criminal surcharges (opdeciemen) applicable at the time of the facts.","evidenceIds":["e2","e4","e6"]}],"quantities":[{"text":"Statutory base fine in article 15, section 5: EUR 26 to EUR 10,000.","evidenceIds":["e1"]},{"text":"For facts from 1 September 2026: the minimum and maximum fine are the special-law amounts multiplied by 8 (EUR 208 to EUR 80,000), and the court imposes no heavier penalty than the special law provides (Criminal Code, art. 78, § 1 and § 6). Art. 1, first paragraph, of the Act of 5 March 1952 then increases criminal fines imposed under the Criminal Code and special laws by '2,5 opdecimes'.","evidenceIds":["e1","e3","e5","e6","e7","e8","e9"]},{"text":"Arithmetic only: read as a factor 1.25, the surcharge brings EUR 208 to EUR 80,000 to EUR 260 to EUR 100,000, ten times the base fine. The explanatory memorandum of the bill (Chamber document 56 1373/001; a parliamentary document, not law) gives the multiplication by 8 and the factor 1.25; the Act states only the number of opdecimes.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Verify article 2 scope, current consolidated legislation, amendments and the distinct ten-year liability insurance regime.","Research proposition, not validated; no executable rule. Empty claims do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-16: added the conversion by article 78, section 1, first paragraph, 9, and second paragraph, of the Criminal Code of 29 February 2024 (archived as criminal-code-book-1-introduction-act-2024-02-29, in force 1 September 2026 under article 38 of that Act) and the transitional rule for earlier facts. The Act of 5 March 1952 as amended by the Act of 16 March 2026 (from 1 September 2026) refers special laws without a penalty level to article 78, section 1, second paragraph; its first paragraph adds the 2.5 surcharges on top of the amounts multiplied by 8, as the explanatory memorandum confirms, and the surcharge rate for earlier facts must be read in the version in force at the time of the facts. The settlement sum under article 15, section 4, is capped at the maximum criminal fine increased by the surcharges, at tariffs set by royal decree (not archived). Architects fall under article 16 (criminal or, since 31 March 2024, administrative fine of 26 to 10,000 euro), not this record.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the surcharge of 2.5 opdecimes on top of the multiplied amounts from 1 September 2026 was added."]}
```

## lk-5113d183-3bf4-4a92-9c2b-4339fda0173b

- inputSha256: `e9cb928c0d62bc11d608b9088bd54460dc2a9e0236218fdf9cba811177f134c3`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (context), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-roadworks-decree-2019-gazette-annexes/p-027859691d3dfda1f6eec6e3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-003b5b8aba936478aae85743 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c1f72e7d5fb1b595a39cfb23 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-aa884ea9980ebb2b80c09cff (context), brussels-public-road-works-ordinance-2018/p-62803eb56b32de6f839c90c6 (context), brussels-public-road-works-ordinance-2018/p-94b97f2d540930087f62017f (cited), brussels-public-road-works-ordinance-2018/p-f2a90b4dc1681f077459cdb6 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-c44ba7ecb023e84fdf00ac30 (context), brussels-road-works-implementing-decree-2019-04-04/p-e5ddd191bd54c475d2df97c3 (cited), brussels-road-works-implementing-decree-2019-04-04/p-b7bb492d87aa2ebb3570b4a6 (context), brussels-public-road-works-ordinance-2018/p-4e72f7354ff8b3edf0f098b9 (context), brussels-public-road-works-ordinance-2018/p-9c7ea8d64fbe4baa0db53cc9 (cited), brussels-public-road-works-ordinance-2018/p-07b5cb1361b4a5b469b7ede9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5113d183-3bf4-4a92-9c2b-4339fda0173b","kind":"prohibition","title":"Brussels road-works decree of 4 April 2019, art. 37: the site footprint is permanently separated from the spaces for road users by fence barriers meeting annex 4, title I; no display of any kind is allowed on a site fence, unless a derogation is used for information on the site or accessibility or for art, on mainly recycled materials that are recovered afterwards, without commercial advertising and without departing from annex 4 or endangering legibility, safety or adding nuisance; otherwise the administrator may require immediate compliance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier."},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) Majoritairement composés de matériaux recyclés;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"3° La publicité commerciale est interdite;"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"4° Les clôtures dérogatoires ne peuvent pas :"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Mettre en péril la lisibilité de la situation en voirie;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"d) Mettre en péril la sécurité des usagers de la voirie;"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I."},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.)."},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-003b5b8aba936478aae85743","quote":"§ 2. Behoudens de bepalingen van de ordonnantie en dit besluit of"},{"id":"e19","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-003b5b8aba936478aae85743","quote":"toegestaan op de omheining van een bouwplaats."},{"id":"e20","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c1f72e7d5fb1b595a39cfb23","quote":"3° Commerciële reclame is verboden;"},{"id":"e21","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-94b97f2d540930087f62017f","quote":"Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden."},{"id":"e22","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e23","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :"},{"id":"e24","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"1° aux usagers actifs ;"},{"id":"e25","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"2° aux véhicules de transport en commun;"},{"id":"e26","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;"},{"id":"e27","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-e5ddd191bd54c475d2df97c3","quote":"4° aux autres véhicules à moteur."},{"id":"e28","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-9c7ea8d64fbe4baa0db53cc9","quote":"Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren."},{"id":"e29","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-9c7ea8d64fbe4baa0db53cc9","quote":"het terrein van de bouwplaats afsluiten met afsluitingen"}],"actor":{"text":"The impétrant (Dutch text 'verzoeker') of a site on the Brussels public road, who must close off the site with fences under art. 63, § 1, 1°, of the ordinance of 3 May 2018; art. 37 of the decree itself is written in the passive. The administrator (road manager) enforces.","evidenceIds":["e28","e29","e14"]},"action":{"text":"The footprint is permanently isolated from the spaces for road users by fence barriers that meet annex 4, title I, and no display of any kind is placed on the fence unless the ordinance, the decree, another legal rule or the derogation of § 3 allows it.","evidenceIds":["e1","e2","e3","e18","e19"]},"conditions":[{"text":"Under the derogation, commercial advertising is prohibited; derogating fences may not depart from annex 4, title I, on fence size, rigidity or logo dimensions, nor endanger the legibility of the road situation or road-user safety, nor cause a problem of contrast, light reflection or use of colours in the urban context, nor add nuisance of any kind (noise, vibration and so on).","evidenceIds":["e10","e11","e15","e12","e16","e13","e17","e20"]},{"text":"If the derogation conditions are not all met, the administrator may require immediate compliance with all requirements of annex 4, title I.","evidenceIds":["e14"]}],"exceptions":[{"text":"Derogation: the fences may carry information on the site and its objectives or on accessibility in and around the footprint, or art works or reproductions, provided the devices are mainly made of recycled materials and are managed for recovery after use.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Unless stated otherwise, the Book of the ordinance of 3 May 2018 on carrying out a site does not apply to sites exempt from both the execution permit and the special execution conditions (ordinance, art. 53); art. 24 of the decree lists the sites exempt from special conditions.","evidenceIds":["e21","e22"]},{"text":"Where the road or the site does not leave the space needed for all types of road users, the road managers may grant derogations from the requirements of the decree in the site-execution authorisation, provided priority is given in this order: active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles (decree, art. 3).","evidenceIds":["e23","e24","e25","e26","e27"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 37 (p-29bb94a4656a6e71b33425b4). Read as context, outside the batch: art. 33 (p-48a8634d1a6752187a0a1c4d, a QR code on each fence and safety element), deferred by art. 49, § 2, 2°, c) and, on Justel's list of implementing decrees read on 10 December 2026 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list), not yet brought into force by any decree; and art. 34 (p-8d2c1ee0dd387a23467869be, footbridges to adjoining properties under annex 4, title II).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Art. 53 speaks of the provisions of the Book of the ordinance; that the limit also reaches the articles of the decree that implement this Book is a reading, not a sentence in the decree.","Annex 4, title I (fence dimensions, rigidity, logos) is an image in the Gazette and was not read; this proposition gives no fence specification. The relation to the Brussels planning rules for signs on hoardings (permit-exempt under the decree of 13 November 2008, art. 4/1/1) was not examined.","For Flie: No feature is proposed beyond a site checklist item; the company decides what it displays. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-e462f5fa-c156-40ee-9b85-e30cf32270c8 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: the panels the decree itself requires (art. 27, annex 5) are read as not being the 'affichage' banned by § 2 (a reading, not stated in the text); company logos on fences are dealt with only through the annex 4 limit on logo dimensions, which was not read.","LR5 improvement 2026-12-11: the first limitation, in which the clause on art. 33 not yet being in force was spliced into the art. 34 remark, rewritten so that it is clear the deferral concerns art. 33; no claim changed.","Research proposition, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 53 of the ordinance and art. 3 of the decree were added, and the duty-holder is supported by art. 63 of the ordinance."]}
```

## lk-6142f52c-9acf-487e-9a35-3f3a34b086ee

- inputSha256: `ee6e48ead3936b10292f96f28f969cbe894a95631dd97125eb358a198d849be8`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-dec71f1242d7485d1a35855b (context), flemish-enforcement-framework-decree-2023/p-125400aaff108ac588310d42 (cited), flemish-enforcement-framework-decree-2023/p-bec001bd0351034ff2d3ed40 (cited), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6142f52c-9acf-487e-9a35-3f3a34b086ee","kind":"prohibition","title":"Flemish enforcement decree art. 103: persons who obtain information through their powers under the decree must keep it strictly confidential; a deliberate breach is punishable (new penalty from 8 September 2026)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"verplicht tot de strikte geheimhouding ervan"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"Als die geheimhoudingsplicht bewust wordt genegeerd"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bec001bd0351034ff2d3ed40","quote":"(1)<DVR 2026-06-05/07, art. 85, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-125400aaff108ac588310d42","quote":"gestraft met een gevangenisstraf van een jaar tot drie jaar en een geldboete van 100 euro tot 1000 euro of met een van die straffen alleen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-bec001bd0351034ff2d3ed40","quote":"straf van niveau 2. In afwijking van artikel 52 van het Strafwetboek bedraagt de maximale geldboete 8000 euro]1."}],"actor":{"text":"All persons who obtain information by exercising the powers the decree gives them.","evidenceIds":["e1"]},"action":{"text":"Must keep that information strictly confidential; deliberately disregarding this duty is punishable.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e4"]},{"text":"The duty of confidentiality is deliberately disregarded ('bewust wordt genegeerd').","evidenceIds":["e3"]},{"text":"Different provisions of this decree and other Flemish regulation remain applicable.","evidenceIds":["e5"]}],"exceptions":[{"text":"Fining authorities may share the information with the public prosecutor, the minister who is their hierarchical superior or other fining authorities, where that is necessary for exercising the powers of investigation and prosecution of those fining authorities.","evidenceIds":["e6"]}],"timing":[{"text":"The new penalty applies from 8 September 2026 (decree of 5 June 2026, art. 85).","evidenceIds":["e7"]}],"quantities":[{"text":"Before 8 September 2026: imprisonment of one to three years and a fine of EUR 100 to 1,000, or one of these penalties alone.","evidenceIds":["e8"]},{"text":"From 8 September 2026: a level 2 penalty; by way of derogation from art. 52 of the Criminal Code the maximum fine is EUR 8,000.","evidenceIds":["e9"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The new Criminal Code's level 2 penalties and art. 52 were not read; fines may be subject to surcharge decimes.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only breach of confidentiality (art. 103).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: breach of confidentiality (art. 103)."}]}
```

## lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0

- inputSha256: `51b9d70828786d11a2ba25b8d0ed49cd2fd41a9a5533d8a983980ef66f5fe813`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1d3f4089f3b7895d549a4867 (context), flemish-enforcement-framework-decree-2023/p-a16c32852eed0d0c7bb4d2af (cited), flemish-enforcement-framework-decree-2023/p-fa2b8a9d6214ac207c3e5925 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0","kind":"obligation","title":"Flemish enforcement decree art. 59 § 1: where a claim to restore private damage is incompatible with the required public restoration, the court sets the compatible measures it reasonably finds appropriate","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48."}],"actor":{"text":"The court.","evidenceIds":["e1"]},"action":{"text":"Sets the compatible measures it reasonably finds appropriate.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"A claim for the restoration of damage to private interests caused by an offence, infringement or breach of a standard is not compatible with the restoration of public damage required under art. 48.","evidenceIds":["e1"]}],"exceptions":[{"text":"Restoration by a return to the reference state, adapted to the legal obligations that apply directly to it, is always regarded as compatible with the restoration of public damage required under art. 48.","evidenceIds":["e4"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only claims for private damage (art. 59 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e2"],"note":"Atomic successor: claims for private damage (art. 59 § 1)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-enforcement-framework-decree-2023 p-a52a327e2e055e740903b4bb (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 84. § 1. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving neemt alle rechtspraak over de handhaving van Vlaamse regelgeving, met inbegrip van de beslissingen die het met toepassing van paragraaf 2 heeft ontvangen, op in een elektronische databank, die via het internet vrij raadpleegbaar is. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is voor deze databank de verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
De arrestendatabank biedt een inzicht in de rechterlijke beoordeling van concrete acties van toezicht, opsporing, vervolging, sanctionering, beveiliging en herstel op grond van Vlaamse regelgeving, zowel voor het verleden als het heden.
De beslissingen, vermeld in het eerste lid, kunnen persoonsgegevens bevatten met betrekking tot vervolgde personen, getuigen, magistraten, deskundigen, toezichthouders of andere vaststellers, beboetingsinstanties, herstelinstanties, houders van zakelijke rechten en burgerlijke of tussenkomende partijen.
De beslissingen, vermeld in het eerste lid, worden bekendgemaakt volgens de regels die van toepassing zijn op het rechtscollege dat ze heeft gewezen. Als de voormelde regels ontbreken, worden de beslissingen, vermeld in het eerste lid geanonimiseerd, tenzij hierdoor het doel, vermeld in het tweede lid, niet kan worden bereikt. In dat laatste geval worden gepseudonimiseerde gegevens gebruikt, of, wanneer ook dit niet volstaat, niet-gepseudonimiseerde gegevens.
§ 2. De griffies van de hoven en rechtbanken bezorgen alle beslissingen op strafgebied die gegrond zijn op strafbaarstellingen in Vlaamse regelgeving aan de entiteit, vermeld in paragraaf 1.
De entiteit, vermeld in paragraaf 1, bezorgt de ontvangen beslissingen onmiddellijk aan de bevoegde administratie, die oordeelt of er burgerlijke of administratieve gevolgen aan moeten worden verbonden.
De entiteit, vermeld in paragraaf 1, houdt alleen de volgende gegevens bij over de ontvangen beslissingen:
1° de datum van ontvangst;
2° het rolnummer;
3° de datum van de beslissing;
4° de naam van het rechtscollege;
5° de datum waarop de eindbeslissing is bezorgd aan de bevoegde administratie.
Afdeling 4. - Publiciteitsverplichtingen
```

### flemish-enforcement-framework-decree-2023 p-4afd6041582b60248bdea64e (cited by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 85. § 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023 p-f744e31c03d8860b622c3226 (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37)

```text
Art. 85 TOEKOMSTIG RECHT.
§ 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen;
[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
----------
(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 10. - Aanvullende bepalingen
```

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-2c646927-3d97-4588-bb72-4c4d832e8508, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-2c646927-3d97-4588-bb72-4c4d832e8508, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (context by lk-18b4daa6-c8b1-4170-92cf-d43b20e1da37, lk-19c45514-4f95-44f9-9623-12566348beed, lk-2c646927-3d97-4588-bb72-4c4d832e8508, lk-6142f52c-9acf-487e-9a35-3f3a34b086ee, lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 4. § 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid.
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
```

### flemish-enforcement-framework-decree-2023 p-e570d89e0b52a657cfb5da18 (context by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 50. § 1. Behalve als de Vlaamse regelgeving zelf verjaringstermijnen bepaalt, verjaart het recht om publieke herstelmaatregelen op te leggen of te doen leggen na vijf jaar vanaf de dag waarop de herstelinstantie via een proces-verbaal of verslag van vaststelling kennis heeft gekregen van de publieke schade of van de verzwaring ervan en de identiteit van de overtreder, vermeld in artikel 47.
Het recht, vermeld in het eerste lid, verjaart in ieder geval twintig jaar nadat het misdrijf, de inbreuk of de normschending is gepleegd.
De gemeenrechtelijke schorsings- en stuitingsgronden van burgerlijke rechtsvorderingen uit onrechtmatige daad zijn van toepassing op de verjaringstermijnen, vermeld in het eerste en tweede lid.
De verjaring van het recht om publieke herstelmaatregelen op te leggen of te doen opleggen blijft geschorst:
1° voor de publieke herstelvordering: zodra ze tijdig en regelmatig aanhangig is gemaakt bij de rechter totdat een in kracht van gewijsde gegane beslissing het geding heeft beëindigd;
2° voor bestuurlijke publieke herstelmaatregelen: gedurende de termijn waarin de bestuurlijke maatregelen het voorwerp uitmaken van een administratief of jurisdictioneel beroep;
3° gedurende de termijn, verleend voor de vrijwillige uitvoering van publieke herstelmaatregelen;
4° gedurende de termijn, bedoeld in artikel 49, tweede lid.
§ 2. In afwijking van paragraaf 1 kan het recht om publieke herstelmaatregelen op te leggen nooit verjaren voor het verval van de strafvordering of de mogelijkheid om een bestuurlijke sanctie op te leggen.
§ 3. De overschrijding van de redelijke termijn wordt in de beslissing van de rechter of de bestuurlijke herstelbeslissing vastgesteld. Waar dat nodig is, kan rechtsherstel als vermeld in artikel 41 van het Europees Verdrag tot Bescherming van de Rechten van de Mens en de Fundamentele Vrijheden geboden worden door in de beslissing te voorzien in een evenredige tussenkomst van de overheid waartoe de herstelinstantie behoort, in de kosten die verbonden zijn aan het bepalen en de uitvoering van de publieke herstelmaatregel, of door een vermindering van het te betalen bedrag, vermeld in artikel 48, § 3, van dit decreet. Hierbij wordt rekening gehouden met het rechtsherstel dat in relatie tot de vastgestelde overschrijding eventueel al is verleend door de rechter of door de beboetingsinstantie, met toepassing van artikel 33 van dit decreet of artikel 21ter van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-enforcement-framework-decree-2023 p-cdbf79913782c39f7e1094a7 (cited by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 51. Bestuurlijk opgelegde publieke herstelmaatregelen kunnen worden opgeheven of gewijzigd door een bevoegde herstelinstantie van hetzelfde bestuursniveau als de herstelinstantie die de maatregel heeft opgelegd.
Wanneer de maatregelen, vermeld in het eerste lid, zijn opgenomen in een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep, kunnen de maatregelen enkel nog worden opgeheven of gewijzigd in een van de volgende omstandigheden:
1° de maatregel blijkt niet werkzaam;
2° de maatregel is niet langer actueel;
3° de maatregel moet worden aangepast aan gewijzigde omstandigheden.
Afdeling 2. - Bestuurlijke herstelprocedure
```

### flemish-enforcement-framework-decree-2023 p-7f1f87e79c4e28b5046e569c (context by lk-19c45514-4f95-44f9-9623-12566348beed)

```text
Art. 52. De herstelinstantie kan aan overtreders met een herstelplicht publieke herstelmaatregelen opleggen, zo nodig aangevuld met inperkende maatregelen en de betaling van kosten om de vereiste maatregelen te bepalen. Dat gebeurt via een bestuurlijke herstelbeslissing in de vorm van bestuursdwang of een bestuurlijk herstelbevel.
Bestuursdwang laat de herstelinstantie toe om onmiddellijk tot de ambtshalve uitvoering van de publieke herstelmaatregel over te gaan, in de plaats en op kosten van de overtreder. Tot bestuursdwang wordt buiten de context van een bestuurlijk herstelbevel alleen besloten als het herstel van de publieke schade, door de urgentie die er mee gepaard gaat of de specifieke aard daarvan, niet kan worden overgelaten aan de herstelplichtige, en alleen door de herstelinstantie zelf kan worden gerealiseerd.
In een bestuurlijk herstelbevel wordt aan de overtreder een hersteltermijn toegekend om de opgelegde publieke herstelmaatregel zelf uit te voeren en om daarvan het bewijs te leveren. De overschrijding van de voormelde termijn geeft aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
Een bestuurlijk herstelbevel waarin tot een dwangsom wordt beslist als vermeld in het derde lid, vermeldt het bedrag van de dwangsom, en of de dwangsom hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding wordt vastgesteld. De dwangsom kan worden verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat ze betrekking kan hebben op de betaling van geldsommen.
```

### social-penal-code-2010 p-9456c4936951d8bfa76902fd (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te
doen bekomen, te behouden of te doen behouden;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om ten onrechte een sociaal voordeel te bekomen of te doen bekomen, te
behouden of te doen behouden;
3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een
verklaring bedoeld bij het eerste lid, 1°, het nalaten of het weigeren van het afleggen van een verklaring of van
het verstrekken van inlichtingen bedoeld bij het eerste lid, 2°, of met een akte bedoeld bij de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen
behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
Pagina 127 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-e88ae434c4427dac8975636b (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij
niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal
voordeel te behouden.
[1 § 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken
werden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel
toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd
uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1
----------
(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-criminal-law-amendment-act-2026-03-16 p-30f7408518c075f230eb2b24 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 55. In artikel 231 van hetzelfde Wetboek, worden de woorden "de artikelen 196, 197, 210bis en 496 van het Strafwetboek en van de bepalingen van het koninklijk besluit van 31 mei 1933 betreffende de verklaringen af te leggen in verband met subsidies, vergoedingen en toelagen" vervangen door de woorden "de artikelen 451, 479, 480 en 691 van het Strafwetboek".
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 7. Moreel bestanddeel
§ 1. Elk misdrijf vereist het bestaan van een moreel bestanddeel bij de dader. Dit moreel bestanddeel houdt voor alle misdrijven in, het in staat zijn bewust en uit vrije wil te handelen.
Het in staat zijn van de dader om bewust en uit vrije wil te handelen, wordt vermoed zolang dit het bestaan van een schuldontheffingsgrond, zoals bedoeld in artikel 21, niet aannemelijk maakt.
Naast de vereisten bedoeld in het eerste lid kan de wet voor een bepaald misdrijf volgende bijkomende vereisten stellen opdat aan het moreel bestanddeel zou zijn voldaan:
1° opzet, voor de opzettelijke misdrijven;
2° zware fout, voor de onopzettelijke misdrijven.
§ 2. Het opzet kan bestaan uit een algemeen opzet of een bijzonder opzet.
Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen. Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken of dat een gevolg zich zal voordoen of zou kunnen voordoen binnen het normale verloop van de gebeurtenissen.
Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader. Indien het bijzonder opzet bestaat uit het voornemen om een bepaald resultaat te bereiken, wordt dit resultaat geacht te zijn nagestreefd door de dader wanneer hij dit resultaat als doel van zijn gedrag had of wanneer hij dit heeft aanvaard als een gevolg dat zich zou voordoen binnen het normale verloop van de gebeurtenissen.
§ 3. De zware fout bestaat uit een ernstig gebrek aan voorzorg of voorzichtigheid.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
artikel 78, § 1, tweede lid, van het nieuwe Strafwetboek nouveau Code pénal s’applique. Or, cet article distingue
van toepassing is. Dit artikel maakt echter een onder- selon que les faits sont antérieurs ou postérieurs à
scheid naargelang de feiten vóór of na de inwerkingtreding l’entrée en vigueur du nouveau Code pénal. L’exposé
van het nieuwe Strafwetboek hebben plaatsgevonden. des motifs indique pourtant que les amendes doivent
De memorie van toelichting geeft nochtans aan dat de être augmentées de nonante décimes additionnels,
geldboeten moeten worden verhoogd met negentig sans modifier l’article 78 précité. Le Conseil d’État
opdecimes, zonder artikel 78 zelf te wijzigen. De Raad recommande d’adapter directement l’article 78, § 1er,
van State beveelt aan artikel 78, § 1, tweede lid, van het alinéa 2, du nouveau Code pénal en prévoyant une
nieuwe Strafwetboek rechtstreeks aan te passen door multiplication par dix.
een vermenigvuldiging met tien te voorzien.
De opmerking van de Raad van State kan als volgt Il peut être répondu à la remarque du Conseil d’État
worden beantwoord: De aanpassing van artikel 78 van comme suit: L’adaptation de l’article 78 du nouveau Code
het nieuwe Strafwetboek is niet opgenomen in het huidige pénal ne figure pas dans le présent projet, dès lors qu’elle
ontwerp, aangezien zij zal worden uitgevoerd via een sera réalisée par voie d’amendement au projet de la loi
amendement op het wetsontwerp tot wijziging van de modifiant la loi du 29 février 2024 introduisant le livre Ier
wet van 29 februari 2024 tot invoering van Boek I van du Code pénal et la loi du 29 février 2024 introduisant
het Strafwetboek en de wet van 29 februari 2024 tot le livre II du Code pénal (Doc. parl., DOC 56 1160/002).
invoering van Boek II van het Strafwetboek (Parl. St.,
DOC 56 1160/002).
Volgens het derde lid in ontwerp blijven de feiten die Selon l’alinéa 3 en projet, les faits antérieurs à l’entrée
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
dateren van vóór de inwerkingtreding van het nieuwe en vigueur du nouveau Code pénal restent soumis à
Strafwetboek onderworpen aan het oude Strafwetboek l’ancien Code pénal et aux lois applicables au moment
en aan de wetten die van toepassing waren op het des faits. Pour le Conseil d’État, cette approche n’est pas
moment van de feiten. Voor de Raad van State is deze correcte: “Les règles énoncées au Livre Ier du nouveau
aanpak niet correct: “De regels van Boek I van het nieuw Code pénal s’appliquent aux faits commis à partir de
Strafwetboek zijn van toepassing op feiten gepleegd vanaf l’entrée en vigueur de ce nouveau code, ainsi qu’aux
de inwerkingtreding van dit nieuwe wetboek, alsook voor faits antérieurs à cette entrée en vigueur si le nouveau
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 13
feiten die dateren van voor deze inwerkingtreding indien dispositif donne concrètement lieu à une peine moins
het nieuwe systeem in concreto tot een mildere straf leidt. sévère. Ni les mécanismes de conversion du nouveau
De conversiemechanismes uit het nieuw Strafwetboek Code pénal ni les dispositions de la loi du 5 mars 1952 ne
noch de bepalingen in de wet van 5 maart 1952, kunnen peuvent porter atteinte au principe de la non-rétroactivité
afbreuk doen aan het in artikel 2 nieuw Sw. bevestigde de la loi pénale, consacré par l’article 2 du nouveau C.
principe van de niet-retroactiveit van de strafwet, onder pén., sous réserve de l’application rétroactive des lois
voorbehoud van de retroactieve toepassing van de mil- pénales plus clémentes. (point 9)”.
dere strafwetten” (punt 9).
Deze opmerking van de Raad van State kan als Il peut être répondu à cette observation du Conseil
volgt worden beantwoord: De voorgestelde bepalingen d’État de la manière suivante: Les dispositions proposées
combineren zowel de regels inzake de toepassing van combinent à la fois les règles relatives à l’application des
```

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 31 Art. 31
Deze bepaling wijzigt artikel 110/1 van het Sociaal Cette disposition modifie l’article 110/1 du Code pénal
Strafwetboek. Het moreel bestanddeel wordt in dit social. La composante morale est adaptée dans cet
artikel aangepast. Overeenkomstig het opzet van het article. Conformément à l’économie du nouveau Code
nieuwe Strafwetboek moet het algemeen opzet worden pénal, l’intention générale doit être mentionnée dans
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
36 DOC 56 1373/001
vermeld in de beschrijving van de inbreukdoor de huidige la description de l’infraction par le remplacement de la
terminologie (wetens en willens) te vervangen door het terminologie actuelle (sciemment et volontairement) par
woord “opzettelijk”. le mot “délibérément”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 32 Art. 32
Deze bepaling wijzigt artikel 113 van het Sociaal Cette disposition modifie l’article 113 du Code pénal
Strafwetboek. Het nieuwe Strafwetboek maakt een social. Le nouveau Code pénal met fin à la division
einde aan de driedeling tussen overtreding/wanbedrijf/ tripartite entre contravention/délit/crime. Dès lors, les
misdaad. Daarom worden de verwijzingen naar deze références à ces notions sont remplacées. Pour être en
begrippen vervangen. Om in overeenstemming te zijn concordance avec le nouveau Code pénal, il est proposé
met het nieuwe Strafwetboek, wordt voorgesteld om het de supprimer le mot “délictueuse” dans l’article 113.
woord “misdadig” in artikel 113 te schrappen.
Overeenkomstig advies nr. 78.472/16 van 24 decem- Conformément à l’avis n° 78.472/16 du 24 dé-
ber 2025 (punt 23) van de Raad van State worden de cembre 2025 (point 23) du Conseil d’État, les mots “à
woorden “driemaal” vervangen door de woorden “telkens”. trois reprises” sont remplacés par les mots “chaque fois”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-1bce43449a6eb63f8a16f497 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
artikel 9, eerste lid van het wetsontwerp betreffende de de loi relatif à la numérotation du nouveau Code pénal.
nummering van het nieuwe Strafwetboek.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
46 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-2234b6e075b7b51a1fe55cc3 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 56 Art. 56
Dit artikel wijzigt artikel 233 van het Sociaal Straf- Cet article modifie l’article 233 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
maken van het ondoorzichtige systeem van opdeciemen.
12. In dezelfde geest valt niet te begrijpen dat de artikelen 19 12. Dans le même ordre d’idées, il est incompréhensible que
en 20 van het voorontwerp voorzien in een actualisering van de les articles 19 et 20 de l’avant-projet prévoient une actualisa-
bedragen van de geldboeten (strafrechtelijk en administratief) tion des montants des amendes (pénales et administratives)
in het Sociaal Strafwetboek, gelijk aan de actualisering in het dans le Code pénal social, équivalente à l’actualisation dans
Strafwetboek (namelijk een vermenigvuldiging met acht) en le Code pénal (à savoir une multiplication par huit) et que les
de stellers tegelijkertijd uitgaan van een bijkomende actua- auteurs se fondent en même temps sur une actualisation
lisering aan de hand van de wet van 5 maart 1952 (namelijk supplémentaire en s’appuyant sur la loi du 5 mars 1952 (à
de verhoging met 2,5 deciemen, zoals opgenomen in artikel 2 savoir une majoration de 2,5 décimes, telle qu’elle est inscrite
van het voorontwerp). à l’article 2 de l’avant-projet).
Het ligt immers voor de hand de bedragen van de sanctie- Il va en effet de soi qu’il faut multiplier par dix (plutôt que
niveaus in de artikelen 101 en 101/1 Soc.Sw. onmiddellijk in par huit), immédiatement dans l’avant-projet, les montants des
het voorontwerp te vermenigvuldigen met tien (in de plaats niveaux de peine fixés aux articles 101 et 101/1 du C. pén.
van met acht), en dit met ingang van de datum van inwer- soc., et ce à partir de la date d’entrée en vigueur du nouveau
kingtreding van het nieuw Strafwetboek (namelijk de datum Code pénal (à savoir la date d’entrée en vigueur de la loi dont
van inwerkingtreding van de thans aan te nemen wet). Dit l’adoption est actuellement envisagée). Cela suppose l’abro-
veronderstelt de opheffing van artikel 102 Soc.Sw. Ook hier gation de l’article 102 du C. pén. soc. Sur ce point également,
staat het aan de toekomstige wetgever om te beslissen of hij il appartiendra au législateur futur de décider s’il procédera à
een actualisering van de geldboeten zal doorvoeren door een une actualisation des amendes en adaptant les articles 101 et
aanpassing van de artikelen 101 en 101/1 Soc.Sw., of door 101/1 du C. pén. soc. ou en recourant à nouveau au système
```

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
opnieuw gebruik te maken van het ondoorzichtige systeem opaque des décimes additionnels.
van opdeciemen.
HOOFDSTUK 3 - WIJZIGING VAN DE WET VAN 2 JUNI 2010 CHAPITRE 3 - MODIFICATION DE LA LOI DU 2 JUIN 2010
HOUDENDE BEPALINGEN VAN HET SOCIAAL STRAFRECHT COMPORTANT DES DISPOSITIONS DE DROIT PÉNAL
SOCIAL
13. Bij dit hoofdstuk worden geen opmerkingen gemaakt. 13. Ce chapitre n’appelle aucune observation.
HOOFDSTUK 4 - WIJZIGINGEN VAN HET SOCIAAL CHAPITRE 4 - MODIFICATIONS DU CODE PÉNAL SOCIAL
STRAFWETBOEK
Algemene opmerking Observation générale
14. In het nieuw Strafwetboek wordt het begrip “wetens 14. Dans le nouveau Code pénal, la notion de “sciemment
en willens” vervangen door het begrip “opzettelijk” om aan te et volontairement” est remplacée par la notion de “délibéré-
duiden dat voor die misdrijven een algemeen opzet volstaat ment” pour indiquer qu’en ce qui concerne ces infractions,
voor de strafbaarstelling. Eenzelfde werkwijze wordt gevolgd une intention générale suffit pour leur incrimination. Un même
voor onder andere het ontworpen artikel 110/1 Soc.Sw. (arti- procédé est suivi, entre autres, pour l’article 110/1, en projet,
kel 28 van het voorontwerp). du C. pén. soc. (article 28 de l’avant-projet).
Het voorontwerp brengt deze wijziging evenwel niet aan in L’avant-projet n’apporte toutefois pas cette modification
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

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
Dossiernummer : 2024051519
Naar boven
Naar boven
```

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Titel
2024202958
15 MEI 2024. - Wet houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 juni 2024
Nummer: 2024202958
bladzijde: 77739
Dossiernummer: 2024-05-15/19
Inwerkingtreding : 1 juli 2024
Erratum :Publicatie van 19 juli 2024, nummer 2024007195, bladzijde 86567, Erratum. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2002012847 1981001359 2007002098 2007002099 1967070305 2010009590 1965041207 1981001048 1987012597 1944122850 1978070303 1969062710 2015205102 2010A09589
2 uitvoeringbesluiten
```

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### flemish-enforcement-framework-decree-2023 p-e05b88dc9164b3bf1f964522 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 27 TOEKOMSTIG RECHT.
§ 1. De bestuurlijke sanctie kan worden opgelegd aan personen die het misdrijf of de inbreuk hebben uitgevoerd, er opdracht toe hebben gegeven of er hun medewerking aan hebben verleend.
§ 2. Een bestuurlijke sanctie kan worden opgelegd aan rechtspersonen voor misdrijven en inbreuken die hetzij een intrinsiek verband hebben met de verwezenlijking van hun doel of de waarneming van hun belangen, of die, naar blijkt uit de concrete omstandigheden, voor hun rekening zijn gepleegd. Als een bestuurlijke sanctie wordt opgelegd aan rechtspersonen, sluit dat niet uit dat een bestuurlijke sanctie wordt opgelegd aan natuurlijke personen voor dezelfde feiten.
Met rechtspersonen als vermeld in het eerste lid worden gelijkgesteld:
1° maatschappen;
2° vennootschappen in oprichting.
§ 3. Ondernemingen zijn burgerrechtelijk aansprakelijk voor de bestuurlijke sancties die opgelegd worden aan hun organen en aan de personen voor wie ze aansprakelijk zijn conform artikel [1 6.15]1 van het Burgerlijk Wetboek.
§ 4. Behalve na tegenbewijs worden natuurlijke personen die houder zijn van de kentekenplaat van een [1 vervoermiddel]1 dat dienstig was voor het plegen van een misdrijf of een inbreuk, geacht de bestuurder te zijn van dat [1 vervoermiddel]1. Hetzelfde geldt voor gebruikelijke bestuurders van [1 vervoermiddelen]1 die geregistreerd staan op naam van een rechtspersoon.
§ 5. Aan personen die op het ogenblik van de feiten de volle leeftijd van achttien jaar nog niet hebben bereikt, kan alleen een bestuurlijke sanctie worden opgelegd als de Vlaamse regelgeving, waarin het misdrijf of de inbreuk wordt bepaald, daarin uitdrukkelijk voorziet.
§ 6. Voor de doeleinden van bestuurlijke sanctionering kan de beboetingsinstantie toegang vragen tot het Centraal Strafregister, vermeld in artikel 589 van het Wetboek van Strafvordering. Hetzelfde geldt voor de toezichthouder voor het bepalen van het bedrag van de bestuurlijke geldboete conform artikel 87, § 2, van dit decreet.
----------
(1)<DVR 2026-06-05/07, art. 73, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-e6c5e12176069f9491049034 (cited by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 28. Behalve in de gevallen waar de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt, worden bestuurlijk vervolgde misdrijven gesanctioneerd met een alternatieve bestuurlijke geldboete:
1° van maximaal 1000 euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, maar niet lager dan de strafrechtelijke maximumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen. Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, wordt de helft van het maximum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen;
2° van minimaal 250 euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, maar niet lager dan de helft van de strafrechtelijke minimumgeldboete die geldt voor het feit, vermeerderd met de opdeciemen. Als de Vlaamse regelgeving op het feit alleen een strafrechtelijke geldboete stelt, of toelaat dat alleen die straf wordt opgelegd, wordt de helft van het minimum van de strafrechtelijke geldboete genomen, vermeerderd met de opdeciemen.
Bij het bepalen van de maximumgeldboete conform het eerste lid gelden de bepalingen van artikel 69 van het Strafwetboek, behalve voor de Vlaamse regelgeving waar de toepassing van dat artikel wordt uitgesloten. Als de vrijheidsstraf, vermeld in het eerste lid, lager is dan één maand, wordt het basisbedrag van respectievelijk 1000 en 250 euro niet vermenigvuldigd.
Als de Vlaamse regelgeving bij de vaststelling van verzwarende omstandigheden voorziet in een verhoging van het minimum of het maximum van de vrijheidsstraf of de strafrechtelijke geldboete, wordt met die verhoging rekening gehouden bij het bepalen van het minimum en het maximum van de alternatieve bestuurlijke geldboete conform het eerste lid.
```

### flemish-enforcement-framework-decree-2023 p-0c0612d99b277d19ae818b93 (context by lk-2c646927-3d97-4588-bb72-4c4d832e8508)

```text
Art. 28 TOEKOMSTIG RECHT.
[1 Behalve in de gevallen waarin de Vlaamse regelgeving zelf de minima en maxima voor alternatieve bestuurlijke geldboetes vaststelt, worden bestuurlijk vervolgde misdrijven gesanctioneerd met een alternatieve bestuurlijke geldboete, waarvan het minimum en het maximum gelijk zijn aan de helft van respectievelijk het minimum en het maximum van de strafrechtelijke geldboete die voor het misdrijf kan worden opgelegd.
In afwijking van het eerste lid zijn het minimum en maximum van de alternatieve geldboete die kan worden opgelegd aan natuurlijke personen, gelijk aan drie vierde van respectievelijk het minimum en het maximum van de strafrechtelijke geldboete die voor het misdrijf kan worden opgelegd als dat misdrijf ook met een gevangenisstraf bestraft kan worden, maar niet lager dan het minimum en maximum, vermeld in artikel 36, negende lid, 1°, van het Strafwetboek.]1
----------
(1)<DVR 2026-06-05/07, art. 74, 006; Inwerkingtreding : 08-09-2026>
```

### brussels-air-climate-energy-code-2013 p-bdb5ca319102f305c092fca8 (cited by lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5)

```text
Art. 2.2.9.§ 1. Uiterlijk op het tijdstip waarop het EPB-voorstel voor de nieuwe [2 , met nieuw gelijkgestelde of zwaar gerenoveerde]2 EPB-eenheden wordt opgesteld, wijst de aangever een EPB-adviseur aan.
§ 2. De aangever verwittigt [1 Leefmilieu Brussel]1, voor de nieuwe [2 , met nieuw gelijkgestelde" ingevoegd tussen het woord]2 of zwaar gerenoveerde EPB-eenheden, of de vergunningverlenende overheid, voor de eenvoudig gerenoveerde EPB-eenheden [2 ...]2, van elke verandering van aangever, EPB-adviseur of architect wanneer die verandering vóór het indienen van de EPB-aangifte plaatsvindt.
§ 3. De EPB-adviseur heeft vrij toegang tot de werf.
§ 4. De aangever verstrekt de EPB-adviseur elk document en alle nodige informatie voor de follow-up van het project en de opstelling van de EPB-aangifte. Vanaf de aanvang van zijn opdracht wordt de EPB-adviseur schriftelijk ingelicht over alle wijzigingen die aan het project worden aangebracht.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 32, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-6cc1afaef22c59eee8353d41 (cited by lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5)

```text
Art. 2.2.10.§ 1. De aangever informeert de EPB-adviseur of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf.
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de EPB-adviseur en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
§ 2. Zodra de werkzaamheden aanvangen en de EPB-adviseur of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
§ 3. De EPB-adviseur of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
§ 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1° de EPB-adviseur voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de EPB-adviseur indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3° de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De EPB-adviseur of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
§ 5. De EPB-adviseur, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de EPB-adviseur, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 § 5/1. In het geval waarin, bij afwijking van § 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de EPB-adviseur de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
§ 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.10.TOEKOMSTIG_RECHT.
§ 1. De aangever informeert de [5 EPB-deskundige]5 of de architect over alle gegevens die hij nodig heeft voor de berekening van de energieprestatie en de follow-up van de EPB-eisen, op basis waarvan deze laatste een berekening maakt die hij aan de aangever bezorgt vóór het begin van de werf.
```

### brussels-air-climate-energy-code-2013 p-480c8c445af5c648fba1ccdc (context by lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5)

```text
Voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden, houden de [5 EPB-deskundige]5 en de architect de gegevens die nodig zijn voor de berekening ter beschikking van [2 Leefmilieu Brussel]2 of, voor de eenvoudig gerenoveerde EPB-eenheden, van de vergunningverlenende overheid.
§ 2. Zodra de werkzaamheden aanvangen en de [5 EPB-deskundige]5 of de architect tijdens de uitvoering van het project vaststelt dat dit afwijkt van de EPB-eisen zoals berekend vóór het begin van de werkzaamheden, maakt hij een nieuwe berekening en verwittigt hij de aangever.
§ 3. De [5 EPB-deskundige]5 of de architect evalueert en neemt op de plaats van de werkzaamheden akte van de maatregelen die getroffen worden om aan de EPB-eisen te voldoen en die nodig zijn voor het opstellen van de EPB-aangifte. Hij berekent of de EPB-eisen van de nieuwe [3 , met nieuw gelijkgestelde]3 of gerenoveerde EPB-eenheden, zoals ze gerealiseerd werden, nageleefd worden.
§ 4. Zodra de werkzaamheden voltooid zijn, wordt een EPB-aangifte die overeenstemt met de werkelijkheid opgesteld door :
1° de [5 EPB-deskundige]5 voor nieuwe [3 , met nieuw gelijkgestelde]3 of zwaar gerenoveerde EPB-eenheden;
2° de architect of de [5 EPB-deskundige]5 indien hij werd aangesteld door de aangever, voor eenvoudig gerenoveerde EPB-eenheden;
3° de aangever, voor eenvoudig gerenoveerde EPB-eenheden, waarvoor de [4 aanvraag van een stedenbouwkundige vergunning]4 is vrijgesteld van de tussenkomst van een architect.
De [5 EPB-deskundige]5 of architect verzendt naar de aangever de eindberekening van de EPB-eisen en de EPB-aangifte die ze op basis van alle voor de berekening noodzakelijke gegevens en vaststellingen opstellen.
§ 5. De [5 EPB-deskundige]5, de architect of de aangever, in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, bewaart de gegevens en vaststellingen die nodig zijn voor de berekening, de technische rechtvaardigingen en de rekenbestanden gedurende een termijn van vijf jaar, te rekenen vanaf de verzending van de EPB-aangifte.
Op vraag van [2 Leefmilieu Brussel]2 of de vergunningverlenende overheid, zal de [5 EPB-deskundige]5, de architect of de aangever in geval van een eenvoudig gerenoveerde EPB-eenheid die vrijgesteld is van de tussenkomst van een architect, een exemplaar van die documenten ter beschikking stellen.
[1 § 5/1. In het geval waarin, bij afwijking van § 4, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de EPB-aangifte voor de eenvoudig gerenoveerde EPB-eenheid op.]1
§ 6. De Regering kan de toepassingsmodaliteiten van de vorige paragrafen nader bepalen.
----------
(1)<ORD 2018-07-23/10, art. 10, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 33, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-8370bc61bc79b883f4bbefa9 (context by lk-2e6be696-826e-4a39-b1de-7fe8ab1d27b5)

```text
3° de aangever voor de eenvoudig gerenoveerde EPB-eenheden waarvan de [4 aanvraag van een stedenbouwkundige vergunning]4 vrijgesteld is van de tussenkomst van een architect.
[1 § 4. In het geval waarin, bij afwijking van de vorige paragraaf, een eenvoudig gerenoveerde EPB-eenheid is opgenomen in dezelfde [4 aanvraag van een stedenbouwkundige vergunning]4 als een nieuwe [3 , met nieuw gelijkgestelde]3 of een zwaar gerenoveerde EPB-eenheid, stelt de [5 EPB-deskundige]5 de kennisgeving van het begin van de werkzaamheden voor de eenvoudig gerenoveerde EPB-eenheid op.]1
----------
(1)<ORD 2018-07-23/10, art. 9, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 31, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
(5)<ORD 2024-03-07/16, art. 10, 017; Inwerkingtreding : 01-04-2024>
```

### construction-liability-insurance-act-2019 p-5546674b7bfa8a1a76c7b8d5 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 14. § 1. Alle contractuele documenten opgesteld door een architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverleners in de bouwsector vermelden:
1° de naam en het ondernemingsnummer van de verzekeringsonderneming;
2° het nummer van de verzekeringsovereenkomst.
§ 2. Op de werf overhandigt elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector een exemplaar van het attest van verzekering op het eerste verzoek waarbij de verzekeringsonderneming bevestigd dat de verzekeringsdekking in overeenstemming is met deze wet en haar uitvoeringsbesluiten.
De Koning kan de vorm en de modaliteiten van dit attest bepalen.
HOOFDSTUK 6. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector
```

### construction-liability-insurance-act-2019 p-893d9d1ad9451b3191a4c9f1 (cited by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 15. § 1. Onverminderd de bevoegdheden van de politieambtenaren van de lokale en federale politie, zijn de door de Koning aangestelde ambtenaren gemachtigd om toezicht te houden op de toepassing van deze wet en haar uitvoeringsbesluiten.
§ 2. Aan elke natuurlijke of rechtspersoon, die de bepalingen van deze wet of haar uitvoeringsbesluiten niet naleeft, kan door deze ambtenaren een waarschuwing worden gericht.
De waarschuwing vermeldt:
1° de ten laste gelegde feiten en de geschonden bepalingen;
2° het gevolg dat aan de waarschuwing wordt gegeven en de termijn waarbinnen dit gebeurt;
3° dat, indien aan de waarschuwing geen gevolg wordt gegeven, ofwel de procureur des Konings ingelicht zal worden ofwel de transactieprocedure bedoeld in paragraaf 4 toegepast zal worden. De waarschuwing vermeldt de gekozen actie.
§ 3. Het door deze ambtenaren opgestelde proces-verbaal heeft bewijskracht tot bewijs van het tegendeel.
Een afschrift van het proces-verbaal wordt binnen vijftien dagen na vaststelling van de inbreuk aan de overtreder bij aangetekende zending toegestuurd.
§ 4. Op basis van het proces-verbaal bedoeld in paragraaf 3, kunnen de door de Koning aangestelde ambtenaren een som voorstellen, waarvan de vrijwillige betaling door de overtreder de strafvordering doet vervallen.
De tarieven alsook de betalings- en inningswijzen van deze transactie worden door de Koning vastgesteld.
De geldsom bedoeld in het tweede lid mag niet hoger zijn dan het maximumbedrag van de strafrechtelijke geldboete die wegens de vastgestelde inbreuk kan worden opgelegd, verhoogd met de opdeciemen.
In geval van toepassing van het eerste lid wordt het proces-verbaal pas toegezonden aan de procureur des Konings als de overtreder niet is ingegaan op het voorstel tot transactie of de voorgestelde geldsom niet heeft betaald binnen de daarvoor bepaalde termijn.
De binnen de aangegeven termijn uitgevoerde betaling doet de strafvordering vervallen, behalve indien tevoren een klacht gericht werd aan de procureur des Konings, de onderzoeksrechter verzocht werd een onderzoek in te stellen of indien het feit bij een rechtbank aanhangig gemaakt werd. In deze gevallen worden de betaalde bedragen aan de overtreder teruggestort.
§ 5. De inbreuken van de landmeter-expert, veiligheids- en gezondheidscoördinator of de andere dienstverleners in de bouwsector op deze wet en haar uitvoeringsbesluiten worden bestraft met een strafrechtelijke geldboete van 26 tot 10 000 euro.
HOOFDSTUK 7. - Opsporing, vaststelling en beteugeling van de inbreuken begaan door de architect
```

### construction-liability-insurance-act-2019 p-1bfecd6ae9e1585825b27295 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
Art. 16.De inbreuken van de architect op deze wet en haar uitvoeringsbesluiten worden bestraft met [1 hetzij]1 een strafrechtelijke geldboete van 26 tot 10 000 euro [1 , hetzij met een administratieve geldboete van 26 tot 10.000 euro]1.
----------
(1)<W 2024-02-09/19, art. 189, 002; Inwerkingtreding : 31-03-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-4dc44abd-3c08-42b0-8132-5d2065b715b3)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 37. Clôture du chantier
§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie.
Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté.
§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier.
§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :
1° La dérogation vise à utiliser les clôtures :
a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;
b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;
c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;
2° Les dispositifs mentionnés au 1° sont :
a) Majoritairement composés de matériaux recyclés;
b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;
3° La publicité commerciale est interdite;
4° Les clôtures dérogatoires ne peuvent pas :
a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;
b) Mettre en péril la lisibilité de la situation en voirie;
c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;
d) Mettre en péril la sécurité des usagers de la voirie;
e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.).
§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I.
```

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-roadworks-decree-2019-gazette-annexes p-027859691d3dfda1f6eec6e3 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 1er. L’emprise du chantier est isolée, en permanence, des espaces § 1. Het terrein van de bouwplaats wordt voortdurend afgesloten van
réservés à la circulation des usagers de la voirie. de voor weggebruikers voorbehouden ruimten.
Cet isolement est effectué par des barrières de clôture conformes aux Deze afsluiting gebeurt via omheiningen die voldoen aan de eisen
exigences listées à l’annexe 4, titre I, du présent arrêté. van bijlage 4, titel I, van dit besluit.
```

### brussels-roadworks-decree-2019-gazette-annexes p-003b5b8aba936478aae85743 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 2. Sous réserve de ce que prévoient l’ordonnance et le présent arrêté § 2. Behoudens de bepalingen van de ordonnantie en dit besluit of
ou de ce qu’impose une autre disposition légale ou réglementaire, een andere wettelijke of regelgevende bepaling, is geen aanplakking
aucun affichage, de quelque nature que ce soit, n’est autorisé sur la toegestaan op de omheining van een bouwplaats.
clôture d’un chantier.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c1f72e7d5fb1b595a39cfb23 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 3. Il peut être dérogé à l’interdiction énoncée au § 2 aux conditions § 3. Er kan van het in § 2 genoemde verbod worden afgeweken onder
suivantes : de volgende voorwaarden:
1° La dérogation vise à utiliser les clôtures : 1° De afwijking is bedoeld om de omheiningen te gebruiken:
a) Comme dispositif d’information pouvant concerner le chantier a) Als inrichting voor informatie die betrekking kan hebben op de
et les objectifs poursuivis par celui-ci; bouwplaats en de doelstellingen ervan;
b) Comme dispositif d’information pouvant concerner l’accessibi- b) Als inrichting voor informatie die betrekking kan hebben op de
lité au sein et aux alentours de l’emprise du chantier; toegankelijkheid in en rond het terrein van de bouwplaats;
c) Comme support pour des œuvres d’art ou des reproductions c) Als drager voor kunstwerken of reproducties van kunstwerken;
d’œuvres d’art;
2° Les dispositifs mentionnés au 1° sont : 2° De in 1° vermelde inrichtingen zijn:
a) Majoritairement composés de matériaux recyclés; a) Grotendeels samengesteld uit gerecycleerde materialen;
b) Gérés afin d’être revalorisés après utilisation (réutilisation, b) Revaloriseerbaar na gebruik (hergebruik, recyclage, ...);
recyclage, ...) ;
3° La publicité commerciale est interdite; 3° Commerciële reclame is verboden;
4° Les clôtures dérogatoires ne peuvent pas : 4° De afwijkende omheiningen mogen:
a) S’écarter des exigences de l’annexe 4, titre I, relatives à la a) Niet afwijken van de eisen van bijlage 4, titel I, betreffende de
dimension des clôtures, à leur rigidité ou aux dimensions des dimensionering van de omheiningen, de stijfheid ervan en
logos; afmetingen van de logo’s;
b) Mettre en péril la lisibilité de la situation en voirie; b) De herkenbaarheid van de wegsituatie niet in gevaar brengen;
c) Causer un problème avec le contraste, la réflexion de la lumière, c) Geen probleem veroorzaken met het contrast, lichtreflectie, het
```

### brussels-roadworks-decree-2019-gazette-annexes p-aa884ea9980ebb2b80c09cff (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
l’usage des couleurs des dispositifs dérogatoires dans le contexte gebruik van kleuren van de afwijkende inrichtingen in de
urbain; stedelijke context;
d) Mettre en péril la sécurité des usagers de la voirie; d) De veiligheid van de weggebruikers niet in het gedrang
brengen;
e) Entraîner des nuisances complémentaires de quelque ordre que e) Geen extra overlast van welke aard dan ook met zich meebren-
ce soit (sonores, vibratoires, etc.). gen (lawaai, trillingen, enz.).
```

### brussels-public-road-works-ordinance-2018 p-62803eb56b32de6f839c90c6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018 p-94b97f2d540930087f62017f (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-public-road-works-ordinance-2018 p-f2a90b4dc1681f077459cdb6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 54. Behoudens andersluidende vermelding :
- zijn de verplichtingen die dit Boek aan de verzoeker oplegt, in geval van geco�rdineerde bouwplaats, ten laste van de leidende verzoeker ;
- zijn de bepalingen van dit Boek betreffende de bouwplaats, voor de bouwplaatsen die meerdere fasen omvatten, toepasselijk op elk van die fasen.
Aansprakelijkheid van de verzoekers
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-road-works-implementing-decree-2019-04-04 p-c44ba7ecb023e84fdf00ac30 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 2. Habilitation
Les missions d'administrateur qui incombent à la Région de Bruxelles-Capitale sont exercées par la Direction Coordination des Chantiers de Bruxelles Mobilité.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e5ddd191bd54c475d2df97c3 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 3. Ordre de priorité et dérogation
Les impétrants et les administrateurs conçoivent, organisent, gèrent, autorisent et contrôlent les chantiers de manière à préserver autant que possible, autour du chantier, la viabilité de la voirie, dans le respect du présent arrêté et de ses annexes 3 et 4.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas de disposer de l'espace nécessaire pour assurer, conformément aux exigences visées à l'alinéa précédent, les déplacements de tous les types d'usagers de la voirie concernée par le chantier, les administrateurs peuvent, dans l'autorisation d'exécution de chantier, accorder des dérogations aux exigences du présent arrêté, à la condition de donner la priorité, dans l'ordre suivant :
1° aux usagers actifs ;
2° aux véhicules de transport en commun;
3° aux véhicules d'urgence et aux véhicules d'enlèvement des déchets ménagers;
4° aux autres véhicules à moteur.
TITRE 3. - LA COMMISSION DE COORDINATION DES CHANTIERS
```

### brussels-road-works-implementing-decree-2019-04-04 p-b7bb492d87aa2ebb3570b4a6 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 4. Organisation et fonctionnement
§ 1er. La Commission adopte et soumet à l'approbation du Gouvernement un règlement d'ordre intérieur, qui règle notamment :
1° le mode de convocation aux réunions;
2° la présentation des ordres du jour et des procès-verbaux des réunions;
3° le mode de remplacement du président en l'absence de celui-ci;
4° les modalités de calcul des jetons de présence et du remboursement des frais visés au § 3;
5° les modalités de la désignation éventuelle d'experts indépendants.
§ 2. Lorsqu'un membre effectif est empêché, il se fait remplacer par son suppléant et en avise le Secrétariat permanent.
En cas de vacance du mandat d'un membre ayant voix délibérative, pour quelque cause que ce soit, le membre suppléant siège jusqu'à ce qu'un remplaçant soit nommé.
Les membres de la Commission de coordination des chantiers ayant voix délibérative peuvent être révoqués par le Gouvernement soit en cas de manquements graves dans l'exercice de leur mission soit en cas d'absence sans juste motif à plus de trois séances consécutives de la Commission.
§ 3. Les membres de la Commission ayant voix délibérative, ainsi que ceux représentant les zones de police, perçoivent des jetons de présence chaque fois qu'ils participent à une réunion d'une durée d'au moins une heure et demie. Ils ont droit, en outre, au remboursement des frais exposés pour l'exercice de leur fonction.
Le total des jetons de présence que peut percevoir chaque membre est limité à 12.000 euros bruts par an. La valeur du jeton de présence est fixée à 60 euros bruts maximum pour chaque membre, à l'exception de celui qui préside la réunion de la Commission ou de la sous-commission, pour lequel cette valeur est fixée à 300 euros bruts maximum.
Les montants mentionnés à l'alinéa précédent suivent l'évolution de l'indice santé, conformément à la loi du 1er mars 1977 organisant un régime de liaison à l'indice des prix à la consommation du Royaume de certaines dépenses dans le secteur public.
Le remboursement des frais exposés pour l'exercice de leur fonction est limité, pour chaque membre, à 25 % du montant annuel de ses jetons de présence, après présentation de la preuve.
```

### brussels-public-road-works-ordinance-2018 p-4e72f7354ff8b3edf0f098b9 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 62. Alle afsluitings- en signalisatiematerieel alsook alle elementen die toelaten de verplaatsingen van de actieve gebruikers te verzekeren moeten voorzien zijn van een inrichting die toelaat hun eigenaar of de verantwoordelijke persoon te identificeren.
De Regering kan deze verplichting uitbreiden tot ander materieel dat op de bouwplaats aanwezig is.
Afdeling 3. - Bouwplaatsbeheer
Bouwplaatsbeheer
```

### brussels-public-road-works-ordinance-2018 p-9c7ea8d64fbe4baa0db53cc9 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 63. � 1. Vanaf de start tot het einde van de bouwplaats is de verzoeker verantwoordelijk voor het beheer ervan om de leefbaarheid van de openbare weg te vrijwaren.
Te dien einde moet de verzoeker :
1� het terrein van de bouwplaats afsluiten met afsluitingen ;
2� de aanhorigheden van de openbare weg gelegen op het terrein van de bouwplaats en in de onmiddellijke omgeving, beschermen ;
3� het terrein van de bouwplaats en de onmiddellijke omgeving in goede staat houden wat betreft orde en netheid ;
4� signalisatie aanbrengen op zijn terrein en in de omgeving ;
5� verlichting aanbrengen op zijn terrein en in de onmiddellijke omgeving ;
6� indien nodig, de bouwplaats in fasen uitvoeren ;
7� het verkeer van de bouwplaatsvoertuigen over vastgestelde routes regelen ;
8� langs het terrein van de bouwplaats, op de openbare weg, de ruimte aangeven die is voorbehouden voor de verplaatsingen van de actieve gebruikers ;
9� langs het terrein van de bouwplaats en de onmiddellijke omgeving, het verkeer verzekeren van voertuigen die een openbare dienst verzekeren ;
10� de toegang tot de naburige gebouwen verzekeren ;
11� zorgen voor de toegang tot de ingangen van metrostations, haltes van het openbaar vervoer, taxistandplaatsen, zones voor het laden en lossen van goederen en plaatsen en installaties voor personen met beperkte mobiliteit ;
12� geen enkel materiaal, materieel, toestel of voertuig van de bouwplaats buiten zijn terrein plaatsen.
De Regering kan de bovenstaande voorschriften nader bepalen en eender welk ander voorschrift vaststellen dat van aard is de leefbaarheid van de openbare weg te verzekeren en de afsluitingen en de omgeving van de bouwplaats te verfraaien.
� 2. Tijdens de werken en voor zover de leefbaarheid van de openbare weg dit vereist, mag de bestuurder, mits gegronde motivering, aan een verzoeker bevelen zijn werken stil te leggen en ze, in voorkomend geval, te hervatten op de door hem bepaalde datum.
Werfuren
```

### brussels-public-road-works-ordinance-2018 p-07b5cb1361b4a5b469b7ede9 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 64. � 1. De verzoeker is gehouden op alle werven werken te organiseren op een manier waardoor de duur van de werken wordt beperkt ; in dit verband moet hij gebruik maken van de meest uitgebreid mogelijke werfuren waarbinnen hij geautoriseerd is te werken. De Regering kan bepaalde werven vrijstellen van deze verplichting wegens van hun miniem belang of wegens van het gebrek aan pertinentie van deze vereiste voor de betrokken werf.
De wegbestuurder kan op elk moment aan de verzoeker vragen om het voorgaande lid te rechtvaardigen.
� 2. Bij gebrek aan specificaties in geval van hoogdringendheid, kan de Regering de werfuren vaststellen waarbinnen de werken kunnen en/of moeten plaatsvinden.
Binnen dit kader, kan een onderscheid gemaakt worden tussen verschillende categorie�n van werken, zoals :
- de werken die plaatsvinden in een tunnel ;
- de werken in open lucht met betrekking tot tramlijnen ;
- andere werken in open lucht ;
- onafhankelijk van de omgeving waarin ze plaatsvinden, de werken die geen geluidsoverlast en/of trillingen veroorzaken.
� 3. De burgemeester kan een uitzondering toestaan waarbij wordt toegelaten buiten de vastgestelde werfuren te werken met toepassing van � 2.
In dit kader, dient de verzoeker :
- de motieven op te geven die verband houden met de betrokken werf en die aan de grondslag liggen van de uitzonderingsaanvraag ;
- ter plaatse het besluit van de burgemeester die deze uitzondering toekent, uit te hangen, op een zichtbare en leesbare manier, uiterlijk op de dag van het begin van de toelating en tijdens de duur hiervan.
HOOFDSTUK 3. - Aan het einde van de bouwplaats
Einde van de bouwplaats
```

### flemish-enforcement-framework-decree-2023 p-dec71f1242d7485d1a35855b (context by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 102/2. [1 In afwijking van artikel 55, 68 en 74 oordeelt het Handhavingscollege met volle rechtsmacht over de beroepen tegen de beslissingen, vermeld in die artikelen.
De betrokkene stelt het beroep bij het Handhavingscollege tegen de administratieve eindbeslissing over het bestuurlijk herstel in binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de beslissing.
Elke belanghebbende stelt het beroep bij het Handhavingscollege tegen de bestuurlijke beveiligingsbeslissing in binnen een vervaltermijn van vijfenveertig dagen vanaf de kennisgeving van de bestuurlijke beveiligingsbeslissing, of vanaf de kennisgeving van de bekrachtigingsbeslissing, vermeld in artikel 67, § 2.
Derden die in hun rechtmatige belangen worden geschaad door bestuurlijke herstelbeslissingen, bestuurlijke beveiligingsbeslissingen of herstelschikkingen, kunnen daartegen een beroep instellen bij het Handhavingscollege binnen een vervaltermijn van vijfenveertig dagen nadat ze er kennis van hebben kunnen nemen.
Voor de behandeling van de beroepen, vermeld in het eerste lid, heeft het Handhavingscollege toegang tot het bestuurlijk sanctieregister, vermeld in artikel 77. ]1
----------
(1)<Ingevoegd bij DVR 2025-12-12/26, art. 14, 004; Inwerkingtreding : 25-01-2026>
HOOFDSTUK 11. - Aan dit decreet eigen straffen en sancties
```

### flemish-enforcement-framework-decree-2023 p-125400aaff108ac588310d42 (cited by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 103. Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving, zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan. Als die geheimhoudingsplicht bewust wordt genegeerd, wordt dat gestraft met een gevangenisstraf van een jaar tot drie jaar en een geldboete van 100 euro tot 1000 euro of met een van die straffen alleen.
In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties.
```

### flemish-enforcement-framework-decree-2023 p-bec001bd0351034ff2d3ed40 (cited by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 103 TOEKOMSTIG RECHT.
Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving, zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan. Als die geheimhoudingsplicht bewust wordt genegeerd, wordt dat gestraft met een [1 straf van niveau 2. In afwijking van artikel 52 van het Strafwetboek bedraagt de maximale geldboete 8000 euro]1.
In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties.
----------
(1)<DVR 2026-06-05/07, art. 85, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-fa7723ef1ea9db8565432c76 (context by lk-6142f52c-9acf-487e-9a35-3f3a34b086ee)

```text
Art. 104. Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld in artikel 284 tot en met 288 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
```

### flemish-enforcement-framework-decree-2023 p-1d3f4089f3b7895d549a4867 (context by lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 58. De herstelinstantie kan beslissen tot een gezamenlijke procedure tegen verschillende vermoedelijke overtreders met herstelplicht voor dezelfde publieke schade. De voormelde gezamenlijke procedure heeft al de volgende gevolgen:
1° het voornemen, vermeld in artikel 53, § 1, wordt op hetzelfde ogenblik bekendgemaakt aan alle betrokkenen;
2° de hoorzittingen, vermeld in artikel 53, § 2, eerste lid, 4°, worden gezamenlijk gehouden als dat mogelijk is;
3° over alle betrokkenen wordt beslist in één akte.
Afdeling 5. - Samenloop op het vlak van herstel
```

### flemish-enforcement-framework-decree-2023 p-a16c32852eed0d0c7bb4d2af (cited by lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 59. § 1. Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist, bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht.
Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48.
§ 2. Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd, sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen.
In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep.
De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd.
§ 3. Een publieke herstel- en beveiligingsmaatregel opleggen doet geen afbreuk aan de mogelijkheid die aan een bevoegde autoriteit geboden wordt door Vlaamse regelgeving om een bestuurlijke beslissing van schorsing of intrekking van een verleende toestemming, erkenning of vergunning te nemen.
Afdeling 6. - Herstelschikking
```

### flemish-enforcement-framework-decree-2023 p-fa2b8a9d6214ac207c3e5925 (context by lk-7cc670dd-4345-4c12-a648-dbfe6bfbdaf0)

```text
Art. 60. De herstelinstantie kan onder de volgende voorwaarden met overtreders of andere belanghebbenden een herstelschikking aangaan die gericht is op het vrijwillige herstel van publieke schade:
1° het afgesproken herstel is in overeenstemming met de bepalingen van artikel 48 en is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt gesloten, onverminderd artikel 61, eerste lid, 6° ;
2° de personen met wie de herstelschikking gesloten wordt, beschikken over de nodige zakelijke en andere rechten om het afgesproken herstel te kunnen uitvoeren;
3° de herstelschikking doet geen afbreuk aan het gezag van gewijsde van overeenkomstig dit decreet tussengekomen rechterlijke beslissingen;
4° de herstelschikking voorziet in een herstel- en betalingstermijn die gefaseerd is als dat nodig is;
5° de herstelschikking stelt een bij miskenning van de gemaakte afspraken te verbeuren dwangsom vast, hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding. De dwangsom wordt verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat de dwangsom betrekking kan hebben op de betaling van geldsommen;
6° de herstelschikking voorziet in de mogelijkheid tot bestuursdwang bij miskenning van de gemaakte afspraken, tenzij dat niet mogelijk of zinvol is gelet op de te herstellen schade.
```

