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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 }
]
```

## lk-85725166-d918-4cf5-b130-1879661daa97

- inputSha256: `e5138087301f8377c7187ea2a8c4d04cf045e45ca3d670b19d9444a651a40117`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (context), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (context), flemish-foreign-workers-government-decree-2018/p-96e6aad92c96d0198f0095d5 (cited), flemish-foreign-workers-government-decree-2018/p-fbed6e0233fbbd314169feed (cited), flemish-foreign-workers-government-decree-2018/p-737c3dedc4ea309cab12ea52 (context), flemish-foreign-workers-government-decree-2018/p-646a3be8246e447e1298a380 (cited), flemish-foreign-workers-government-decree-2018/p-10cd0a5f2d7de0cc3103f070 (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context), special-act-institutional-reform-1980-08-08/p-34046fd5a0905744b0857258 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (cited), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (context), flemish-foreign-workers-government-decree-2018/p-8e90c180a004a4840f519b10 (cited), flemish-foreign-workers-government-decree-2018/p-69318745dae7d7d0fe90343d (cited), flemish-foreign-workers-government-decree-2018/p-a20cb02b2c37fa2dd70b2c9f (context), flemish-foreign-workers-amendment-2025-11-28/p-da85197a53bd279605a18f4c (cited), flemish-foreign-workers-amendment-2025-11-28/p-3a330f3ce496a8f0b1f1cbf7 (context), flemish-foreign-workers-government-decree-2018/p-4e568b408c48fab39d8b1c2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85725166-d918-4cf5-b130-1879661daa97","kind":"obligation","title":"Foreign Workers Act art. 4 (Flemish variant): an employer who wants to employ a foreign worker needs a prior work permit and may use the worker only within its limits","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen."},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e9","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-fbed6e0233fbbd314169feed","versionId":"1359061","versionStart":"2019-01-01","quote":"De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid."},{"id":"e11","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-96e6aad92c96d0198f0095d5","versionId":"1359060","versionStart":"2019-01-01","quote":"Als de onderdaan van een derde land een toelating tot arbeid verkregen heeft voor onbepaalde duur, is geen arbeidsvergunning vereist voor de werkgever."},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-646a3be8246e447e1298a380","versionId":"1359058","versionStart":"2019-01-01","quote":"zitten de arbeidsvergunning en de arbeidskaart vervat in de gecombineerde vergunning of in een andere verblijfstitel met het oog op werk voor een periode van meer dan negentig dagen, als de onderdaan van het derde land zijn hoofdverblijfplaats vestigt op het Belgische grondgebied."},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"(NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018)"},{"id":"e14","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-752970ddee3515a20a7e4605","quote":"de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen"},{"id":"e15","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-752970ddee3515a20a7e4605","quote":"de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid."},{"id":"e16","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-69318745dae7d7d0fe90343d","versionId":"1499769","versionStart":"2024-05-01","quote":"de perioden die verricht zijn met toepassing van de normen voor de tewerkstelling van buitenlandse werknemers in het kader van de specifieke verblijfssituatie van de betrokken personen."},{"id":"e17","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen"},{"id":"e18","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;"},{"id":"e19","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"3° hij wordt toegelaten als au pair"},{"id":"e20","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-da85197a53bd279605a18f4c","versionId":"1535453","quote":"de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 4, §1, derde lid, §2, tweede lid, en §4, artikel 7, eerste lid"},{"id":"e21","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-8e90c180a004a4840f519b10","versionId":"1499762","versionStart":"2024-05-01","quote":"kan de toelating tot arbeid van bepaalde duur in de volgende gevallen worden toegekend als de werknemer in België is binnengekomen voor de werkgever de toelating tot arbeid heeft verkregen"}],"actor":{"text":"An employer who wants to employ a foreign worker in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Obtains a work permit beforehand from the staff designated by the competent authority, and uses the worker only within the limits of that permit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The permit is not granted if the foreign national entered Belgium to work before the employer obtained it. Implementing rules can derogate from this. In Flanders art. 7 of the decree of 7 December 2018 does so for an authorisation to work of fixed duration: it can be granted in listed cases if the worker meets the residence conditions (see lk-c05c33b8-a757-44e0-9943-e71a29498783).","evidenceIds":["e3","e4","e21"]},{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e8","e9","e17","e18","e19"]},{"text":"For work of more than ninety days by a third-country national who takes up main residence in Belgium, the work permit and the work card are contained in the combined permit or in another residence title for work (art. 3 of the decree of 7 December 2018).","evidenceIds":["e12"]},{"text":"Workers whose work card is tied to their specific residence situation: the regions are competent for the employment of foreign workers except for the norms on that card, which they apply but do not set (Special Act of 8 August 1980, art. 6, § 1, IX, 3° and 4°). The Flemish decree also treats work under those norms separately (art. 19). The norms are not archived, so whether the employer of such a worker needs a prior work permit is UNKNOWN from these texts.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"Implementing rules can derogate, in the cases they set, from the duty to have a prior work permit (art. 4, § 1, third paragraph).","evidenceIds":["e5"]},{"text":"According to art. 7, employers of workers in the categories exempted from the work card are exempt from the work permit. Art. 7 is not among the articles that the repeal note keeps for au pairs, so whether it still applies in Flanders is UNKNOWN. The Flemish Government still named art. 4, § 4, and art. 7, first paragraph, of the Act as legal bases of its amending decree of 28 November 2025. That is an indication that it treats them as applicable; it does not settle the question.","evidenceIds":["e6","e13","e20"]},{"text":"A person authorised to work by operation of law under art. 16 of the decree of 7 December 2018 does not have to apply for an authorisation to work (art. 6 of that decree).","evidenceIds":["e10"]},{"text":"The employer needs no work permit for a third-country national who has an authorisation to work of indefinite duration (art. 5, second paragraph, of the decree of 7 December 2018).","evidenceIds":["e11"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e7"]},{"text":"Justel notes a repeal of the Act from 24 December 2018 except for au pairs, while it still prints the Flemish variant quoted here; how the two relate is UNKNOWN.","evidenceIds":["e7","e13"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018, with art. 6, § 1, IX, of the archived Special Act of 8 August 1980 and the legal bases of the archived amending decree of 28 November 2025. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","The permit and card cases of the decree of 7 December 2018 concern third-country nationals. The Act calls every worker without Belgian nationality a foreign worker (art. 2, 1°), but a third-country national is only someone who is neither a Union citizen nor covered by the Union rules on free movement (art. 2, 4°; passage p-1764289d15457280d71c2d61). This record does not say whether and how Union citizens and others with free movement are exempt; the definitions are in lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb.","The combined procedure for longer employment, and the authorisation to work ('toelating tot arbeid') it uses, are not recorded here.","The title block of the archived consolidation notes that the Act of 9 May 2018, art. 11, repealed this Act from 24 December 2018, except for au pairs. The same consolidation still prints the Flemish variant of art. 4, with an amendment in force from 1 October 2025. The repealing Act was not read, so the effect of the federal repeal on the Flemish variant is UNKNOWN.","The worker's own duty to have a work card, and the joint and provisional work permits (art. 4, §§ 3 and 4), are recorded in lk-bee6f095-281a-404c-abcb-fe60eac26c79.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the employer's prior work permit.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the employer's prior work permit."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-10-01","evidenceIds":["e7","e1","e8"],"note":"The Flemish wording of art. 4, § 1, of the Act of 30 April 1999 on the designated staff is in force from 1 October 2025 (Justel note: Flemish decree of 22 March 2024, art. 3). Art. 2 of the Flemish Government decree of 7 December 2018, on who gets a permit, is archived in a version from the same day; the other quoted parts are older. The duty to have a prior permit is older in other wording. How far the federal repeal of 24 December 2018 reaches this wording in Flanders is unknown for workers other than au pairs, so the date shows when the wording starts, not that this question is settled."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is shown for the Flemish wording. The publisher notes a federal repeal of the Act from 24 December 2018 except for young au pairs; its effect on the Flemish wording is not established. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bee6f095-281a-404c-abcb-fe60eac26c79

- inputSha256: `c70fe0d9d41461f7a8b89a5d6a9030aefa607c669893848f79ec58fe412ea1a9`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-60c5f4f0b756908dd8f273fd (context), foreign-workers-act-1999-recopy-2026-12/p-e4fd9011c2bfd869e0941e3f (cited), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (cited), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (cited), flemish-foreign-workers-government-decree-2018/p-9f25dc26c8931c50cd3bbd39 (context), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context), flemish-foreign-workers-government-decree-2018/p-eb471b099b31d1099b1dc27a (context), flemish-foreign-workers-government-decree-2018/p-6b3554452f87b1d10e6c4af1 (cited), flemish-foreign-workers-government-decree-2018/p-0d6a1fc1c0f9fb65ea2150b6 (context), flemish-foreign-workers-government-decree-2018/p-10cd0a5f2d7de0cc3103f070 (context), flemish-foreign-workers-government-decree-2018/p-646a3be8246e447e1298a380 (cited), flemish-foreign-workers-government-decree-2018/p-96e6aad92c96d0198f0095d5 (context), flemish-foreign-workers-government-decree-2018/p-fbed6e0233fbbd314169feed (cited), flemish-foreign-workers-government-decree-2018/p-737c3dedc4ea309cab12ea52 (context), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), flemish-foreign-workers-government-decree-2018/p-ce90b67ab5c108acbd724089 (context), flemish-foreign-workers-government-decree-2018/p-d66ec4e2bf1ca56eb9c04510 (cited), flemish-foreign-workers-government-decree-2018/p-73c58d9ca0e957402def161f (context), special-act-institutional-reform-1980-08-08/p-34046fd5a0905744b0857258 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (cited), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (context), flemish-foreign-workers-government-decree-2018/p-8e90c180a004a4840f519b10 (context), flemish-foreign-workers-government-decree-2018/p-69318745dae7d7d0fe90343d (cited), flemish-foreign-workers-government-decree-2018/p-a20cb02b2c37fa2dd70b2c9f (context), flemish-foreign-workers-amendment-2025-11-28/p-da85197a53bd279605a18f4c (cited), flemish-foreign-workers-amendment-2025-11-28/p-3a330f3ce496a8f0b1f1cbf7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bee6f095-281a-404c-abcb-fe60eac26c79","kind":"obligation","title":"Foreign Workers Act art. 5 (Flemish variant): a foreign worker needs a prior work card and may work only within its limits; art. 6 lifts this with a joint or provisional work permit, but whether arts. 6 and 7 still apply in Flanders is UNKNOWN","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-71ad866bf10517fd958372bf","quote":"Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :\n1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;\n2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4."},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-f0677303d073b8693cb1a5ef","versionId":"1532207","versionStart":"2025-10-01","quote":"kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"(1)<DVR 2024-03-22/15, art. 4, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"(NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018)"},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"In toepassing van het tweede lid, 3° levert de bevoegde overheid een voorlopige arbeidsvergunning af aan de werkgever."},{"id":"e11","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-646a3be8246e447e1298a380","versionId":"1359058","versionStart":"2019-01-01","quote":"zitten de arbeidsvergunning en de arbeidskaart vervat in de gecombineerde vergunning of in een andere verblijfstitel met het oog op werk voor een periode van meer dan negentig dagen, als de onderdaan van het derde land zijn hoofdverblijfplaats vestigt op het Belgische grondgebied."},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-fbed6e0233fbbd314169feed","versionId":"1359061","versionStart":"2019-01-01","quote":"De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid."},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden."},{"id":"e14","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"die van toepassing blijven tot de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018:"},{"id":"e15","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"met uitzondering van hoofdstuk 8 en artikel 82, die in werking treden op de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018."},{"id":"e16","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d66ec4e2bf1ca56eb9c04510","versionId":"1359192","versionStart":"2019-09-01","quote":"wordt titel III, die bestaat uit artikel 9 tot en met 11, opgeheven."},{"id":"e17","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-752970ddee3515a20a7e4605","quote":"de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen"},{"id":"e18","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-752970ddee3515a20a7e4605","quote":"de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid."},{"id":"e19","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-69318745dae7d7d0fe90343d","versionId":"1499769","versionStart":"2024-05-01","quote":"de perioden die verricht zijn met toepassing van de normen voor de tewerkstelling van buitenlandse werknemers in het kader van de specifieke verblijfssituatie van de betrokken personen."},{"id":"e20","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen"},{"id":"e21","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;"},{"id":"e22","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"3° hij wordt toegelaten als au pair"},{"id":"e23","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-da85197a53bd279605a18f4c","versionId":"1535453","quote":"de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, artikel 4, §1, derde lid, §2, tweede lid, en §4, artikel 7, eerste lid"}],"actor":{"text":"A foreign worker who wants to work in the Flemish Region, other than one whose work card is tied to a specific residence situation (see conditions).","evidenceIds":["e1","e17"]},"action":{"text":"Obtains a work card beforehand from the staff designated by the competent authority, and works only within the limits of that card.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e7","e8","e20","e21","e22"]},{"text":"For work of more than ninety days by a third-country national who takes up main residence in Belgium, the work card is contained in the combined permit or in another residence title for work (art. 3 of the decree of 7 December 2018).","evidenceIds":["e11"]},{"text":"The Act of 9 May 2018, art. 11, repealed the Act from 24 December 2018 except for young au pairs, for whom arts. 4, §§ 1 and 2, 5, 8, 9, 10, 11 and 13 stay applicable (publisher's note). Art. 5 is on that list and has a Flemish variant amended with effect from 1 October 2025. Art. 4, §§ 3 and 4, and arts. 6 and 7, on which the exceptions below rest, are not on it, and the archived consolidation shows no Flemish variant of arts. 6 and 7. How far the federal repeal reaches in Flanders is UNKNOWN from these texts. The Flemish Government still named art. 4, § 4, and art. 7, first paragraph, of the Act as legal bases of its amending decree of 28 November 2025. That is an indication that it treats them as applicable; it does not settle the question.","evidenceIds":["e6","e9","e23"]},{"text":"The regions are competent for the employment of foreign workers except for the norms on the work card issued because of the specific residence situation of the persons concerned, which they apply but do not set (Special Act of 8 August 1980, art. 6, § 1, IX, 3° and 4°). The Flemish decree also treats work under those norms separately (art. 19). The norms are not archived, so what they require of these workers is UNKNOWN from these texts.","evidenceIds":["e17","e18","e19"]}],"exceptions":[{"text":"According to art. 6, no work card is needed where the employer has obtained a joint work permit (art. 4, § 3), which may not exceed three months, or a provisional work permit (art. 4, § 4). Whether art. 6 still applies in Flanders is UNKNOWN (see conditions).","evidenceIds":["e3","e9","e13"]},{"text":"In Flanders a joint work permit can be issued, for applications based on art. 18 of the decree of 7 December 2018, for a group of at least fifteen workers.","evidenceIds":["e4"]},{"text":"According to art. 7, implementing rules can exempt categories of foreign workers from the work card. Whether art. 7 still applies in Flanders is UNKNOWN (see conditions).","evidenceIds":["e5","e9"]},{"text":"A person authorised to work by operation of law under art. 16 of the decree of 7 December 2018 does not have to apply for an authorisation to work (art. 6 of that decree).","evidenceIds":["e12"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e6"]},{"text":"Provisional work permits: art. 85 of the decree of 7 December 2018 let the competent authority issue them to the employer under a transitional rule, for federal provisions that stayed applicable until the implementing cooperation agreement of 6 December 2018 entered into force.","evidenceIds":["e10","e14"]},{"text":"Art. 82 of the decree enters into force on the day the implementing cooperation agreement of 6 December 2018 does (art. 85). The archived Codex dates its version of art. 82 from 1 September 2019. This publisher date indicates that the agreement, and with it the end of the transitional rule for provisional work permits, started that day.","evidenceIds":["e15","e16"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018, with art. 6, § 1, IX, of the archived Special Act of 8 August 1980 and the legal bases of the archived amending decree of 28 November 2025. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","The permit and card cases of the decree of 7 December 2018 concern third-country nationals. The Act calls every worker without Belgian nationality a foreign worker (art. 2, 1°), but a third-country national is only someone who is neither a Union citizen nor covered by the Union rules on free movement (art. 2, 4°; passage p-1764289d15457280d71c2d61). This record does not say whether and how Union citizens and others with free movement are exempt; the definitions are in lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb.","The combined procedure for longer employment and the authorisation to work ('toelating tot arbeid') it uses, and the categories of art. 16 of the decree, are not recorded here. The repealing Act of 9 May 2018 was not read.","The commencement text of the implementing cooperation agreement of 6 December 2018 is not archived. The date of 1 September 2019 rests only on the version dates of the publisher (Codex), so whether provisional work permits are still issued in Flanders stays UNKNOWN.","For a third-country national with an authorisation to work of indefinite duration, art. 5, second paragraph, of the decree of 7 December 2018 lifts only the employer's work permit. Whether the worker then still needs a separate work card is not answered by the texts read.","The employer's duty to have a work permit is recorded in lk-85725166-d918-4cf5-b130-1879661daa97.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the foreign worker's prior work card.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the foreign worker's prior work card."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-10-01","evidenceIds":["e6","e1","e7"],"note":"The Flemish wording of art. 5 of the Act of 30 April 1999 on the designated staff is in force from 1 October 2025 (Justel note: Flemish decree of 22 March 2024, art. 4). Art. 2 of the Flemish Government decree of 7 December 2018, on work cards and the joint permit for at least fifteen workers, is archived in a version from the same day; the other quoted parts are older. The duty to have a work card is older in other wording. The date says nothing about arts. 6 and 7 of the Act, whose application in Flanders stays unknown."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is shown for the Flemish wording. The publisher notes a federal repeal of the Act from 24 December 2018 except for young au pairs; its effect on the Flemish wording is not established. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820

- inputSha256: `945223c90cb45c92f070f73ea179b08566a1e646bb249b52b4652c49cec840ac`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 1.3 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): all road signs used to signal works are retroreflective or self-lit; the alternating red and white stripes of arts. 7.1.1° and 8.1 and of the annexes carry retroreflective material; the dimension and placement rules of the ministerial decree of 11 October 1976 for road signs and additional panels apply","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.3.1. Tous les signaux routiers doivent être soit du type rétro-"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"réfléchissant soit du type à éclairage propre."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"Les bandes alternées de couleur rouge et blanche, prévues aux"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"articles 7.1.1° et 8.1. et aux annexes au présent arrêté, sont munies de"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"produits rétro-réfléchissants."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.3.2. Les dispositions relatives aux dimensions et au placement des"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"signaux routiers et des panneaux additionnels, prévues par l’arrêté"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"ministériel du 11 octobre 1976 fixant les dimensions minimales et les"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"conditions particulières de placement de la signalisation routière, sont"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"Article 1er. Dispositions générales."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e17","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e18","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e19","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Not named in art. 1.3; inferred from art. 1 (general provisions on signalling works): whoever places the signalling of works on the public road.","evidenceIds":["e11","e1"]},"action":{"text":"Use road signs of the retroreflective or self-lit type, fit the red and white stripes of arts. 7.1.1° and 8.1 and of the annexes with retroreflective material, and apply the dimension and placement rules of the ministerial decree of 11 October 1976.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The retroreflection requirement for stripes covers only the alternating red and white stripes referred to in art. 7.1.1° (category 6 work vehicles), art. 8.1 (containers) and the annexes, not every red and white stripe.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Art. 1.3.2 makes applicable the provisions on the dimensions and placement of road signs and additional panels of the ministerial decree of 11 October 1976 fixing the minimum dimensions and the particular placement conditions of road signs; that decree is not archived, so its content is not stated here.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the decree applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e16","e17","e18","e19"]}],"timing":[{"text":"Art. 1 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e12","e13","e14","e15"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The ministerial decree of 11 October 1976 was not read; it is not archived. Art. 7.1.1° and art. 8.1 themselves (stripes on vehicles and containers) are stated in other records, for containers lk-ed05f988-6610-4600-a177-0b3589728e80.","For Flie: equipment records could note, as the company's own entries, that signs and striped panels are retroreflective; Flie should not certify conformity.","LR5 improvement 2026-12-24: split from the compound record lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f (arts. 1.3 and 1.4), which two Opus initial reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1 and f2, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, SCOPE, MAJOR) found joined independently amendable provisions with different triggers and stated the stripe rule for all red-white stripes. This record states art. 1.3 only, limits the stripe rule to the stripes of arts. 7.1.1° and 8.1 and of the annexes and cites the French and Dutch lines that state the requirement; art. 1.4 is in lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f","evidenceIds":["e1"],"note":"Atomic successor: art. 1.3 (retroreflective or self-lit signs, retroreflective stripes, 1976 dimension rules)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e18","e17","e16","e15","e12","e13"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). From that day only the transitional rule for older authorisations is left there. The rule on retroreflective or self-lit signs in art. 1.3 has applied since 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999), then also in the Walloon Region. The ministerial decree of 11 October 1976, to which art. 1.3.2 refers, was not dated. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; the effect of the new traffic codes from 1 June 2027 and later amendments were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-818653db-b888-483b-8bad-a54d6345bd48

- inputSha256: `a2bc76744a061d38dc4018af0bd0bca7e6acd43769755141a4ab591471c2b03b`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (cited), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), gazette-1999-05-21-works-signalling-annexes/p-d845e94398cbbba81845289c (cited), gazette-1999-05-21-works-signalling-annexes/p-6b6687b4bc62b571cdcda0e5 (cited), gazette-1999-05-21-works-signalling-annexes/p-3af17c467258e4f7d8ebfc0f (cited), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-818653db-b888-483b-8bad-a54d6345bd48","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2.1.1 (category 1 works that strongly hinder traffic, on motorways; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): advance signalling from an A31 at least 150 m before the works with guidance beacons at most 5 m apart and D1 signs above them, F79-F85 signs at 1,500 m repeated at 1,000 m and 250 m, a 90 km/h C43 at 1,100 m announced at 300 m and a 70 km/h C43 at 500 m repeated at 150 m, an A51 'file possible' sign between 3,000 and 1,500 m, all signs on both sides; a type II annex 3 device on each closed lane; lateral marking by lit type II beacons at most 30 m apart with a 0.50 m safety zone or by a red and white physical separation; F47 about 50 m beyond the end; temporary lane markings for works lasting more than 7 calendar days that channel traffic","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1. Chantiers gênant fortement la circulation."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"telle qu’au moins une bande, ou la largeur d’une bande de circulation"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1.1. Sur les autoroutes."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"rées à partir du signal A31; elles peuvent être adaptées à la disposition"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"b) Le signal A31 est placé à 150 m au moins du chantier. Si la"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"approximative à laquelle le chantier est établi, doit être mentionnée sur"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Ces balises sont distantes entre elles de 5 m au maximum."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Deux signaux D1 au moins, espacés d’environ 50 m et dont la flèche"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Alternativement au moins une balise sur deux est pourvue d’un"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Le dispositif du type I de l’annexe 3 au présent arrêté peut être placé."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"c) Les signaux du modèle F79 à F85 sont placés à 1.500 m et répétés"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"à 1.000 m et 250 m."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Sur le premier signal, un feu jaune-orange clignotant est installé."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"d) Un signal C43 limitant la vitesse à 90 km/h est placé à 1.100 m; il"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"est annoncé à 300 m par un signal identique complété par un panneau"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Un signal C43 limitant la vitesse à 70 km/h est placé à 500 m, et"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Toutefois, si la disposition des lieux l’exige, un signal C43 limitant la"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"vitesse à 50 km/h sera placé à 150 m."},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"arrêté peut prévoir une limitation de vitesse à 30 km/h après le signal"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"mention « FILE POSSIBLE » est placé entre 3.000 et 1.500 m avant le"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"début du chantier. Le signal A51 est complété par un feu jaune-orange"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"f) Tous les signaux sont placés tant à gauche qu’à droite de la"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"Au début du chantier et sur chaque bande de circulation qui est"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"fermée à la circulation, le dispositif du type II de l’annexe 3 au présent"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"Le signal A31 n’est pas apposé sur le dispositif."},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"- soit par des dispositifs du type II de l’annexe 2 au présent arrêté. Ces"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"dispositifs de balisage sont espacés au maximum de 30 m; ils sont"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"ou jaunâtre et placés à une distance minimale de 0,50 m au moins de la"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"- soit par une séparation physique alternativement de couleur rouge"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"et blanche ou sur laquelle des dispositifs du type III de l’annexe 2 au"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"environ au-delà de la fin du chantier ou après le dernier dispositif de"},{"id":"e35","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier,"},{"id":"e36","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"Si la circulation doit être canalisée lors de chantiers dont la durée est"},{"id":"e37","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"supérieure à 7 jours calendrier, des marques longitudinales sont alors"},{"id":"e38","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e39","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e40","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e41","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e42","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e43","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e44","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e45","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals category 1 works (motorways and other public roads where the maximum authorised speed exceeds 90 km/h) that strongly hinder traffic on a motorway; the text names no responsible person except the contractor for the name panel (art. 2.1.1.4° b).","evidenceIds":["e1","e2","e3","e5","e35"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 2.1.1 and, where art. 2.1.1.5° applies, temporary lane markings.","evidenceIds":["e7","e25","e28","e33","e36"]},"conditions":[{"text":"Strongly hindering works take, at any point, at least one lane or the width of one lane from traffic on the carriageway (art. 2.1).","evidenceIds":["e3","e4"]},{"text":"Advance signalling (art. 2.1.1.1°): where the layout allows, guidance starts at the A31, by type I annex 2 beacons with at least one beacon in two lit by white or yellowish lamps and at least two D1 signs about 50 m apart above the beacons; where the A31 stands further away, the approximate distance to the works is shown on a type I annex 1 additional panel and the guidance starts there. The type I device of annex 3 may be placed, the A31 and D1 being incorporated in it. The first F79-F85 sign and the A51 carry an amber flashing light.","evidenceIds":["e7","e8","e10","e11","e12","e15","e23"]},{"text":"Speed signs (art. 2.1.1.1° d): however, where the layout requires, a 50 km/h C43 is placed at 150 m; the authorisation of art. 1.2.1 may also set a 30 km/h limit after the A31.","evidenceIds":["e19","e20","e21"]},{"text":"Start of the works (art. 2.1.1.2°): the type II device of annex 3 is placed at the start of the works and on each lane closed to traffic; the A31 is not put on that device.","evidenceIds":["e25","e26","e27"]},{"text":"Lateral marking (art. 2.1.1.3°) is made either by type II annex 2 beacons, lit with white or yellowish lamps and placed at least 0.50 m from the work zone to form a safety zone, or by a physical separation coloured alternately red and white or carrying type III annex 2 devices.","evidenceIds":["e28","e29","e30","e31","e32"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph), and its transitional rule (art. 73, second paragraph) excludes category 1 works, so in the Walloon Region this rule no longer applies from that date; the Justel consolidation records the repeal for the Walloon Region. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e42","e43","e44","e45"]}],"timing":[{"text":"Temporary longitudinal markings showing the lanes are applied where traffic must be channelled for works lasting more than 7 calendar days (art. 2.1.1.5°).","evidenceIds":["e36","e37"]},{"text":"Art. 2 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e38","e39","e40","e41"]}],"quantities":[{"text":"Advance signalling distances, approximate, measured from the A31 and adaptable to the layout of the place (art. 2.1.1.1° a): A31 at least 150 m before the works; guidance beacons at most 5 m apart; F79-F85 at 1,500 m, repeated at 1,000 m and 250 m; 90 km/h C43 at 1,100 m, announced at 300 m by an identical sign with a type I annex 1 additional panel; 70 km/h C43 at 500 m, repeated at 150 m; A51 with a 'FILE POSSIBLE' additional panel between 3,000 and 1,500 m before the start of the works; all signs both to the left and to the right of the carriageway.","evidenceIds":["e6","e7","e9","e13","e14","e16","e17","e18","e22","e24"]},{"text":"Lateral type II beacons at most 30 m apart; safety zone at least 0.50 m from the work zone.","evidenceIds":["e29","e30"]},{"text":"F47 and end-of-prohibition signs about 50 m beyond the end of the works or after the last beacon (art. 2.1.1.4° a).","evidenceIds":["e33","e34"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Not stated here: the yellow-on-black name and telephone panel the contractor places about 150 m beyond the works (art. 2.1.1.4° b), held in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5; the classification into categories and into strongly and hardly hindering works, held in lk-f2c2d730-422b-4198-b29c-6b09e32a826c; the art. 6.1.1 relaxations for category 5 daylight works, held in lk-76337821-244e-43b9-8ee9-336b82f17a63; the general rules of art. 1 (retroreflective signs in lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, operation of lighting in lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5). Art. 9.1 lets signs be repeated on the left without prejudice to art. 2.1.1.1° f).","Category 1 works are mostly motorway and high-speed road works, which a small contractor seldom signals itself.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a (art. 2 as a whole), which two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1, ATOMICITY, MAJOR, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR) found joined independently amendable regimes and left out alternatives and conditions. This record states art. 2.1.1 (strongly hindering works on motorways) only, now with the D1 signs and amber lights, the 50 km/h and 30 km/h options, the start device, the physical-separation alternative to lateral beacons, the end signalling and the Walloon repeal without transitional rule for category 1; art. 2.1.2 is in lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, art. 2.2.1 in lk-ab418d53-1a36-4175-a3f1-287e019daa4c and art. 2.2.2 in lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","evidenceIds":["e5"],"note":"Atomic successor: art. 2.1.1 (category 1 works that strongly hinder traffic, on motorways)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e44","e43","e42","e41","e38","e39"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). Its transitional rule leaves out category 1 works, so this rule has no longer applied there since that day. The motorway signalling distances in art. 2.1.1 has applied since 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999), then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021. The Justel copy stops at 11 February 2021; the effect of the new traffic codes from 1 June 2027 and later amendments were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741

- inputSha256: `ed95c92a9501ea189a837c20884764649817fec2405625f97e1075fc11808dab`
- dependencyDigests: `{"lk-818653db-b888-483b-8bad-a54d6345bd48": "a2bc76744a061d38dc4018af0bd0bca7e6acd43769755141a4ab591471c2b03b"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), gazette-1999-05-21-works-signalling-annexes/p-6b6687b4bc62b571cdcda0e5 (context), gazette-1999-05-21-works-signalling-annexes/p-3af17c467258e4f7d8ebfc0f (cited), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (cited), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2.1.2 (category 1 works that strongly hinder traffic, on public roads other than motorways where the maximum speed exceeds 90 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): the motorway advance signalling of art. 2.1.1.1° applies, but F79-F85 signs stand 1,000 to 800 m ahead and are repeated at 250 m, the 90 km/h C43 stands between 750 and 550 m and is announced at 200 m, the 70 km/h C43 between 550 and 350 m, at least 200 m apart and always at least 50 m from the F79-F85 signs; a type II annex 3 device on each closed lane where all traffic is forbidden, or an annex 4 barrier with a C3 'except local traffic' sign with its lower edge at least 1.50 m above the ground and an amber flashing light where local traffic is allowed; lateral and end signalling as on motorways","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1. Chantiers gênant fortement la circulation."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"telle qu’au moins une bande, ou la largeur d’une bande de circulation"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"2.1.2. Sur les autres voies publiques :"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"La signalisation prévue à l’article 2.1.1. 1° pour les autoroutes est"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"a) Les signaux du modèle F79 à F85 sont placés à une distance de"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"1.000 m à 800 m et répétés à 250 m."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"b) Le signal C43 limitant la vitesse à 90 km/h est placé entre 750 m"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"et 550 m; il est annoncé à 200 m par un signal identique complété par"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"Le signal C43 limitant la vitesse à 70 km/h, est placé entre 550 m et"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"geplaatst tussen 550 m en 350 m."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"et à 70 km/h ne peut être inférieure à 200 m."},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"Les signaux C43 sont toujours distants de 50 m au moins des signaux"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"a) Lorsque sur les bandes de circulation ou la partie de la chaussée"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"toute circulation est interdite, le dispositif du type II de l’annexe 3 au"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"Le signal routier A31 n’est pas apposé sur le dispositif."},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"Le dispositif est placé sur chaque bande de circulation qui est fermée"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"b) Lorsque sur la partie de la chaussée qui est fermée à la circulation,"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"la circulation locale est autorisée, un dispositif de l’annexe 4 au présent"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"Au-dessus de la barrière, en son milieu, un signal C3 est apposé,"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"complété par un panneau additionnel « EXCEPTE CIRCULATION"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"de ce signal se trouve au moins à 1,50 m du sol."},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"Un feu jaune-orange clignotant est placé au-dessus de ce signal."},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"La signalisation prévue à l’article 2.1.1. 3° pour les autoroutes est"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"La signalisation prévue à l’article 2.1.1. 4° pour les autoroutes est"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e30","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e31","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e32","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e33","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e34","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals category 1 works that strongly hinder traffic on a public road other than a motorway, that is a road where the maximum authorised speed exceeds 90 km/h; the text names no responsible person.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 2.1.2.","evidenceIds":["e6","e15","e19","e25","e26"]},"conditions":[{"text":"Strongly hindering works take, at any point, at least one lane or the width of one lane from traffic on the carriageway (art. 2.1).","evidenceIds":["e3","e4"]},{"text":"Advance signalling (art. 2.1.2.1°): the signalling of art. 2.1.1.1° for motorways applies (stated in lk-818653db-b888-483b-8bad-a54d6345bd48), save the F79-F85 and C43 distances given in the quantities.","evidenceIds":["e6","e7","e9","e11"]},{"text":"Start of the works (art. 2.1.2.2° a): where all traffic is forbidden on the lanes or part of the carriageway, the type II device of annex 3 is placed on each lane closed to traffic, without the A31 on it.","evidenceIds":["e15","e16","e17","e18"]},{"text":"Start of the works (art. 2.1.2.2° b): where local traffic is allowed on the closed part of the carriageway, an annex 4 device is placed, with in the middle above the barrier a C3 sign completed by a type II annex 1 'EXCEPTE CIRCULATION LOCALE' additional panel and an amber flashing light above that sign.","evidenceIds":["e19","e20","e21","e22","e24"]},{"text":"Lateral and end signalling (arts. 2.1.2.3° and 2.1.2.4°): the signalling of arts. 2.1.1.3° and 2.1.1.4° for motorways applies (stated in lk-818653db-b888-483b-8bad-a54d6345bd48). Art. 2.1.2 does not refer to the temporary lane markings of art. 2.1.1.5°.","evidenceIds":["e25","e26"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph), and its transitional rule (art. 73, second paragraph) excludes category 1 works, so in the Walloon Region this rule no longer applies from that date; the Justel consolidation records the repeal for the Walloon Region. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e31","e32","e33","e34"]}],"timing":[{"text":"Art. 2 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e27","e28","e29","e30"]}],"quantities":[{"text":"F79-F85 signs at a distance of 1,000 m to 800 m, repeated at 250 m; 90 km/h C43 between 750 m and 550 m, announced at 200 m by an identical sign with a type I annex 1 additional panel; 70 km/h C43 between 550 m and 350 m; the 90 and 70 km/h C43 signs at least 200 m apart; C43 signs always at least 50 m from the F79-F85 signs.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Lower edge of the C3 sign above the barrier at least 1.50 m above the ground.","evidenceIds":["e23"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Not stated here: the motorway rules this article applies by reference (lk-818653db-b888-483b-8bad-a54d6345bd48), the name and telephone panel (lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5), the category classification (lk-f2c2d730-422b-4198-b29c-6b09e32a826c) and the art. 6.1.1 relaxations for category 5 daylight works (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a (art. 2 as a whole), which two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1, ATOMICITY, MAJOR, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR) found joined independently amendable regimes. This record states art. 2.1.2 (strongly hindering category 1 works on other public roads) only, with its own distances, the C43 spacing rules, the start devices for closed lanes and for local traffic, and the Walloon repeal without transitional rule for category 1. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","evidenceIds":["e5"],"note":"Atomic successor: art. 2.1.2 (category 1 works that strongly hinder traffic, on other public roads)."},{"type":"DEPENDS_ON","target":"lk-818653db-b888-483b-8bad-a54d6345bd48","evidenceIds":["e6","e25","e26"],"note":"Arts. 2.1.2.1°, 2.1.2.3° and 2.1.2.4° apply the motorway signalling of art. 2.1.1.1°, 3° and 4°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e33","e32","e31","e30","e27","e28"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). Its transitional rule leaves out category 1 works, so this rule has no longer applied there since that day. The signalling distances for other fast roads in art. 2.1.2 has applied since 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999), then also in the Walloon Region. Art. 2.1.1, which it applies by reference, started on the same day. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021. The Justel copy stops at 11 February 2021; the effect of the new traffic codes from 1 June 2027 and later amendments were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe

