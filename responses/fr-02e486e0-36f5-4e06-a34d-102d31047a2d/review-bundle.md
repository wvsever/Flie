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
  "seconds": 17.1,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.0,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 }
]
```

## lk-85725166-d918-4cf5-b130-1879661daa97

- inputSha256: `f3da24087013e97233cbf9e9206df1b768c57df38bc8ea7c92f811b95defc670`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (context), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (context), flemish-foreign-workers-government-decree-2018/p-96e6aad92c96d0198f0095d5 (cited), flemish-foreign-workers-government-decree-2018/p-fbed6e0233fbbd314169feed (cited), flemish-foreign-workers-government-decree-2018/p-737c3dedc4ea309cab12ea52 (context), flemish-foreign-workers-government-decree-2018/p-646a3be8246e447e1298a380 (cited), flemish-foreign-workers-government-decree-2018/p-10cd0a5f2d7de0cc3103f070 (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context), special-act-institutional-reform-1980-08-08/p-34046fd5a0905744b0857258 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (cited), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (context), flemish-foreign-workers-government-decree-2018/p-8e90c180a004a4840f519b10 (cited), flemish-foreign-workers-government-decree-2018/p-69318745dae7d7d0fe90343d (cited), flemish-foreign-workers-government-decree-2018/p-a20cb02b2c37fa2dd70b2c9f (context), flemish-foreign-workers-amendment-2025-11-28/p-da85197a53bd279605a18f4c (cited), flemish-foreign-workers-amendment-2025-11-28/p-3a330f3ce496a8f0b1f1cbf7 (context), flemish-foreign-workers-government-decree-2018/p-4e568b408c48fab39d8b1c2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85725166-d918-4cf5-b130-1879661daa97","kind":"obligation","title":"Foreign Workers Act art. 4 (Flemish variant): an employer who wants to employ a foreign worker needs a prior work permit and may use the worker only within its limits","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen."},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e9","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-fbed6e0233fbbd314169feed","versionId":"1359061","versionStart":"2019-01-01","quote":"De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid."},{"id":"e11","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-96e6aad92c96d0198f0095d5","versionId":"1359060","versionStart":"2019-01-01","quote":"Als de onderdaan van een derde land een toelating tot arbeid verkregen heeft voor onbepaalde duur, is geen arbeidsvergunning vereist voor de werkgever."},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-646a3be8246e447e1298a380","versionId":"1359058","versionStart":"2019-01-01","quote":"zitten de arbeidsvergunning en de arbeidskaart vervat in de gecombineerde vergunning of in een andere verblijfstitel met het oog op werk voor een periode van meer dan negentig dagen, als de onderdaan van het derde land zijn hoofdverblijfplaats vestigt op het Belgische grondgebied."},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"(NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018)"},{"id":"e14","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-752970ddee3515a20a7e4605","quote":"de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen"},{"id":"e15","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-752970ddee3515a20a7e4605","quote":"de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid."},{"id":"e16","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-69318745dae7d7d0fe90343d","versionId":"1499769","versionStart":"2024-05-01","quote":"de perioden die verricht zijn met toepassing van de normen voor de tewerkstelling van buitenlandse werknemers in het kader van de specifieke verblijfssituatie van de betrokken personen."},{"id":"e17","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen"},{"id":"e18","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;"},{"id":"e19","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"3° hij wordt toegelaten als au pair"},{"id":"e20","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-da85197a53bd279605a18f4c","versionId":"1535453","quote":"de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 4, §1, derde lid, §2, tweede lid, en §4, artikel 7, eerste lid"},{"id":"e21","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-8e90c180a004a4840f519b10","versionId":"1499762","versionStart":"2024-05-01","quote":"kan de toelating tot arbeid van bepaalde duur in de volgende gevallen worden toegekend als de werknemer in België is binnengekomen voor de werkgever de toelating tot arbeid heeft verkregen"}],"actor":{"text":"An employer who wants to employ a foreign worker in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Obtains a work permit beforehand from the staff designated by the competent authority, and uses the worker only within the limits of that permit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The permit is not granted if the foreign national entered Belgium to work before the employer obtained it. Implementing rules can derogate from this. In Flanders art. 7 of the decree of 7 December 2018 does so for an authorisation to work of fixed duration: it can be granted in listed cases if the worker meets the residence conditions (see lk-c05c33b8-a757-44e0-9943-e71a29498783).","evidenceIds":["e3","e4","e21"]},{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e8","e9","e17","e18","e19"]},{"text":"For work of more than ninety days by a third-country national who takes up main residence in Belgium, the work permit and the work card are contained in the combined permit or in another residence title for work (art. 3 of the decree of 7 December 2018).","evidenceIds":["e12"]},{"text":"Workers whose work card is tied to their specific residence situation: the regions are competent for the employment of foreign workers except for the norms on that card, which they apply but do not set (Special Act of 8 August 1980, art. 6, § 1, IX, 3° and 4°). The Flemish decree also treats work under those norms separately (art. 19). The norms are not archived, so whether the employer of such a worker needs a prior work permit is UNKNOWN from these texts.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"Implementing rules can derogate, in the cases they set, from the duty to have a prior work permit (art. 4, § 1, third paragraph).","evidenceIds":["e5"]},{"text":"According to art. 7, employers of workers in the categories exempted from the work card are exempt from the work permit. Art. 7 is not among the articles that the repeal note keeps for au pairs, so whether it still applies in Flanders is UNKNOWN. The Flemish Government still named art. 4, § 4, and art. 7, first paragraph, of the Act as legal bases of its amending decree of 28 November 2025. That is an indication that it treats them as applicable; it does not settle the question.","evidenceIds":["e6","e13","e20"]},{"text":"A person authorised to work by operation of law under art. 16 of the decree of 7 December 2018 does not have to apply for an authorisation to work (art. 6 of that decree).","evidenceIds":["e10"]},{"text":"The employer needs no work permit for a third-country national who has an authorisation to work of indefinite duration (art. 5, second paragraph, of the decree of 7 December 2018).","evidenceIds":["e11"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e7"]},{"text":"Justel notes a repeal of the Act from 24 December 2018 except for au pairs, while it still prints the Flemish variant quoted here; how the two relate is UNKNOWN.","evidenceIds":["e7","e13"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018, with art. 6, § 1, IX, of the archived Special Act of 8 August 1980 and the legal bases of the archived amending decree of 28 November 2025. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","The permit and card cases of the decree of 7 December 2018 concern third-country nationals. The Act calls every worker without Belgian nationality a foreign worker (art. 2, 1°), but a third-country national is only someone who is neither a Union citizen nor covered by the Union rules on free movement (art. 2, 4°; passage p-1764289d15457280d71c2d61). This record does not say whether and how Union citizens and others with free movement are exempt; the definitions are in lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb.","The combined procedure for longer employment, and the authorisation to work ('toelating tot arbeid') it uses, are not recorded here.","The title block of the archived consolidation notes that the Act of 9 May 2018, art. 11, repealed this Act from 24 December 2018, except for au pairs. The same consolidation still prints the Flemish variant of art. 4, with an amendment in force from 1 October 2025. The repealing Act was not read, so the effect of the federal repeal on the Flemish variant is UNKNOWN.","The worker's own duty to have a work card, and the joint and provisional work permits (art. 4, §§ 3 and 4), are recorded in lk-bee6f095-281a-404c-abcb-fe60eac26c79.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the employer's prior work permit.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the employer's prior work permit."}]}
```