- inputSha256: `c81a09b1256a3aed041c03bdfe1f75cb10ff210d871c4de8284fe91c9d521d8c`
- dependencyDigests: `{"lk-ab418d53-1a36-4175-a3f1-287e019daa4c": "8eb5057954b8531c15a3ec764257e8bb31eec3008bb9fe363a5c8d3fc6cc917c"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (cited), gazette-1999-05-21-works-signalling-annexes/p-fee49b85d050e6f92a2c3c96 (context), gazette-1999-05-21-works-signalling-annexes/p-145f3aa091593e9553ce16a2 (context), gazette-1999-05-21-works-signalling-annexes/p-f753677747a271babdc0b4ce (cited), gazette-1999-05-21-works-signalling-annexes/p-0746902fc970ffdc8eb241b3 (cited), gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (cited), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2.2.2 (category 1 works that hardly hinder traffic, on public roads other than motorways where the maximum speed exceeds 90 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): the motorway signalling of art. 2.2.1 applies, but the 90 km/h C43 stands at 350 m and is announced at 200 m and the A7 is announced at 700 m; where the works force pedestrians, cyclists and moped riders off the pavement or cycle path onto the carriageway, a corridor at least 1.00 m wide is laid out along the works, separated from other traffic as the lateral beacons and from the works over its whole length by a rigid device or a protective net, adequately lit, and the 0.50 m safety zone is then not required","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2. Chantiers gênant peu la circulation."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"2.2.2. Sur les autres voies publiques."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"La signalisation prévue à l’article 2.2.1.1° pour les autoroutes est"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"a) Le signal C43 limitant la vitesse à 90 km/h est placé à 350 m; il est"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"annoncé à 200 m par un signal identique complété par un panneau"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"b) Le signal A7 est annoncé à 700 m par un signal identique complété"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"placé. Dans ce cas, les signaux C43 et A7 placés à 150 m du chantier et"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"les signaux A31 et D1 sont incorporés dans le dispositif."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"op 150 m voor het werk en de verkeersborden A31 en D1 opgenomen"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"La signalisation prévue à l’article 2.2.1. 2° pour les autoroutes est"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"a) La signalisation prévue à l’article 2.2.1.3° pour les autoroutes est"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"piste cyclable et de circuler sur la chaussée, un couloir d’au moins"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"1,00 m de largeur est aménagé le long du chantier. Dans ce cas, la zone"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"de sécurité prévue à l’article 2.1.1.3° n’est pas obligatoire."},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"est réalisé et éclairé conformément aux dispositions de l’article 2.2.1.3°;"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"conducteurs de cyclomoteurs à deux roues du chantier est réalisé, sur"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"toute la longueur, soit par un dispositif rigide, soit par un filet de"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"protection, et éclairé de manière adéquate."},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"La signalisation prévue à l’article 2.2.1.4° pour les autoroutes est"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e29","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e30","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e31","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e32","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e33","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals category 1 works that hardly hinder traffic on a public road other than a motorway, that is a road where the maximum authorised speed exceeds 90 km/h; the text names no responsible person.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 2.2.2, including the corridor of art. 2.2.2.3° b) where it applies.","evidenceIds":["e7","e14","e15","e16","e25"]},"conditions":[{"text":"Hardly hindering works take, at any point, less than one lane or less than the width of one lane from traffic on the carriageway, or stand outside the carriageway but influence its traffic (art. 2.2).","evidenceIds":["e3","e4","e5"]},{"text":"Advance, start, lateral and end signalling (arts. 2.2.2.1° to 2.2.2.4°): the signalling of arts. 2.2.1.1° to 2.2.1.4° for motorways applies (stated in lk-ab418d53-1a36-4175-a3f1-287e019daa4c), save the C43 and A7 distances given in the quantities and the corridor below.","evidenceIds":["e7","e14","e15","e25"]},{"text":"Where the type I device of annex 3 is placed (art. 2.2.2.1° c), the A31 and D1 signs are incorporated in it; the Dutch text places the C43 and A7 signs at 150 m before the works, while the French text can be read as incorporating them in the device as well.","evidenceIds":["e11","e12","e13"]},{"text":"Corridor (art. 2.2.2.3° b): where the works oblige pedestrians, cyclists and riders of two-wheeled mopeds to leave the pavement or cycle path and use the carriageway, a corridor is laid out along the works; in that case the marking that separates them from other road users is made and lit as in art. 2.2.1.3°, and the marking that separates them from the works is made over the whole length by a rigid device or a protective net and adequately lit.","evidenceIds":["e16","e17","e18","e19","e21","e22","e23","e24"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph), and its transitional rule (art. 73, second paragraph) excludes category 1 works, so in the Walloon Region this rule no longer applies from that date; the Justel consolidation records the repeal for the Walloon Region. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e30","e31","e32","e33"]}],"exceptions":[{"text":"Where the corridor of art. 2.2.2.3° b) is laid out, the safety zone of art. 2.1.1.3° is not compulsory.","evidenceIds":["e19","e20"]}],"timing":[{"text":"Art. 2 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e26","e27","e28","e29"]}],"quantities":[{"text":"90 km/h C43 at 350 m, announced at 200 m by an identical sign with a type I annex 1 additional panel; A7 announced at 700 m by an identical sign with a type I annex 1 additional panel.","evidenceIds":["e8","e9","e10"]},{"text":"Corridor at least 1.00 m wide.","evidenceIds":["e18","e19"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Not stated here: the motorway rules this article applies by reference (lk-ab418d53-1a36-4175-a3f1-287e019daa4c), the name and telephone panel (lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5), the category classification (lk-f2c2d730-422b-4198-b29c-6b09e32a826c) and the art. 6.1.2 relaxations for category 5 daylight works (lk-76337821-244e-43b9-8ee9-336b82f17a63). Art. 2.2.1.3°, to which art. 2.2.2.3° a) refers, itself names no safety zone; the text does not explain the reference to the art. 2.1.1.3° safety zone.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a (art. 2 as a whole), which two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1, ATOMICITY, MAJOR, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR) found joined independently amendable regimes and left out the corridor's separation and lighting conditions. This record states art. 2.2.2 (hardly hindering category 1 works on other public roads) only, with the corridor conditions, the differing French and Dutch wording of art. 2.2.2.1° c) and the Walloon repeal without transitional rule for category 1. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","evidenceIds":["e6"],"note":"Atomic successor: art. 2.2.2 (category 1 works that hardly hinder traffic, on other public roads)."},{"type":"DEPENDS_ON","target":"lk-ab418d53-1a36-4175-a3f1-287e019daa4c","evidenceIds":["e7","e14","e15","e25"],"note":"Arts. 2.2.2.1° to 2.2.2.4° apply the motorway signalling of arts. 2.2.1.1° to 2.2.1.4°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e32","e31","e30","e29","e26","e27"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). Its transitional rule leaves out category 1 works, so this rule has no longer applied there since that day. The signalling and the 1.00 m corridor in art. 2.2.2 has applied since 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999), then also in the Walloon Region. Art. 2.2.1, which it applies by reference, started on the same day. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021. The Justel copy stops at 11 February 2021; the effect of the new traffic codes from 1 June 2027 and later amendments were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ab418d53-1a36-4175-a3f1-287e019daa4c

- inputSha256: `8eb5057954b8531c15a3ec764257e8bb31eec3008bb9fe363a5c8d3fc6cc917c`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (cited), gazette-1999-05-21-works-signalling-annexes/p-fee49b85d050e6f92a2c3c96 (cited), gazette-1999-05-21-works-signalling-annexes/p-145f3aa091593e9553ce16a2 (cited), gazette-1999-05-21-works-signalling-annexes/p-f753677747a271babdc0b4ce (cited), gazette-1999-05-21-works-signalling-annexes/p-0746902fc970ffdc8eb241b3 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab418d53-1a36-4175-a3f1-287e019daa4c","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2.2.1 (category 1 works that hardly hinder traffic, on motorways; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): where the works narrow the carriageway, an A31 at least 150 m before the works with guidance beacons at most 5 m apart, a 90 km/h C43 at 400 m announced at 300 m and repeated at 150 m (or a 70 km/h C43 at 150 m where the layout requires) and an A7 at 150 m announced at 1,000 m; without narrowing, an A31 about 300 m before the works with an additional panel; an annex 4 barrier where the layout does not allow the guidance, and a D1 sign with an amber flashing light above the barrier and at least three amber flashing lights at most 1.00 m apart where part of the works is on the carriageway; lit lateral beacons at most 30 m apart; F47 about 50 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2. Chantiers gênant peu la circulation."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2.1. Sur les autoroutes."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"A. De inrichting van het werk brengt een rijbaanversmalling mee."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"mesurées à partir du signal A31; elles peuvent être adaptées à la"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"b) Le signal A31 est placé à 150 m au moins du chantier. Si la"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"Le guidage est réalisé au moyen des dispositifs du type I de"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"Ces balises sont espacées de 5 m au maximum. Alternativement, au"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"c) Un signal C43 limitant la vitesse à 90 km/h est placé à 400 m; il est"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"annoncé à 300 m par un signal identique complété par un panneau"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"Le signal limitant la vitesse à 90 km/h est répété à 150 m. Toutefois,"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"70 km/h sera placé à 150 m."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"d) Un signal A7 est placé à 150 m, au même endroit que le signal C43"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"Le signal A7 est annoncé à 1.000 m par un signal identique complété"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"placé. Dans ce cas, les signaux A7 et C43 sont incorporés dans ce"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"B. De inrichting van het werk brengt geen rijbaanversmalling mee."},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"Le signal A31 est placé à 300 m environ du début du chantier et"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"a) Si la disposition des lieux ne permet pas d’aménager le guidage"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"rétrécissement de la chaussée, un dispositif de l’annexe 4 au présent"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"b) Si une partie du chantier au moins est aménagée sur la chaussée,"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"au-dessus de la barière; son bord inférieur se trouve au moins à 1,50 m"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal."},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"Sur toute la largeur de la barrière, des feux jaune-orange clignotants"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"de feux ne peut être inférieur à trois."},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"c) Le dispositif visé sous a) peut être remplacé ou complété par le"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"Le balisage latéral est réalisé au moyen des dispositifs du type II de"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"environ au-delà de la fin du chantier ou après le dernier dispositif de"},{"id":"e35","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e36","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e37","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e38","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e39","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e40","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e41","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e42","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals category 1 works (motorways and other public roads where the maximum authorised speed exceeds 90 km/h) that hardly hinder traffic on a motorway; the text names no responsible person except the contractor for the name panel (art. 2.2.1.4° b).","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 2.2.1.","evidenceIds":["e9","e20","e21","e30","e33"]},"conditions":[{"text":"Hardly hindering works take, at any point, less than one lane or less than the width of one lane from traffic on the carriageway, or stand outside the carriageway but influence its traffic (art. 2.2).","evidenceIds":["e3","e4","e5"]},{"text":"Advance signalling where the works narrow the carriageway (art. 2.2.1.1° A): where the layout allows, guidance starts at the A31, by type I annex 2 beacons with at least one beacon in two lit by white or yellowish lamps; the type I device of annex 3 may be placed, the A7 and C43 being incorporated in it.","evidenceIds":["e7","e9","e10","e11","e18"]},{"text":"Advance signalling where the works do not narrow the carriageway (art. 2.2.1.1° B): an A31 completed by a type I annex 1 additional panel about 300 m before the start of the works.","evidenceIds":["e19","e20"]},{"text":"Start of the works (art. 2.2.1.2° a and c): where the layout does not allow the guidance of art. 2.2.1.1° A b), with or without narrowing, an annex 4 device is placed at the start of the works; it may be replaced or completed by the type I device of annex 3.","evidenceIds":["e21","e22","e29"]},{"text":"Start of the works (art. 2.2.1.2° b): where at least part of the works is laid out on the carriageway, a D1 sign with its arrow at about 45° towards the ground is placed above the barrier, with an amber flashing light above that sign, and amber flashing lights are fixed over the whole width of the barrier.","evidenceIds":["e23","e24","e25","e26"]},{"text":"Lateral marking (art. 2.2.1.3°): type II annex 2 beacons lit with white or yellowish lamps; unlike art. 2.1.1.3°, the text names no safety zone and no physical-separation alternative.","evidenceIds":["e30","e31","e32"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph), and its transitional rule (art. 73, second paragraph) excludes category 1 works, so in the Walloon Region this rule no longer applies from that date; the Justel consolidation records the repeal for the Walloon Region. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e39","e40","e41","e42"]}],"exceptions":[{"text":"However, where the layout requires, a 70 km/h C43 is placed at 150 m (art. 2.2.1.1° A c), where the 90 km/h sign is otherwise repeated.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Art. 2 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e35","e36","e37","e38"]}],"quantities":[{"text":"With narrowing, distances approximate, measured from the A31 and adaptable to the layout of the place: A31 at least 150 m before the works; guidance beacons at most 5 m apart; 90 km/h C43 at 400 m, announced at 300 m by an identical sign with a type I annex 1 additional panel and repeated at 150 m; A7 at 150 m at the same place as the C43, announced at 1,000 m by an identical sign with a type I annex 1 additional panel.","evidenceIds":["e8","e9","e11","e12","e13","e14","e16","e17"]},{"text":"D1 above the barrier with its lower edge at least 1.50 m above the ground; amber flashing lights over the barrier at most 1.00 m apart, at least three.","evidenceIds":["e24","e26","e27","e28"]},{"text":"Lateral beacons at most 30 m apart; F47 and end-of-prohibition signs about 50 m beyond the end of the works or after the last beacon (art. 2.2.1.4° a).","evidenceIds":["e31","e33","e34"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Art. 2.2.1.2° a) refers in French to 'l’article 2.2. 1° A. b)' and in Dutch to 'artikel 2.2.1. 1° A. b)'; both are read as the guidance of art. 2.2.1.1° A b). Not stated here: the name and telephone panel about 150 m beyond the works (art. 2.2.1.4° b, lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5), the category classification (lk-f2c2d730-422b-4198-b29c-6b09e32a826c) and the art. 6.1.2 relaxations for category 5 daylight works (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a (art. 2 as a whole), which two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1, ATOMICITY, MAJOR, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR) found joined independently amendable regimes and mixed the narrowing and no-narrowing cases (claude-w25-rev-b f2). This record states art. 2.2.1 (hardly hindering category 1 works on motorways) only, with cases A and B separate, the start barrier conditions and the Walloon repeal without transitional rule for category 1; art. 2.2.2 is in lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","evidenceIds":["e6"],"note":"Atomic successor: art. 2.2.1 (category 1 works that hardly hinder traffic, on motorways)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e41","e40","e39","e38","e35","e36"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). Its transitional rule leaves out category 1 works, so this rule has no longer applied there since that day. The motorway signalling for hardly hindering works in art. 2.2.1 has applied since 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999), then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021. The Justel copy stops at 11 February 2021; the effect of the new traffic codes from 1 June 2027 and later amendments were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5

- inputSha256: `bae5588885747ef27debaf6714b993b18ccaadcd2578f203e2a3533fb99d7bbc`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 1.4 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): where a lighting device is provided, it works from dusk to dawn and whenever one can no longer see distinctly up to about 200 m, and in clear weather makes the signalling visible from at least 150 m; where lighting signals the works or delimits an obstacle, the white or yellowish lamps may be replaced by amber flashing lights, flashing independently, simultaneously or in sequence","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"1.4. Lorsqu’un dispositif d’éclairage est prévu, il fonctionne entre la"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"tombée et le lever du jour ainsi qu’en toute circonstance où il n’est plus"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"possible de voir distinctement jusqu’à une distance d’environ 200 m."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"Par atmosphère limpide, l’éclairage doit rendre la signalisation"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"visible à 150 m au moins."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"Lorsqu’un éclairage est prévu pour signaler le chantier ou délimiter"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"un obstacle, les lampes de couleur blanche ou jaunâtre peuvent être"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"remplacées par des feux jaune-orange clignotants. Les feux peuvent"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"clignoter indépendamment, simultanément ou en cadence."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"Article 1er. Dispositions générales."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e14","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e16","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e17","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e18","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Not named in art. 1.4; inferred from art. 1 (general provisions on signalling works): whoever places the signalling of works on the public road where a lighting device is provided.","evidenceIds":["e10","e1"]},"action":{"text":"Operate the lighting device during the hours and conditions of art. 1.4 so that the signalling is visible from at least 150 m in clear weather.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Art. 1.4 applies only where a lighting device is provided ('Lorsqu’un dispositif d’éclairage est prévu'); it does not itself require a lighting device.","evidenceIds":["e1"]},{"text":"Where lighting is provided to signal the works or to delimit an obstacle, the white or yellowish lamps may be replaced by amber flashing lights, which may flash independently, simultaneously or in sequence (an option, not a duty).","evidenceIds":["e6","e7","e8","e9"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the decree applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e15","e16","e17","e18"]}],"timing":[{"text":"The lighting works between dusk and dawn and in any circumstance where one can no longer see distinctly up to a distance of about 200 m.","evidenceIds":["e1","e2","e3"]},{"text":"Art. 1 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e11","e12","e13","e14"]}],"quantities":[{"text":"In clear weather the lighting makes the signalling visible from at least 150 m.","evidenceIds":["e4","e5"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The about 200 m visibility threshold triggers the operation of the lighting; the 150 m figure is the visibility the lighting must give in clear weather. Art. 6 relaxes the lighting duties for category 5 daylight works (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f (arts. 1.3 and 1.4), which two Opus initial reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1 and f2, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, SCOPE, MAJOR) found joined independently amendable provisions with different triggers. This record states art. 1.4 (operation of lighting where it is provided) only, with the flashing option; art. 1.3 is in lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f","evidenceIds":["e1"],"note":"Atomic successor: art. 1.4 (operation of lighting where it is provided)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e17","e16","e15","e14","e11","e12"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). From that day only the transitional rule for older authorisations is left there. The rule on when lighting works and how far it is visible in art. 1.4 has applied since 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999), then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; the effect of the new traffic codes from 1 June 2027 and later amendments were not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873

- inputSha256: `050e2f777c19362b552168ec89d8b7023d494b0eec5e1028ebf4933b426f864a`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-de8cfa0e5451e499a3567f74 (context), gazette-1999-05-21-works-signalling-annexes/p-3330610e7c3435e8e8bf56fe (cited), gazette-1999-05-21-works-signalling-annexes/p-af27bb28aad58c5b5bf51d65 (cited), gazette-1999-05-21-works-signalling-annexes/p-34ea0f2769bf9db3863bb059 (cited), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (cited), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), road-discs-ministerial-decree-1975-12-01/p-2266bb5c4275ca01eb579023 (context), road-discs-ministerial-decree-1975-12-01/p-69e15485620553d69be40e91 (cited), road-discs-ministerial-decree-1975-12-01/p-531d21ff727fdcd85e6c39b9 (context), road-discs-ministerial-decree-1975-12-01/p-21767441dad9565679464bc7 (context), road-discs-ministerial-decree-1975-12-01/p-89f154081b20a7f9345592f3 (cited), road-discs-ministerial-decree-1975-12-01/p-817e07fc70a34835094cba31 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873","kind":"amendment","title":"Ministerial decree of 7 May 1999 amending the ministerial decree of 1 December 1975 on the characteristics of certain discs, signals and plates, art. 1 (Gazette 21 May 1999, in force on publication): in the heading of art. 2 of the 1975 ministerial decree, 'and the group leaders' becomes ', the group leaders and the site supervisors'; the Justel consolidation of the 1975 decree (text updated to 31 May 2002) shows art. 2 as the article on the disc used to stop traffic, with the amended heading","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"1er décembre 1975 déterminant les caractéristiques de certains"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"la police de la circulation routière, notamment l’article 41.3.2., modifié"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"circulation routière habilite les surveillants de chantiers, tant des"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"aux usagers, de même qu’à arrêter la circulation au moyen d’un disque;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"que l’on doit immédiatement fixer quelles sont les caractéristiques de ce"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"« et les chefs de groupes » sont remplacés par les mots « , les chefs de"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"groupes et les surveillants de chantiers »."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-54296e676f09d4a8ced7b778","quote":"Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au"},{"id":"e12","sourceId":"road-discs-ministerial-decree-1975-12-01","passageId":"p-69e15485620553d69be40e91","quote":"Schijf die door de gemachtigde opzichters, de militairen, de signaalgevers, de wegkapiteins (, de groepsleiders en de werkopzichters) gebruikt wordt om het verkeer stil te leggen."},{"id":"e13","sourceId":"road-discs-ministerial-decree-1975-12-01","passageId":"p-69e15485620553d69be40e91","quote":"<MB 1999-05-07/47, art. 1, 004; Inwerkingtreding : 21-05-1999>"},{"id":"e14","sourceId":"road-discs-ministerial-decree-1975-12-01","passageId":"p-89f154081b20a7f9345592f3","quote":"tekstbijwerking tot 31-05-2002"}],"actor":{"text":"Site supervisors (surveillants de chantiers / werfopzichters) who stop traffic with a disc under Road Code art. 41.3.2; the preamble refers to supervisors of public authorities and of private firms.","evidenceIds":["e3","e4","e5","e9"]},"action":{"text":"Art. 1 replaces, in the heading of art. 2 of the ministerial decree of 1 December 1975, the words 'et les chefs de groupes' / 'en de groepsleiders' by ', les chefs de groupes et les surveillants de chantiers' / ', de groepsleiders en de werfopzichters'. It changes a heading; it puts no text or marking on the disc. The Justel consolidation of the 1975 decree (Dutch text, updated to 31 May 2002) shows the amended heading of art. 2, on the disc used to stop traffic, with the note that the ministerial decree of 7 May 1999, art. 1, is in force from 21 May 1999. According to the preamble, the decree is made because the characteristics of the disc with which site supervisors may stop traffic must be fixed immediately.","evidenceIds":["e1","e2","e7","e8","e9","e10","e12","e13","e14","e6"]},"timing":[{"text":"The ministerial decree enters into force on the day of its publication in the Gazette, 21 May 1999 (art. 2); the Justel consolidation of the 1975 decree records the same date for the amendment of art. 2.","evidenceIds":["e11","e13"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The ministerial decree of 1 December 1975 is archived as a Justel consolidation (road-discs-ministerial-decree-1975-12-01, Dutch text, 'tekstbijwerking tot 31-05-2002'). Its art. 2 is headed as the disc used by authorised supervisors, soldiers, flaggers, road captains, group leaders and site supervisors to stop traffic, with the note MB 1999-05-07/47, art. 1, in force 21 May 1999 (e12, e13); this confirms that art. 2 is the article this decree amends. Justel prints 'werkopzichters' where the Gazette's Dutch text of art. 1 reads 'werfopzichters'; Justel is not an authentic text, and the quotations of art. 1 here are from the Gazette. The second paragraph of art. 2 sets the characteristics of the disc of Road Code arts. 40bis 3 and 41.3.2; they are not stated here. The original Gazette text of the 1975 decree and its annexes (which Justel does not reproduce) are not archived, and any amendment, replacement or regionalisation after the Justel update of 31 May 2002 is unknown.","Preamble (not a condition of art. 1): the recitals state that the royal decree of 7 May 1999 amending the Road Code empowers site supervisors, of public authorities and of private firms, to give directions to road users and to stop traffic with a disc, and that the characteristics of that disc must be fixed immediately to take the necessary safety measures (e4, e5, e6); the decree cites Road Code art. 41.3.2 as amended by the royal decrees of 25 March 1987 and 7 May 1999 (e3).","The royal decree of 7 May 1999 that amends Road Code art. 41 is stated in lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b. The 1975 Road Code is replaced by federal and regional traffic codes from 1 June 2027, per the regulatory register; the effect on the 1975 ministerial decree is not established here.","For Flie: Flie does not state which disc a site supervisor must carry; the company follows the authority's instructions.","LR5 improvement 2026-12-24: split from the compound record lk-4a088aa2-8167-448e-a87e-8b8eeba144f8, which an Opus initial review (claude-w25-rev-a f1 ATOMICITY MAJOR, f2 EVIDENCE MAJOR, f3, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR); a second Opus review (claude-w25-rev-b) passed the joint record with one minor finding. This record states the ministerial decree's art. 1 only and corrects the earlier wording, which said the decree adds site supervisors 'to the heading on the disc': art. 1 amends the heading of art. 2 of the 1975 ministerial decree (claude-w25-rev-a f2). Quotations re-checked against the archived Gazette.","LR5 improvement 2026-12-24: per Opus initial review claude-w25-rev-a f1 (EVIDENCE, MAJOR, package lp-c4f1069141bef8fff65a40f8), the statement that the 1975 ministerial decree is not archived and that art. 2 being the disc article is only inferred was wrong: the Justel consolidation road-discs-ministerial-decree-1975-12-01 is archived, and its art. 2 heading and amendment note were read and quoted (e12 to e14); the title and limitation on the 1975 decree are corrected. Per claude-w25-rev-b f1 (CONDITIONS, MINOR), the preamble recital moved from conditions to the limitations; conditions are now empty.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4a088aa2-8167-448e-a87e-8b8eeba144f8","evidenceIds":["e7"],"note":"Atomic successor: ministerial decree of 7 May 1999, art. 1 (heading of art. 2 of the ministerial decree of 1 December 1975)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-05-21","evidenceIds":["e11","e13"],"note":"Art. 2 of the amending ministerial decree of 7 May 1999 brings it into force on the day of its publication, 21 May 1999; the Justel note on art. 2 of the ministerial decree of 1 December 1975 gives the same day for the amended heading. The date concerns the heading only. The characteristics of the disc in the second paragraph of art. 2 are not stated here and have their own dates."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text of the 1975 ministerial decree, which stops at 31 May 2002. The 1975 Road Code that it implements is repealed from 1 June 2027; the effect on this decree is not established."},"verifiedOn":"2026-12-25"}}
```

## lk-0aea768d-b5f3-4559-9aa1-b51c428b0690

- inputSha256: `529b6ee9db77ca60b76be7a6d7f102daf96a3c2ca2abba127ff8f9c79b551482`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0aea768d-b5f3-4559-9aa1-b51c428b0690","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A5 (changes to a building's envelope): placing a grille or a railing not visible from the public domain; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"La pose d’un grillage ou d’un garde-corps non\n5 x x\nvisible depuis le domaine public"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: placing a grille or a railing not visible from the public domain.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A5 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A5 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A5 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e11","e12","e14"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row A5, on grilles and railings, is not one of them. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7

- inputSha256: `530f941f5b43a91e194e679d77109ff4bd1fc9d1bffa6f60d9103ab43be7d561`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-be9947e85f7975f67386e3c6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A7 (changes to a building's envelope): placing or replacing doors or window frames, in an elevation or in the roof, by doors or frames aimed at reaching the energy standards in force; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"Le placement ou le remplacement de portes ou\nde châssis, en élévation ou en toiture, par des\n7 x x\nportes ou des châssis visant à atteindre les"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-91b4a0bc1bed49261ff0ed39","quote":"normes énergétiques en vigueur."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: placing or replacing doors or window frames, in an elevation or in the roof, by doors or frames aimed at reaching the energy standards in force.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A7 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Row A7 is worded around reaching the energy standards in force; door or frame works with another purpose are not addressed by this row.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A7 only, with its conditions and column marks. It also takes over row A7 of the duplicate record lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (claude-w25-rev-a f1, GRAPH, MAJOR), now MERGED. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A7 of the nomenclature."},{"type":"MERGED_FROM","target":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5","evidenceIds":["e3"],"note":"lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 stated rows A1, A3 and A7 with the same passages; its row A7 content is merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row A7, on doors and window frames, is not one of them. The energy standards to which the row refers have their own dates. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1f7ef859-1267-44f7-93d7-242f883fe524

- inputSha256: `0b0dfd5b9948b6d9f0acb38923fa0ff47b0247eec995732b70575664e33f0e0b`
- dependencyDigests: `{"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d": "d3c599c22a7c0620ef7a2634d7bcaec8539b56059c7e24c5b512d0ab9806303b"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-fc157d6d13819177d3ef8f2d (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-9f00fc74e5de31cc985321be (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-476a163eb66cd3573d4934f2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f7ef859-1267-44f7-93d7-242f883fe524","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A12 (changes to a building's envelope): placing or replacing chimneys, flues, gutters, downpipes or exhaust systems of point A11 that do not meet its conditions; the row is marked of limited impact (not exempt from a planning permit) and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-9f00fc74e5de31cc985321be","quote":"Le placement ou le remplacement des éléments\n12 visés au point 11 qui ne remplissent pas les x x\nconditions."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° de l’avis préalable obligatoire du fonctionnaire délégué visé"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"The acts and works of the row are marked of limited impact within arts. D.IV.16 and D.IV.48 (they are not marked exempt from a planning permit) and as not requiring the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: placing or replacing the elements of point 11 of heading A that do not meet its conditions.","evidenceIds":["e3"]},{"text":"Art. R.IV.1-1 adds that, in accordance with the decree part of the Code, limited-impact acts and works remain subject to the binding prior opinion of the delegated official of art. D.IV.17, to the delegated official's mandatory prior opinion under art. D.IV.16, para. 1, 2° if the application involves a deviation, or under art. D.IV.16, para. 1, 3° if it involves one or more deviations from the land-use map or the regional planning guide, and to the delegated official's optional prior opinion if the municipal college asks for it.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 3 (printed page 66) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 3 (printed page 66) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A12 stand under the columns 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages, and a comparison of rows A9 to A13 with the Gazette table as page images (pp. 45483 to 45486), which showed the same marks.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. D.IV.16, para. 1, 3° of the CoDT decree part (archived consolidation, walloon-planning-code-codt-2016-fr) speaks of a permit application concerning acts and works of limited impact set by the Government, on which the municipal college decides without the delegated official's prior opinion if the application involves no deviation from the land-use map or the regional planning guide; art. D.IV.48 was not read for this record.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A12 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A12 of the nomenclature."},{"type":"DEPENDS_ON","target":"lk-a7ea66da-3dc6-49fa-91ad-924e81639b5d","evidenceIds":["e3"],"note":"The row covers the elements of point 11 that do not meet its conditions, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row A12, on chimneys, flues and gutters outside the conditions of row A11, is not one of them. Row A11, to which it refers, started on the same day. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b

- inputSha256: `4987a201f005aba5cdbbd0620497f2458c95b712f3f3e7c20c88d5b1ccead5e4`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A2 (changes to a building's envelope): creating green façades not visible from the road, or green roofs, on an existing construction or installation; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-779beb3e49d0bec86bfec4ae","quote":"La réalisation de façade(s) végétale(s) non\nvisible(s) depuis la voirie ou de toiture(s)\n2 x x"},{"id":"e4","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"végétale(s) sur une construction ou une\ninstallation existante."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e5","e6","e2","e3"]},"conditions":[{"text":"Act: creating green façade(s) not visible from the road, or green roof(s), on an existing construction or installation.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. The passage speaks of the permit exemption only; it does not say whether the row's architect mark still applies to such works.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A2 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. R.IV.1-1 also says that acts and works exempt from a permit remain subject to the Walloon energy performance of buildings decree of 28 November 2013 and its implementing decrees: see lk-148a1311-5c8a-4a7a-8354-1384b5675788. The heritage non-exemption is also recorded in lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A2 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A2 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row A2, on green façades and green roofs, is not one of them. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-38d87488-c302-4510-a53b-ead92d96fd46

- inputSha256: `8282fa696fc806660d6f3ca9f6edf00551f1918ad8a403ca2d446c2561c01b93`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-572f29ada8a44137465a8fec (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38d87488-c302-4510-a53b-ead92d96fd46","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row W2 (acts and works on the public domain of roads, railways and watercourses): placing, renewing, moving or removing accessory elements such as radars, parapets, safety barriers and safety kerbs, except retaining walls and noise barriers; the row is marked exempt from a planning permit and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-00a06159517ec6b08d0fb67b","quote":"La pose, le renouvellement, le déplacement ou\nl'enlèvement des éléments accessoires tels que\n2 les radars, parapets, les glissières et bordures de x x\nsécurité, à l'exception des murs de soutènement\net des écrans anti-bruits."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° sont exonérés du permis d’urbanisme ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit\npatrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on the public domain in the Walloon Region (road authorities, network operators and their contractors); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"Within the row's conditions, the acts and works are exempt from a planning permit and do not require the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: placing, renewing, moving or removing accessory elements such as radars, parapets, safety barriers and safety kerbs, except retaining walls and noise barriers.","evidenceIds":["e3"]}],"exceptions":[{"text":"Art. R.IV.1-1 says that acts and works are not exempt from a planning permit when they change the envelope of a building, construction or installation (or extend, destroy or demolish it) located in a protection zone within art. D.3, 45° of the Walloon Heritage Code, or of a property marked ('pastillé') in the regional heritage inventory, or when they modify, destroy, demolish or move an immovable property of the small popular heritage that receives or has received the Region's financial support. Whether a given public-domain or network work falls within these cases is not settled by the passages read; the passage speaks of the permit exemption only, not of the architect mark.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e11","e12"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e13","e14","e15"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 30 (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 30 of the archived Wallex PDF, read on 2026-12-24, the two marks of row W2 stand under the columns 'Sont exonérés du permis d’urbanisme' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","A permit exemption does not replace the road manager's or municipality's authorisations for occupying and signalling the public road, nor the Walloon public-road rules (`walloon-public-road-code-decree-2025-fr`, not read here).","For Flie: documentation for a contractor's work order on Walloon public roads; Flie does not decide whether a permit is needed and builds no block on it.","LR5 improvement 2026-12-24: split from lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06, which stated rows W1 to W4 of nomenclature heading W, importing the W3 limits into W4 in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row W2 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06","evidenceIds":["e3"],"note":"Atomic successor: row W2 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e11","e12","e14"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row W2, on accessory road, rail and waterway elements, is not one of them. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e

- inputSha256: `3b23af39126cb81bb402b72f1e5ef9ad0708f1e861667ef237cef43205c2de3d`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-65b4ac53be4e0e79f8f90ba6 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-882ec6125af9a2c4395546ad (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-577bbbcbbeeae35e35dc8b44 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-779beb3e49d0bec86bfec4ae (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-c870f64c1ded152367b31dc9 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-91b4a0bc1bed49261ff0ed39 (context), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e","kind":"exception","title":"Walloon CoDT art. R.IV.1-1, nomenclature row A6 (changes to a building's envelope): applying paint or render to an existing construction, or sandblasting or repointing it, in a way that changes its architectural aspect; the row is marked of limited impact (not exempt from a planning permit) and not requiring an architect","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"La nomenclature qui suit détermine les actes, travaux et installations qui :"},{"id":"e2","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-882ec6125af9a2c4395546ad","quote":"Ne requièrent pas\nSont d’ impact\nSont exonérés du\nl’ intervention\nd’ urbanisme\nun architecte\nobligatoire d’\npermis\nlimité"},{"id":"e3","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-c870f64c1ded152367b31dc9","quote":"La pose d’une peinture ou d’un enduit sur une\nconstruction existante ou le sablage ou le\n6 x x\nrejointoyage d’une construction existante qui\nmodifie son aspect architectural."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° ne requièrent pas l’intervention obligatoire d’un architecte."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"2° de l’avis préalable obligatoire du fonctionnaire délégué visé"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal."},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-577bbbcbbeeae35e35dc8b44","quote":"CoDT – version applicable à partir du 1er mai 2025 (v.41.2)"},{"id":"e14","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e15","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e16","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)"}],"actor":{"text":"Anyone carrying out the row's works on a building in the Walloon Region (owner, applicant or contractor); the nomenclature is set by the Walloon government in art. R.IV.1-1.","evidenceIds":["e3","e1"]},"action":{"text":"The acts and works of the row are marked of limited impact within arts. D.IV.16 and D.IV.48 (they are not marked exempt from a planning permit) and as not requiring the compulsory intervention of an architect.","evidenceIds":["e1","e4","e5","e2","e3"]},"conditions":[{"text":"Act: applying paint or render to an existing construction, or sandblasting or repointing an existing construction, which changes its architectural aspect.","evidenceIds":["e3"]},{"text":"Art. R.IV.1-1 adds that, in accordance with the decree part of the Code, limited-impact acts and works remain subject to the binding prior opinion of the delegated official of art. D.IV.17, to the delegated official's mandatory prior opinion under art. D.IV.16, para. 1, 2° if the application involves a deviation, or under art. D.IV.16, para. 1, 3° if it involves one or more deviations from the land-use map or the regional planning guide, and to the delegated official's optional prior opinion if the municipal college asks for it.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"The decree of 10 April 2025 replacing art. R.IV.1-1 entered into force on 1 May 2025; the archived Wallex table is the version applicable from that date.","evidenceIds":["e12","e13"]},{"text":"The archived Justel consolidation of the CoDT regulatory part, updated to 12 October 2026, shows art. R.IV.1-1 as replaced by the decree of 10 April 2025 (in force 1 May 2025) and refers to the Gazette of 29 April 2025 for the table, which it does not reproduce.","evidenceIds":["e14","e15","e16"]}],"limitations":["Source of the row: the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025'), because the French nomenclature table does not extract as text from the archived Official Gazette of 29 April 2025 (decree of 10 April 2025, art. 1); the authentic Gazette table was not compared row by row for this record. The opening paragraphs of art. R.IV.1-1 are quoted from the Gazette. The row is on PDF page 2 (printed page 65) (Wallex PDF).","The column marks do not survive plain text extraction (the quotes keep the 'x' marks but not their position). In a layout extraction (pdftotext -layout) of PDF page 2 (printed page 65) of the archived Wallex PDF, read on 2026-12-24, the two marks of row A6 stand under the columns 'Sont d’impact limité' and 'Ne requièrent pas l’intervention obligatoire d’un architecte'; this is a reading of the rendered table, not a quotation. The record split from also records a check by Fable on 10 December 2026 of the columns from the PDF's word coordinates and rendered pages.","Currency: the archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows art. R.IV.1-1 with one amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and does not reproduce the table ('Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482'). Amendments after 12 October 2026 and force on 24 December 2026 were not verified; the consolidations are not the authentic text. The German-speaking Community has its own version of art. R.IV.1-1, not covered.","Art. D.IV.16, para. 1, 3° of the CoDT decree part (archived consolidation, walloon-planning-code-codt-2016-fr) speaks of a permit application concerning acts and works of limited impact set by the Government, on which the municipal college decides without the delegated official's prior opinion if the application involves no deviation from the land-use map or the regional planning guide; art. D.IV.48 was not read for this record.","Art. R.IV.1-2 adds further acts that need no architect (lk-e03f1d26-d2d1-4660-a107-abad6710afed). Terms such as 'même aspect extérieur', 'non visible depuis la voirie' or 'mêmes matériaux' are not defined in the passages read; whether a job meets them is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which row of the nomenclature) as office data; no rule, block or warning is built on this proposition.","LR5 improvement 2026-12-24: split from lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5, which stated all thirteen rows of nomenclature heading A with both their permit and architect columns in one record (ATOMICITY/CONDITIONS, MAJOR, gpt62-lr7c-20261220-1724-6f9c f1); this record states row A6 only, with its conditions and column marks. Quotations re-read against the archived texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5","evidenceIds":["e3"],"note":"Atomic successor: row A6 of the nomenclature."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12","e13","e15"],"note":"Art. 7, first paragraph, of the Walloon Government decree of 10 April 2025, which replaced art. R.IV.1-1 of the CoDT, brings it into force on 1 May 2025. Only rows U1, V1 and V2 start later (1 July 2025); row A6, on paint, render, sandblasting and repointing, is not one of them. An earlier nomenclature applied before; it was not compared. The effect on applications already filed is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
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

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5, lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
artikel 60.2.;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que le présent arrêté est une des mesures essentielles Overwegende dat dit besluit één van de essentiële maatregelen is
arrêtées par le Ministre des Transports et le Secrétaire d’Etat à la waartoe de Minister van Vervoer en de Staatssecretaris voor Veiligheid
Sécurité dans le cadre du programme d’urgence visant à accroı̂tre la hebben besloten in het kader van het urgentieprogramma om de
sécurité du transport par route; que de nombreux accidents, dont veiligheid van het wegvervoer te verhogen; dat heel wat ongevallen,
certains graves et mortels, sont survenus à hauteur de chantiers sur la waarvan sommige ernstig en met dodelijke afloop, gebeurd zijn ter
voie publique et qu’il convient de renforcer la signalisation minimale hoogte van werken op de openbare weg en dat het bijgevolg
desdits chantiers; qu’il convient en outre de mieux prendre en compte noodzakelijk is de minimale signalisatie van deze werken te verbeteren;
la sécurité des usagers faibles; que ces mesures doivent être prises sans dat bovendien beter rekening moet gehouden worden met de veilig-
délai, heid van de zwakke weggebruikers; dat deze maatregelen zonder
verwijl moeten uitgevaardigd worden,
Arrêtent : Besluiten :
CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken
```

### gazette-1999-05-21-works-signalling-annexes p-70e757faf10642c9b880ccfb (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Article 1er. Dispositions générales. Artikel 1. Algemene bepalingen.
1.1. La signalisation des chantiers doit être assurée avec le plus grand 1.1. De signalisatie van de werken moet aangebracht worden met de
soin et maintenue, pendant toute la durée des travaux dans un état de meeste zorg en moet tijdens de volledige duur van de werken zuiver en
propreté tel qu’elle reste identifiable par les usagers. instandgehouden worden zodanig dat zij voor de weggebruikers
identificeerbaar blijft.
1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation 1.2.1. Ter verzekering van de veiligheid van het verkeer mag de
prévue à l’article 78.1.1. du règlement général sur la police de la toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de
circulation routière peut, outre les mesures imposées par le présent politie van het wegverkeer, naast de door dit besluit opgelegde
arrêté, prévoir une signalisation routière complémentaire. maatregelen, aanvullende verkeerstekens voorzien.
L’autorisation doit se trouver sur le chantier, et doit être présentée à De toelating moet zich op het werk bevinden en vertoond worden op
toute réquisition de l’autorité compétente. elk verzoek van de bevoegde overheid.
1.2.2. Les travaux ne peuvent commencer que si la signalisation a été 1.2.2. Het werk mag slechts beginnen wanneer de signalisatie
placée. aangebracht is.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17809
1.3.1. Tous les signaux routiers doivent être soit du type rétro- 1.3.1. Al de verkeersborden moeten van het retroflecterend type of
réfléchissant soit du type à éclairage propre. van het type met eigen verlichting zijn.
Les bandes alternées de couleur rouge et blanche, prévues aux De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1°
articles 7.1.1° et 8.1. et aux annexes au présent arrêté, sont munies de en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
produits rétro-réfléchissants.
1.3.2. Les dispositions relatives aux dimensions et au placement des 1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van
```

### gazette-1999-05-21-works-signalling-annexes p-74e9eca71d87a283a22c3ade (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
signaux routiers et des panneaux additionnels, prévues par l’arrêté de verkeerstekens en van de onderborden, voorzien in het ministerieel
ministériel du 11 octobre 1976 fixant les dimensions minimales et les besluit van 11 oktober 1976, waarbij de minimumafmetingen en de
conditions particulières de placement de la signalisation routière, sont bijzondere plaatsingsvoorwaarden van de verkeerstekens worden
applicables. bepaald, zijn van toepassing.
1.4. Lorsqu’un dispositif d’éclairage est prévu, il fonctionne entre la 1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het
tombée et le lever du jour ainsi qu’en toute circonstance où il n’est plus vallen van de avond en het aanbreken van de dag en in alle
possible de voir distinctement jusqu’à une distance d’environ 200 m. omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot
op een afstand van ongeveer 200 m.
Par atmosphère limpide, l’éclairage doit rendre la signalisation Bij helder weer moet de verlichting de signalisatie zichtbaar maken
visible à 150 m au moins. op ten minste 150 m.
Lorsqu’un éclairage est prévu pour signaler le chantier ou délimiter Wanneer een verlichting is voorzien om het werk of om een hindernis
un obstacle, les lampes de couleur blanche ou jaunâtre peuvent être te signaleren of af te bakenen, mogen de witte of geelachtige lampen
remplacées par des feux jaune-orange clignotants. Les feux peuvent vervangen worden door oranjegele knipperlichten. De lichten mogen
clignoter indépendamment, simultanément ou en cadence. onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. La signalisation routière est, conformément aux dispositions de 1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van
l’article 78.1.2. du règlement général sur la police de la circulation artikel 78.1.2. van het algemeen reglement op de politie van het
routière, enlevée dès que les travaux sont terminés. Il en est de même wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt
du matériel de signalisation et des panneaux indiquant en jaune sur eveneens voor het signalisatiemateriaal en voor de borden waarop in
fond noir, le nom du responsable de la signalisation et son numéro de het geel, op een zwarte achtergrond, de naam staat van de verantwoor-
téléphone. delijke voor de signalisatie en diens telefoonnummer.
```

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
1.5.2. En dehors des heures de travail, notamment le soir ainsi que 1.5.2. Buiten de werkuren, ondermeer ’s avonds evenals gedurende
pendant les week-ends et chaque fois que les travaux sont interrompus de weekends en telkens als het werk voor een bepaalde tijd onderbro-
pour une période déterminée, les signaux qui ne sont plus nécessaires ken wordt, worden de verkeersborden die er alsdan niet meer nodig
sont masqués efficacement ou enlevés. zijn, afdoende bedekt of weggenomen.
1.6. Si une barrière est placée au début du chantier, elle occupe une 1.6. Indien aan het begin van het werk een hek geplaatst wordt,
largeur au moins égale à celle qui est nécessaire pour exécuter les beslaat het een breedte die minstens gelijk is aan deze welke nodig is
travaux en toute sécurité. om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Si l’emplacement du chantier entraı̂ne une déviation de la 1.7. Wanneer de inplanting van een werk een omlegging van het
circulation, un itinéraire complet de cette déviation est signalé. verkeer meebrengt, wordt een volledige reisweg van deze omlegging
gesignaleerd.
Si le début de la déviation ne coı̈ncide pas avec celui du chantier, la Indien het begin van de omlegging niet samenvalt met dat van het
signalisation doit être placée à l’endroit où cette déviation débute. werk, moet de signalisatie geplaatst worden op de plaats waar deze
omlegging aanvangt.
1.8. Sauf dans des cas exceptionnels, les signaux C43 ne peuvent 1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden
indiquer des limitations de vitesse autres que celles prévues par le C43 geen andere snelheidsbeperkingen aanduiden dan die welke door
présent arrêté. dit besluit voorzien zijn.
1.9. En principe, la signalisation à distance n’est placée que sur la voie 1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht
publique où les travaux sont effectués. op de openbare weg waar het werk uitgevoerd wordt.
Elle peut également être placée sur d’autres voies publiques quand la Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op
disposition des lieux le justifie. andere openbare wegen aangebracht worden.
```

### gazette-1999-05-21-works-signalling-annexes p-8f01a8b093aaf17488b7d8b8 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 12. S’agissant des autorisations délivrées conformément à l’arti- Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het
cle 78.1.1. de l’arrêté royal du 1er décembre 1975 portant règlement koninklijk besluit van 1 december 1975 houdende algemeen reglement
général sur la police de la circulation routière, avant la mise en vigueur op de politie van het wegverkeer, afgegeven v——r de datum van de
du présent arrêté, la signalisation des chantiers à l’exception des inwerkingtreding van dit besluit, mag de signalisatie voor de werken
chantiers de 1ère catégorie, peut être placée comme prévu dans l’arrêté geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart
ministériel du 25 mars 1977 relatif à la signalisation des chantiers et des 1977 betreffende het signaleren van werken en verkeersbelemmeringen
obstacles sur la voie publique. op de openbare weg, met uitzondering voor de werken van de 1ste
categorie.
CHAPITRE V. — Mise en vigueur HOOFDSTUK V. — Inwerkingtreding
```

### gazette-1999-05-21-works-signalling-annexes p-95eacb4181f3c5b0b762b9b6 (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 13. Le présent arrêté entre en vigueur le premier jour du Art. 13. Dit besluit treedt in werking de eerste dag van de tweede
deuxième mois qui suit sa publication au Moniteur belge, à l’exception maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad,
des articles 3 à 7 compris, qui entrent en vigueur le premier jour du met uitzondering van de artikelen 3 tot en met 7, die in werking treden
cinquième mois qui suit sa publication au Moniteur belge. de eerste dag van de vijfde maand na die waarin zij zijn bekendge-
maakt in het Belgisch Staatsblad.
Bruxelles, le 7 mai 1999. Brussel, 7 mei 1999.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17823
ANNEXE 1 BIJLAGE 1
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
```

### gazette-1999-05-21-works-signalling-annexes p-1ce1bf5a282d87e020e7b698 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
J. PEETERS J. PEETERS
17824 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 2 BIJLAGE 2
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17825
Pour la signalisation d’un même chantier, le balisage qui est placé à Voor de signalisatie van eenzelfde werk moeten de bakens die rechts
droite ou à gauche du conducteur, doit être du même type. of links van de bestuurder worden geplaatst van hetzelfde type zijn.
17826 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17827
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
17828 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 3 BIJLAGE 3
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### gazette-1999-05-21-works-signalling-annexes p-110b1d121225e73ac5693b8f (context by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
distance d’environ 200 m; mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- à la 6ème catégorie, les chantiers mobiles qui gênent momentané- - tot de 6e categorie, de mobiele werken die vanwege hun relatief lage
ment la circulation à cause de leur vitesse de déplacement faible ou verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het
d’arrêts fréquents, dus à l’exécution de travaux. uitvoeren van werken slechts kortstondig het verkeer hinderen.
17810 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-1890f7854f91c6503fef282d (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
Art. 2. Chantiers de 1ère catégorie. Art. 2. Werken van 1e categorie.
2.1. Chantiers gênant fortement la circulation. 2.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers, qui à un endroit quelconque, ont une largeur Het betreft werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande, ou la largeur d’une bande de circulation minste één rijstrook of de breedte van één rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
2.1.1. Sur les autoroutes. 2.1.1. Op de autosnelwegen.
2.1.1.1° Signalisation à distance : 2.1.1.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du signal A31; elles peuvent être adaptées à la disposition vanaf het verkeersbord A31; zij mogen aangepast worden aan de
des lieux. plaatsgesteldheid.
b) Le signal A31 est placé à 150 m au moins du chantier. Si la b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het
disposition des lieux le permet, un guidage est aménagé à partir de ce werk. Indien de plaatsgesteldheid het toelaat, wordt een geleiding
signal. vanaf dit verkeersbord uitgezet.
Si le signal A31 est placé à un endroit plus éloigné, la distance Indien het verkeersbord A31 geplaatst wordt op een plaats die verder
approximative à laquelle le chantier est établi, doit être mentionnée sur af ligt, moet de afstand waarop het werk opgesteld is, bij benadering
un panneau additionnel du type I de l’annexe 1 au présent arrêté. vermeld worden op een onderbord van het type I van bijlage 1 bij dit
besluit.
Dans ce cas, le guidage commence également à cet endroit. In dit geval begint de geleiding eveneens op deze plaats.
Le guidage est réalisé par les dispositifs du type I de l’annexe 2 au De geleiding wordt aangebracht door de middelen van type I van
présent arrêté. bijlage 2 bij dit besluit.
```

### gazette-1999-05-21-works-signalling-annexes p-de5c16a312d907ecb21857f5 (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
Ces balises sont distantes entre elles de 5 m au maximum. Deze bakens zijn ten hoogste 5 m van elkaar verwijderd.
Deux signaux D1 au moins, espacés d’environ 50 m et dont la flèche Er worden ten minste twee verkeersborden D1, waarvan de pijl
est inclinée vers le sol sous un angle d’environ 45°, sont placés onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst
au-dessus des balises. boven de bakens, op ongeveer 50 m van elkaar.
Alternativement au moins une balise sur deux est pourvue d’un Afwisselend wordt minstens één baken op twee voorzien van een
éclairage réalisé au moyen de lampes de couleur blanche ou jaunâtre. verlichting met witte of geelachtige lampen.
Le dispositif du type I de l’annexe 3 au présent arrêté peut être placé. De inrichting van type I van bijlage 3 bij dit besluit mag worden
Dans ce cas, les signaux A31 et D1 sont incorporés dans ce dispositif. geplaatst. In dit geval, worden de verkeersborden A31 en D1 opgeno-
men in de inrichting.
c) Les signaux du modèle F79 à F85 sont placés à 1.500 m et répétés c) De verkeersborden van het model F79 tot F85 worden geplaatst op
à 1.000 m et 250 m. 1.500 m en herhaald op 1.000 m en op 250 m.
Sur le premier signal, un feu jaune-orange clignotant est installé. Op het eerste verkeersbord wordt een oranjegeel knipperlicht
aangebracht.
d) Un signal C43 limitant la vitesse à 90 km/h est placé à 1.100 m; il d) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt
est annoncé à 300 m par un signal identique complété par un panneau geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een
additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
Un signal C43 limitant la vitesse à 70 km/h est placé à 500 m, et Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt
répété à 150 m. geplaatst op 500 m en herhaald op 150 m.
Toutefois, si la disposition des lieux l’exige, un signal C43 limitant la Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een
```

### road-works-signalling-ministerial-decree-1999 p-e4a64397e1703f69fb0c56e1 (context by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
Artikel 1. Algemene bepalingen.
1.1. De signalisatie van de werken moet aangebracht worden met de meeste zorg en moet tijdens de volledige duur van de werken zuiver en instandgehouden worden zodanig dat zij voor de weggebruikers identificeerbaar blijft.
1.2.1. Ter verzekering van de veiligheid van het verkeer mag de toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de politie van het wegverkeer, naast de door dit besluit opgelegde maatregelen, aanvullende verkeerstekens voorzien.
De toelating moet zich op het werk bevinden en vertoond worden op elk verzoek van de bevoegde overheid.
1.2.2. Het werk mag slechts beginnen wanneer de signalisatie aangebracht is.
1.3.1. Al de verkeersborden moeten van het retroflecterend type of van het type met eigen verlichting zijn.
De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1° en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van de verkeerstekens en van de onderborden, voorzien in het ministerieel besluit van 11 oktober 1976, waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald, zijn van toepassing.
1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m.
Bij helder weer moet de verlichting de signalisatie zichtbaar maken op ten minste 150 m.
Wanneer een verlichting is voorzien om het werk of om een hindernis te signaleren of af te bakenen, mogen de witte of geelachtige lampen vervangen worden door oranjegele knipperlichten. De lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van artikel 78.1.2. van het algemeen reglement op de politie van het wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt eveneens voor het signalisatiemateriaal en voor de borden waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
1.5.2. Buiten de werkuren, ondermeer 's avonds evenals gedurende de weekends en telkens als het werk voor een bepaalde tijd onderbroken wordt, worden de verkeersborden die er alsdan niet meer nodig zijn, afdoende bedekt of weggenomen.
1.6. Indien aan het begin van het werk een hek geplaatst wordt, beslaat het een breedte die minstens gelijk is aan deze welke nodig is om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Wanneer de inplanting van een werk een omlegging van het verkeer meebrengt, wordt een volledige reisweg van deze omlegging gesignaleerd.
Indien het begin van de omlegging niet samenvalt met dat van het werk, moet de signalisatie geplaatst worden op de plaats waar deze omlegging aanvangt.
1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden C43 geen andere snelheidsbeperkingen aanduiden dan die welke door dit besluit voorzien zijn.
1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht op de openbare weg waar het werk uitgevoerd wordt.
Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op andere openbare wegen aangebracht worden.
1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op een voertuig bevestigd, mogen gebruikt worden.
```