## lk-bee6f095-281a-404c-abcb-fe60eac26c79

- inputSha256: `1a61ba3f11de4c9ffbaebc74012e9df84bdcc7438b166865011fb230e0762047`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-60c5f4f0b756908dd8f273fd (context), foreign-workers-act-1999-recopy-2026-12/p-e4fd9011c2bfd869e0941e3f (cited), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (cited), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (cited), flemish-foreign-workers-government-decree-2018/p-9f25dc26c8931c50cd3bbd39 (context), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context), flemish-foreign-workers-government-decree-2018/p-eb471b099b31d1099b1dc27a (context), flemish-foreign-workers-government-decree-2018/p-6b3554452f87b1d10e6c4af1 (cited), flemish-foreign-workers-government-decree-2018/p-0d6a1fc1c0f9fb65ea2150b6 (context), flemish-foreign-workers-government-decree-2018/p-10cd0a5f2d7de0cc3103f070 (context), flemish-foreign-workers-government-decree-2018/p-646a3be8246e447e1298a380 (cited), flemish-foreign-workers-government-decree-2018/p-96e6aad92c96d0198f0095d5 (context), flemish-foreign-workers-government-decree-2018/p-fbed6e0233fbbd314169feed (cited), flemish-foreign-workers-government-decree-2018/p-737c3dedc4ea309cab12ea52 (context), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), flemish-foreign-workers-government-decree-2018/p-ce90b67ab5c108acbd724089 (context), flemish-foreign-workers-government-decree-2018/p-d66ec4e2bf1ca56eb9c04510 (cited), flemish-foreign-workers-government-decree-2018/p-73c58d9ca0e957402def161f (context), special-act-institutional-reform-1980-08-08/p-34046fd5a0905744b0857258 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (cited), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (context), flemish-foreign-workers-government-decree-2018/p-8e90c180a004a4840f519b10 (context), flemish-foreign-workers-government-decree-2018/p-69318745dae7d7d0fe90343d (cited), flemish-foreign-workers-government-decree-2018/p-a20cb02b2c37fa2dd70b2c9f (context), flemish-foreign-workers-amendment-2025-11-28/p-da85197a53bd279605a18f4c (cited), flemish-foreign-workers-amendment-2025-11-28/p-3a330f3ce496a8f0b1f1cbf7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bee6f095-281a-404c-abcb-fe60eac26c79","kind":"obligation","title":"Foreign Workers Act art. 5 (Flemish variant): a foreign worker needs a prior work card and may work only within its limits; art. 6 lifts this with a joint or provisional work permit, but whether arts. 6 and 7 still apply in Flanders is UNKNOWN","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-71ad866bf10517fd958372bf","quote":"Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :\n1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;\n2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4."},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-f0677303d073b8693cb1a5ef","versionId":"1532207","versionStart":"2025-10-01","quote":"kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"(1)<DVR 2024-03-22/15, art. 4, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"(NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018)"},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"In toepassing van het tweede lid, 3° levert de bevoegde overheid een voorlopige arbeidsvergunning af aan de werkgever."},{"id":"e11","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-646a3be8246e447e1298a380","versionId":"1359058","versionStart":"2019-01-01","quote":"zitten de arbeidsvergunning en de arbeidskaart vervat in de gecombineerde vergunning of in een andere verblijfstitel met het oog op werk voor een periode van meer dan negentig dagen, als de onderdaan van het derde land zijn hoofdverblijfplaats vestigt op het Belgische grondgebied."},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-fbed6e0233fbbd314169feed","versionId":"1359061","versionStart":"2019-01-01","quote":"De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid."},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden."},{"id":"e14","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"die van toepassing blijven tot de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018:"},{"id":"e15","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"met uitzondering van hoofdstuk 8 en artikel 82, die in werking treden op de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018."},{"id":"e16","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d66ec4e2bf1ca56eb9c04510","versionId":"1359192","versionStart":"2019-09-01","quote":"wordt titel III, die bestaat uit artikel 9 tot en met 11, opgeheven."},{"id":"e17","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-752970ddee3515a20a7e4605","quote":"de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen"},{"id":"e18","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-752970ddee3515a20a7e4605","quote":"de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid."},{"id":"e19","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-69318745dae7d7d0fe90343d","versionId":"1499769","versionStart":"2024-05-01","quote":"de perioden die verricht zijn met toepassing van de normen voor de tewerkstelling van buitenlandse werknemers in het kader van de specifieke verblijfssituatie van de betrokken personen."},{"id":"e20","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen"},{"id":"e21","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;"},{"id":"e22","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"3° hij wordt toegelaten als au pair"},{"id":"e23","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-da85197a53bd279605a18f4c","versionId":"1535453","quote":"de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 4, §1, derde lid, §2, tweede lid, en §4, artikel 7, eerste lid"}],"actor":{"text":"A foreign worker who wants to work in the Flemish Region, other than one whose work card is tied to a specific residence situation (see conditions).","evidenceIds":["e1","e17"]},"action":{"text":"Obtains a work card beforehand from the staff designated by the competent authority, and works only within the limits of that card.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e7","e8","e20","e21","e22"]},{"text":"For work of more than ninety days by a third-country national who takes up main residence in Belgium, the work card is contained in the combined permit or in another residence title for work (art. 3 of the decree of 7 December 2018).","evidenceIds":["e11"]},{"text":"The Act of 9 May 2018, art. 11, repealed the Act from 24 December 2018 except for young au pairs, for whom arts. 4, §§ 1 and 2, 5, 8, 9, 10, 11 and 13 stay applicable (publisher's note). Art. 5 is on that list and has a Flemish variant amended with effect from 1 October 2025. Art. 4, §§ 3 and 4, and arts. 6 and 7, on which the exceptions below rest, are not on it, and the archived consolidation shows no Flemish variant of arts. 6 and 7. How far the federal repeal reaches in Flanders is UNKNOWN from these texts. The Flemish Government still named art. 4, § 4, and art. 7, first paragraph, of the Act as legal bases of its amending decree of 28 November 2025. That is an indication that it treats them as applicable; it does not settle the question.","evidenceIds":["e6","e9","e23"]},{"text":"The regions are competent for the employment of foreign workers except for the norms on the work card issued because of the specific residence situation of the persons concerned, which they apply but do not set (Special Act of 8 August 1980, art. 6, § 1, IX, 3° and 4°). The Flemish decree also treats work under those norms separately (art. 19). The norms are not archived, so what they require of these workers is UNKNOWN from these texts.","evidenceIds":["e17","e18","e19"]}],"exceptions":[{"text":"According to art. 6, no work card is needed where the employer has obtained a joint work permit (art. 4, § 3), which may not exceed three months, or a provisional work permit (art. 4, § 4). Whether art. 6 still applies in Flanders is UNKNOWN (see conditions).","evidenceIds":["e3","e9","e13"]},{"text":"In Flanders a joint work permit can be issued, for applications based on art. 18 of the decree of 7 December 2018, for a group of at least fifteen workers.","evidenceIds":["e4"]},{"text":"According to art. 7, implementing rules can exempt categories of foreign workers from the work card. Whether art. 7 still applies in Flanders is UNKNOWN (see conditions).","evidenceIds":["e5","e9"]},{"text":"A person authorised to work by operation of law under art. 16 of the decree of 7 December 2018 does not have to apply for an authorisation to work (art. 6 of that decree).","evidenceIds":["e12"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e6"]},{"text":"Provisional work permits: art. 85 of the decree of 7 December 2018 let the competent authority issue them to the employer under a transitional rule, for federal provisions that stayed applicable until the implementing cooperation agreement of 6 December 2018 entered into force.","evidenceIds":["e10","e14"]},{"text":"Art. 82 of the decree enters into force on the day the implementing cooperation agreement of 6 December 2018 does (art. 85). The archived Codex dates its version of art. 82 from 1 September 2019. This publisher date indicates that the agreement, and with it the end of the transitional rule for provisional work permits, started that day.","evidenceIds":["e15","e16"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018, with art. 6, § 1, IX, of the archived Special Act of 8 August 1980 and the legal bases of the archived amending decree of 28 November 2025. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","The permit and card cases of the decree of 7 December 2018 concern third-country nationals. The Act calls every worker without Belgian nationality a foreign worker (art. 2, 1°), but a third-country national is only someone who is neither a Union citizen nor covered by the Union rules on free movement (art. 2, 4°; passage p-1764289d15457280d71c2d61). This record does not say whether and how Union citizens and others with free movement are exempt; the definitions are in lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb.","The combined procedure for longer employment and the authorisation to work ('toelating tot arbeid') it uses, and the categories of art. 16 of the decree, are not recorded here. The repealing Act of 9 May 2018 was not read.","The commencement text of the implementing cooperation agreement of 6 December 2018 is not archived. The date of 1 September 2019 rests only on the version dates of the publisher (Codex), so whether provisional work permits are still issued in Flanders stays UNKNOWN.","For a third-country national with an authorisation to work of indefinite duration, art. 5, second paragraph, of the decree of 7 December 2018 lifts only the employer's work permit. Whether the worker then still needs a separate work card is not answered by the texts read.","The employer's duty to have a work permit is recorded in lk-85725166-d918-4cf5-b130-1879661daa97.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the foreign worker's prior work card.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the foreign worker's prior work card."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### foreign-workers-act-1999-recopy-2026-12 p-b73cf61f936f7c85e56da364 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen.
Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen.
HOOFDSTUK III. - Arbeidsvergunning en arbeidskaart.
```

### foreign-workers-act-1999-recopy-2026-12 p-6046419608ca4a7175ee8239 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 4. § 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
Art. 4_VLAAMS_GEWEST.
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid.
§ 3. De Koning kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. De Koning kan, bij een in Ministerraad overlegd besluit, bepalen op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>
Art. 4_DUITSTALIGE_GEMEENSCHAP.
```

### foreign-workers-act-1999-recopy-2026-12 p-43e9714899f677a406998571 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§ 1. De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van de bevoegde overheid.
De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning.
[3 De Regering]3 kan, in de gevallen door [3 haar]3 bepaald, afwijken van het eerste lid.
§ 2. De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen.
[3 De Regering]3 kan, in de gevallen door [3 haar]3 bepaald, afwijken van het voorgaande lid.
§ 3. [3 De Regering]3 kan bepalen op welke voorwaarden een gemeenschappelijke arbeidsvergunning aan een werkgever kan worden toegekend. Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden.
Onder " gemeenschappelijke arbeidsvergunning " dient te worden verstaan een arbeidsvergunning die aan een werkgever kan worden toegekend voor de tewerkstelling van meerdere buitenlandse werknemers tegelijk voor arbeidsprestaties van korte duur.
§ 4. [1 De Regering kan bepalen]1 op welke voorwaarden een voorlopige arbeidsvergunning kan worden toegekend aan een werkgever.
----------
(1)<DDG 2016-04-25/10, art. 44,3°, 006; Inwerkingtreding : 01-01-2016>
(3)<DDG 2016-04-25/10, art. 40, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-71ad866bf10517fd958372bf (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :
1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;
2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4.
```

### foreign-workers-act-1999-recopy-2026-12 p-dec522fca0e66c93a5707fad (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen.
De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen.
Art. 7_DUITSTALIGE_GEMEENSCHAP.
[1 De Regering kan de door haar bepaalde categorieën van buitenlandse werknemers vrijstellen van de verplichting een arbeidskaart te verkrijgen.]1
De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen.
----------
(1)<DDG 2016-04-25/10, art. 50,1°, 006; Inwerkingtreding : 01-01-2016>
HOOFDSTUK IV. - Voorwaarden en nadere regelen tot verkrijging van de arbeidsvergunningen en de arbeidskaarten.
```

### foreign-workers-act-1999-recopy-2026-12 p-4594972da054853359396096 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 8. § 1. De Koning bepaalt, bij een in Ministerraad overlegd besluit, de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
Hij kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
§ 2. De Koning stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
Hij stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking van de arbeidsvergunningen en van de arbeidskaarten.
§ 3. Het bedrag van de kosten met betrekking tot de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen alsmede het bedrag van de kosten met betrekking tot hun aflevering kunnen het voorwerp uitmaken van forfaitaire vergoedingen te betalen door de aanvrager aan de overheden die respectievelijk belast zijn met de verrichtingen van behandeling en aflevering.
De bedragen van deze forfaitaire vergoedingen worden bepaald door de Koning zonder dat elk van deze bedragen meer mag bedragen dan maximum (12 EUR). <KB 2000-07-20/66, art. 2, 002; Inwerkingtreding : 01-01-2002>
Art. 8_VLAAMS_GEWEST.
§ 1. De Koning bepaalt, bij een in Ministerraad overlegd besluit, de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
Hij kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
§ 2. De Koning stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
Hij stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking van de arbeidsvergunningen en van de arbeidskaarten.
§ 3. [1 De administratieve kosten voor de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen in het kader van de gecombineerde aanvraagprocedure kunnen het voorwerp uitmaken van een forfaitaire vergoeding die de aanvrager betaalt aan de bevoegde overheid.
De Vlaamse Regering legt het bedrag van de forfaitaire vergoeding, vermeld in het eerste lid, vast, de wijze waarop de forfaitaire vergoeding wordt geïnd en de gevolgen van niet-betaling of onvolledige betaling. Het bedrag mag niet hoger zijn dan 250 euro per aanvraag.
Het bedrag van 250 euro, vermeld in het tweede lid, wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar, met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond.
In het eerste lid wordt onder gecombineerde aanvraagprocedure verstaan: elke procedure op basis van een gecombineerde aanvraag die door een onderdaan van een derde land of zijn werkgever wordt ingediend om te worden gemachtigd om op het Belgische grondgebied te verblijven en er te werken, en die tot een beslissing in verband met deze aanvraag leidt]1.
----------
(1)<DVR 2025-12-19/56, art. 125, 023; Inwerkingtreding : 01-01-2026>
Art. 8_DUITSTALIGE_GEMEENSCHAP.
§ 1. [1 De Regering bepaalt]1 de categorieën alsmede de voorwaarden tot toekenning, geldigheid, verlenging, vernieuwing, weigering en intrekking van de arbeidsvergunningen en de arbeidskaarten.
[3 Zij]3 kan een geneeskundig onderzoek opleggen en, in voorkomend geval, een onderzoek naar de professionele bekwaamheid, voorafgaand aan de toekenning van de arbeidsvergunningen en de arbeidskaarten.
```

### flemish-foreign-workers-government-decree-2018 p-72f712f823b504f7509df339 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### flemish-foreign-workers-government-decree-2018 p-ee3570c683f925fa933305e7 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§1. Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:
1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen, berekend conform artikel 6, tweede en derde lid, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;
3° hij wordt toegelaten als au pair op grond van hoofdstuk VI, afdeling 2, van het koninklijk besluit van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers.
In het eerste lid, 2°, wordt verstaan onder grensarbeider: de werknemer die op het grondgebied van het Vlaamse Gewest werkt, maar die zijn verblijfplaats heeft op het grondgebied van een aangrenzend land en daarheen in principe dagelijks of ten minste een keer per week terugkeert.
De bepalingen van hoofdstuk 10 zijn van toepassing op de aanvragen van toelating tot arbeid als vermeld in het eerste lid.
```

### flemish-foreign-workers-government-decree-2018 p-91d486a8f2424b81759715ab (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§2. De geldigheidsduur van de arbeidsvergunning en de arbeidskaart stemmen overeen met de geldigheidsduur van de toelating tot arbeid.
De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is.
```

### flemish-foreign-workers-government-decree-2018 p-f0677303d073b8693cb1a5ef (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§3. In toepassing van de eerste paragraaf, 1°, kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers.
Het personeelslid van de bevoegde overheid dat conform paragraaf 4 is aangewezen wint, bij de beoordeling van de aanvraag vermeld in het eerste lid, het advies in van het bevoegde paritaire comité.
```

### flemish-foreign-workers-government-decree-2018 p-96e6aad92c96d0198f0095d5 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De toelating tot arbeid voor onbepaalde duur geldt voor alle beroepen die in loondienst worden uitgeoefend.
Als de onderdaan van een derde land een toelating tot arbeid verkregen heeft voor onbepaalde duur, is geen arbeidsvergunning vereist voor de werkgever.
```

### flemish-foreign-workers-government-decree-2018 p-fbed6e0233fbbd314169feed (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid.
```

### flemish-foreign-workers-government-decree-2018 p-737c3dedc4ea309cab12ea52 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De toelating tot arbeid kan aan bijzondere voorwaarden worden verbonden. Die voorwaarden worden in de beslissing tot toekenning van de toelating tot arbeid vermeld.
```

### flemish-foreign-workers-government-decree-2018 p-646a3be8246e447e1298a380 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Conform artikel 16 van het samenwerkingsakkoord van 2 februari 2018 zitten de arbeidsvergunning en de arbeidskaart vervat in de gecombineerde vergunning of in een andere verblijfstitel met het oog op werk voor een periode van meer dan negentig dagen, als de onderdaan van het derde land zijn hoofdverblijfplaats vestigt op het Belgische grondgebied.
De bepalingen van hoofdstuk 9 zijn van toepassing op de aanvragen van toelating tot arbeid met toepassing van het eerste lid.
```

### flemish-foreign-workers-government-decree-2018 p-10cd0a5f2d7de0cc3103f070 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Besluit :
```

### foreign-workers-act-1999-recopy-2026-12 p-be80bf939ec0633bff4ee6ac (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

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
Dossiernummer : 1999043045
Naar boven
Naar boven
```

### foreign-workers-act-1999-recopy-2026-12 p-3a08cf6df33510f06aa11d66 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Titel
1999012338
30 APRIL 1999. - Wet betreffende de tewerkstelling van buitenlandse werknemers. (NOTA: Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024> ) (NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 09-07-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 21 mei 1999
Nummer: 1999012338
bladzijde: 17800
Dossiernummer: 1999-04-30/45
Inwerkingtreding : 1 juli 1999 (ART. A22)
Deze tekst wijzigt de volgende tekst:
1967072003
24 gearchiveerde versies
89 uitvoeringbesluiten
```

### foreign-workers-act-1999-recopy-2026-12 p-2fddd9f5fc0dcdf94d5123ef (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepaling.
```

### special-act-institutional-reform-1980-08-08 p-34046fd5a0905744b0857258 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79; excerpt; retrieve the complete passage with source.passages)

```text
Wanneer een gemeenschaps- of gewestregering informatie opvraagt uit de registers van de burgerlijke stand, geeft de ambtenaar van de burgerlijke stand onmiddellijk gevolg aan dat verzoek;
2° het wijzigen of corrigeren van de grenzen van de provincies [10 , van de bovengemeentelijke besturen]10 en van de gemeenten, met uitzondering van de grenzen van de gemeenten genoemd in artikel 7 van de wetten op het gebruik van de talen in bestuurszaken, gecoördineerd op 18 juli 1966, en van de gemeenten Komen-Waasten en Voeren;
3° de samenstelling, organisatie, bevoegdheid en werking van de instellingen van de agglomeraties en federaties van gemeenten, behalve voor de gemeenten genoemd in artikel 7 van de wetten op het gebruik van de talen in bestuurszaken, gecoördineerd op 18 juli 1966, en voor de gemeenten Komen-Waasten en Voeren;
4° de verkiezing van de provinciale, [10 bovengemeentelijke,]10 gemeentelijke en binnengemeentelijke organen, alsook van de organen van de agglomeraties en federaties van gemeenten, met inbegrip van [24 de regeling van en]24 de controle op de hierop betrekking hebbende verkiezingsuitgaven (en de herkomst van de geldmiddelen die daaraan zijn besteed) : <W 2004-04-25/42, art. 2, 028; Inwerkingtreding : 07-05-2004>
a) met uitzondering van de regelingen die krachtens de wet van 9 augustus 1988 [2 tot wijziging van de gemeentewet, de nieuwe gemeentewet, de gemeentekieswet, de organieke wet betreffende de openbare centra voor maatschappelijk welzijn, de provinciewet, het Kieswetboek, de wet tot regeling van de provincieraadsverkiezingen en de wet tot regeling van de gelijktijdige parlements- en provincieraadsverkiezingen, zoals gewijzigd door de bijzondere wet van 19 juli 2012]2 en de wet tot regeling van de gelijktijdige parlements- en provincieraadsverkiezingen opgenomen zijn in de gemeentewet, [3 de nieuwe gemeentewet,]3 de gemeentekieswet, de organieke wet betreffende de openbare centra voor maatschappelijk welzijn, de provinciewet, het Kieswetboek, de wet tot regeling van de provincieraadsverkiezingen en de wet tot regeling van de gelijktijdige parlements- en provincieraadsverkiezingen, en
b) met uitzondering van de exclusieve bevoegdheid van de Raad van State om bij wijze van arresten op de beroepen in hoogste aanleg uitspraak te doen in kiesrechtzaken;
c) met dien verstande dat decreten en ordonnanties die als gevolg hebben dat de evenredigheid van de zetelverdeling in verhouding tot de verdeling der stemmen vermindert, moeten worden aangenomen met de in artikel 35, § 3, bedoelde meerderheid.
De gewesten oefenen deze bevoegdheid uit, onverminderd de artikelen 5, tweede en derde lid, 23bis en 30bis van de gemeentekieswet, gecoördineerd op 4 augustus 1932, en de artikelen 2, § 2, vierde lid, 3bis, tweede lid, 3novies, tweede lid, en 5, derde lid, van de wet tot regeling van de provincieraadsverkiezingen;
5° het tuchtstelsel voor de burgemeesters, met dien verstande dat de burgemeester, die bij de Raad van State een beroep in hoogste aanleg instelt tegen een tegen hem uitgesproken tuchtsanctie die niet gebaseerd is op zijn kennelijk wangedrag, maar op de niet-naleving van een wet, een decreet, een ordonnantie, een reglement of een administratieve handeling, de kamer kan verzoeken, al naar het geval, een prejudiciële vraag te stellen aan het [1 Grondwettelijk Hof]1 of de zaak te verwijzen naar de algemene vergadering van de afdeling administratie, die nagaat of het reglement of de administratieve handeling geen inbreuk uitmaakt op artikel 16bis van deze bijzondere wet of artikel 5bis van de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse instellingen; de kamer moet op dit verzoek ingaan; het [1 Grondwettelijk Hof]1 of de algemene vergadering van de afdeling administratie doet uitspraak binnen een termijn van zestig dagen; de kamer moet zich voor de oplossing van het geschil voegen, al naar het geval, naar het arrest van het [1 Grondwettelijk Hof]1 of de uitspraak van de algemene vergadering; het beroep van de burgemeester bij de Raad van State is opschortend; de Raad van State doet uitspraak over het beroep binnen een termijn van zestig dagen; indien de verwijzing naar het [1 Grondwettelijk Hof]1 of de algemene vergadering wordt gevraagd, doet de Raad uitspraak binnen zestig dagen na hun uitspraak;
6° de kerkfabrieken en de instellingen die belast zijn met het beheer van de temporaliën van de erkende erediensten, met uitzondering van de erkenning van de erediensten en de wedden en pensioenen van de bedienaars der erediensten;
7° de begraafplaatsen en de lijkbezorging;
8° de verenigingen van provincies [10 , bovengemeentelijke besturen]10 en gemeenten tot nut van het algemeen, met uitzondering van het door de wet georganiseerde specifiek toezicht inzake brandbestrijding;
9° de algemene financiering van de gemeenten, de agglomeraties en federaties van gemeenten [10 , de bovengemeentelijke besturen]10 en de provincies;
(9°bis. [10 ...]10 ) <W 2004-09-13/69, art. 2, 031; Inwerkingtreding : 01-05-2004>
10° de financiering van de opdrachten uit te voeren door de gemeenten, de agglomeraties en federaties van gemeenten, [10 de bovengemeentelijke besturen,]10 de provincies en door andere publiekrechtelijke rechtspersonen in de tot de bevoegdheid van de gewesten behorende aangelegenheden, behalve wanneer die opdrachten betrekking hebben op een aangelegenheid waarvoor de federale overheid of de gemeenschappen bevoegd zijn;
11° de voorwaarden waaronder en de wijze waarop binnengemeentelijke territoriale organen, bedoeld in artikel 41 van de Grondwet, kunnen worden opgericht.
De handelingen, reglementen en verordeningen van de overheden van de provincies, [11 de bovengemeentelijke besturen,]11 de gemeenten, de agglomeraties en federaties van gemeenten en andere bestuursoverheden mogen niet in strijd zijn met de wetten en de besluiten van de federale overheid of de decreten en besluiten van de gemeenschappen, welke in elk geval die overheden met de uitvoering daarvan e
[... 977 more characters]
```

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
[12 ...]12
[12 ...]12
[12 ...]12
[12 2°/1 de tewerkstelling van personen die het recht op maatschappelijke integratie of het recht op financiële maatschappelijke hulp genieten;]12
3° [12 3° de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen en de vrijstellingen van beroepskaarten verbonden aan de specifieke verblijfssituatie van de betrokken personen.
De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de federale overheid gemachtigde ambtenaren.]12
[12 4° de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid. De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de gewesten gemachtigde ambtenaren;
5° de beslissings- en uitvoeringsbevoegdheid om de actieve en passieve beschikbaarheid van de werklozen te controleren en het opleggen van sancties dienaangaande.
De federale overheid blijft bevoegd voor het normatief kader voor de regelgeving inzake passende betrekking, actief zoekgedrag, administratieve controle en sancties, en voor de materiële uitvoering van de sancties, en dit zonder afbreuk te doen aan de gewestelijke bevoegdheid bedoeld in 6°.
Het gewest kan de uitoefening van zijn bevoegdheid inzake de controle op de actieve beschikbaarheid delegeren aan de federale overheid tegen betaling. In dat geval sluiten de gewestregering en de federale overheid voorafgaandelijk een overeenkomst om de kost van deze dienst te bepalen;
6° het bepalen van de voorwaarden waaronder vrijstellingen van beschikbaarheid voor de arbeidsmarkt voor uitkeringsgerechtigde werklozen met behoud van de uitkeringen in geval van studiehervatting, het volgen van een beroepsopleiding of een stage kunnen worden toegekend en de beslissing om deze vrijstelling al dan niet toe te kennen.
Voor het bepalen van de soort rechthebbende werkzoekende die voor de in eerste lid bedoelde vrijstelling in aanmerking komt, is het eensluidend advies van de Ministerraad vereist.
De gewesten kennen een financiële tegemoetkoming toe aan de federale overheid voor de in het eerste lid bedoelde vrijstellingen wanneer het percentage van vrijgestelde dagen in de loop van één jaar omwille van beroepsopleiding, studiehervatting of stage in verhouding tot het totaal aantal vergoede dagen werkloosheid van hetzelfde jaar, 12 % overschrijdt in dit gewest. De vrijstellingen voor beroepsopleidingen die voorbereiden op een knelpuntberoep en de vrijstellingen toegekend in het kader van een activiteitencoöperatie worden niet in aanmerking genomen in dit mechanisme;
7° het doelgroepenbeleid :
a) de verminderingen van de werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid is niet bevoegd om vermindering van werkgeversbijdragen in te voeren die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid blijft echter bevoegd voor de structurele verminderingen van werkgeversbijdragen voor de sociale zekerheid, voor de verminderingen van werknemersbijdragen alsook voor de vermindering van werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werkgever of in functie van de activiteitensector.
Evenwel zijn de gewesten bevoegd voor :
- de verminderingen voor de bagger- en sleepvaartsector en voor de koopvaardij, met uitzondering van de vermindering van werknemersbijdragen voor de sociale zekerheid voor de bagger- en sleepvaartsector;
- de verminderingen voor de sector van de sociale economie;
```

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
- de verminderingen voor onthaalouders;
- de verminderingen voor huispersoneel;
- de verminderingen voor kunstenaars.
De federale instellingen bevoegd voor de socialezekerheidsbijdragen, zijn de enige administratieve en technische operatoren.
b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand, in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon.
De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor financiële maatschappelijke bijstand, zijn de enige administratieve en technische operatoren.
c) de toekenning van premies aan uitkeringsgerechtigde werklozen die het werk hervatten of die een beroepsopleiding hebben gevolgd;
d) de toekenning van premies aan de werkgevers en de leerlingen in het kader van stelsels van alternerend leren;
8° de bevordering van de buurtdiensten en -banen;
9° de toekenning van toelagen die tot doel hebben de bevordering van de arbeidsmogelijkheden van de oudere werknemers, de kwaliteit van de arbeidsvoorwaarden van de oudere werknemers en de organisatie van de arbeid van oudere werknemers;
10° het stelsel waarbij werknemers het recht hebben om op het werk afwezig te zijn met behoud van hun loon voor het volgen van erkende opleidingen;
11° de plaatselijke werkgelegenheidsagentschappen (PWA).
Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort. Indien het aantal personen dat in het PWA-systeem is tewerkgesteld gemiddeld over het jaar hoger is dan 7 291 gerechtigden wat betreft het Vlaamse Gewest en 7 466 gerechtigden wat betreft het Waalse Gewest, dan is het betrokken gewest een responsabiliseringsbijdrage verschuldigd overeenkomstig artikel 35nonies, § 3, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de gemeenschappen en gewesten;
12° in de aangelegenheid van de outplacement, de terugbetaling van de outplacementkosten aan de werkgevers, het opleggen van sancties aan de werkgevers bij gebrek aan outplacement en het opleggen van andere vereisten dan deze die het voorwerp uitmaken van de collectieve arbeidsovereenkomst nr. 51 van 10 februari 1992 betreffende outplacement, gesloten in de schoot van de Nationale Arbeidsraad, en bindend verklaard bij het koninklijk besluit van 10 april 1992 en de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002 betreffende outplacement voor werknemers van vijfenveertig jaar en ouder die worden ontslagen, bindend verklaard bij het koninklijk besluit van 20 september 2002, zoals gewijzigd bij de collectieve arbeidsovereenkomst nr. 82bis, gesloten in de schoot van de Nationale Arbeidsraad op 17 juli 2007 en bindend verklaard bij het koninklijk besluit van 3 oktober 2007;
13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten.]12
X. (Wat de openbare werken en het vervoer betreft :
1° de wegen en hun aanhorigheden;
2° de waterwegen en hun aanhorigheden;
(2°bis het juridisch stelsel van de land- en waterwegenis, welke ook de beheerder ervan zij, met uitzondering van de spoorwegen beheerd door de Nationale Maatschappij der Belgische Spoorwegen.) <W 1993-07-16/30, art. 2, § 9, 006; Inwerkingtreding : 1993-07-30>
3° de havens en hun aanhorigheden;
```

### flemish-foreign-workers-government-decree-2018 p-8e90c180a004a4840f519b10 (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Overeenkomstig artikel 4, §2, tweede lid, van de wet van 30 april 1999 kan de toelating tot arbeid van bepaalde duur in de volgende gevallen worden toegekend als de werknemer in België is binnengekomen voor de werkgever de toelating tot arbeid heeft verkregen en als de werknemer voldoet aan de verblijfsvoorwaarden, vermeld in artikel 61/25-2, §2, van de wet van 15 december 1980:
1° voor de tewerkstelling van de buitenlandse onderdanen, vermeld in artikel 17, met uitzondering van de personen, vermeld in punt 7°, voor de aanvragen van toelating tot arbeid in het kader van de vergunning voor een persoon die binnen een onderneming overgeplaatst is;
2° voor de tewerkstelling van de buitenlandse onderdanen die het statuut van langdurig ingezeten onderdanen in een andere lidstaat van de Europese Unie hebben verkregen krachtens wetgeving of reglementering ter omzetting van richtlijn 2003/109/EG van de Raad van 25 november 2003 betreffende de status van langdurig ingezeten onderdanen van derde landen;
3° voor de tewerkstelling van de buitenlandse onderdanen, vermeld in artikel 18, §2.
Met toepassing van het eerste lid gelden voor de aanvraag van bijzondere categorieën van werknemers, vermeld in hoofdstuk 8, de volgende verblijfsvoorwaarden:
1° de voorwaarden, vermeld in artikel 61/27-1, §2, van de wet van 15 december 1980, als het de aanvraag van de blauwe kaart betreft;
2° de voorwaarden, vermeld in artikel 61/12, §3, van de wet van 15 december 1980, als het de aanvraag van een onderzoeker betreft;
3° de voorwaarden, vermeld in artikel 61/13/18, §3, van de wet van 15 december 1980, als het de aanvraag van een stagiair betreft,
4° de voorwaarden, vermeld in artikel 61/13/27, §3, van de wet van 15 december 1980, als het de aanvraag van een vrijwilliger betreft.
```

### flemish-foreign-workers-government-decree-2018 p-69318745dae7d7d0fe90343d (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Onverminderd gunstiger bepalingen in internationale akkoorden, worden de volgende personen toegelaten tot arbeid voor onbepaalde duur:
1° de buitenlandse onderdanen die beschikken over een wettig verblijf in België en die bewijzen dat ze er vier jaar arbeid hebben verricht gedurende vijf jaar onmiddellijk voorafgaand aan de aanvraag;
2° de buitenlandse onderdanen die het statuut van langdurig ingezeten onderdanen in een andere lidstaat van de Europese Unie hebben verkregen krachtens wetgeving of reglementering ter omzetting van richtlijn 2003/109/EG van de Raad van 25 november 2003 betreffende de status van langdurig ingezeten onderdanen van derde landen, die beschikken over een wettig verblijf in België en die bewijzen dat ze er twaalf maanden arbeid hebben verricht gedurende maximaal achttien maanden onmiddellijk voorafgaand aan de aanvraag.
Voor de toepassing van het eerste lid worden met arbeidsperioden gelijkgesteld de perioden van algehele arbeidsongeschiktheid als gevolg van een ziekte, beroepsziekte, arbeidsongeval of tijdelijke werkloosheid, die zich voordeden op een moment dat de betrokkene op regelmatige wijze tewerkgesteld was door een in België gevestigde werkgever.
Onder tijdelijke werkloosheid wordt het volgende verstaan: tijdelijke werkloosheid wegens overmacht, slecht weer, collectieve sluiting, staking of lock-out.
De volgende perioden van arbeid komen niet in aanmerking voor de toepassing van het eerste lid:
1° de perioden die gedekt zijn door toelatingen tot arbeid die toegekend zijn op basis van artikel 2, § 1, 2°, of voor prestaties buiten de arbeidsovereenkomst;
2° de perioden die gedekt zijn door toelatingen tot arbeid voor werknemers die door een arbeidsovereenkomst verbonden blijven met een in het buitenland gevestigde werkgever;
3° de perioden die verricht zijn met toepassing van de normen voor de tewerkstelling van buitenlandse werknemers in het kader van de specifieke verblijfssituatie van de betrokken personen.
```

### flemish-foreign-workers-government-decree-2018 p-a20cb02b2c37fa2dd70b2c9f (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Deze afdeling voorziet in de gedeeltelijke omzetting van richtlijn 2021/1883 van het Europees Parlement en de Raad van 20 oktober 2021 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op een hooggekwalificeerde baan, en tot intrekking van Richtlijn 2009/50/EG van de Raad.
Voor de toepassing van deze afdeling zijn de bepalingen van titel II, hoofdstuk 1 van het uitvoerend samenwerkingsakkoord van 6 december 2018 van toepassing.
```

### flemish-foreign-workers-amendment-2025-11-28 p-da85197a53bd279605a18f4c (cited by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 4, §1, derde lid, §2, tweede lid, en §4, artikel 7, eerste lid, artikel 8, §1, eerste lid, §2, en §3, gewijzigd bij het koninklijk besluit van 20 juli 2000 en artikel 19, vervangen bij het decreet van 23 december 2016.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 10 juli 2025;
- De Sociaal-Economische Raad van Vlaanderen (Adviescommissie Economische Migratie) heeft advies gegeven op 5 september 2025;
- De Vlaamse Toezichtcommissie heeft advies met nummer 2025/055 gegeven op 9 september 2025;
- De Raad van State heeft advies met nummer 78.269/16 gegeven op 28 oktober 2025.
Motivering
Dit besluit is gebaseerd op het volgende motief:
Er is nood aan een verscherpt arbeidsmigratiebeleid waarbij de nadruk ligt op hooggeschoolde kennismigratie en het invullen van middengeschoolde knelpuntberoepen die een meerwaarde betekenen voor onze economie én samenleving.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2025-11-28 p-3a330f3ce496a8f0b1f1cbf7 (context by lk-85725166-d918-4cf5-b130-1879661daa97, lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, gewijzigd bij de besluiten van de Vlaamse Regering van 8 januari 2021 en 8 maart 2024, wordt een punt 19°/1 ingevoegd, dat luidt als volgt:
“19°/1 VDAB: de Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding, opgericht bij het decreet van 7 mei 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap “Vlaamse Dienst voor Arbeidsbemiddeling en Beroepsopleiding”;”.
```

### flemish-foreign-workers-government-decree-2018 p-4e568b408c48fab39d8b1c2f (context by lk-85725166-d918-4cf5-b130-1879661daa97)

```text
§3. De toelating tot arbeid voor bepaalde duur overeenkomstig hoofdstuk 9 wordt toegekend als de onderdaan van een derde land minimaal 80 procent van een voltijdse tewerkstelling presteert.
De voorwaarde van het presteren van minimaal 80 procent van een voltijdse tewerkstelling als vermeld in het eerste lid, geldt niet voor aanvragen overeenkomstig artikel 17 .
```

### foreign-workers-act-1999-recopy-2026-12 p-60c5f4f0b756908dd8f273fd (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 4/1. [1 De werkgever die een onderdaan van een derde land wenst tewerk te stellen moet :
1° vooraf nagaan of deze beschikt over een geldige verblijfsvergunning of een andere machtiging tot verblijf;
2° ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van de verblijfsvergunning of een andere machtiging tot verblijf beschikbaar houden voor de bevoegde inspectiediensten;
3° aangifte doen van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de wettelijke en reglementaire bepalingen.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 13, 004; Inwerkingtreding : 04-03-2013>
```

### foreign-workers-act-1999-recopy-2026-12 p-e4fd9011c2bfd869e0941e3f (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 5. Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van de bevoegde overheid.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
Art. 5_VLAAMS_GEWEST.
Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
----------
(1)<DVR 2024-03-22/15, art. 4, 022; Inwerkingtreding : 01-10-2025>
Art. 5_DUITSTALIGE_GEMEENSCHAP.
[1 Om in het Duitse taalgebied arbeid te verrichten]1, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van de bevoegde overheid.
Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart.
----------
(1)<DDG 2016-04-25/10, art. 46,1°, 006; Inwerkingtreding : 01-01-2016>
```

### flemish-foreign-workers-government-decree-2018 p-9f25dc26c8931c50cd3bbd39 (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§4. Het hoofd van het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie van het Vlaams Ministerie van Werk, Economie, Wetenschap, Innovatie, Land-bouw en Sociale Economie, vermeld in artikel 29/1, eerste lid van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse ad-ministratie wijst bij de bevoegde overheid de personeelsleden aan die op basis van de wet van 30 april 1999 en conform dit besluit bevoegd zijn om te beslissen over al de volgende elementen:
1° de toelatingen tot arbeid;
2° de hernieuwing van de toelatingen tot arbeid;
3° de weigering en intrekking van de toelatingen tot arbeid.
```

### flemish-foreign-workers-government-decree-2018 p-eb471b099b31d1099b1dc27a (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De arbeidsvergunningen, arbeidskaarten en toelatingen tot arbeid die toegekend zijn met toepassing van de bepalingen die van kracht zijn vóór de inwerkingtreding van dit besluit, blijven geldig totdat ze verstrijken.
De aanvragen van arbeidsvergunning, arbeidskaart of toelating tot arbeid die worden ingediend vóór de inwerkingtreding van dit besluit, blijven onderworpen aan de bepalingen die van kracht zijn vóór die datum, tenzij die bepalingen minder gunstig zijn voor betrokkene.
```

### flemish-foreign-workers-government-decree-2018 p-6b3554452f87b1d10e6c4af1 (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Dit besluit treedt in werking op 1 januari 2019, met uitzondering van hoofdstuk 8 en artikel 82, die in werking treden op de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018.
Artikel 83 van dit besluit treedt in werking op 1 januari 2019, met uitzondering van volgende bepalingen van het koninklijk besluit van 9 juni 1999 houdende de uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, die van toepassing blijven tot de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018:
1° artikel 2, eerste lid, 26° ;
2° artikel 9, eerste lid, 5°, en afdeling 1 van hoofdstuk VI;
3° afdeling 1bis van hoofdstuk IV.
In afwijking van artikel 3 van dit besluit worden aanvragen ingediend op grond van het tweede lid, 2° en 3°, tot de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018, behandeld overeenkomstig artikel 2 van dit besluit.
In toepassing van het tweede lid, 3° levert de bevoegde overheid een voorlopige arbeidsvergunning af aan de werkgever.
```

### flemish-foreign-workers-government-decree-2018 p-0d6a1fc1c0f9fb65ea2150b6 (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De Vlaamse minister, bevoegd voor het tewerkstellingsbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-foreign-workers-government-decree-2018 p-ce90b67ab5c108acbd724089 (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De persoonsgegevens die opgevraagd worden in toepassing van dit besluit worden slechts zo lang bewaard als nodig voor het uitreiken van de arbeidsvergunning, de arbeidskaart en de eventuele hernieuwing van de toelating tot arbeid.
```

### flemish-foreign-workers-government-decree-2018 p-d66ec4e2bf1ca56eb9c04510 (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
In het koninklijk besluit van 8 juni 2007 houdende de voorwaarden voor erkenning van de onderzoeksinstellingen die in het kader van onderzoeksprojecten gastovereenkomsten met onderzoekers uit niet-EU-landen willen afsluiten en tot vaststelling van de voorwaarden waaronder dergelijke gastovereenkomsten kunnen worden afgesloten wordt titel III, die bestaat uit artikel 9 tot en met 11, opgeheven.
```

### flemish-foreign-workers-government-decree-2018 p-73c58d9ca0e957402def161f (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Het koninklijk besluit van 9 juni 1999 houdende de uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, laatst gewijzigd bij besluit van de Vlaamse Regering van 1 juni 2018, wordt opgeheven.
```