### road-works-signalling-ministerial-decree-1999 p-4bcddb812225bb75c0e92373 (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
1.11. Wanneer op een openbare weg verschillende snelheidsbeperkingen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid rekening gehouden om de categorie van het werk vast te stellen.
De werken worden in zes categorieën gerangschikt.
Behoren :
- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;
- tot de 2e categorie, de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h;
- tot de 3e categorie, de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen;
- tot de 5e categorie, de werken die uitgevoerd worden tussen het aanbreken van de dag en het vallen van de avond en wanneer het mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- tot de 6e categorie, de mobiele werken die vanwege hun relatief lage verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het uitvoeren van werken slechts kortstondig het verkeer hinderen.
```

### road-works-signalling-ministerial-decree-1999 p-b0ea9bc2c303776ee07b102e (context by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
Art. 2. Werken van 1e categorie.
2.1. Werken die het verkeer sterk hinderen.
Het betreft werken die op welke plaats ook, zo breed zijn dat ten minste één rijstrook of de breedte van één rijstrook onttrokken wordt aan het verkeer op de rijbaan.
2.1.1. Op de autosnelwegen.
2.1.1.1° Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf het verkeersbord A31; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het werk. Indien de plaatsgesteldheid het toelaat, wordt een geleiding vanaf dit verkeersbord uitgezet.
Indien het verkeersbord A31 geplaatst wordt op een plaats die verder af ligt, moet de afstand waarop het werk opgesteld is, bij benadering vermeld worden op een onderbord van het type I van bijlage 1 bij dit besluit.
In dit geval begint de geleiding eveneens op deze plaats.
De geleiding wordt aangebracht door de middelen van type I van bijlage 2 bij dit besluit.
Deze bakens zijn ten hoogste 5 m van elkaar verwijderd.
Er worden ten minste twee verkeersborden D1, waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de bakens, op ongeveer 50 m van elkaar.
Afwisselend wordt minstens één baken op twee voorzien van een verlichting met witte of geelachtige lampen.
De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en D1 opgenomen in de inrichting.
c) De verkeersborden van het model F79 tot F85 worden geplaatst op 1.500 m en herhaald op 1.000 m en op 250 m.
Op het eerste verkeersbord wordt een oranjegeel knipperlicht aangebracht.
d) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt geplaatst op 500 m en herhaald op 150 m.
Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
De toelating waarvan sprake in artikel 1.2.1. van dit besluit mag bovendien voorbij het verkeersbord A31 een snelheidsbeperking tot 30 km/h voorzien.
```

### gazette-1999-05-21-works-signalling-annexes p-d845e94398cbbba81845289c (cited by lk-818653db-b888-483b-8bad-a54d6345bd48)

```text
vitesse à 50 km/h sera placé à 150 m. verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
En outre, l’autorisation dont il est question à l’article 1.2.1. du présent De toelating waarvan sprake in artikel 1.2.1. van dit besluit mag
arrêté peut prévoir une limitation de vitesse à 30 km/h après le signal bovendien voorbij het verkeersbord A31 een snelheidsbeperking tot
A31. 30 km/h voorzien.
e) Un signal A51 complété par un panneau additionnel portant la e) Een verkeersbord A51 aangevuld met een onderbord met de
mention « FILE POSSIBLE » est placé entre 3.000 et 1.500 m avant le vermelding « FILE MOGELIJK » wordt geplaatst tussen 3.000 en
début du chantier. Le signal A51 est complété par un feu jaune-orange 1.500 m voor het begin van de werken. Het verkeersbord A51 wordt
clignotant. Il peut être répété avant. Ce signal peut être incorporé dans aangevuld met een oranjegeel knipperlicht. Het mag voordien herhaald
le dispositif du type I de l’annexe 3 au présent arrêté. worden. Dit bord mag opgenomen worden in de inrichting van type I
van bijlage 3 bij dit besluit.
f) Tous les signaux sont placés tant à gauche qu’à droite de la f) Alle verkeersborden worden zowel links als rechts van de rijbaan
chaussée. geplaatst.
2.1.1.2° Signalisation sur place au début du chantier : 2.1.1.2° Signalisatie ter plaatse aan het begin van het werk :
Au début du chantier et sur chaque bande de circulation qui est Aan het begin van het werk en op elke rijstrook die voor het verkeer
fermée à la circulation, le dispositif du type II de l’annexe 3 au présent wordt afgesloten, wordt de inrichting van type II van bijlage 3 bij dit
arrêté est placé. besluit geplaatst.
Le signal A31 n’est pas apposé sur le dispositif. Het verkeersbord A31 wordt niet op de inrichting aangebracht.
2.1.1.3° Signalisation latérale : 2.1.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé : De zijdelingse afbakening wordt aangebracht :
- soit par des dispositifs du type II de l’annexe 2 au présent arrêté. Ces - hetzij door middelen van type II van bijlage 2 bij dit besluit. Deze
```

### gazette-1999-05-21-works-signalling-annexes p-6b6687b4bc62b571cdcda0e5 (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741)

```text
dispositifs de balisage sont espacés au maximum de 30 m; ils sont afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij
pourvus d’un éclairage réalisé au moyen de lampes de couleur blanche zijn voorzien van een verlichting met witte of geelachtige lampen en
ou jaunâtre et placés à une distance minimale de 0,50 m au moins de la worden geplaatst op een afstand van ten minste 0,50 m van de
zone des travaux pour constituer une zone de sécurité; werkzone teneinde een veiligheidszone te creëren;
- soit par une séparation physique alternativement de couleur rouge - hetzij door een fysische afscheiding van afwisselend witte en rode
et blanche ou sur laquelle des dispositifs du type III de l’annexe 2 au kleur of waarop de middelen van type III van bijlage 2 bij dit besluit zijn
présent arrêté sont apposés. aangebracht.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17811
2.1.1.4° Signalisation de fin de chantier : 2.1.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden, worden geplaatst op ongeveer 50 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier, b) Ongeveer 150 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,15 m. 0,15 m.
2.1.1.5° Marques longitudinales provisoires indiquant les bandes de 2.1.1.5° Overlangse voorlopige markeringen die de rijstroken aandui-
circulation : den :
Si la circulation doit être canalisée lors de chantiers dont la durée est Indien het verkeer moet gekanaliseerd worden bij werken met een
```

### gazette-1999-05-21-works-signalling-annexes p-3af17c467258e4f7d8ebfc0f (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741)

```text
supérieure à 7 jours calendrier, des marques longitudinales sont alors duur van méér dan 7 kalenderdagen, dan worden overlangse voorlo-
apposées pour indiquer les bandes de circulation. pige markeringen die de rijstroken aanduiden aangebracht.
2.1.2. Sur les autres voies publiques : 2.1.2. Op de andere openbare wegen :
2.1.2.1° Signalisation à distance : 2.1.2.1° Signalisatie op afstand :
La signalisation prévue à l’article 2.1.1. 1° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 1° is
applicable. van toepassing.
Toutefois : Evenwel :
a) Les signaux du modèle F79 à F85 sont placés à une distance de a) De verkeersborden van het model F79 tot F85 worden geplaatst op
1.000 m à 800 m et répétés à 250 m. een afstand van 1.000 m tot 800 m en herhaald op 250 m.
b) Le signal C43 limitant la vitesse à 90 km/h est placé entre 750 m b) Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt
et 550 m; il est annoncé à 200 m par un signal identique complété par geplaatst tussen 750 m en 550 m; het wordt op 200 m aangekondigd
un panneau additionnel du type I de l’annexe 1 au présent arrêté. door een identiek verkeersbord, aangevuld door een onderbord van het
type I van bijlage 1 bij dit besluit.
Le signal C43 limitant la vitesse à 70 km/h, est placé entre 550 m et Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt
350 m. geplaatst tussen 550 m en 350 m.
La distance qui sépare les signaux C43 limitant la vitesse à 90 km/h De afstand tussen de verkeersborden C43 die de snelheid beperken
et à 70 km/h ne peut être inférieure à 200 m. tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.
Les signaux C43 sont toujours distants de 50 m au moins des signaux De verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de
du modèle F79 à F85. verkeersborden van het model F79 tot F85.
2.1.2.2° Signalisation sur place au début du chantier : 2.1.2.2° Signalisatie ter plaatse aan het begin van het werk :
```

### gazette-1999-05-21-works-signalling-annexes p-287071603d125224bb44fc8b (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
a) Lorsque sur les bandes de circulation ou la partie de la chaussée a) Indien op de rijstroken of het gedeelte van de rijbaan alle verkeer
toute circulation est interdite, le dispositif du type II de l’annexe 3 au verboden is, wordt de inrichting van type II van bijlage 3 bij dit besluit
présent arrêté est placé. geplaatst.
Le signal routier A31 n’est pas apposé sur le dispositif. Het verkeersbord A31 wordt niet op de inrichting aangebracht.
Le dispositif est placé sur chaque bande de circulation qui est fermée Deze inrichting wordt geplaatst op elke rijstrook die voor het verkeer
à la circulation. wordt afgesloten.
b) Lorsque sur la partie de la chaussée qui est fermée à la circulation, b) Indien op het gedeelte van de rijbaan dat voor het verkeer gesloten
la circulation locale est autorisée, un dispositif de l’annexe 4 au présent wordt het plaatselijk verkeer wordt toegelaten, wordt een inrichting
arrêté est placé. van bijlage 4 bij dit besluit geplaatst.
Au-dessus de la barrière, en son milieu, un signal C3 est apposé, Boven het hek wordt in het midden een verkeersbord C3 aange-
complété par un panneau additionnel « EXCEPTE CIRCULATION bracht, aangevuld met een onderbord « UITGEZONDERD PLAATSE-
LOCALE » du type II de l’annexe 1 au présent arrêté; le bord inférieur LIJK VERKEER » van het type II van bijlage 1 bij dit besluit; de
de ce signal se trouve au moins à 1,50 m du sol. onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m
boven de grond.
Un feu jaune-orange clignotant est placé au-dessus de ce signal. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
2.1.2.3° Signalisation latérale : 2.1.2.3° Zijdelingse signalisatie :
La signalisation prévue à l’article 2.1.1. 3° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 3° is
applicable. van toepassing.
2.1.2.4° Signalisation de fin de chantier : 2.1.2.4° Signalisatie van het einde van het werk :
La signalisation prévue à l’article 2.1.1. 4° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 4° is
```

### gazette-1999-05-21-works-signalling-annexes p-25112819795af3ee67e15fb5 (cited by lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
applicable. van toepassing.
2.2. Chantiers gênant peu la circulation. 2.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers qui à un endroit quelconque ont une largeur telle Het betreft de werken die op welke plaats ook, zo breed zijn dat
que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
2.2.1. Sur les autoroutes. 2.2.1. Op de autosnelwegen.
2.2.1.1° Signalisation à distance : 2.2.1.1° Signalisatie op afstand :
A. L’aménagement du chantier entraı̂ne un rétrécissement de la A. De inrichting van het werk brengt een rijbaanversmalling mee.
chaussée.
a) Les distances mentionnées ci-après sont approximatives et a) De hierna vermelde afstanden zijn benaderend en worden gemeten
mesurées à partir du signal A31; elles peuvent être adaptées à la vanaf het verkeersbord A31; zij mogen aangepast worden aan de
disposition des lieux. plaatsgesteldheid.
b) Le signal A31 est placé à 150 m au moins du chantier. Si la b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het
disposition des lieux le permet, un guidage est aménagé à partir de ce werk. Indien de plaatsgesteldheid het toelaat, wordt te beginnen vanaf
signal. dit verkeersbord, een geleiding uitgezet.
17812 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
Si le signal A31 est placé à un endroit plus éloigné, la distance Indien het verkeersbord A31 geplaatst wordt op een plaats die verder
approximative à laquelle le chantier est établi est mentionnée sur un af ligt, wordt de afstand waarop het werk ingeplant is, bij benadering
```

### gazette-1999-05-21-works-signalling-annexes p-fee49b85d050e6f92a2c3c96 (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
panneau additionnel du type I de l’annexe 1 au présent arrêté. Dans ce vermeld op een onderbord van het type I van bijlage 1 bij dit besluit. In
cas, le guidage commence également à cet endroit. dit geval begint de geleiding eveneens op deze plaats.
Le guidage est réalisé au moyen des dispositifs du type I de De geleiding wordt aangebracht door de middelen van type I van
l’annexe 2 au présent arrêté. bijlage 2 bij dit besluit.
Ces balises sont espacées de 5 m au maximum. Alternativement, au Deze bakens zijn ten hoogste 5 m van elkaar verwijderd. Afwisselend
moins une balise sur deux est pourvue d’un éclairage réalisé au moyen wordt minstens één baken op twee voorzien van een verlichting met
de lampes de couleur blanche ou jaunâtre. witte of geelachtige lampen.
c) Un signal C43 limitant la vitesse à 90 km/h est placé à 400 m; il est c) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt
annoncé à 300 m par un signal identique complété par un panneau geplaatst op 400 m; het wordt op 300 m aangekondigd door een
additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
Le signal limitant la vitesse à 90 km/h est répété à 150 m. Toutefois, Het verkeersbord dat de snelheid tot 90 km/h beperkt, wordt
si la disposition des lieux l’exige, un signal C43 limitant la vitesse à herhaald op 150 m. Indien de plaatsgesteldheid het vereist, wordt op
70 km/h sera placé à 150 m. 150 m evenwel een verkeersbord C43 geplaatst dat de snelheid beperkt
tot 70 km/h.
d) Un signal A7 est placé à 150 m, au même endroit que le signal C43 d) Een verkeersbord A7 wordt geplaatst op 150 m, op dezelfde plaats
précité. als voormeld verkeersbord C43.
Le signal A7 est annoncé à 1.000 m par un signal identique complété Het verkeersbord A7 wordt op 1.000 m aangekondigd door een
par un panneau additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
```

### gazette-1999-05-21-works-signalling-annexes p-145f3aa091593e9553ce16a2 (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être e) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A7 et C43 sont incorporés dans ce geplaatst. In dit geval, worden de verkeersborden A7 en C43 opgeno-
dispositif. men in de inrichting.
B. L’aménagement du chantier n’entraı̂ne pas un rétrécissement de la B. De inrichting van het werk brengt geen rijbaanversmalling mee.
chaussée.
Le signal A31 est placé à 300 m environ du début du chantier et Het verkeersbord A31 wordt geplaatst op ongeveer 300m van het
complété par un panneau additionnel du type I de l’annexe 1 au présent begin van het werk en aangevuld met een onderbord van het type I van
arrêté. bijlage 1 bij dit besluit.
2.2.1.2° Signalisation sur place au début du chantier : 2.2.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Si la disposition des lieux ne permet pas d’aménager le guidage a) Indien de plaatsgesteldheid niet toelaat de geleiding voorzien bij
prévu à l’article 2.2. 1° A. b) du présent arrêté et qu’il y ait ou non un artikel 2.2.1. 1° A. b) van dit besluit uit te zetten, ongeacht of er een
rétrécissement de la chaussée, un dispositif de l’annexe 4 au présent rijbaanversmalling is of niet, wordt aan het begin van het werk een
arrêté est placé au début du chantier. inrichting van bijlage 4 bij dit besluit geplaatst.
b) Si une partie du chantier au moins est aménagée sur la chaussée, b) Indien minstens een gedeelte van het werk op de rijbaan ligt,
un signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé wordt een verkeersbord D1 waarvan de pijl onder een hoek van
au-dessus de la barière; son bord inférieur se trouve au moins à 1,50 m ongeveer 45° naar beneden gericht is, geplaatst boven het hek; de
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. onderrand van het verkeersbord bevindt zich op ten minste 1,50 m
boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeers-
bord geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
```

### gazette-1999-05-21-works-signalling-annexes p-f753677747a271babdc0b4ce (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
c) Le dispositif visé sous a) peut être remplacé ou complété par le c) De inrichting bedoeld onder a) mag worden vervangen door of
dispositif du type I de l’annexe 3 au présent arrêté. aangevuld met de inrichting van type I van bijlage 3 bij dit besluit.
2.2.1.3° Signalisation latérale : 2.2.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé au moyen des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
2.2.1.4° Signalisation de fin de chantier : 2.2.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden, worden geplaatst op ongeveer 50 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier, b) Ongeveer 150 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,15 m. 0,15 m.
2.2.2. Sur les autres voies publiques. 2.2.2. Op de andere openbare wegen.
```

### gazette-1999-05-21-works-signalling-annexes p-0746902fc970ffdc8eb241b3 (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
2.2.2.1° Signalisation à distance : 2.2.2.1° Signalisatie op afstand :
La signalisation prévue à l’article 2.2.1.1° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1.1° is
applicable. van toepassing.
Toutefois : Evenwel :
a) Le signal C43 limitant la vitesse à 90 km/h est placé à 350 m; il est a) Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt
annoncé à 200 m par un signal identique complété par un panneau geplaatst op 350 m; het wordt op 200 m aangekondigd door een
additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17813
b) Le signal A7 est annoncé à 700 m par un signal identique complété b) Het verkeersbord A7 wordt aangekondigd op 700 m door een
par un panneau additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord aangevuld met een onderbord van het type I van
bijlage 1 bij dit besluit.
c) Le dispositif du type I de l’annexe 3 au présent arrêté peut être c) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux C43 et A7 placés à 150 m du chantier et geplaatst. In dit geval, worden de verkeersborden C43 en A7 geplaatst
les signaux A31 et D1 sont incorporés dans le dispositif. op 150 m voor het werk en de verkeersborden A31 en D1 opgenomen
in de inrichting.
2.2.2.2° Signalisation sur place au début du chantier : 2.2.2.2° Signalisatie ter plaatse aan het begin van het werk :
La signalisation prévue à l’article 2.2.1. 2° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 2° is
applicable. van toepassing.
2.2.2.3° Signalisation latérale : 2.2.2.3° Zijdelingse signalisatie :
```

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe)

```text
a) La signalisation prévue à l’article 2.2.1.3° pour les autoroutes est a) De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 3°
applicable. is van toepassing.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir d’au moins fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
1,00 m de largeur est aménagé le long du chantier. Dans ce cas, la zone een gang aangebracht van ten minste 1,00 m breed. In dit geval is de
de sécurité prévue à l’article 2.1.1.3° n’est pas obligatoire. veiligheidszone voorzien in artikel 2.1.1.3° niet verplicht.
Dans ce cas : In dit geval wordt :
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, de bestuurders van tweewielige bromfietsen scheidt van dat van de
est réalisé et éclairé conformément aux dispositions de l’article 2.2.1.3°; andere weggebruikers, aangebracht en verlicht overeenkomstig de
bepalingen van artikel 2.2.1. 3°;
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues du chantier est réalisé, sur de bestuurders van tweewielige bromfietsen scheidt van het werk
toute la longueur, soit par un dispositif rigide, soit par un filet de aangebracht, over de volledige lengte hetzij door een stevige inrichting
protection, et éclairé de manière adéquate. hetzij door een beschermnet, en op een gepaste manier verlicht.
2.2.2.4° Signalisation de fin de chantier : 2.2.2.4° Signalisatie van het einde van het werk :
La signalisation prévue à l’article 2.2.1.4° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 4° is
applicable. van toepassing.
```

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (context by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe)

```text
Art. 3. Chantiers de 2ème catégorie. Art. 3. Werken van 2e categorie.
3.1. Chantiers gênant fortement la circulation. 3.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande ou la largeur d’une bande de circulation minste een rijstrook of de breedte van een rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
3.1.1° Signalisation à distance : 3.1.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier; vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 400 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 400 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. geplaatst op 150 m.
d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du d) Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt
signal de danger à moins que la disposition des lieux n’impose déjà onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteld-
avant une vitesse inférieure. heid niet voordien reeds een lagere snelheid vereiste.
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être e) De inrichting van type I van bijlage 3 bij dit besluit mag worden
```

### gazette-1999-05-21-works-signalling-annexes p-de8cfa0e5451e499a3567f74 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 3. Notre Ministre de l’Intérieur et Notre Secrétaire d’Etat à la Art. 3. Onze Minister van Binnenlandse Zaken en Onze Staatssecre-
Sécurité sont chargés, chacun en ce qui le concerne, de l’exécution du taris voor Veiligheid zijn, ieder wat hem betreft, belast met de
présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Ministre de la Santé publique, De Minister van Volksgezondheid,
M. COLLA M. COLLA
Le Ministre des Affaires étrangères, De Minister van Buitenlandse Zaken,
E. DE RYCKE E. DE RYCKE
La Ministre de l’Emploi et du Travail, De Minister van Tewerkstelling en Arbeid,
Mme M. SMET Mevr. M. SMET
Le Ministre de la Justice, De Minister van Justitie,
T. VAN PARYS T. VAN PARYS
Le Ministre de la Défense nationale, De Minister van Landsverdediging,
J.-P. PONCELET J.-P. PONCELET
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
```

### gazette-1999-05-21-works-signalling-annexes p-3330610e7c3435e8e8bf56fe (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
c
F. 99 — 1429 [C − 99/14133] N. 99 — 1429 [C − 99/14133]
7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du 7 MEI 1999. — Ministerieel besluit tot wijziging van het ministerieel
1er décembre 1975 déterminant les caractéristiques de certains besluit van 1 december 1975 tot vaststelling van de kenmerken van
disques, signalisations et plaques, prescrits par le règlement bepaalde schijven, bebakeningen en platen die voorgeschreven
général sur la police de la circulation routière zijn door het algemeen reglement op de politie van het wegverkeer
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975, houdende
la police de la circulation routière, notamment l’article 41.3.2., modifié algemeen reglement op de politie van het wegverkeer, inzonderheid op
par les arrêtés royaux des 25 mars 1987 et 7 mai 1999; artikel 41.3.2., gewijzigd bij de koninklijke besluiten van 25 maart 1987
en 7 mei 1999;
Vu l’arrêté ministériel du 1er décembre 1975 déterminant les caracté- Gelet op het ministerieel besluit van 1 december 1975 tot vaststelling
ristiques de certains disques, signalisations et plaques, prescrits par le van de kenmerken van bepaalde schijven, bebakeningen en platen die
règlement général sur la police de la circulation routière, modifié par les voorgeschreven zijn door het algemeen reglement op de politie van het
arrêtés ministériels des 15 avril 1980, 25 mars 1987, 26 novembre 1997 wegverkeer, gewijzigd bij de ministeriële besluiten van 15 april 1980,
et 9 octobre 1998; 25 maart 1987, 26 november 1997 en 9 oktober 1998;
```

### gazette-1999-05-21-works-signalling-annexes p-af27bb28aad58c5b5bf51d65 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, §1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
17808 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
Considérant que l’arrêté royal du 7 mai 1999 modifiant l’arrêté royal Overwegende dat het koninklijk besluit van 7 mei 1999 tot wijziging
du 1er décembre 1975 portant règlement général sur la police de la van het koninklijk besluit van 1 december 1975 houdende algemeen
circulation routière habilite les surveillants de chantiers, tant des reglement op de politie van het wegverkeer de werfopzichters, zowel
autorités publiques que d’entreprises privées, à donner des indications van de openbare overheid als van de privé ondernemingen, de
aux usagers, de même qu’à arrêter la circulation au moyen d’un disque; bevoegdheid geeft om aan weggebruikers aanwijzingen te geven
que l’on doit immédiatement fixer quelles sont les caractéristiques de ce alsmede het verkeer stil te leggen met behulp van een schijf; dat
disque afin de prendre les mesures de sécurité nécessaires, onverwijld moet vastgelegd worden welke de karakteristieken van
deze schijf zijn om de nodige veiligheidsmaatregelen te nemen,
Arrêtent : Besluiten :
er
```

### gazette-1999-05-21-works-signalling-annexes p-34ea0f2769bf9db3863bb059 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit
1er décembre 1975 déterminant les caractéristiques de certains disques, van 1 december 1975 tot vaststelling van de kenmerken van bepaalde
signalisations et plaques, prescrits par le règlement général sur la police schijven, bebakeningen en platen die voorgeschreven zijn door het
de la circulation routière modifié par les arrêtés ministériels des algemeen reglement op de politie van het wegverkeer, gewijzigd bij de
15 avril 1980, 25 mars 1987, 26 novembre 1997 et 9 octobre 1998, les mots ministeriële besluiten van 15 april 1980, 25 maart 1987, 26 novem-
« et les chefs de groupes » sont remplacés par les mots « , les chefs de ber 1997 en 9 oktober 1998, worden de woorden « en de groepsleiders »
groupes et les surveillants de chantiers ». vervangen door de woorden « , de groepsleiders en de werfopzich-
ters ».
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au Art. 2. Dit besluit treedt in werking de dag waarop het in het
Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1430 [C − 99/14134] N. 99 — 1430 [C − 99/14134]
7 MAI 1999. — Arrêté ministériel relatif à la signalisation 7 MEI 1999. — Ministerieel besluit betreffende het signaleren
des chantiers et des obstacles sur la voie publique van werken en verkeersbelemmeringen op de openbare weg
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, notamment l’article 60.2.; algemeen reglement op de politie van het wegverkeer, inzonderheid op
```

### road-discs-ministerial-decree-1975-12-01 p-2266bb5c4275ca01eb579023 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Artikel 1. <MB 2002-05-14/37, art. 1, 005; Inwerkingtreding : 31-03-2003> Parkeerschijf.
1.1. De parkeerschijf bedoeld in artikel 27.1.1. van het koninklijk besluit van 1 december 1975, houdende algemeen reglement op de politie van het wegverkeer, bevindt zich in een omslag met één ruit waarvan de kleuren, de vermeldingen en de afmetingen conform bijlage 1 bij dit besluit zijn.
1.2. De aanwijzingen in de ruit moeten door een waarnemer die zich voor het voertuig bevindt, kunnen gelezen worden.
1.3. Het is verboden parkeerschijven die niet conform bijlage 1 bij dit besluit zijn, te verkopen, te koop te stellen of kosteloos rond te delen.
1.4. Geen enkele andere vermelding dan die waarin in bijlage 1 wordt voorzien, mag op de voorzijde van de omslag worden aangebracht.
```

### road-discs-ministerial-decree-1975-12-01 p-69e15485620553d69be40e91 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 2. <MB 25-03-1987, art. 2> Schijf die door de gemachtigde opzichters, de militairen, de signaalgevers, de wegkapiteins (, de groepsleiders en de werkopzichters) gebruikt wordt om het verkeer stil te leggen. <MB 1999-05-07/47, art. 1, 004; Inwerkingtreding : 21-05-1999>
De schijf bedoeld in de artikelen 40bis 3 en 41.3.2. van hetzelfde besluit, moet een middellijn hebben van ten minste 0,15 m en het verkeersbord C3 op beide zijden afbeelden; (deze moeten voorzien zijn :
- hetzij van reflecterende produkten;
- hetzij van een eigen verlichting in de rode rand;
- hetzij van de twee middelen samen.) <MB 1997-11-26/30, art. 1, 002; Inwerkingtreding : 15-12-1997>
```

### road-discs-ministerial-decree-1975-12-01 p-531d21ff727fdcd85e6c39b9 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 2bis. <Ingevoegd bij MB 15-04-1980, art. 3> Minimum afmetingen van de signalisatie van de voertuigen die de groepen wielertoeristen begeleiden.
De signalisatie bedoeld in artikel 43bis 5. van hetzelfde besluit moet de minimum afmetingen hebben die in de bijlage tot dit besluit zijn aangeduid.
```

### road-discs-ministerial-decree-1975-12-01 p-21767441dad9565679464bc7 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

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
Dossiernummer : 1975120133
Naar boven
Naar boven
```

### road-discs-ministerial-decree-1975-12-01 p-89f154081b20a7f9345592f3 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Titel
1975120125
1 DECEMBER 1975. - [Ministerieel besluit tot vaststelling van de kenmerken van bepaalde schijven, bebakeningen [en platen] die voorgeschreven zijn door het algemeen reglement op de politie van het wegverkeer.] (MB 25-03-1987, art. 1) (MB 1998-10-09/30, art. 8, 1°, 003; Inwerkingtreding : 01-11-1998) (NOTA : Raadpleging van vroegere versies vanaf 08-05-1987 en tekstbijwerking tot 31-05-2002)
Publicatie: 9 december 1975
Nummer: 1975120125
bladzijde: 15713
Dossiernummer: 1975-12-01/33
Inwerkingtreding : 1 mei 1976
Erratum :Publicatie van 13 december 1975, nummer 1975120127, ERRATUM
4 gearchiveerde versies
4 uitvoeringbesluiten
```

### road-discs-ministerial-decree-1975-12-01 p-817e07fc70a34835094cba31 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Inhoudstafel
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-65b4ac53be4e0e79f8f90ba6 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et
qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement,
contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le
bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et
qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé
au volume principal par un élément avec toiture. » ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible
puissance, de taille réduite et de portée limitée, comprenant différents éléments tels
qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne,
des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence
ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence
et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de
communications électroniques public, qui peut être équipé d'une ou plusieurs antennes
à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de
communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il
s'agisse d'un réseau mobile ou fixe ;
15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-882ec6125af9a2c4395546ad (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout
ou en partie dans une zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa
élevé par ruissellement concentré identifié dans la cartographie de l’aléa d’inondation
adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code de
l’environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non
motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l’article 2.15.3 du Code
de la route.
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-577bbbcbbeeae35e35dc8b44 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
installations
A Modification de Le placement des matériaux de parements
l’enveloppe d’un d’élévation ou de couvertures de toiture
bâtiment formant l’enveloppe du bâtiment ou le
1 x x
(isolation, remplacement de ceux-ci par d’autres matériaux
élévations, en vue d’atteindre les normes énergétiques en
toiture, baies) vigueur aux conditions suivantes :
64
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-779beb3e49d0bec86bfec4ae (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Descriptions/caractéristiques
installations
a) les matériaux présentent le même aspect
extérieur ;
b) l'accroissement d'épaisseur n'excède pas
0,30 m ;
c) lorsque le bien est soumis aux
dispositions du guide régional
d’urbanisme relatives aux zones
protégées de certaines communes en
matière d’urbanisme ou relatives aux
bâtisses en site rural, ou aux articles
R.II.36-6 à R.II.36-9, D.II.37, §4, R.II.37-3,
R.II.37-4 et R.II.37-7 à R.II.37-9, R.II.37-11,
R.II.37-12, les couleurs et les matériaux
sont conformes aux indications et
prescriptions concernées .
La réalisation de façade(s) végétale(s) non
visible(s) depuis la voirie ou de toiture(s)
2 x x
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-c870f64c1ded152367b31dc9 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
végétale(s) sur une construction ou une
installation existante.
Le placement ou le remplacement de matériaux
de parements d'élévation et de couvertures de
3 toiture par des matériaux de parements qui ne x x
remplissent pas les conditions visées aux points
1 et 2.
4 La pose de volets x x
La pose d’un grillage ou d’un garde-corps non
5 x x
visible depuis le domaine public
La pose d’une peinture ou d’un enduit sur une
construction existante ou le sablage ou le
6 x x
rejointoyage d’une construction existante qui
modifie son aspect architectural.
Le placement ou le remplacement de portes ou
de châssis, en élévation ou en toiture, par des
7 x x
portes ou des châssis visant à atteindre les
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-91b4a0bc1bed49261ff0ed39 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
normes énergétiques en vigueur.
L'obturation, l'ouverture ou la modification de
baies situées dans le plan des versants de la
toiture, sur maximum un niveau et totalisant au
maximum un quart de la longueur de l'élévation
8 x x
correspondante, pour autant que l’obturation
ou la modification soit effectuée dans les mêmes
matériaux que ceux de la toiture.
65
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### walloon-planning-code-codt-regulatory-part-fr p-f952b1e481a4bb2b78a3091a (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Banque de données Justel
Dossier numéro : 2016122250
Haut de la page
Haut de la page
```

### walloon-planning-code-codt-regulatory-part-fr p-ff44a6af6ee89c51aaa36904 (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Titre
2017A70033
22 DECEMBRE 2016. - Code wallon du développement territorial - Partie règlementaire(NOTE : Consultation des versions antérieures à partir du 03-04-2017 et mise à jour au 12-10-2026)
Source: Service public de Wallonie
Publication: 3 avril 2017
Numéro: 2017A70033
page: 47208
Dossier numéro: 2016-12-22/50
Entrée en vigueur : 1 juin 2017
33 versions archivées
24 arrêtés d'exécution
```

### walloon-planning-code-codt-regulatory-part-fr p-56e578bbbfaf18d896967136 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Table des matières
```

### walloon-planning-code-codt-regulatory-part-fr p-45053659d0e8a837dfd01550 (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Art. R.IV.1-1.[1 Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme ;
2° sont d'impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
Ne sont pas exonérés du permis d'urbanisme les actes et travaux qui visent la :
1° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe et qui se situent dans une zone de protection au sens de l'article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe d'un bien repris pastillé à l'inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d'un bien immobilier qui relève du petit patrimoine populaire et qui bénéficie ou qui a bénéficié de l'intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme du fonctionnaire délégué visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire du fonctionnaire délégué visé
a) à l'article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l'article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif du fonctionnaire délégué s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
```

### walloon-planning-code-codt-regulatory-part-fr p-ef1159c30b54c887428bef6a (cited by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
4° espace de cours et jardins : l'espace au sol à vocation d'agrément lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué : a) soit, d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu ; b) soit, d'un jardin qui est l'espace végétalisé ; c) soit, d'une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes de télécommunications ou d'installations de télédistribution, de fibre optique, de transport et de distribution d'électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les concentrateurs, l'éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l'égouttage interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d'abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le transport et la distribution d'eau potable, d'électricité ou de gaz naturel ou pour l'épuration des eaux ;
11° unité fonctionnelle : un ensemble d'éléments qui sont situés à proximité l'un de l'autre et qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement, contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d'un volume isolé, situé sur la même propriété que le bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu'une véranda et qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture. " ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible puissance, de taille réduite et de portée limitée, comprenant différents éléments tels qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne, des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de communications électroniques public, qui peut être équipé d'une ou plusieurs antennes à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il s'agisse d'un réseau mobile ou fixe ;
15° zone d'actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d'inondation : la zone d'actes et travaux est située en tout ou en partie dans une zone d'aléa élevé par débordement de cours d'eau ou axe d'aléa élevé par ruissellement concentré identifié dans la cartographie de l'aléa d'inondation adoptée par l'autorité de bassin en application de l'article D.53-2 du livre II du Code de l'environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l'article 2.15.3 du Code de la route.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)
".]1
----------
(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>
```

### walloon-planning-code-codt-regulatory-part-fr p-cc2f3631fa45e2e0dcd6ad0e (context by lk-0aea768d-b5f3-4559-9aa1-b51c428b0690, lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7, lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-23150fbf-8efc-40f9-9b5b-d0c9e923cb2b, lk-38d87488-c302-4510-a53b-ead92d96fd46, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
Art. R.IV.1-1_COMMUNAUTE_GERMANOPHONE.
Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme;
2° sont d'impact limité au sens des articles D.IV.15 et D.IV.48;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
[3 ...]3
[1 [3 ...]3]1
[2 Les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme [3 du Gouvernement]3 visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire [3 du Gouvernement]3 visé à l'article D.IV.16, alinéa 1er, 3° et 2°, si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif [3 du Gouvernement]3 s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution.]2
[2 Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
[4 2.1 bâtiment : construction autonome couverte accessible aux humains et appropriée ou destinée à protéger des humains, des animaux ou des objets;]4
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l'espace au sol [4 ...]4 lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué :
a) soit d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu,
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-be9947e85f7975f67386e3c6 (context by lk-1c0b15d0-01b1-429e-9070-8eb6c2e55ac7)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
L’obturation, l’ouverture ou la modification de
baies situées dans le plan d’une toiture
plateforme pour autant que l’obturation soit
effectuée dans les mêmes matériaux que ceux
de la toiture et que l’ouverture ou la
modification ne soit pas visible depuis la voirie.
L'obturation, l'ouverture ou la modification de
portes ou de baies dans les élévations totalisant
au maximum un quart de la longueur de
l'élévation correspondante pour autant que,
cumulativement :
a) l'obturation, l'ouverture ou la
modification n’est pas effectuée dans une
élévation située à l’alignement ou dont le
plan est orienté vers la voirie de desserte
9 x x
du bâtiment principal concerné ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-fc157d6d13819177d3ef8f2d (context by lk-1f7ef859-1267-44f7-93d7-242f883fe524)

```text
b) l'obturation ou la modification est
effectuée avec les mêmes matériaux de
parement que ceux de l'élévation ;
c) chaque ouverture ou modification
s'étend sur maximum un niveau ;
d) lorsque le bien est soumis à un guide
régional ou communal d’urbanisme, les
actes et travaux sont conformes au guide.
L'obturation, l'ouverture ou la modification de
portes ou de baies totalisant au maximum un
10 quart de la longueur de l'élévation x x
correspondante qui ne remplissent pas les
conditions visées aux points 7, 8 et 9.
Le placement ou le remplacement de cheminées
ou de conduits de cheminée, de gouttières ou de
tuyaux de descentes d'eau de pluie, de systèmes
d’évacuation pour des installations telles que
hotte, chaudière, pour autant que, lorsque le
11 bien est soumis aux dispositions du guide x x
régional d’urbanisme relatives aux zones
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-9f00fc74e5de31cc985321be (cited by lk-1f7ef859-1267-44f7-93d7-242f883fe524)

```text
protégées de certaines communes en matière
d’urbanisme ou relatives aux bâtisses en site
rural, les actes et travaux soient conformes au
guide.
Le placement ou le remplacement des éléments
12 visés au point 11 qui ne remplissent pas les x x
conditions.
66
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-476a163eb66cd3573d4934f2 (context by lk-1f7ef859-1267-44f7-93d7-242f883fe524)

```text
installations
La démolition ou l’enlèvement des éléments
visés aux points 11 et 12 pour autant que les
13 x x
déchets provenant de la démolition ou de
l’enlèvement soient évacués.
B Transformation Le remplacement de la structure portante
d’une d’une toiture sans modification du volume
1 x x
construction construit et pour autant que les points A1 et A8
existante soient respectés.
La transformation sans agrandissement d’une
construction existante en vue de créer une ou
plusieurs pièces non destinées à l’habitation ou
2 x x
à l’hébergement touristique, pour autant que, le
cas échéant, les actes et travaux soient repris
aux points A1, A2, A4, A5, A7, A8, A9 et A11.
La transformation sans agrandissement d’une
construction existante non visée aux points 1 et
```

### gazette-2025-04-29-codt-r-iv-1-1 p-bb75009463a6ed7e01954542 (context by lk-1f7ef859-1267-44f7-93d7-242f883fe524, lk-5c83ffb3-5afd-40d7-b64c-28329b097c8e)

```text
protégé, du point de vue thermique, de l’environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l’espace au sol à vocation d’agrément lié à une habitation situé soit à l’arrière, soit
à l’avant, soit sur le côté de celle-ci et constitué : a) soit, d’une cour qui est l’espace pourvu d’un revêtement en dur ou
en matériau discontinu ; b) soit, d’un jardin qui est l’espace végétalisé ; c) soit, d’une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes
de télécommunications ou d’installations de télédistribution, de fibre optique, de transport et de distribution
d’électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au
sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les
concentrateurs, l’éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de
stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes
électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l’égouttage
interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de
support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d’abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le
transport et la distribution d’eau potable, d’électricité ou de gaz naturel ou pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et qui, pris séparément
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-96b304cae3af762884f18318 (context by lk-38d87488-c302-4510-a53b-ead92d96fd46)

```text
l’article R.IV.4-3.
La construction de cabanes en bois ou le
3 placement de tentes, tipis, yourtes et bulles en x x
zone forestière.
L’enlèvement ou la démolition des
hébergements touristiques ou de loisirs, de
4 terrasses visés aux points 1 à 3 pour autant que x x
les déchets provenant de la démolition ou de
l’enlèvement soient évacués.
92
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-00a06159517ec6b08d0fb67b (cited by lk-38d87488-c302-4510-a53b-ead92d96fd46)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de
sur le domaine l'assiette des voiries, le renouvellement des
public de la fondations et du revêtement des voiries,
voirie, des voies bermes, bordures, trottoirs, îlots et places
ferrées et des 1 publiques, à l'exception des changements de x x
cours d’eau revêtements constitués de pierres naturelles et,
pour les places publiques, pour autant que les
actes et travaux n’augmentent pas la superficie
des revêtements en matériau imperméable.
La pose, le renouvellement, le déplacement ou
l'enlèvement des éléments accessoires tels que
2 les radars, parapets, les glissières et bordures de x x
sécurité, à l'exception des murs de soutènement
et des écrans anti-bruits.
L'installation, le déplacement, la transformation
ou l'extension des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-572f29ada8a44137465a8fec (context by lk-38d87488-c302-4510-a53b-ead92d96fd46)

```text
gaz, d’énergie, d’une tension inférieure ou égale
à 70 KV pour l’électricité, et de
3 télécommunication insérés, ancrés, prenant x x
appui ou surplombant le domaine public en ce
W
compris les raccordements privés, les éléments
accessoires et équipements connexes tels que
bornes, armoires techniques, pylônes et
poteaux d’une hauteur maximale de 14 mètres.
L’enlèvement des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
gaz, d’énergie et de télécommunication insérés,
ancrés, prenant appui ou surplombant le
domaine public en ce compris les raccordements
4 privés, les éléments accessoires et équipements x x
connexes tels que bornes, armoires techniques,
pylônes et poteaux pour autant que les terrains
soient remis en état sur une profondeur de
a) 50 centimètres en zone urbanisable ;
b) 80 centimètres en zone non urbanisable.
```

