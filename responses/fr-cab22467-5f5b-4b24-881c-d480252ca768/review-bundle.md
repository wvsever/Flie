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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 }
]
```

## lk-7f4c1d20-2cb4-4051-acea-a329ebda6381

- inputSha256: `da30e2b8e5a80621284b04b6a25aeb4d8305fcf06af24cc5df71fc4c1fbf39d1`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-6dcca5a52b8b7a832ca1366b (context), pc124-training-employment-cao-2021-12-16/p-edc060ba716d6479065d7fd7 (cited), pc124-training-employment-cao-2021-12-16/p-629c777fcf0d167ccf2d736c (context), pc124-training-employment-cao-2021-12-16/p-2ec382bb78d5af87b807cd43 (cited), pc124-training-employment-cao-2021-12-16/p-e8ecb322b4eee6b04224865a (context), pc124-training-employment-cao-2021-12-16/p-d384a3d8257f36907a3ceb98 (context), pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (cited), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (context), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-08870a8573391c08e7d0162f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3980ded894b3c9a171f60f79 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-ec94a77eda6d240753b38b0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7f4c1d20-2cb4-4051-acea-a329ebda6381","kind":"financial","title":"PC 124 training CAO 2021 arts. 11, 12 § 2 and 13 § 3 (historical, 2021-2022): EUR 700 encouragement premium from Constructiv to a young person hired on a construction growth-path contract (BIB) after a recognised alternating training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"Artikel 11. Een aanmoedigingspremie van € 700"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"met een minimale duur van ten minste één jaar"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"statuten van Constructiv overeenkomstig artikel"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"bouwingroeibaanovereenkomst (BIB), zoals"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"bepaald bij Hoofdstuk 5 van de cao van 16"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"de premie ten vroegste betaald aan het einde van"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-edc060ba716d6479065d7fd7","quote":"het eerste kwartaal dat volgt op de aanwerving in"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-2ec382bb78d5af87b807cd43","quote":"§ 2. Wanneer een jongere die met succes een"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-2ec382bb78d5af87b807cd43","quote":"bedoeld bij artikel 11 van deze overeenkomst hem"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-ba088acb410d403240c0918b","quote":"§ 3. Wanneer een jongere met succes een"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-ba088acb410d403240c0918b","quote":"bepaald bij artikel 11 van deze overeenkomst hem"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"succes een alternerende opleiding heeft"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"Deze premies worden binnen de grenzen van de"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e21","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e22","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e26","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-3980ded894b3c9a171f60f79","quote":"Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022."},{"id":"e27","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e28","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e29","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"Young person who successfully completed an alternating training organised by the communities or regions, lasting at least one year and recognised by Constructiv's management committee under art. 2 § 3, and who is then hired by a PC 124 undertaking.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives from Constructiv an encouragement premium of EUR 700 when hired under a construction growth-path contract (bouwingroeibaanovereenkomst, BIB).","evidenceIds":["e1","e4"]},"conditions":[{"text":"The BIB is the contract defined in chapter 5 of the PC 124 CAO of 16 December 2021 on lasting integration, reintegration and training of risk groups.","evidenceIds":["e4","e5"]},{"text":"The same premium is granted to a young person who successfully completed a two-year (art. 12 § 2) or three-year (art. 13 § 3) recognised alternating training and is hired under a BIB.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Constructiv's management committee determines, where needed, what 'successfully completed an alternating training' means and further payment modalities (art. 15).","evidenceIds":["e12"]}],"exceptions":[{"text":"Premiums are paid only within the limits of Constructiv's available resources (art. 15).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Paid at the earliest at the end of the first quarter following the hiring under a BIB.","evidenceIds":["e6","e7"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022. It keeps its effects for the duration of agreements concluded in that period under Title II and Title III, chapter 5 (art. 75, second paragraph).","evidenceIds":["e15","e27","e28","e29"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e16","e17","e18","e19","e23","e24","e25"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex. Its art. 34 puts the risk-groups agreement in force on 1 January 2021 until 31 December 2022; since the decree was published on 20 September 2022, under art. 32 of the Act of 5 December 1968 its general binding effect runs from 20 September 2021, not from 1 January 2021.","evidenceIds":["e20","e21","e22","e26","e23","e24"]}],"quantities":[{"text":"EUR 700.","evidenceIds":["e1"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-edc060ba716d6479065d7fd7, p-2ec382bb78d5af87b807cd43, p-ba088acb410d403240c0918b and p-e091b962b8895edd79bb0faf; the index labels the last passage 'Art. 13', but it holds the end of art. 14 and art. 15).","The PC 124 CAO of 16 December 2021 on risk groups (169183/CO/124) that defines the BIB is now archived as pc124-cao-2021-12-16-risk-groups (deposited text; binding royal decree of 1 May 2022, Official Gazette 20 September 2022, archived as pc124-risk-groups-binding-royal-decree-2022-05-01, confirming FOD WASO's agreement search). Its arts. 12 and 13 define the BIB as an 18-month coaching scheme for a young worker hired full time on an open-ended contract, no longer in compulsory schooling, not older than 26 when the contract is concluded and not employed as a worker in a PC 124 undertaking for more than 12 months; art. 34 runs it from 1 January 2021 to 31 December 2022, chapter 5 contracts keeping their effect. Not built into this proposition's claims. Art. 75 keeps this CAO in effect for agreements concluded under Title II during its term.","The premium is paid by Constructiv to the young person, not by the employer; on the text there is no employer payroll item. For Flie at most a contract-type marker (BIB) is relevant.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 11, 12, § 2, and 13, § 3 (EUR 700 encouragement premium on hiring under a construction growth-path contract) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-e5e17a16-fb69-4a32-9547-d3ce53bc262a (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e23, e24, e25): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The risk-groups timing entry now quotes art. 34 of that agreement (e26) and applies art. 32: in force 1 January 2021, generally binding from 20 September 2021 (Gazette of 20 September 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for arts. 11, 12, § 2, and 13, § 3 (EUR 700 encouragement premium on hiring under a construction growth-path contract).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the survival rule of art. 75 was added to the timing."]}
```

## lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b

- inputSha256: `2ca0979e0bb5e0bba7ecb439c75847d686437bef320b0efa3bfa485a0fc7a1c3`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (context), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (cited), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2021-12-16-risk-groups/p-231dfe8a48c62a2a560c95d4 (context), pc124-cao-2021-12-16-risk-groups/p-bce7ab4ee4b5f48ba717d3d0 (cited), pc124-cao-2021-12-16-risk-groups/p-790fd65d65861e4d6c11b67f (context), pc124-cao-2021-12-16-risk-groups/p-6b681dc62ee6d4de741d1815 (context), pc124-cao-2021-12-16-risk-groups/p-cdfa9a81c3ca9ce69f90e45b (cited), pc124-cao-2021-12-16-risk-groups/p-33516a311fb5fc5763025bcb (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-81de14b4343547a1d5163fa1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-410a1f8e4460fff1ea4b5e0f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-9d64f5e0a3db32280761db97 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-61e0d59ff182cf08b5e3cfd6 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3bfb6d98de4a02b9f4b16762 (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-6fad9b5dc70a699a64b67a0b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-08870a8573391c08e7d0162f (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-3980ded894b3c9a171f60f79 (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-ec94a77eda6d240753b38b0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b","kind":"reference","title":"PC 124 training CAO 2021 art. 14 (historical, 2021-2022): complementary premium after one year in a construction growth-path job (BIB) for a young person who received a premium under art. 13, governed by the risk-groups CAO of 16 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"Artikel 14. Na een jaar tewerkstelling in het kader"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"van de bouwingroeibaanregeling (BIB-regeling)"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"wordt ook een aanvullende premie toegekend aan"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-c7256056988e0c8c23a7b7a4","quote":"de jongere die een premie genoot overeenkomstig"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"artikel 13 van deze overeenkomst. Deze"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"bepalingen van Hoofdstuk 5 van de cao van 16"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"Artikel 28. Na een jaar tewerkstelling in de regeling"},{"id":"e9","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"een premie van € 700 toe aan de jongere die een"},{"id":"e10","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-bce7ab4ee4b5f48ba717d3d0","quote":"gevolgd en met succes heeft voltooid, die door het"},{"id":"e11","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"2°) mag niet ouder zijn dan 26 jaar bij het sluiten van"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-81de14b4343547a1d5163fa1","quote":"Inhoudstafel van 20 september 2022"},{"id":"e17","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-9d64f5e0a3db32280761db97","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e18","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-61e0d59ff182cf08b5e3cfd6","quote":"(Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-a77e2baf103be1ce379f10a1","quote":"kent Constructiv een premie van 700 EUR toe aan de jongere"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-3980ded894b3c9a171f60f79","quote":"Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022."},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."},{"id":"e27","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"1°) is aan geen enkele leerplicht onderworpen,"},{"id":"e28","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"3°) mag niet als arbeider tewerkgesteld zijn geweest"},{"id":"e29","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"overeenkomst gedurende een periode van meer"},{"id":"e30","sourceId":"pc124-cao-2021-12-16-risk-groups","passageId":"p-cdfa9a81c3ca9ce69f90e45b","quote":"dan 12 maanden."}],"actor":{"text":"Young person who received a premium under art. 13 (three-year alternating training).","evidenceIds":["e4","e5"]},"action":{"text":"Is also granted a complementary premium after one year of employment under the construction growth-path scheme (BIB).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The complementary premium itself is determined by chapter 5 of the PC 124 CAO of 16 December 2021 on lasting integration, reintegration and training of risk groups. Chapter 5 of that agreement (archived as pc124-cao-2021-12-16-risk-groups) provides in art. 28 that, after one year of employment in the BIB scheme, Constructiv grants EUR 700 to the young person who followed and successfully completed a recognised alternating training and was then hired on a BIB contract; under art. 13 the young BIB worker is no longer subject to compulsory schooling (1°), is not older than 26 when the employment contract is concluded (2°) and has not worked as a manual worker in an undertaking covered by that agreement for more than 12 months (3°).","evidenceIds":["e6","e8","e9","e10","e11","e19","e27","e28","e29","e30"]}],"timing":[{"text":"After one year of employment in the BIB scheme; CAO in force from 1 September 2021 to 31 December 2022. It keeps its effects for the duration of agreements concluded in that period under Title II and Title III, chapter 5 (art. 75, second paragraph).","evidenceIds":["e1","e7","e24","e25","e26"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e20","e21","e22"]},{"text":"The risk-groups agreement of 16 December 2021 (169183/CO/124) was made generally binding by royal decree of 1 May 2022 (Official Gazette 20 September 2022), which reproduces it as its annex. Its art. 34 puts the risk-groups agreement in force on 1 January 2021 until 31 December 2022; since the decree was published on 20 September 2022, under art. 32 of the Act of 5 December 1968 its general binding effect runs from 20 September 2021, not from 1 January 2021.","evidenceIds":["e16","e17","e18","e23","e20","e21"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-c7256056988e0c8c23a7b7a4 and p-e091b962b8895edd79bb0faf (art. 14 continues on the latter, which the index labels 'Art. 13')).","The text limits the premium to young people who had a premium 'overeenkomstig artikel 13' (three-year training) and does not mention arts. 11 or 12; whether that is intended was not resolved. The amount and conditions are in chapter 5 of the risk-groups CAO of 16 December 2021 (169183/CO/124), now archived as pc124-cao-2021-12-16-risk-groups (deposited text, 1 January 2021 to 31 December 2022 under its art. 34, chapter 5 contracts keeping their effect; binding royal decree of 1 May 2022, Official Gazette 20 September 2022, archived as pc124-risk-groups-binding-royal-decree-2022-05-01, confirming FOD WASO's agreement search): EUR 700 after one year in the BIB scheme (art. 28), young workers at most 26 when the contract is concluded (art. 13). That art. 28 is the premium this art. 14 refers to is a reading of the two texts, not stated in either.","Paid within Constructiv's available resources (art. 15, same passage). No employer payroll item on the text.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 14 (complementary premium after one year in the construction growth-path scheme for a young person who had a premium under art. 13) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-737b051b-8de5-4804-84c8-c66cc06bf473 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","The Gazette annex of the risk-groups agreement (pc124-risk-groups-binding-royal-decree-2022-05-01) states the same EUR 700 premium after one year in the BIB scheme in art. 28.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e20, e21, e22): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The risk-groups timing entry now quotes art. 34 of that agreement (e23) and applies art. 32: in force 1 January 2021, generally binding from 20 September 2021 (Gazette of 20 September 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 14 (complementary premium after one year in the construction growth-path scheme for a young person who had a premium under art. 13).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the survival rule of art. 75 and all three conditions of art. 13 for the young worker were added."]}
```

## lk-94d596fb-056f-43bc-9cf3-7ff96b214452

- inputSha256: `f349d2f60efbc7f93bb1e1fce13b470e5276790a43b9eb676f5f3e268af7d411`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-b92962cd635dd71ede4cbcab (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc6d5b648a364277e62c2b3a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-travel-cao-binding-2015-04-10/p-fc7564fdbddba77a59f3f445 (context), pc124-travel-cao-binding-2015-04-10/p-da2947ab39f84a772225ea2c (cited), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-b51753c6cc02829dfb802ca4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-aa57b5f23eae2327da3cbbb4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2766dfe674011b9d151672db (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-94d596fb-056f-43bc-9cf3-7ff96b214452","kind":"obligation","title":"PC 124 written detail of daily kilometres and mobility allowance: quarterly under the 2011 text (historical, first quarter 2012 to 30 June 2014), monthly since July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"De werkgever is verplicht om per trimester een schrijftelijk detail af te geven aan de arbeider. Dit detail moet voor de eerste maal afgegeven worden voor het 1ste trimester 2012."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform § 3 van dit artikel, en het toegekende bedrag. Het wordt samen met de loonfiche voor de laatste maand van het trimester afgegeven."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc6d5b648a364277e62c2b3a","quote":"De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting."},{"id":"e5","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"De werkgever is verplicht om per maand een schriftelijk detail af te"},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"geven aan de arbeider. Dit detail moet voor de eerste maal maandelijks"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"afgegeven worden voor juli 2014."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"collectief), worden ze herbevestigd of wordt er een nieuw akkoord"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-da2947ab39f84a772225ea2c","quote":"gesloten tegen 30 september 2014."},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-aa57b5f23eae2327da3cbbb4","quote":"De werkgever is verplicht om per maand een schriftelijk detail af te geven aan de arbeider."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (first quarter 2012 to 30 June 2014): had to state the mobility allowance on the pay slip and give each worker a quarterly written detail listing, per day, the actually travelled kilometres (by the employer's calculation method) and the amount granted. Since July 2014 the detail is monthly (see timing; current rule lk-c065dfa8-d7d3-4033-aba4-daff86430744).","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The worker individually or the union delegation collectively can exempt the employer from the quarterly detail.","evidenceIds":["e4"]}],"timing":[{"text":"Until 30 June 2014: quarterly, delivered with the pay slip for the last month of the quarter; first for the first quarter of 2012.","evidenceIds":["e2","e3"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 9 of the 2014 agreement makes the written detail monthly, first for July 2014, delivered with the pay slip, with the same daily content and the same possibility of exemption by the worker or the union delegation; existing company-level agreements (individual or collective) had to be reconfirmed or replaced by a new agreement by 30 September 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2); its art. 9 keeps the monthly written detail. It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e16","e17","e18","e19","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Relevant to Flie's mileage and payroll export features but does not by itself define a file format; current form requirements not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Change 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The detail is now monthly, not quarterly: art. 9 of the PC 124 travel agreement of 30 September 2019, lk-c065dfa8-d7d3-4033-aba4-daff86430744 (the 2014-2019 monthly rule is lk-4cdca7b6-f3cc-464e-8882-cf817b56965f). Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 9 of the annexed text was quoted; the quarterly timing is now marked as applying until 30 June 2014. The effective date from 1 July 2014 is this reader's application of art. 32, to be confirmed. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","LR5 improvement 2026-12-11: the title and action now mark the quarterly detail as the historical rule of the 2011 text (first quarter 2012 to 30 June 2014) and point to the monthly rule: 2014-2019 in lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, current (art. 9 of the agreement of 30 September 2019) in lk-c065dfa8-d7d3-4033-aba4-daff86430744. A timing entry quotes the end of the 2014 agreement on 30 November 2019 (art. 12, §§ 1-2, and art. 9 of 156421 in the Gazette annex of the royal decree of 6 September 2020), and the 2014 timing entry now records that existing company-level exemption agreements had to be reconfirmed or replaced by 30 September 2014 (art. 9 of 123377). The record is kept for history; it is not superseded because its successors state different rules.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-9b544207-a699-4a65-aef1-e76b97525ff7

- inputSha256: `39aa4c9ce95c91c5bb8a0059d24288ab04f9c02d0b8b4a5fe29cde674ad01b90`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-cf0392686f3f69cf4a84a08d (context), fps-employment-posting-sheet-pc124-fr/p-32a0d5a30f5087becd450d16 (cited), fps-employment-posting-sheet-pc124-fr/p-35fa68168764e509ddb298c8 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (context), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (cited), fps-employment-posting-sheet-pc124-en/p-fa9b2c03d4f202f9baf36b5f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-144d8c996ebbe9f4c1eb2ab5 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-cccc1acf11550cebf4167fb7 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6780e0cfdd15b51e9c38671c (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-df281f6ba77501ca2b2c453b (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-7dc921eff98d1273d6002fc6 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4b47f5b037d39ffd79706ea4 (context), fps-employment-posting-sheet-pc124-en/p-e2eec1abb943ba98d0b5dc51 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-5fcc4da260a6cd6853dee24f (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-74bd948084b565bc505d5fc7 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-62b69b07b8d14c2f459bd7fd (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-acd2d8cfc34886f554f16d85 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-b86bbe7b0ce133f95547b41a (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b544207-a699-4a65-aef1-e76b97525ff7","kind":"financial","title":"PC 124 ready-mixed concrete (agreement 80435, art. 10): wage supplement of 10% of the scale hourly wage before 7 a.m. and after 7 p.m., or 25% after 10 p.m. and before 6 a.m., not cumulative","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Art. 10. Un supplément de salaire égal à 10% du taux horaire barémique est accordé pour les"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5888d9675434a7b370962362","quote":"Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work"},{"id":"e3","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke"},{"id":"e4","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"Een loontoeslag van 25 pct. wordt toegekend voor de prestaties"},{"id":"e5","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-7dc921eff98d1273d6002fc6","quote":"Artikel 10. Een loontoeslag van 10 % berekend op"},{"id":"e6","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-7dc921eff98d1273d6002fc6","quote":"Een loontoeslag van 25 % wordt toegekend voor"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Un supplément de salaire égal à 25% est accordé pour les prestations effectuées après 22 heures le"},{"id":"e8","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-74bd948084b565bc505d5fc7","quote":"in werking op 1 juli 2006."},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-acd2d8cfc34886f554f16d85","quote":"CAO van 22juni2006 CCT du 22 juin 2006"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of manual workers in an undertaking producing and/or supplying ready-mixed concrete (joint committee 124).","evidenceIds":["e1","e2"]},"action":{"text":"Pays a supplement of 10% of the scale hourly wage for work before 7 a.m. and after 7 p.m., and of 25% for work after 10 p.m. and before 6 a.m.","evidenceIds":["e3","e4","e5","e6","e1","e7","e2"]},"conditions":[{"text":"The 25% supplement cannot be combined with the 10% supplement.","evidenceIds":["e8"]}],"timing":[{"text":"Agreement 80435 (dated 22 June 2006 in its own text) is in force from 1 July 2006 for an indefinite period.","evidenceIds":["e9","e10","e11"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition), which dates the agreement 26 June 2006 and reproduces it as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2006, more than a year before 3 July 2008, so it binds generally from 3 July 2007 at the earliest. The royal decree of 13 June 2010 that binds the amending agreement 96323 dates the same agreement 22 June 2006.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19"]}],"quantities":[{"text":"10% of the scale hourly wage before 7 a.m. and after 7 p.m.; 25% after 10 p.m. and before 6 a.m.","evidenceIds":["e3","e4"]}],"limitations":["Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006' in both languages; the agreement itself and the 2026 amendment say 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The text gives the 10% rate 'berekend op het baremieke uurloon' and does not repeat that basis for the 25% rate; that the 25% is calculated on the same basis is a reading. Agreement 199091 of 19 March 2026 changes only the meal allowance of art. 11.","Split on 23 December 2026 from lk-c04b75c5-817c-4236-9627-4ad593b13db5; this record states only the wage supplements of art. 10.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-c04b75c5-817c-4236-9627-4ad593b13db5","evidenceIds":["e3"],"note":"Atomic successor: the wage supplements of art. 10."}]}
```

## lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9

- inputSha256: `aab8486bee46dc8286a6fc4fa15c161fb4b9a00a452ab533d0735a73f261bbb2`
- dependencyDigests: `{}`
- passages: pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (context), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (cited), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (cited), pc124-travel-cao-binding-2024-09-01/p-e05501551ca4f67864fda369 (context), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (cited), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9","kind":"reference","title":"Royal decree of 1 September 2024 (Gazette 7 January 2025) declares generally binding the PC 124 CAO of 26 June 2023 (181686/CO/124) amending the 2019 travel-cost CAO; the agreement is in force from 1 September 2023, generally binding by the decree from 7 January 2024 (art. 32 of the Act of 5 December 1968)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e2","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)"},{"id":"e3","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e4","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-48f90d63dc4170dea69a6f19","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)"},{"id":"e5","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-f10d37be0057b8e753a4cd24","quote":"te wijzigen."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-f10d37be0057b8e753a4cd24","quote":"Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c35d901a488c4c48d9861cb4","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e48e5738f9a37663b00c4bf9","quote":"Gelet op het verzoek van het Paritair Comit"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"The King (royal decree of 1 September 2024, on the request of PC 124).","evidenceIds":["e1","e10"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 26 June 2023 whose purpose is to amend the travel-cost agreement of 30 September 2019 (156421/CO/124); its annex replaces the art. 5 § 4 table for workers travelling alone to the site in a company vehicle, replaces art. 6 (bicycle allowance at the CAO no. 164 rate) and replaces art. 10, first paragraph (mobility day from 30,000 km a year).","evidenceIds":["e1","e2","e3","e5","e6","e11","e12","e13","e14","e15"]},"timing":[{"text":"The annexed agreement (registered 21 August 2023) enters into force on 1 September 2023 with the same validity and notice terms as the 2019 agreement it amends.","evidenceIds":["e4","e7","e8"]},{"text":"Decree dated 1 September 2024; Official Gazette of 7 January 2025 (Gazette PDF reference on the archived page).","evidenceIds":["e1","e9"]},{"text":"Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication. The agreement entered into force on 1 September 2023 and the decree was published in the Gazette of 7 January 2025, more than one year later, so the general binding effect by this decree runs from 7 January 2024, not from 1 September 2023. From 1 September 2023 to 6 January 2024 the agreement bound the signatory organisations and the employers that are members of them (art. 19 of the Act); whether and from when it bound other PC 124 employers in that period under art. 26 of the Act depends on the date of the notice of deposit published under art. 25, which is not archived, so that position is unknown.","evidenceIds":["e7","e9","e16","e17","e18"]}],"limitations":["Research package rq-7b0817663e76b89ca8f6344850a5f8bf. Assigned passages cited here: p-e48e5738f9a37663b00c4bf9 (title and preamble), p-e2546be1be955c0f2a6e3c91 (art. 1), p-48f90d63dc4170dea69a6f19 (art. 2 and annex heading), p-f10d37be0057b8e753a4cd24 (annex art. 2) and p-ec08af7588c73f51f927e13e (annex art. 6); p-c35d901a488c4c48d9861cb4 (page footer) is context.","The substantive annex articles (art. 3 table, p-6891b8ffff0f71a68f016629; art. 4 bicycle allowance, p-c9161992e2d90cd627b15edb; art. 5 mobility day, p-764f2e088b03c8b93b717d9d) are already stated from the deposited CAO in existing propositions lk-626f9514-9255-4ffa-bcc1-726b7479ea6b (base amounts 0.1000-0.1261 EUR/km), lk-1983b488-67dc-458e-af80-61a4e74a59df (bicycle allowance) and lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4 (mobility day 30,000 km, then 28,500 km); the Gazette annex was compared and matches (including the first band '0 tot 59 km'), so they are not duplicated. The summary of the three amendments in the action is read from those annex passages.","Later amendment: the CAO of 5 February 2026 (198496/CO/124) amends arts. 6 and 10 again (bicycle EUR 0.32/km from 1 October 2026; 28,500 km from 1 January 2026) and, by its art. 3, adds a fourth paragraph to art. 1 of the 2019 agreement: trips to and from the places where scheduled winter trainings are given give rise to travel-cost reimbursement and mobility allowance (deposited text pc124-cao-2026-02-05-travel, p-5b1e1b74edfb9dc667719693; added LR5 2026-12-11); no royal decree making that agreement binding is archived.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 extends its normative provisions to all employers and workers within the committee's scope; that general effect is stated from the Act's mechanism and the decree's wording, and the date from which the binding effect runs follows from art. 32 of the Act (see timing: 7 January 2024) [corrected LR5 2026-12-11].","The Gazette publication date is taken from the archived page footer, not from the decree text.","For Flie (E3 mileage), the amended company-vehicle table, bicycle allowance and mobility-day threshold apply to all PC 124 employers by this decree from 7 January 2024 (art. 32 of the Act of 5 December 1968); from 1 September 2023 to 6 January 2024 they bind the signatory organisations and their members, and whether they bind other PC 124 employers in that period is unknown (the art. 25 deposit notice is not archived) [corrected LR5 2026-12-11; earlier text: from 1 September 2023].","Correction of 10 December 2026: the annex changes named in the action (art. 3 replacing the art. 5 § 4 table, art. 4 replacing art. 6, art. 5 replacing art. 10, first paragraph) are now quoted from the Gazette annex (e11 to e15).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: a timing entry quoting art. 32 (collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d) and art. 19 (p-384076158ee5caffb9ca3388) of the Act of 5 December 1968 was added: published on 7 January 2025, the decree makes the agreement (in force 1 September 2023) generally binding from 7 January 2024 only. The 'For Flie' limitation that put general binding effect on 1 September 2023 and the sentence saying the binding date was not verified from the Act were corrected, and the double comma removed. The position of non-member employers from 1 September 2023 to 6 January 2024 under art. 26 (p-a697d61c3b1144682431b98f) depends on the unarchived art. 25 deposit notice and stays unknown. The art. 1 amendment by the 2026 agreement was named in the later-amendment limitation.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb

- inputSha256: `15fb8255ca4b79dfb1e87c015325a05541181c48443cd2b624bc3c2239581b59`
- dependencyDigests: `{"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418": "1f3a5f0b9db5f7dfb8cfe363fd751c86b259d91ec888a644c223fd48d37e1606"}`
- passages: pc124-training-employment-cao-2021-12-16/p-403ab7e8ec6d66c1fd6a6116 (context), pc124-training-employment-cao-2021-12-16/p-d34e974b62911e2f818487f1 (cited), pc124-training-employment-cao-2021-12-16/p-e6a9334d45901d53efca8c5e (cited), pc124-training-employment-cao-2021-12-16/p-5bc5e6b25743bc292b0ecbbd (cited), pc124-training-employment-cao-2021-12-16/p-41f65fa6c2ad6161b01f84e9 (context), pc124-training-employment-cao-2021-12-16/p-436a6ee16f19fa20da5f3962 (cited), pc124-training-employment-cao-2021-12-16/p-336b8199708dbdc48349beef (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-c7754e5361b5532951a674f4 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-69f436bbe25aeecbf21c0c09 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-254316d5fdce564a1df26aae (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-278a7df193c0d6addcdf4006 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eef5322448fea8fdd656ffb0 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-7ee4a4f90e19b2c537df2bdf (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a8fea41f2233beba1874d978 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-65527ee480f5a3420b856fc3 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b677c4ed960a3a0b4e91557e (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6b394aea195c429377933a3d (cited), pc124-training-employment-cao-2021-12-16/p-ad1aa5a00544f4043f15c72d (context), pc124-training-employment-cao-2021-12-16/p-1545778ab61106865117c066 (cited), pc124-training-employment-cao-2021-12-16/p-bf0463d41abfed834c083a36 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb","kind":"financial","title":"PC 124 training CAO 2021 art. 31 §§ 3-4 (historical, 2021-2022): for weekday training recognised for paid educational leave, Constructiv advances EUR 25 per hour and tops it up by the difference between the regional wage-cost intervention and EUR 15","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d34e974b62911e2f818487f1","quote":"regeling betaald educatief verlof georganiseerd"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"toestaat om Constructiv aan te stellen om alle"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"kalenderjaar de minimumduur bereikt van de"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"§ 4. Als de opleiding aanleiding geeft tot een"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"tussenkomst van de bevoegde gewestelijke of"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"zover het niet om een bedrijfsinterne opleiding gaat,"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"aangevuld met een bijkomend bedrag dat"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"overeenstemt met het verschil tussen de"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"het bedrag van € 15. Dit bijkomende bedrag wordt"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"uitbetaald aan de onderneming bij de definitieve"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"afrekening die plaatsvindt vóór het einde van het"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"kwartaal dat volgt op de periode bedoeld bij artikel"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6a9334d45901d53efca8c5e","quote":"betalingen aan Constructiv verschuldigd zijn, met"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6a9334d45901d53efca8c5e","quote":"weerverletzegels, worden uitgesloten uit de"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e20","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-69f436bbe25aeecbf21c0c09","quote":"§ 3. Als het aantal opleidingsuren gevolgd per werknemer en per jaar dat begint op 1 september en eindigt op 31 augustus van het volgende kalenderjaar de minimumduur bereikt van de opleidingen erkend in het kader van de regeling betaald educatief verlof"},{"id":"e25","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-69f436bbe25aeecbf21c0c09","quote":"de onderneming toestaat om Constructiv aan te stellen om alle administratieve en financiële opvolging van haar dossier uit te voeren."},{"id":"e26","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-eef5322448fea8fdd656ffb0","quote":"Om in aanmerking te komen voor de sectorale steunmaatregelen waarin de artikelen 30 en 31 van deze overeenkomst voorzien, moet de beroepsopleiding worden georganiseerd door een opleidingscentrum dat over een structurele sectorale erkenning beschikt"},{"id":"e27","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a8fea41f2233beba1874d978","quote":"kent Constructiv de sectorale tussenkomst toe als het centrum beschikt over een erkenning verleend door Constructiv of een dergelijke erkenning heeft behaald"},{"id":"e28","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b677c4ed960a3a0b4e91557e","quote":"In dit geval zal geen enkele tussenkomst ten laste van Constructiv vallen."},{"id":"e29","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-6b394aea195c429377933a3d","quote":"heeft de werkgever de keuze om zijn aanvraag tot terugbetaling rechtstreeks naar de bevoegde gewestelijke administratie te sturen of een beroep te doen op het stelsel van \"terugbetaling-indeplaatsstelling\""},{"id":"e30","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-278a7df193c0d6addcdf4006","quote":"Ongeacht de in het kader van § § 5 en 6 gemaakte keuze, kan de onderneming Constructiv opdracht geven"},{"id":"e31","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"§ 3. De bij artikels 30 en 31 van deze overeenkomst"},{"id":"e32","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"gecumuleerd met de premies die werden"}],"actor":{"text":"PC 124 undertaking whose workers follow weekday training recognised by Constructiv for paid educational leave (Recovery Act of 22 January 1985, chapter 4 section 6).","evidenceIds":["e1","e4"]},"action":{"text":"Receives from Constructiv an advance of EUR 25 per hour of training actually followed and, where a regional or community authority intervenes in the wage costs, an additional amount equal to the difference between that regional intervention and EUR 15.","evidenceIds":["e2","e5","e6","e8","e9","e10"]},"conditions":[{"text":"Art. 31 § 3 (context): the hours followed per worker in the year 1 September-31 August reach the minimum duration of trainings recognised for paid educational leave, and the regional rules applicable to the establishment unit allow the undertaking to mandate Constructiv for the full administrative and financial follow-up (sector 'reimbursement-subrogation' system).","evidenceIds":["e4","e3","e24","e25"]},{"text":"The top-up applies only if the training is not an in-company training.","evidenceIds":["e7"]},{"text":"Art. 32 §§ 1 and 3 (cumulative eligibility condition for all sector support under arts. 30 and 31, recorded separately as lk-2d23fe78-1ae2-4d27-b4f4-3738baead418): the training is organised by a training centre with structural sector recognition under one of the listed public and sector partners (VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie, FEMA), or by another centre that has or has obtained a recognition granted by Constructiv.","evidenceIds":["e26","e27"]},{"text":"Art. 31 §§ 6-7 (context): where the regional rules allow the sector 'reimbursement-subrogation' system, the employer may choose either to send its reimbursement claim directly to the competent regional administration or to use the sector system; whatever the choice under §§ 5 and 6, the undertaking may mandate Constructiv for the full administrative and financial follow-up of its dossier. The text does not say expressly whether the Constructiv advance is paid when the employer chooses the direct regional route, nor how a § 7 mandate relates to the advance where the sector system cannot be applied (§ 5); not resolved.","evidenceIds":["e29","e30"]}],"exceptions":[{"text":"Art. 31 § 2 (context): employers that still owe Constructiv payments, including for the fidelity and bad-weather stamps, are excluded from the sector system until they have regularised.","evidenceIds":["e14","e15"]},{"text":"Art. 31 § 5 (context): where the sector 'reimbursement-subrogation' system cannot be applied, the employer sends its reimbursement claim to the competent regional administration and no intervention is borne by Constructiv (no advance and no top-up).","evidenceIds":["e28"]},{"text":"Art. 55 § 3 (context, recorded as lk-72b6266c-dd27-41f2-ab5f-db19907c521e): the advantages of arts. 30 and 31 may not be cumulated with the premiums set by the collective agreement referred to in art. 55 § 1.","evidenceIds":["e31","e32"]}],"timing":[{"text":"The additional amount is paid at the final settlement before the end of the quarter following the period referred to in art. 30 § 2 (the 1 September-31 August year).","evidenceIds":["e11","e12","e13"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e16"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"Advance EUR 25 per hour actually followed; top-up = difference between the regional intervention and EUR 15.","evidenceIds":["e2","e9","e10"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-436a6ee16f19fa20da5f3962, which the index labels 'Art. 23 § 4'; it is art. 31 § 4 (its § 3 reference and the reference to art. 30 § 2 confirm the numbering). Art. 31 §§ 1-3 (p-d34e974b62911e2f818487f1, p-e6a9334d45901d53efca8c5e, p-5bc5e6b25743bc292b0ecbbd) are context).","The opening words of art. 31 § 3 are lost in the deposited PDF's text layer (page 11, garbled bottom line); the Dutch Gazette annex 1 of the royal decree of 7 October 2022 gives § 3 in full and confirms the reading (p-69f436bbe25aeecbf21c0c09) [updated LR5 2026-12-11; earlier text: reconstructed from the surviving lines]. The text does not say in which direction the 'difference' is calculated if the regional intervention exceeds EUR 15; the arithmetic was not resolved.","Paid educational leave has since been regionalised (for example Flemish training leave); the regional rules and amounts were not read. Training hours themselves are paid as normal wage by the employer (art. 29, context).","For Flie: concerns company reimbursements, not worker pay; recorded for training-cost history only.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 31, §§ 3 and 4 (EUR 25.00 advance; top-up by the difference with EUR 15.00) [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e21, e22, e23): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 31, §§ 3 and 4 (EUR 25.00 advance; top-up by the difference with EUR 15.00). Art. 31, § 3 is now also quoted from the Dutch Gazette annex 1 (e24, e25), which gives the paragraph in full and confirms the reading reconstructed from the deposited PDF; the reconstruction caveat was updated.","Negative scenario: training given by a centre that is neither structurally recognised under a listed partner nor recognised by Constructiv (art. 32 §§ 1 and 3) gives no advance and no top-up; an in-company training can give the advance but not the top-up (§ 4); where the regional rules do not allow the subrogation system, Constructiv pays nothing (§ 5).","LR5 improvement 2026-12-11: added the cumulative eligibility condition of art. 32 §§ 1 and 3 (training by a structurally recognised centre of the listed partners or a Constructiv-recognised centre; e26, e27) with a DEPENDS_ON edge to lk-2d23fe78-1ae2-4d27-b4f4-3738baead418; added art. 31 § 5 (no Constructiv intervention where the subrogation system cannot apply; e28), § 6 (employer's choice of the direct regional route; e29), § 7 (e30) and the art. 55 § 3 non-cumulation rule (lk-72b6266c-dd27-41f2-ab5f-db19907c521e; e31, e32), quoted from the Dutch Gazette annex 1 and the deposited text.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968, pc124-training-cao-2021-binding-royal-decree-2022-10-07 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418","evidenceIds":["e26","e27"],"note":"Art. 32 § 1 makes eligibility for the sector support of arts. 30 and 31 (including this advance and top-up) conditional on the training being organised by a structurally recognised centre of the listed partners; § 3 extends it to centres recognised by Constructiv. The target records that condition."}]}
```

## lk-ab2fe062-e476-42d7-ac89-ef4c0911c429

- inputSha256: `df8423f20038d0d751fa4d032bf4179cf86ccf4ae296924f0d13884608aaaa81`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-69788da4426985f03bda3db5 (context), pc124-training-employment-cao-2021-12-16/p-fdc691ca89255ea38349680e (cited), pc124-training-employment-cao-2021-12-16/p-83dcd907764ad6ed47fd13c6 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab2fe062-e476-42d7-ac89-ef4c0911c429","kind":"financial","title":"PC 124 training CAO 2021 art. 35 § 1 (historical, 2021-2022): Constructiv refunds the employer EUR 10 per hour of evening or Saturday training, evening training capped at 40 hours per worker per year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"zaterdagopleiding betrokken arbeider voldoet aan"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"arbeidsovereenkomst bedoeld in artikel 55, § 1 om"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"de werkgever een forfaitair bedrag van € 10 per"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"effectief gevolgd opleidingsuur terug."},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"deze terugbetaling beperkt tot 40 uur per"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"september en eindigt op 31 augustus van het"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Constructiv (sector fund), towards a PC 124 employer whose worker follows a vocational evening or Saturday training at the competent training centre.","evidenceIds":["e1","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Constructiv bears part of the training cost by refunding the employer a flat EUR 10 per training hour actually followed.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker meets the conditions for a premium under the separate collective agreement referred to in art. 55 § 1 (employment or training premiums).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For training organised in the evening the refund is limited to 40 hours per worker per year running from 1 September to 31 August.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Training year 1 September - 31 August; agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e6","e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"EUR 10 per hour actually followed; evening training at most 40 hours per worker per year.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-fdc691ca89255ea38349680e is art. 35 § 1 (chapter 4 of Title III, evening or Saturday training).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 35, § 1 (EUR 10.00 per hour; evening training capped at 40 hours) [corrected LR5 2026-12-11; earlier text: could not be read].","The successor rule for 2023 onwards is existing proposition lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6 (art. 43 of the CAO of 26 June 2023, same amounts); this proposition records the 2021-2022 version only. Art. 35 § 2 (Constructiv's management committee lists the training centres that open the right to the refund) is procedural and not proposed.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the refund goes to the employer and depends on hours actually attended; attendance records per worker and per training year (September-August) would support a claim. Not verified how Constructiv processes claims.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e12, e13, e14): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 35, § 1 (EUR 10.00 per hour; evening training capped at 40 hours).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-d068f894-2ae0-4532-91e4-256a26f1762c

- inputSha256: `615860ba416c1dc568a0e02f2b2382e3215eb0fb4d6eebf4cc7fcd20f7935933`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-814e4223f3eeffab6eae5920 (context), pc124-training-employment-cao-2021-12-16/p-e6bca10949a10df821933ddb (cited), pc124-training-employment-cao-2021-12-16/p-905df2e6c119c52c9b1490e6 (cited), pc124-training-employment-cao-2021-12-16/p-da1f2123a8a9e715e76bf712 (context), pc124-training-employment-cao-2021-12-16/p-9ea9fd02413f94bd6d36f399 (cited), pc124-training-employment-cao-2021-12-16/p-399fb23ea6b7f9ca79c21a07 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d068f894-2ae0-4532-91e4-256a26f1762c","kind":"obligation","title":"PC 124 training CAO 2021 art. 6 §§ 1-2 (historical, 1 September 2021-31 December 2022): to use the sector training and employment schemes the employer completes the training table and returns it via the local employers' organisation to Constructiv's regional manager","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"Artikel 6. § 1. Om gebruik te kunnen maken van de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"werkgever de opleidingstabel gebruiken en"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"Wordt met de opleidingstabel gelijkgesteld de eer-"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"ste aanvraag om gebruik te kunnen maken van één"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"spreid door de lokale werkgeversorganisaties."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"gevuld, moet ze terugsturen naar de lokale werkge-"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"overmaakt aan de bevoegde regiomanager van"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-9ea9fd02413f94bd6d36f399","quote":"pleegt de werkgever de syndicale afvaardiging over"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer that wants to use the training and employment schemes organised by the CAO of 16 December 2021.","evidenceIds":["e1"]},"action":{"text":"Must use and complete the training table (opleidingstabel).","evidenceIds":["e2"]},"conditions":[{"text":"The employer's first application to use one of the schemes is treated as the training table.","evidenceIds":["e3","e4"]},{"text":"The table is distributed by the local employers' organisations; once completed, the employer returns it to a local employers' organisation, which forwards it to the competent Constructiv regional manager.","evidenceIds":["e5","e6","e7"]},{"text":"Related separate duty, not a precondition for using or returning the training table (art. 6 § 4, context): where there is a union delegation, the employer consults it, by analogy with art. 8 of national CAO no. 9, on how the schemes in the training table are applied in the company.","evidenceIds":["e8"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e9"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-e6bca10949a10df821933ddb and p-905df2e6c119c52c9b1490e6, art. 6 §§ 1-2; art. 6 § 4 p-9ea9fd02413f94bd6d36f399 is context).","The duty to consult the union delegation (art. 6, § 4) is a separate duty. It stays here, marked as such, because it concerns only the schemes in the training table of the same article and the agreement ended on 31 December 2022.","Art. 6 § 3 (context, not cited): the regional manager contacts the employer to put the schemes into operation and compiles a training dossier holding only the table and the documents needed.","For Flie: an administrative precondition for sector training support; no worker-facing rule.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 6, §§ 1, 2 and 4 [corrected LR5 2026-12-11; earlier text: could not be read].","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-52e05ac6-9365-4576-908b-53c657fbc87d (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e14, e15, e16): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 6, §§ 1, 2 and 4. The art. 6, § 4 entry was reworded: consulting the union delegation is a separate duty triggered by the existence of a union delegation, not a precondition for completing and returning the training table; it stays filed under conditions only because the record has no other place for it.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the reason for keeping the consultation duty in this record is stated."]}
```

## lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c

- inputSha256: `0ea33b1661cbd21ed44ab608a6e3c6311ea4a42580a10200b76d4f58a5983009`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-73c63ccbbc4ca3b9710e677c (cited), fps-employment-posting-sheet-pc124-en/p-41b446d05349fe404d59b5d4 (cited), fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e5aea19b5570f74d9e619730 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e9314f53589aeb32f3931dde (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-fba98551d6ff4b4a6abe13e4 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-510eeb102fe6545ae73a5de3 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-8e621a5018fba82c21b5d594 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-541d74391833e1f1e27a5fac (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e82fb505221191bf9f81339f (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-2daf2afadd7924b219a2c77c (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-bd9b4d8616997908cff4aecb (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-4d92c63a1e92b15b9297791e (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-687f69158c9553dc25e22d3b (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-6c32c084910966b48b099de7 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-676c6abd1bf6909b1f5b5326 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-cf6bacf9d2b81d5c8cbabc7a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-1871a46469b2d5845039bf58 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-e912e9fa29063c71aaeaa0eb (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-97ba58746f2ae32abe6948fd (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c","kind":"obligation","title":"PC 124 ready-mixed concrete: start between 6 and 9 a.m.; worker entitled to a full 8-hour day, possibly on other plant tasks at the normal function's wage, save shorter days of at least 6 hours under the art. 4bis § 4 regime","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"such a case, the wages of their normal function are guaranteed."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73c63ccbbc4ca3b9710e677c","quote":"Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-927f346d78496cc2a107dc6d","quote":"§ 3. The working hours are spread over the first five days of the week."},{"id":"e6","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"telle que fixée par le règlement de travail soit"},{"id":"e7","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"zoals vastgesteld in het arbeidsreglement wordt"},{"id":"e8","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"arbeidsdag kan worden vastgesteld tussen 6 uur"},{"id":"e9","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"de leur fonction normale est garanti."},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-541d74391833e1f1e27a5fac","quote":"cinq premiers jours de la semaine."},{"id":"e12","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"Artikel 3. De artikelen 3 en 4 van de voormelde"},{"id":"e13","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"fixée par le règlement de travail soit respectée."},{"id":"e14","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-4d92c63a1e92b15b9297791e","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e15","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-687f69158c9553dc25e22d3b","quote":"cinq premiers jours de la semaine."},{"id":"e16","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-cf6bacf9d2b81d5c8cbabc7a","quote":"treedt in werking op 1 oktober 2009. Zij heeft"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e21","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover-"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-67d96507cd12dc7b40c24541","quote":"§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e33","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e34","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e35","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"§ 4. Boven een pot van 24 uren die onder de vorm van volledige"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"uurrelingen van kortere duur dan in de artikel 3, § 2 van deze"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e42","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e43","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e44","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."}],"actor":{"text":"Employer of manual workers in a company producing and/or supplying ready-mixed concrete.","evidenceIds":["e1","e31","e32"]},"action":{"text":"Must give the worker a full working day of 8 hours regardless of starting time, save where the shorter-schedule regime of art. 4bis § 4 has been introduced (see exceptions); to fill the day the worker may be deployed on other tasks inherent to the concrete plant, with the wage of the normal function guaranteed.","evidenceIds":["e1","e2","e3","e9","e10","e14"]},"conditions":[{"text":"Normal start between 6 a.m. and 9 a.m. at the latest; the start may change individually and from day to day provided the notification procedure laid down in the work rules is respected (art. 3 § 1, Dutch and French, in the 2006 text and unchanged in the text replaced by agreement 96323; the English sheet wrongly says 'laid down in the Labour Act'); hours spread over the first five days of the week (art. 3 § 3 as replaced).","evidenceIds":["e4","e5","e8","e6","e7","e11","e13","e15"]}],"exceptions":[{"text":"Art. 4bis § 4 of agreement 80435, inserted by art. 3 of agreement 96323 (generally binding from 1 October 2009): above a pot of 24 hours to be recovered as full days, the 40-hour weekly average of art. 4 § 2 may be kept by schedules shorter than the duration prescribed in art. 3 § 2; the daily working time may then not be less than 6 hours, the working day may not be interrupted and negative balances are forbidden. Under art. 7 § 5, added by art. 5 of agreement 96323, this regime may be introduced only with the agreement of the union delegation or, where there is none, of the workers, that agreement being submitted through an employers' organisation to the joint committee for approval. Without that agreement, or within the first 24 hours of the pot, the full 8-hour day of art. 3 § 2 applies. The regime itself is stated in lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d.","evidenceIds":["e27","e36","e37","e38","e39","e40","e41","e42","e43","e44"]}],"timing":[{"text":"Arts. 3 and 4 of agreement 80435 read as replaced by agreement 96323 of 8 October 2009, in force from 1 October 2009.","evidenceIds":["e12","e16"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition) and the amending agreement 96323/CO/124 by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); both reproduce the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 80435 starts on 1 July 2006 and so binds generally from 3 July 2007 at the earliest; 96323 starts on 1 October 2009, less than a year before 20 August 2010, so the replaced arts. 3 and 4 bind generally from 1 October 2009.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},{"text":"No later amendment of arts. 3 and 4 is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e33","e34","e35"]}],"limitations":["Research package rq-0853f8fa53cce28e580ed95798aeb8c8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-73c63ccbbc4ca3b9710e677c, p-927f346d78496cc2a107dc6d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006'; the agreement itself says 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-73c63ccbbc4ca3b9710e677c and p-927f346d78496cc2a107dc6d are context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Change 2026-12-08: no claim changed at that time. The French sheet version of art. 3, § 1 (FR p-38d80d16c3feaacb9148a9bd) makes the daily individual change of starting time conditional on 'la procédure de notification telle que fixée par le règlement de travail' (the notification procedure in the work rules), where the English sheet says 'laid down in the Labour Act'. § 2 and § 3 read the same (French: the worker 'se voit garantir' a full day of eight hours).","Text update 2026-12-08: checked against the deposited text of agreement 80435/CO/124 (pc124-cao-2006-06-22-ready-mixed-work-regimes). Art. 3 § 1 says in Dutch ('zoals vastgesteld in het arbeidsreglement') and in French that the notification procedure is the one in the work rules; the condition was corrected and the English sheet's 'Labour Act' is recorded as a sheet error. § 2 (full day of eight hours, other plant tasks, wage of the normal function) and § 3 (first five days of the week, printed after art. 4 § 2 in the 2006 text) are confirmed. Still open: the agreement does not describe the notification procedure, which each company's work rules must contain; for the amending agreement 96323 of 8 October 2009 see the second text update; the 2026 amendment 199091 changes art. 11 only; the royal decree of 18 May 2008 binding 80435 is not in the copy.","Text update 2026-12-08 (second): agreement 96323/CO/124 of 8 October 2009 (pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment) is now archived and was read. It replaces arts. 3 and 4 of 80435 from 1 October 2009. The replaced art. 3 keeps the same wording on the points claimed here: start between 6 and 9 a.m., notification procedure in the work rules, full day of eight hours with other plant tasks at the wage of the normal function (§ 2), and the first five days of the week, now placed as art. 3 § 3 as on the sheet. The claims are unchanged in substance; agreement quotes and a timing entry were added. Not described here: the replaced art. 4 and the new arts. 4bis and 4ter (10-hour day, 11 hours of rest, yearly average of 40 hours, compensatory rest). Still open: the binding royal decrees for 80435 and 96323 are not in the copies; other amendments of arts. 3 and 4 after 2009 were not searched for.","Update 2026-12-09: the royal decrees of 18 May 2008 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18) and 13 June 2010 (pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13) are now archived and were read. They settle the point left open on 8 December ('the binding royal decrees for 80435 and 96323 are not in the copies'): both agreements are generally binding, 80435 from 3 July 2007 at the earliest and the replaced arts. 3 and 4 from 1 October 2009. The Gazette annexes read as the deposited texts on the points claimed here (6 to 9 a.m.; notification procedure 'zoals vastgesteld in het arbeidsreglement'; full day of eight hours with other plant tasks at the wage of the normal function; first five days of the week as art. 3 § 3 in the 2009 text). The effective dates are this reader's application of art. 32 to the dates in the decrees, to be confirmed. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. Still open: amendments of arts. 3 and 4 after 2009 were not searched for; the notification procedure itself is left to each company's work rules.","LR5 improvement 2026-12-11: the actor now cites art. 1 of agreement 80435 in the Gazette annex of the royal decree of 18 May 2008, not only the posting sheet. The open point 'amendments of arts. 3 and 4 after 2009 were not searched for' (text updates of 8 and 9 December) is closed as far as the archive goes: the 2026 amending agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only (timing entry). That agreement is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","LR5 improvement 2026-12-15: the record stated the full 8-hour day of art. 3 § 2 without its derogation. Art. 4bis § 4 (inserted by agreement 96323) allows, above a 24-hour pot recovered as full days, schedules shorter than the art. 3 § 2 duration with a minimum of 6 uninterrupted hours a day and no negative balance, subject to the agreement required by art. 7 § 5 (added by art. 5 of 96323). This exception was added from the Gazette annex of the royal decree of 13 June 2010 (Dutch quotes; the French column reads the same), and the title and action now name it. Whether a given company has introduced that regime with the required agreement and joint-committee approval is a company fact, unknown here. A negative scenario: a worker starting at 9 a.m. in a company without the art. 4bis § 4 regime who is sent home after 6 hours is outside the exception, so the full 8-hour day applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-training-employment-cao-2021-12-16 p-6dcca5a52b8b7a832ca1366b (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Hoofdstuk 2. Aanmoedigingspremies voor Chapitre 2. Primes d'encouragement aux
alternerende jongeren jeunes en alternance
```

### pc124-training-employment-cao-2021-12-16 p-edc060ba716d6479065d7fd7 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €
wordt door Constructiv toegekend aan de jongere est octroyée par Constructiv au jeune qui, après
die met succes een door de gemeenschappen en avoir terminé avec succès une formation en
gewesten georganiseerde alternerende opleiding alternance d'une durée minimale d'1 an organisée
met een minimale duur van ten minste één jaar par les communautés et les régions qui a été
heeft voltooid, die door het in artikel 23 van de reconnue par le Comité de gestion prévu à l'article
statuten van Constructiv overeenkomstig artikel 23 des statuts de Constructiv conformément à
2, § 3 van deze overeenkomst bedoelde l'article 2, § 3 de cette convention, est embauché
Beheerscomité is erkend wordt aangeworven in een dans une entreprise visée à l'article 1er de cette
onderneming bedoeld bij artikelivan deze convention dans le cadre d'une convention
overeenkomst in het kader van een d'emploi-tremplin construction (ETC) telle que
bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 16 décembre
bepaald bij Hoofdstuk 5 van de cao van 16 2021 relative à l'insertion durable, réinsertion et
december 2021 over duurzame beroepsintegratie, formation professionnelle des groupes à risque.
herintegratie en opleiding van risicogroepen.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 4
```

### pc124-training-employment-cao-2021-12-16 p-629c777fcf0d167ccf2d736c (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 12. § 1. Wanneer een door de Article 12. § 1er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van se déroule sur une durée de 2 ans, une prime
twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par
Constructiv een aanmoedigingspremie van € 400 Constructiv au jeune qui a terminé avec succès sa
toegekend aan de jongere die met succes zijn première année pour autant qu'il soit toujours actif
eerste jaar heeft voltooid, op voorwaarde dat hij aan à la fin du premier trimestre de sa deuxième année
het einde van het eerste kwartaal van zijn tweede de formation.
opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la première année de formation.
van het eerste opleidingsjaar.
```

### pc124-training-employment-cao-2021-12-16 p-2ec382bb78d5af87b807cd43 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
§ 2. Wanneer een jongere die met succes een § 2. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bepaald bij § 1 van dit artikel conditions prévues par Ie § 1er de cet article est
wordt aangeworven in een onderneming bedoeld bij embauché dans une entreprise visée à l'article 1er
artikelivan deze overeenkomst in het kader van de cette convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB), zoals d'emploi-tremplin construction (ETC), telle que
bepaald bij Hoofdstuk 5 van de cao van 16 définie par le Chapitre 5 de la CCT du 16 décembre
december 2021 wordt de aanmoedigingspremie 2021, la prime d'encouragement prévue par l'article
bedoeld bij artikel 11 van deze overeenkomst hem 11 de cette convention lui est octroyée par
door Constructiv toegekend. Constructiv.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-training-employment-cao-2021-12-16 p-e8ecb322b4eee6b04224865a (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
Artikel 13. § 1. Wanneer een door de Article 13. § t=. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van drie se déroule sur une durée de 3 ans, une prime
jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par
een aanmoedigingspremie van € 400 toegekend Constructiv au jeune qui a terminé avec succès sa
aan de jongere op voorwaarde dat hij aan het einde première année pour autant qu'il soit toujours actif
van het eerste kwartaal van zijn tweede à la fin du premier trimestre de sa deuxième année
opleidingsjaar nog actief is. de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la deuxième année de formation.
van het tweede opleidingsjaar.
```

### pc124-training-employment-cao-2021-12-16 p-d384a3d8257f36907a3ceb98 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381)

```text
§ 2. Wanneer de jongere met succes zijn tweede § 2. Lorsque le jeune a terminé avec succès sa
opleidingsjaar heeft voltooid, dan wordt door deuxième année de formation, une prime
Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 5
aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième
opleidingsjaar nog actief is. année de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald eind december van payée au plus tôt à la fin du mois de décembre de
het derde opleidingsjaar. la troisième année de formation.
```

### pc124-training-employment-cao-2021-12-16 p-ba088acb410d403240c0918b (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
§ 3. Wanneer een jongere met succes een § 3. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bedoeld bij paragraaf 1 van dit conditions prévues par le paragraphe 1er de cet
artikel wordt aangeworven in een onderneming article est embauché dans une entreprise visée à
bedoeld bij artikelivan deze overeenkomst in het l'article 1er de cette convention dans le cadre d'une
kader van een bouwingroeibaanovereenkomst convention d'emploi-tremplin construction (ETC),
(BIB), zoals bepaald bij Hoofdstuk 5 van de cao van telle que définie par le Chapitre 5 de la CCT du 16
16 december 2021 over de duurzame décembre 2021 relative à l'insertion durable,
beroepsintegratie, herintegratie en opleiding van réinsertion et formation professionnelle des
risicogroepen, dan wordt de aanmoedigingspremie groupes à risque, la prime d'encouragement prévue
bepaald bij artikel 11 van deze overeenkomst hem par l'article 11 de cette convention lui est octroyée
door Constructiv toegekend. par Constructiv.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-training-employment-cao-2021-12-16 p-c7256056988e0c8c23a7b7a4 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-training-employment-cao-2021-12-16 p-e091b962b8895edd79bb0faf (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 13 van deze overeenkomst. Deze à l'article 13 de cette convention. Cette prime
aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions
bepalingen van Hoofdstuk 5 van de cao van 16 du Chapitre 5 de la CCT du 16 décembre 2021
december 2021 over de duurzame relative à l'insertion durable, réinsertion et
beroepsintegratie, herintegratie en opleiding van formation professionnelle des groupes à risque.
risicogroepen.
Artikel15. Het Beheerscomité bedoeld in artikel23 Article 15. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv bepaalt, zo nodig, des statuts de Constructiv détermine, si nécessaire,
• wat bedoeld wordt onder "jongere die met • ce qu'il y a lieu d'entendre par "jeune qui a
succes een alternerende opleiding heeft terminé avec succès une formation en
voltooid", alternance",
• aanvullende praktische modaliteiten voor de • des modalités pratiques complémentaires pour
betaling van de door artikelen 11 tot 14 van le paiement des primes définies aux articles 11
deze overeenkomst bepaalde premies. à 14 de cette convention.
Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des
beschikbare middelen van Constructiv uitbetaald. disponibilités budgétaires de Constructiv.
Hoofdstuk 3. Andere maatregelen Chapitre 3. Autres dispositifs
```

### pc124-training-employment-cao-2021-12-16 p-63614f227be4331467de9740 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 16. De regimes van alternerende opleiding Article 16. Les régimes de formation en alternance
ontwikkeld door de gemeenschappen en gewesten organisés par les communautés et les régions et
en erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst beletten niet dat andere regelingen of convention ne font pas obstacle à l'application par
instrumenten ter bevordering van de opleiding en de les entreprises visées à l'article 1er d'autres régimes
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 6
leerplicht zijn onderworpen, worden toegepast door formation des jeunes soumis à l'obligation scolaire
de ondernemingen bedoeld in artikel 1. à temps partiel.
Het verdient aanbeveling dat die andere stelsels of II est recommandé que ces autres régimes ou
instrumenten ter bevordering van de opleiding en de instruments en faveur de l'emploi et de la formation
tewerkstelling van jongeren voldoen aan de des jeunes rencontrent les objectifs fixés dans le
doelstellingen die in het sectoraal referentiekader cadre de référence sectoriel.
zijn vastgelegd.
TitellIl. Opleidings- en Titre III. Régimes de formation et
tewerkstellingsregelingen voor d'emploi des ouvriers
arbeiders
Hoofdstuk 1. Algemene bepalingen Chapitre 1er• Dispositions générales
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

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
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-81de14b4343547a1d5163fa1 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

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
Inhoudstafel van 20 september 2022
Numac : 2022202102
2022202102
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-410a1f8e4460fff1ea4b5e0f (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 MEI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-9d64f5e0a3db32280761db97 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-61e0d59ff182cf08b5e3cfd6 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 mei 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen (Overeenkomst geregistreerd op 4 januari 2022 onder het nummer 169183/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-3bfb6d98de4a02b9f4b16762 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-94d596fb-056f-43bc-9cf3-7ff96b214452, lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9, lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-08870a8573391c08e7d0162f (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
§ 4. Met naleving van de percentages die zijn vastgesteld in de paragrafen 2 en 3 kan het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepalen welke doelgroepen bedoeld bij de artikelen 1 en 2 van het koninklijk besluit van 19 februari 2013 tot uitvoering van artikel 189, 4de lid van de wet van 27 december 2006 houdende diverse bepalingen (I) voorrang moeten krijgen.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-3980ded894b3c9a171f60f79 (cited by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 34. Deze overeenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2021 en verstrijkt op 31 december 2022.
Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van hoofdstuk V.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 mei 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-ec94a77eda6d240753b38b0c (context by lk-7f4c1d20-2cb4-4051-acea-a329ebda6381, lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2022-09-20&lg_txt=n&numac_search=2022202102 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 september 2022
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

### pc124-cao-2021-12-16-risk-groups p-231dfe8a48c62a2a560c95d4 (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 12 van deze collectieve 12 de cette convention collective de travail ait été
arbeidsovereenkomst, afgesloten wordt tussen 1 conclu entre le 1er janvier 2021 et le 31 décembre
januari 2021 en 31 december 2022, geniet de 2022, l'employeur bénéficie d'une prime de
werkgever van een premie van € 1000,00 per jonge 1.000,00 € par jeune ouvrier répondant aux
arbeider die de voorwaarden bepaald door artikel conditions fixées par l'article 13 de cette convention
13 van deze collectieve arbeidsovereenkomst collective de travail.
vervult.
Deze premie wordt ten vroegste betaald in de loop Cette prime est payée, au plus tôt dans le courant
van de 7de maand volgend op het afsluiten van de du 7ème mois qui suit la conclusion du contrat visé à
overeenkomst bedoeld bij artikel 12 van deze l'article 12 de cette convention collective de travail,
collectieve arbeidsovereenkomst, binnen de dans les limites des disponibilités budgétaires de
grenzen van de beschikbare middelen van Constructiv.
Constructiv.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt de de Constructiv détermine les modalités de paiement
betalingsmodaliteiten van deze premie. de cette prime.
```

### pc124-cao-2021-12-16-risk-groups p-bce7ab4ee4b5f48ba717d3d0 (cited by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 28. Na een jaar tewerkstelling in de regeling Article 28. Après un an d'occupation dans le cadre
van de bouwingroeibaan (BI B), kent Constructiv du régime de l'emploi-tremplin construction (ETC),
een premie van € 700 toe aan de jongere die een Constructiv octroie une prime de 700 € au jeune qui
door de gemeenschappen en gewesten a suivi et terminé avec succès un régime de
georganiseerde alternerende opleiding heeft formation en alternance organise par les
gevolgd en met succes heeft voltooid, die door het communautés et les régions qui a été reconnu par
in artikel 23 van de statuten van Constructiv le Comité de gestion prévu à l'article 23 des statuts
bedoelde Beheerscomité is erkend en die daarna de Constructiv et qui a ensuite été embauché dans
werd aangeworven door een onderneming bedoeld une entreprise visée à l'article 1er de cette
bij artikel1 van deze overeenkomst in het kader van convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB). d'emploi-tremplin construction (ETC).
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 8
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt, zo nodiq, de de Constructiv détermine, si nécessaire, les
aanvullende praktische modaliteiten voor de modalités pratiques complémentaires pour le
betaling van deze premie." paiement de cette prime
```

### pc124-cao-2021-12-16-risk-groups p-790fd65d65861e4d6c11b67f (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 29. De door artikelen 27 en 27bis bepaalde Article 29. Les primes définies aux articles 27 et 28
premies worden binnen de grenzen van de sont payées dans les limites des disponibilités
beschikbare middelen van Constructiv uitbetaald. budgétaires de Constructiv.
Hoofdstuk 6 - Algemene steunmaatregel Chapitre 6 - Mesure générale de soutien à
voor alle acties ten bate van de toutes les actions en faveur des groupes
doelgroepen bedoeld in de hoofdstukken 2 cibles visés aux chapitres 2 à 5 de cette
tot 5 van deze overeenkomst convention
```

### pc124-cao-2021-12-16-risk-groups p-6b681dc62ee6d4de741d1815 (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Artikel 12. De regeling van de ingroeibanen bouw Article 12. Le régime des emplois-tremplin
is een regeling van tijdelijke begeleiding van de bij construction est un régime d'accompagnement
```

### pc124-cao-2021-12-16-risk-groups p-cdfa9a81c3ca9ce69f90e45b (cited by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
artikel 13 bedoelde jonge arbeiders die een betere temporaire des jeunes ouvriers visés à l'article 13
integratie van deze jongeren in de onderneming qui a pour objet de faciliter leur intégration dans
beoogt. l'entreprise.
Deze regeling is van toepassing op de bij artikel 1 Ce régime est applicable aux employeurs visés à
bedoelde werkgevers en op de jonge arbeiders die l'article 1er et aux jeunes ouvriers que ces
door deze werkgevers met een voltijdse employeurs engagent dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur in travail à temps plein conclu pour une durée
dienst worden genomen. De regeling is van indéterminée. Ce régime est d'application pour une
toepassing voor een periode van 18 maanden die période de 18 mois qui prend cours à la date de
aanvangt bij het begin van de uitvoering van de début d'exécution du contrat de travail.
arbeidsovereenkomst.
Risicogroepen - CAO - 16/12/2021 - CCT - Groupes à risque - 5
Artikel13. De jonge arbeider Article 13. Le jeune ouvrier
1°) is aan geen enkele leerplicht onderworpen, 1°) n'est plus soumis à aucune obligation scolaire;
2°) mag niet ouder zijn dan 26 jaar bij het sluiten van 2°) ne peut pas être âgé de plus de 26 ans au
de arbeidsovereenkomst. moment de la conclusion du contrat de travail.
3°) mag niet als arbeider tewerkgesteld zijn geweest 3°) ne peut pas avoir été occupé en qualité d'ouvrier
in een onderneming bedoeld in artikel t van deze dans une entreprise visée à l'article 1er de cette
overeenkomst gedurende een periode van meer convention pendant une période qui excède 12
dan 12 maanden. mois.
```

### pc124-cao-2021-12-16-risk-groups p-33516a311fb5fc5763025bcb (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Afdeling 2. De begeleider Section 2. L'accompagnant
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-72f270dfdf7203208cea3a5e (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-a77e2baf103be1ce379f10a1 (cited by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde Beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-6fad9b5dc70a699a64b67a0b (context by lk-8a7c12a0-3d7a-4ed9-b45a-2fd923f3a99b)

```text
Art. 29. De door artikelen 27 en 27bis bepaalde premies worden binnen de grenzen van de beschikbare middelen van Constructiv uitbetaald.
HOOFDSTUK VI. - Algemene steunmaatregel voor alle acties ten bate
van de doelgroepen bedoeld in de hoofdstukken II tot V van deze overeenkomst
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b92962cd635dd71ede4cbcab (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 7. Het betalen van de mobiliteitsvergoeding gebeurt tezelfdertijd als de terugbetaling van de prijs van de reiskosten, die op die wijze wordt aangevuld.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-dc6d5b648a364277e62c2b3a (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 8. Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding.
De werkgever is verplicht om per trimester een schrijftelijk detail af te geven aan de arbeider. Dit detail moet voor de eerste maal afgegeven worden voor het 1ste trimester 2012.
Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform § 3 van dit artikel, en het toegekende bedrag. Het wordt samen met de loonfiche voor de laatste maand van het trimester afgegeven.
De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting.
Er wordt geen afbreuk gedaan aan de bestaande regelingen op ondernemingsniveau met betrekking tot de wijze en de modaliteiten van de berekening van de werklijk afgelegde afstand.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-27888d2c0a0489815e29e4f5 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 9. Er wordt aanbevolen om in de ondernemingen een mobiliteitsplan op te stellen in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
HOOFDSTUK XVI. - Kost en huisvesting
```

### pc124-travel-cao-binding-2015-04-10 p-fc7564fdbddba77a59f3f445 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 8. Le paiement de l’indemnité de mobilité a lieu en même Art. 8. Het betalen van de mobiliteitsvergoeding gebeurt tezelfder-
temps que le remboursement des frais de déplacement, celui-ci étant tijd als de terugbetaling van de prijs van de reiskosten, die op die wijze
ainsi complété. wordt aangevuld.
```

### pc124-travel-cao-binding-2015-04-10 p-da2947ab39f84a772225ea2c (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 9. La fiche de salaire comprend le montant de l’indemnité de Art. 9. Op de loonfiche staat het bedrag vermeld van de mobiliteits-
mobilité. vergoeding.
L’employeur est tenu de délivrer par mois un détail écrit à l’ouvrier. De werkgever is verplicht om per maand een schriftelijk detail af te
Ce détail doit être délivré mensuellement pour la première fois geven aan de arbeider. Dit detail moet voor de eerste maal maandelijks
pour juillet 2014. afgegeven worden voor juli 2014.
Le détail comprend par jour le nombre réel de kilomètres parcourus Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers
selon le mode de calcul appliqué par l’employeur conformément à volgens de berekeningswijze die de werkgever toepast conform
l’article 3 de la présente convention collective de travail et le montant artikel 3 van deze collectieve arbeidsovereenkomst, en het toegekende
octroyé. Le détail est délivré en même temps que la fiche de salaire. bedrag. Het wordt samen met de loonfiche afgegeven.
L’ouvrier individuellement ou la délégation syndicale collectivement De arbeider individueel of de syndicale afvaardiging collectief
peuvent dispenser l’employeur de cette obligation. Là où il existe des kunnen de werkgever vrijstellen van deze verplichting. Daar waar op
accords au niveau de l’entreprise (individuellement ou collectivement), het niveau van de onderneming akkoorden bestaan (individueel of
ceux-ci sont reconfirmés ou un nouvel accord est conclu pour le collectief), worden ze herbevestigd of wordt er een nieuw akkoord
30 septembre 2014. gesloten tegen 30 september 2014.
Aucune modification n’est apportée aux dispositions existantes au Er wordt geen afbreuk gedaan aan de bestaande regelingen op
niveau de l’entreprise et relatives au mode et modalités de calcul de la ondernemingsniveau met betrekking tot de wijze en de modaliteiten
distance réellement parcourue. van de berekening van de werkelijk afgelegde afstand.
```

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die onder het Paritair Comité
de la construction et aux ouvriers qu’ils occupent. voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstel-
len.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b51753c6cc02829dfb802ca4 (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 8. Het betalen van de mobiliteitsvergoeding gebeurt tezelfdertijd als de terugbetaling van de prijs van de reiskosten, die op die wijze wordt aangevuld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-aa57b5f23eae2327da3cbbb4 (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 9. Op de loonfiche staat het bedrag vermeld van de mobiliteitsvergoeding.
De werkgever is verplicht om per maand een schriftelijk detail af te geven aan de arbeider.
Het detail vermeldt per dag het aantal werkelijk afgelegde kilometers volgens de berekeningswijze die de werkgever toepast conform artikel 3 van deze collectieve arbeidsovereenkomst, en het toegekende bedrag. Het wordt samen met de loonfiche afgegeven.
De arbeider individueel of de syndicale afvaardiging collectief kunnen de werkgever vrijstellen van deze verplichting.
Er wordt geen afbreuk gedaan aan de bestaande regelingen op ondernemingsniveau met betrekking tot de wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2766dfe674011b9d151672db (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Art. 10. De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaa1 43 000 kilometers of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het normaal loon, berekend conform het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
De "mobiliteitsdag" wordt in onderling akkoord met de werkgever opgenomen uiterlijk op 31 maart volgend op het jaar waarop de "mobiliteitsdag" betrekking heeft.
De werkgever is het normaal loon enkel verschuldigd indien de "mobiliteitsdag" effectief wordt opgenomen. Hij moet het loon voor die dag niet uitbetalen indien de arbeider de "mobiliteitsdag" niet opneemt of niet heeft kunnen opnemen ingevolge schorsing of beëindiging van de overeenkomst.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (context by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR.
Tot het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR, blijven de volgende bepalingen van kracht :
1. De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;
2. Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs;
3. De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 september 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-94d596fb-056f-43bc-9cf3-7ff96b214452)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-10-07&lg_txt=n&numac_search=2020042670 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020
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

### fps-employment-posting-sheet-pc124-fr p-cf0392686f3f69cf4a84a08d (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 5. Le supplément de salaire pour heures supplémentaires est dû lorsque le temps de travail
dépasse soit 10 heures par jour soit 1 752 heures sur la période définie à l'article 4, § 2.
2.2.8.3 Supplément de salaire
```

### fps-employment-posting-sheet-pc124-fr p-32a0d5a30f5087becd450d16 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 10. Un supplément de salaire égal à 10% du taux horaire barémique est accordé pour les
prestations effectuées avant 7 heures le matin et après 19 heures le soir.
Un supplément de salaire égal à 25% est accordé pour les prestations effectuées après 22 heures le
soir et avant 6 heures le matin. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l'alinéa précédent.
2.2.8.4 Indemnité de repas
Modifié par la CCT du 19/03/2026 (199091) (La force obligatoire est demandée.)
```

### fps-employment-posting-sheet-pc124-fr p-35fa68168764e509ddb298c8 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. Une indemnité de repas d'un montant de 6,00 EUR est accordée lorsque le temps de travail
cumulé au temps de disponibilité dépasse 9 heures par jour, non compris les temps de repos.
Une indemnité complémentaire de repas d'un montant de 3,25 EUR est accordée lorsque le temps de
travail cumulé au temps de disponibilité dépasse 11 heures par jour
2.2.8.4.1 Dispositions finales
```

### fps-employment-posting-sheet-pc124-en p-67c76f2de85f22a2a95fbd7d (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours
during the period fixed art.4 § 2.
2.2.8.3 Wage Supplement
```

### fps-employment-posting-sheet-pc124-en p-5888d9675434a7b370962362 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work
performed before 7 a.m. and after 7 p.m.
A wage supplement of 25% is granted for the performances rendered after 10 p.m. and before 6 a.m..
This supplement cannot be combined with a wage supplement as provided in the preceding
paragraph.
2.2.8.4 Meal allowance
Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)
```

### fps-employment-posting-sheet-pc124-en p-fa9b2c03d4f202f9baf36b5f (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. A meal allowance of EUROS 6,00 is paid each time the working time combined with the
availability time exceeds 9 hours, rest periods not included.
An additional meal allowance of EUROS 3,25 shall be paid, if the working time combined with the
availability time exceeds 11 hours.
2.2.8.5 Final dispositions
Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period
JC 124 22
Latest modification: 13/10/2026
2.2.9 Supplement for work within the confines of petrochemical companies in
operation
CLA of 10 May 1990 (25432) (R.D.04/12/1990 – B.OG.29/01/1991)
amended by the CLA of 25 October 2001 (59961) (R.D.22/03/2006 - B.O.G.25/04/2006)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-144d8c996ebbe9f4c1eb2ab5 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 9. De werkgever moet, elke maand, een prestatiestaat aan elke Art. 9. L’employeur est, chaque mois, tenu de délivrer un état des
werknemer afleveren die, voor elke dag van deze maand en in totaal prestations à chaque travailleur reprenant, pour chaque jour de ce mois
voor alle dagen van deze maand, de volgende elementen bevat : et au total pour l’ensemble des jours de ce mois, les éléments suivants :
- het aantal effectieve gepresteerde uren; - le nombre d’heures effectivement prestées;
- het aantal uren beschikbaarheidstijd; - le nombre d’heures de disponibilité;
- het aantal uren die recht geven op een toeslag; - le nombre d’heures donnant droit à sursalaire;
- het aantal uren in te halen. - le nombre d’heures à récupérer.
HOOFDSTUK V. — Loontoeslag CHAPITRE V. — Supplément de salaire
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-cccc1acf11550cebf4167fb7 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke Art. 10. Un supplément de salaire égal à 10 p.c. du taux horaire
uurloon wordt toegekend voor de arbeidsprestaties verricht voor 7 uur barémique est accordé pour les prestations effectuées avant 7 heures le
’s morgens en na 19 uur ’s avonds. matin et après 19 heures le soir.
Een loontoeslag van 25 pct. wordt toegekend voor de prestaties Un supplément de salaire égal à 25 p.c. est accordé pour les
verricht na 22 uur ’s avonds en voor 6 uur ’s morgens. Deze toeslag is prestations effectuées après 22 heures le soir et avant 6 heures le matin.
niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l’alinéa précédant.
HOOFDSTUK VI. — Maaltijdvergoeding CHAPITRE VI. — Indemnité de repas
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6780e0cfdd15b51e9c38671c (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald Art. 11. Une indemnité de repas d’un montant de 5,5 EUR est
telkens de arbeidstijd gecumuleerd met de beschikbaarheidstijd de 9 accordée lorsque le temps de travail cumulé au temps de disponibilité
uur overschrijdt, rusttijden niet inbegrepen. dépasse 9 heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald, Une indemnité complémentaire de repas d’un montant de 2,75 EUR
indien de arbeidstijd gecumuleerd met de beschikbaarheidtijd de est accordée lorsque le temps de travail cumulé au temps de
11 uren overschrijdt. disponibilité dépasse 11 heures par jour.
HOOFDSTUK VII. — Maatregelen inzake opleiding en veiligheid CHAPITRE VII. — Mesures en matière de formation et sécurité
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-df281f6ba77501ca2b2c453b (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 9. De werkgever moet, elke maand, een Article 9. L'employeur est, chaque mois, tenu de
prestatiestaat aan elke werknemer afleveren die, délivrer un état des prestations à chaque travailleur
voor elke dag van deze maand en in totaal voor reprenant, pour chaque jour de ce mois et au total
aile dagen van deze maand, de volgende pour l'ensemble des jours de ce mois, les éléments
elementen bevat: suivants:
het aantal effectieve gepresteerde uren; le nombre d'heures effectivement prestées;
het aantal uren beschikbaarheidtijd; le nombre d'heures de disponibilité;
het aantal uren die recht geven op een toeslag; le nombre d'heures donnant droit à sursalaire;
het aantal uren in te halen. le nombre d'heures à récupérer.
Hoofdstuk 5 - Loontoeslag Chapitre 5 - Supplément de salaire
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-7dc921eff98d1273d6002fc6 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 10. Een loontoeslag van 10 % berekend op Article 10. Un supplément de salaire égal à 10 %
het baremieke uurloon wordt toegekend voor de du taux horaire barémique est accordé pour les
arbeidsprestaties verricht voor 7 uur 's morgens en prestations effectuées avant 7 heures le matin et
na 19 uur's avonds. après 19 heures le soir.
Een loontoeslag van 25 % wordt toegekend voor Un supplément de salaire égal à 25 % est accordé
de prestaties verricht na 22 uur 's avonds en voor pour les prestations effectuées après 22 heures le
6 uur 's morgens. Deze toeslag is niet soir et avant 6 heures le matin. Ce supplément ne
cumuleerbaar met de loonstoeslag zoals voorzien peut être cumulé avec le supplément de salaire
in de vorige lid. visé à l'alinéa précédant.
Hoofdstuk 6 - Maaltijdvergoeding Chapitre 6 - Indemnité de repas
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-4b47f5b037d39ffd79706ea4 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 11. Een maaltijdvergoeding van Eur 5,5 Article 11. Une indemnité de repas d'un montant
wordt uitbetaald telkens de arbeidstijd de Eur 5,5 est accordée lorsque le temps de travail
gecumuleerd met de beschikbaarheidtijd de 9 uur cumulé au temps de disponibilité dépasse 9
overschrijdt, rusttijden niet inbegrepen. heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van Eur 2,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd gecumuleerd montant de Eur 2,75 est accordée lorsque le temps
met de beschikbaarheidtijd de 11 uren overschrijdt. de travail cumulé au temps de disponibilité
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
dépasse 11 heures par jour.
Hoofdstuk 7 - Maatregelen inzake Chapitre 7 - Mesures en matière de
opleiding en veiligheid formation et sécurité
```

### fps-employment-posting-sheet-pc124-en p-e2eec1abb943ba98d0b5dc51 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 2. Is amended by CLA 59961
indexed wage supplement 0.8060 EUR ( 10/ 2026)
2.2.9.1 Working conditions
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-5fcc4da260a6cd6853dee24f (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 16. Bestaande akkoorden gesloten op net Article 16. Les accords d'entreprise existants qui
niveau van de ondernemingen die globaal ten comportent au moins globalement des dispositions
minste gelijkwaardige bepalingen bevatten als équivalentes à celles de la présente convention
deze geregeld door deze overeenkomst, worden collective de travail ne sont pas modifiés par la
door deze overeenkomst niet gewijzigd. De présente convention. La durée de validité de ces
geldigheidsduur van deze overeenkomsten kan accords d'entreprise peut être prolongée pendant
verlengd worden tijdens de geldigheidsduur zoals la période de validité définie à l'article 17.
bepaald in artikel 17.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-74bd948084b565bc505d5fc7 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 17. Deze collectieve arbeidsovereenkomst Article 17. La présente convention est conclue
wordt gesloten voor een onbepaalde tijd. Zij treedt pour une durée indéterminée. Elle entre en vigueur
in werking op 1 juli 2006. Zij kan worden opgezegd le 1 e r juillet 2006. Elle peut être dénoncée par
door één der partijen met een opzegtermijn van chacune des parties moyennant un préavis de six
zes maanden betekend bij een ter post mois notifié par lettre recommandée à la poste
aangetekende brief gericht aan de Voorzitter van adressée au Président de la Commission paritaire
het Paritair Comité voor het Bouwbedrijf. de la construction.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-62b69b07b8d14c2f459bd7fd (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 18. Het Paritair comité voor het bouwbedrijf Article. 18. La Commission paritaire de la
zal de toepassing van deze collectieve construction effectuera une évaluation de
arbeidsovereenkomst evalueren op aanvraag van l'application de cette convention collective de
de meeste gerede partij. travail à la demande de la partie la plus diligente.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-acd2d8cfc34886f554f16d85 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22juni2006 CCT du 22 juin 2006
uitwerking van nieuwe mise en œuvre de nouveaux
arbeidsregelingen voor bepaalde régimes de travail dans certaines
ondernemingen die ressorteren entreprises ressortissant à la
onder het paritair comité voor het commission paritaire de la
bouwbedrijf construction
Hoofdstuk 1 - Toepassingsgebied Chapitre 1 e r - Champ d'application
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-b86bbe7b0ce133f95547b41a (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, Article 1 e r . La présente convention collective de
is van toepassing op: travail est applicable :
1° de arbeiders en arbeidsters tewerkgesteld door 1° aux ouvriers et ouvrières occupés dans les
de ondernemingen die stortklaar béton produceren entreprises qui produisent et/ou fournissent du
en/of leveren; béton prêt à l'emploi;
2° de werkgevers die de arbeiders en arbeidsters 2° aux employeurs qui occupent des ouvriers et
bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 3. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 juni 2007 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juin 2007 et expire le
kracht te zijn op 31 december 2008. 31 décembre 2008.
De ondertekenende partijen gaan de verbintenis aan om tegen Les parties signataires s’engagent à transformer ce barème en un
uiterlijk 1 januari 2009 dit barema te wijzigen in een anciënniteitbarema. barème d’ancienneté pour le 1er janvier 2009 au plus tard. Ils souhaitent
De motivering berust bij het feit dat zij een ander regime voor de en effet instaurer un autre régime pour le travail à temps partiel des
deeltijdse arbeid voor leerplichtigen wensen in te voeren. jeunes en obligation scolaire.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 19 mars 2008.
19 maart 2008.
De Minister van Werk, Le Ministre de l’Emploi,
J. PIETTE J. PIETTE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2200 [C − 2008/12612] F. 2008 — 2200 [C − 2008/12612]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006, collective de travail du 26 juin 2006, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot uitwer- Commission paritaire de la construction, concernant la mise en
king van nieuwe arbeidsregelingen voor bepaalde ondernemingen œuvre de nouveaux régimes de travail dans certaines entreprises
die ressorteren onder het Paritair Comité voor het bouwbedrijf (1) ressortissant à la Commission paritaire de la construction (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1e3abba3a25342132e80ac79 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-666ea0bd8932b84f56b5ad24 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2006, geslo- du 26 juin 2006, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, tot uitwerking van paritaire de la construction, concernant la mise en œuvre de nouveaux
nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorte- régimes de travail dans certaines entreprises ressortissant à la Commis-
ren onder het Paritair Comité voor het bouwbedrijf. sion paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargée de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 18 mei 2008. Donné à Bruxelles, le 18 mai 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2006 Convention collective de travail du 26 juin 2006
Uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemin- Mise en œuvre de nouveaux régimes de travail dans certaines
gen die ressorteren onder het Paritair Comité voor het bouwbedrijf entreprises ressortissant à la Commission paritaire de la construc-
(Overeenkomst geregistreerd op 19 juli 2007 onder het num- tion (Convention enregistrée le 19 juillet 2007 sous le
mer 80435/CO/124) numéro 80435/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-b6a8003232284f9638d4c1f6 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins
ondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente
bevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente
overeenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être
komsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.
bepaald in artikel 17.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a93bbef6228a10cf6903ad8f (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 17. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 17. La présente convention est conclue pour une durée
een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden indéterminée. Elle entre en vigueur le 1er juillet 2006. Elle peut être
opgezegd door één der partijen met een opzegtermijn van zes maanden dénoncée par chacune des parties moyennant un préavis de six mois
betekend bij een ter post aangetekende brief gericht aan de voorzitter notifié par lettre recommandée à la poste adressée au président de la
van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-d7cddc7fb9cd4e9e696565c1 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 18. Het Paritair Comité voor het bouwbedrijf zal de toepassing Art. 18. La Commission paritaire de la construction effectuera une
van deze collectieve arbeidsovereenkomst evalueren op aanvraag van évaluation de l’application de cette convention collective de travail à la
de meeste gerede partij. demande de la partie la plus diligente.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 18 mai 2008.
18 mei 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2201 [C − 2008/12543] F. 2008 — 2201 [C − 2008/12543]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van 16 novem- collective de travail du 16 novembre 2006 instaurant un ″Fonds de
ber 2006 tot oprichting van een ″Fonds voor bestaanszekerheid sécurité d’existence pour les pensions complémentaires des ouvriers
voor de aanvullende pensioenen van de werklieden uit het de la construction″ (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
54222 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2883 [2010/202919] F. 2010 — 2883 [2010/202919]
13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 8 okto- collective de travail du 8 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van de collectieve arbeidsovereenkomst de la convention collective de travail du 22 juin 2006 relative à la
van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids- mise en œuvre de nouveaux régimes de travail dans certaines
regelingen voor bepaalde ondernemingen die ressorteren onder entreprises ressortissant à la Commission paritaire de la construc-
het Paritair Comité voor het bouwbedrijf (1) tion (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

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
Inhoudstafel van 7 januari 2025
Numac : 2024007948
2024007948
```

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 september 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-travel-cao-binding-2024-09-01 p-e05501551ca4f67864fda369 (context by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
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

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-training-employment-cao-2021-12-16 p-403ab7e8ec6d66c1fd6a6116 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Het in artikel 23 van de statuten van Constructiv § 3. Le Comité de gestion prévu à l'article 23 des
bedoelde Beheerscomité legt de betalings- statuts de Constructiv arrête les modalités et délai
modaliteiten en -termijn voor de sectorale du paiement de l'intervention sectorielle. Les
tussenkomst vast. Werkgevers die nog betalingen employeurs qui sont débiteurs envers Constructiv,
aan Constructiv verschuldigd zijn, met inbegrip van en ce compris le régime des timbres fidélité et
het stelsel van de getrouwheids- en intempéries, sont exclus de l'intervention
weerverletzegels, worden uitgesloten uit de sectorielle. Le Comité de gestion prévu à l'article
sectorale tussenkomst. Het in artikel 23 van de 23 des statuts de Constructiv autorise le paiement
statuten van Constructiv bedoelde Beheerscomité de l'intervention sectorielle aux employeurs qui,
staat de betaling van de sectorale tussenkomst toe devenus débiteurs envers Constructiv, ont
aan werkgevers die, nadat ze bedragen régularisé leur situation.
verschuldigd waren aan Constructiv, hun situatie
geregulariseerd hebben.
```

### pc124-training-employment-cao-2021-12-16 p-d34e974b62911e2f818487f1 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 31. § 1. Onder voorbehoud van Article 31. § 1er. SOUS réserve de ratification par la
bekrachtiging door het Paritair Comité voor het Commission paritaire de la construction,
Bouwbedrijf erkent Constructiv de opleidingen die Constructiv procède à la reconnaissance des
worden georganiseerd in uitvoering van dit formations organisées en exécution de ce chapitre
hoofdstuk met het oog op de toepassing van de en vue de l'application du régime du congé-
regeling betaald educatief verlof georganiseerd éducation payé organisé par la section 6 du
door afdeling 6 van hoofdstuk 4 van de herstelwet chapitre 4 de la loi de redressement du 22 janvier
van 22 januari 1985 houdende sociale bepalingen. 1985 contenant des dispositions sociales.
```

### pc124-training-employment-cao-2021-12-16 p-e6a9334d45901d53efca8c5e (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Een sectoraal stelsel van "terugbetaling- § 2. Un système sectoriel de "remboursement-
indeplaatsstelling" wordt in werking gesteld in het subrogation" est mis en œuvre dans le cadre de
kader van de toepassing van de bij paragraaf 1 l'application des régimes visés au § 1er. Les
bepaalde regelingen. Werkgevers die nog employeurs qui sont débiteurs envers Constructiv,
betalingen aan Constructiv verschuldigd zijn, met en ce compris le régime des timbres fidélité et
inbegrip van het stelsel van de getrouwheids- en intempéries, sont exclus de l'application de ce
weerverletzegels, worden uitgesloten uit de système sectoriel. Le Comité de gestion prévu à
toepassing van deze sectorale regeling. Het in l'article 23 des statuts de Constructiv autorise le
```

### pc124-training-employment-cao-2021-12-16 p-5bc5e6b25743bc292b0ecbbd (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
artikel 23 van de statuten van Constructiv bedoelde paiement de l'intervention sectorielle aux
Beheerscomité staat de betaling van de sectorale employeurs qui, devenus débiteurs envers
tussenkomst toe aan werkgevers die, nadat ze Constructiv, ont régularisé leur situation.
bedragen verschuldigd waren aan Constructiv, hun
situatie geregulariseerd hebben.
de formation
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 11
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar de minimumduur bereikt van de civile suivante atteint la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling 6 van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de la loi de
22 januari 1985 houdende sociale bepalingen redressement du 22 janvier 1985 contenant des
bestaat de sectorale tussenkomst uit een voorschot dispositions sociales, l'intervention sectorielle est
gelijk aan € 25 per effectief gevolgd opleidingsuur constituée d'un acompte égal à 25,00 € par heure
op voorwaarde dat de geldende reglementering de formation effectivement suivie pour autant que
volgens de vestigingseenheid waartoe de la réglementation applicable en fonction de l'unité
betrokken werknemers behoren, de onderneming d'établissement dont relèvent les travailleurs
toestaat om Constructiv aan te stellen om alle concernés autorise l'entreprise à mandater
administratieve en financiële opvolging van haar Constructiv pour assurer l'ensemble du suivi
```

### pc124-training-employment-cao-2021-12-16 p-41f65fa6c2ad6161b01f84e9 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
dossier uit te voeren. In dit geval wordt een administratif et financier de son dossier. Dans ce
sectoraal stelsel van "terugbetaling- cas, un système sectoriel de "remboursement-
indeplaatsstelling" in werking gesteld, in het kader subrogation" est mis en œuvre dans le cadre de
van de toepassing van de bij paragraaf 1 bepaalde l'application des régimes visés au § 1er. Cet
regelingen. Dit voorschot kan worden aangevuld acompte peut être complété par l'octroi d'un
door de toekenning van een bijkomend bedrag montant complémentaire dont les conditions ainsi
waarvan de voorwaarden en het bedrag worden que le montant sont déterminées au §4.
vastgesteld bij paragraaf 4.
```

### pc124-training-employment-cao-2021-12-16 p-436a6ee16f19fa20da5f3962 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 4. Als de opleiding aanleiding geeft tot een § 4. Lorsque la formation donne lieu à une
tussenkomst van de bevoegde gewestelijke of intervention des autorités régionales ou
gemeenschapsoverheden in de loonkosten en voor communautaires compétentes dans le coût
zover het niet om een bedrijfsinterne opleiding gaat, salarial et pour autant qu'il ne s'agisse pas d'une
wordt het bij paragraaf 3 bedoelde voorschot formation interne en entreprise, l'acompte visé au
aangevuld met een bijkomend bedrag dat §3 est complété par un montant complémentaire
overeenstemt met het verschil tussen de équivalent à la différence entre l'intervention des
tegemoetkoming van de gewestelijke overheden en autorités régionales et le montant de 15,00 €. Ce
het bedrag van € 15. Dit bijkomende bedrag wordt montant complémentaire est versé à l'entreprise
uitbetaald aan de onderneming bij de definitieve lors du décompte définitif qui intervient avant la fin
afrekening die plaatsvindt vóór het einde van het du trimestre qui suit la période visée à l'article 30,
kwartaal dat volgt op de periode bedoeld bij artikel §2.
30, tweede paragraaf.
```

### pc124-training-employment-cao-2021-12-16 p-336b8199708dbdc48349beef (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 5. Als dit sectorale stelsel van "terugbetaling- § 5. En l'absence de possibilité d'appliquer ce
indeplaatsstelling" niet kan worden toegepast, système sectoriel de "remboursement-
stuurt de werkgever zijn aanvraag tot terugbetaling subrogation", l'employeur adresse sa demande de
naar de bevoegde gewestelijke administratie. In dit remboursement à l'administration régionale
geval zal geen enkele tussenkomst ten laste van compétente. Dans cette situation, aucune
Constructiv vallen. intervention ne sera à charge de Constructiv.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-c7754e5361b5532951a674f4 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Een sectoraal stelsel van "terugbetalingindeplaatsstelling" wordt in werking gesteld in het kader van de toepassing van de bij § 1 bepaalde regelingen. Werkgevers die nog betalingen aan Constructiv verschuldigd zijn, met inbegrip van het stelsel van de getrouwheids- en weerverletzegels, worden uitgesloten uit de toepassing van deze sectorale regeling. Het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité staat de betaling van de sectorale tussenkomst toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie geregulariseerd hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-69f436bbe25aeecbf21c0c09 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Als het aantal opleidingsuren gevolgd per werknemer en per jaar dat begint op 1 september en eindigt op 31 augustus van het volgende kalenderjaar de minimumduur bereikt van de opleidingen erkend in het kader van de regeling betaald educatief verlof georganiseerd door afdeling 6 van hoofdstuk 4 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, bestaat de sectorale tussenkomst uit een voorschot gelijk aan 25,00 EUR per effectief gevolgd opleidingsuur op voorwaarde dat de geldende reglementering volgens de vestigingseenheid waartoe de betrokken werknemers behoren, de onderneming toestaat om Constructiv aan te stellen om alle administratieve en financiële opvolging van haar dossier uit te voeren. In dit geval wordt een sectoraal stelsel van "terugbetaling-indeplaatsstelling" in werking gesteld, in het kader van de toepassing van de bij § 1 bepaalde regelingen. Dit voorschot kan worden aangevuld door de toekenning van een bijkomend bedrag waarvan de voorwaarden en het bedrag worden vastgesteld bij § 4.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-254316d5fdce564a1df26aae (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 4. Als de opleiding aanleiding geeft tot een tussenkomst van de bevoegde gewestelijke of gemeenschapsoverheden in de loonkosten en voor zover het niet om een bedrijfsinterne opleiding gaat, wordt het bij § 3 bedoelde voorschot aangevuld met een bijkomend bedrag dat overeenstemt met het verschil tussen de tegemoetkoming van de gewestelijke overheden en het bedrag van 15,00 EUR. Dit bijkomende bedrag wordt uitbetaald aan de onderneming bij de definitieve afrekening die plaatsvindt vóór het einde van het kwartaal dat volgt op de periode bedoeld bij artikel 30, § 2.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-278a7df193c0d6addcdf4006 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 7. Ongeacht de in het kader van § § 5 en 6 gemaakte keuze, kan de onderneming Constructiv opdracht geven om de volledige administratieve en financiële opvolging van haar dossier op zich te nemen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eef5322448fea8fdd656ffb0 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 32. § 1. Om in aanmerking te komen voor de sectorale steunmaatregelen waarin de artikelen 30 en 31 van deze overeenkomst voorzien, moet de beroepsopleiding worden georganiseerd door een opleidingscentrum dat over een structurele sectorale erkenning beschikt en dat onder het gezag van de volgende publieke en sectorale partners valt : VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie en FEMA.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-7ee4a4f90e19b2c537df2bdf (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Voor de opleidingsuren in de onderneming die in aanmerking kunnen komen voor een tussenkomst van de gewestelijke of gemeenschapsoverheden, is de sectorale regeling van "terugbetaling-indeplaatsstelling" bedoeld bij artikel 31, § 2 van deze overeenkomst ook van toepassing. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, met inbegrip van het stelsel van getrouwheids- en weerverletzegels, worden uitgesloten van de toepassing van deze sectorale regeling. Het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité staat de betaling van de sectorale tussenkomst toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie geregulariseerd hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a8fea41f2233beba1874d978 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. Bij opleidingen die verstrekt worden door andere opleidingscentra dan die welke in § 1 worden bedoeld, kent Constructiv de sectorale tussenkomst toe als het centrum beschikt over een erkenning verleend door Constructiv of een dergelijke erkenning heeft behaald.
HOOFDSTUK III. - De regeling van de winteropleidingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-65527ee480f5a3420b856fc3 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Art. 33. § 1. De werkgever die het initiatief neemt om een beroep te doen op de regeling van de winteropleidingen, waarvan de uitvoering wordt gecoördineerd door Constructiv, kan deze regeling toepassen zonder te moeten wachten tot de uitputting van het recht van de onderneming op de toepassing van de door hoofdstuk II van deze titel georganiseerde opleidingsregelingen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b677c4ed960a3a0b4e91557e (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 5. Als dit sectorale stelsel van "terugbetaling-indeplaatsstelling" niet kan worden toegepast, stuurt de werkgever zijn aanvraag tot terugbetaling naar de bevoegde gewestelijke administratie. In dit geval zal geen enkele tussenkomst ten laste van Constructiv vallen.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-6b394aea195c429377933a3d (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 6. Onverminderd de bepalingen van § 3 heeft de werkgever de keuze om zijn aanvraag tot terugbetaling rechtstreeks naar de bevoegde gewestelijke administratie te sturen of een beroep te doen op het stelsel van "terugbetaling-indeplaatsstelling" zolang het sectorale stelsel van "terugbetaling-indeplaatsstelling" wordt toegestaan op grond van de reglementering die geldt in het gewest waar de vestigingseenheid van de onderneming is gevestigd.
```

### pc124-training-employment-cao-2021-12-16 p-ad1aa5a00544f4043f15c72d (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 2. Voor de opleidingsdagen die worden georgani- § 2. Pour les journées de formation organisées en
seerd bij toepassing van de bij hoofdstuk 2 van titel application des régimes de formation définis par Ie
III van deze overeenkomst bepaalde Chapitre 2 du Titre III de cette convention, les
,~, ~~.,~ , , .. ople.id.ingsrefleHnge.n
•.•hebbe.tl~de~arb.e.iders~.eelll~ ~ ~ ..~o.uvr.iers~n.'.otlt.."pas.dr.oi.Là~l:o.ctro..i~.es~pdme."",s
~~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 19
recht op de premies voorzien in de bij § 1 bedoelde déterminées par la convention collective de travail
collectieve arbeidsovereenkomst. visée au § 1er.
```

### pc124-training-employment-cao-2021-12-16 p-1545778ab61106865117c066 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
§ 3. De bij artikels 30 en 31 van deze overeenkomst § 3. Les avantages visés aux articles 30 et 31 de
bedoelde voordelen mogen niet worden cette convention ne peuvent pas être cumulés
gecumuleerd met de premies die werden avec les primes déterminées par la convention
vastgesteld bij de bij § 1 bedoelde collectieve ar- collective de travail visée au § 1er.
beidsovereenkomst.
Hoofdstuk 2. De initiatieven ten voordele Chapitre 2. Les actions en faveur de
van de specifieke risicogroepen groupes à risques spécifiques
Afdeling 1. Voortzetting van de inspanningen Section 1. Poursuite des efforts
```

### pc124-training-employment-cao-2021-12-16 p-bf0463d41abfed834c083a36 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb)

```text
Artikel 56. De inspanningen ten voordele van de Article 56. Les efforts en faveur des "groupes à
"risicogroepen bouw" die worden geleverd in risques construction", entrepris en application des
toepassing van de opeenvolgende conventions successives relatives à l'insertion
overeenkomsten over de duurzame durable, la réinsertion et la formation
beroepsintegratie, herintegratie en opleiding van professionnelle des groupes à risques, seront
risicogroepen, worden voortgezet gedurende de poursuivis durant la période d'application de cette
toepassingsperiode van deze overeenkomst. convention.
De in lid 1 bedoelde inspanningen hebben hoofdza- Les efforts vises à l'alinéa 1er portent
kelijk betrekking op de inschakeling van onge- principalement sur l'insertion des jeunes peu ou
schoolde of laaggeschoolde jongeren, op de oplei- non qualifiés, sur la formation des travailleurs peu
ding van laaggeschoolde arbeiders en op de qualifiés et sur le développement d'actions de
ontwikkeling van gezamenlijke initiatieven met het partenariat avec les réseaux d'enseignement.
onderwijs.
Een collectieve arbeidsovereenkomst over de Une convention collective de travail relative à l'in-
integratie, herintegratie en opleiding van risico- sertion, la réinsertion et la formation profession-
groepen omschrijft nader de inhoud van de in de nelle des groupes à risques précise le contenu des
vorige leden bedoelde inspanningen. efforts, visés aux alinéas précédents.
```

### pc124-training-employment-cao-2021-12-16 p-69788da4426985f03bda3db5 (context by lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités
indiening van de aanvraag van de premie evenals d'introduction de la demande de prime ainsi que
de eventueel bij deze aanvraag te voegen les éventuels documents à joindre à cette
documenten. demande.
Hoofdstuk 4. Avond- of Chapitre 4. Les formations du soir
zaterdagopleidingen ou du samedi
```

### pc124-training-employment-cao-2021-12-16 p-fdc691ca89255ea38349680e (cited by lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
Artikel 35. § 1. Als de bij een avond- of Article 35. § 1er. Lorsque l'ouvrier concerné par
zaterdagopleiding betrokken arbeider voldoet aan une formation organisée le soir ou le samedi
de voorwaarden bepaald door de collectieve répond aux conditions prévues par la convention
arbeidsovereenkomst bedoeld in artikel 55, § 1 om collective de travail visée à l'article 55, § r= pour
recht te hebben op een premie, neemt Constructiv bénéficier d'une prime, Constructiv prend en
een deel van de kosten ten laste voor het charge une partie des coûts relatifs à l'organisation
organiseren van de beroepsopleiding in het de la formation professionnelle dans le centre de
bevoegde opleidingscentrum. Constructiv betaalt formation compétent. Constructiv rembourse à
de werkgever een forfaitair bedrag van € 10 per l'employeur un montant forfaitaire de 1D,DO € par
effectief gevolgd opleidingsuur terug. heure de formation effectivement suivie.
Als de opleiding 's avonds wordt georganiseerd, is Lorsque la formation est organisée le soir, ce
deze terugbetaling beperkt tot 40 uur per remboursement est limitée à 40 heures par
werknemer en per jaar. Het jaar begint op 1 travailleur et par année débutant le 1er septembre
september en eindigt op 31 augustus van het et se terminant le 31 août de l'année suivante.
volgende jaar.
```

### pc124-training-employment-cao-2021-12-16 p-83dcd907764ad6ed47fd13c6 (context by lk-ab2fe062-e476-42d7-ac89-ef4c0911c429)

```text
§ 2. Het Beheerscomité bedoeld in artikel23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv stelt de van statuts de Constructiv établit la liste des centres de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 14
opleidingscentra die het recht op deze tussenkomst
openen.
Hoofdstuk 5. De regeling van de Chapitre 5. Le régime des formations
bedrijfsinterne opleidingen met een internes en entreprise avec un maitre-
meester-mentor mentor
Afdeling 1. Definitie en toepassingsgebied Section 1. Définition et champ d'application
```

### pc124-training-employment-cao-2021-12-16 p-814e4223f3eeffab6eae5920 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 5. De plaatselijke representatieve Article 5. Les organisations représentatives des
werkgeversorganisaties krijgen een prioritaire rol employeurs au plan local ont un rôle prioritaire
toebedeeld bij de promotie van de opleidingscultuur dans la promotion de la culture de formation dans
in de ondernemingen bedoeld in artikel 1 en in de les entreprises visées à l'article 1er et dans la
bij deze overeenkomst bepaalde opleidings- en te- promotion des régimes de formation et d'emploi
werkstellingsregelingen. déterminés par cette convention.
```

### pc124-training-employment-cao-2021-12-16 p-e6bca10949a10df821933ddb (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 6. § 1. Om gebruik te kunnen maken van de Article 6. § 1er• Pour pouvoir accéder aux
verschillende opleidings- en tewerkstellingsre- différents régimes de formation et d'emploi
gelingen die door de bepalingen van deze organisés par les dispositions de cette convention
collectieve arbeidsovereenkomst worden collective de travail, l'employeur visé à l'article 1er
georganiseerd, moet de in artikel 1 bedoelde est tenu d'utiliser et de compléter le tableau de
werkgever de opleidingstabel gebruiken en formation.
invullen.
Wordt met de opleidingstabel gelijkgesteld de eer- Est assimilée au tableau de formation la première
ste aanvraag om gebruik te kunnen maken van één demande d'accès à l'un des régimes de formation
van de opleidingsstelsels geregeld door deze over- et d'emploi organisés par les dispositions de cette
eenkomst ingediend door een werkgever bedoeld convention introduite par un employeur visé à
in artikel 1. l'article 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 2
```

### pc124-training-employment-cao-2021-12-16 p-905df2e6c119c52c9b1490e6 (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 2. Deze opleidingstabel bedoeld in § 1, wordt ver- § 2. Le tableau de formation visé au § 1er est
spreid door de lokale werkgeversorganisaties. De diffusé par les organisations patronales locales.
werkgever bedoeld in artikel 1 die de tabel heeft in- Lorsqu'il a été complété par l'employeur visé à
gevuld, moet ze terugsturen naar de lokale werkge- l'article 1er, ce tableau doit être renvoyé à une
versorganisatie, die de opleidingstabel vervolgens organisation patronale locale. Celle-ci transmet le
overmaakt aan de bevoegde regiomanager van tableau de formation ensuite au manager régional
Constructiv. de Constructiv compétent.
```

### pc124-training-employment-cao-2021-12-16 p-da1f2123a8a9e715e76bf712 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 3. De regiomanager van Constructiv neemt § 3. Le manager régional de Constructiv prend
contact op met de werkgever om de contact avec l'employeur afin de mettre en œuvre
opleidingsregelingen aangeduid op de au niveau de l'entreprise les régimes de formation
opleidingstabel bedoeld in § 1 op het niveau van de désignés dans tableau de formation visé au § 1er
onderneming in werking te stellen en om het et de constituer le dossier de formation pour
opleidingsdossier voor de onderneming samen te l'entreprise.
stellen.
Het opleidingsdossier bevat enkel de opleidingsta- Le dossier de formation contient uniquement le
bei bedoeld in § 1 en een kopie van de documenten tableau de formation visé au § 1er et la copie des
nodig voor het in werking stellen van de regelingen documents requis par la mise en œuvre des
aangeduid op de opleidingstabel. régimes visés par le tableau de formation.
```

### pc124-training-employment-cao-2021-12-16 p-9ea9fd02413f94bd6d36f399 (cited by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
§ 4. Naar analogie van artikel 8 van de collectieve § 4. Par analogie à l'article 8 de la convention
arbeidsovereenkomst nr. 9 van 9 maart 1972, raad- collective de travail n° 9 du 9 mars 1972,
pleegt de werkgever de syndicale afvaardiging over l'employeur consulte la délégation syndicale sur
de toepassingsmodaliteiten in de onderneming van les modalités d'application dans l'entreprise des
de verschillende opleidingsregelingen aangeduid différents régimes de formation désignés dans le
op de opleidingstabel bedoeld in § 1. tableau de formation.
Titel II. Opleiding en tewerkstelling van Titre II. Formation et emploi
jongeren desjeunes
Hoofdstu k 1. Sectoraal referentiekader Chapitre 1. Cadre de référence sectoriel
```

### pc124-training-employment-cao-2021-12-16 p-399fb23ea6b7f9ca79c21a07 (context by lk-d068f894-2ae0-4532-91e4-256a26f1762c)

```text
Artikel 7. Het Beheerscomité bedoeld in artikel 23 Article 7. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv legt het sectoraal des statuts de Constructiv définit le cadre de
referentiekader vast waarin de acties van de référence sectoriel dans lequel les actions des
regionale oriëntatiegroepen bedoeld in Titel V, groupes d'orientation régionaux visés au Titre V,
Hoofdstuk 2 van deze overeenkomst zullen worden Chapitre 2 de cette convention vont s'inscrire pour
ondergebracht om hun strategie te bepalen définir leur stratégie vis-à-vis des jeunes qui suivent
tegenover de jongeren die een alternerende une formation en alternance organisée par les
opleiding volgen georganiseerd door de communautés et les régions et reconnue sur la
gemeenschappen en gewesten en erkend op basis base de l'article 2, § 3 de cette convention.
van artikel 2, § 3 van deze overeenkomst.
```

### fps-employment-posting-sheet-pc124-en p-73c63ccbbc4ca3b9710e677c (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and
maximum 9 a.m.. The starting time may change daily and individually provided that the notification
procedure laid down in the Labour Act is respected.
```

### fps-employment-posting-sheet-pc124-en p-41b446d05349fe404d59b5d4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working
day of 8 working hours.
In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks
or assignments than those they normally carry out, inherent to the operation of the concrete mills. In
such a case, the wages of their normal function are guaranteed.
```

### fps-employment-posting-sheet-pc124-en p-927f346d78496cc2a107dc6d (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. The working hours are spread over the first five days of the week.
```

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### fps-employment-posting-sheet-pc124-en p-e88ca8b9108ecb41a68007ab (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per
day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of
the following year may not exceed 40 hours.
As far as the conditions laid down by art.4bis are respected, the working week is observed by granting
paid full rest days and / or by entering schedules with a duration that is shorter than the weekly
working time set out in paragraph 1 of this section.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e5aea19b5570f74d9e619730 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. La présente convention collective de
heeft tôt doel nieuwe arbeidsregelingen in te travail a pour objet la mise en œuvre de nouveaux
voeren in de ondernemingen bedoeld in artikel 1. régimes de travail dans les entreprises visées à
l'article 1 e r .
Zij is gesloten in uitvoering van de bepalingen van
Elle est conclue en exécution des dispositions de
de wet van 17 maart 1987 en de collectieve
la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987
collective de travail n° 42 du 2 juin 1987 relatives à
betreffende de invoering van nieuwe
l'instauration de nouveaux régimes de travail dans
arbeidsregelingen in de ondernemingen
les entreprises.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du
travail
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e9314f53589aeb32f3931dde (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. §1 Het normale aanvangsuur van de Article 3. § 1 e r . L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur journée de travail peut être fixée entre 6 et 9
en maximum 9 uur 's morgens. Het aanvangsuur heures du matin au plus tard. L'heure de début
kan individueel en dagelijks wijzigen op peut être modifiée individuellement et de jour en
voorwaarde dat de procédure van verwittiging jour, à la condition que la procédure de notification
zoals vastgesteld in het arbeidsreglement wordt telle que fixée par le règlement de travail soit
gerespecteerd. respectée.
NEERLEGGING-DÉPÔT REGISTR.-ENREGISTR.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
1 9 -07- 2006
1 1 -07- 2006
NR.
Nc
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-fba98551d6ff4b4a6abe13e4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van l'ouvrier se voit garantir une journée complète de
acht arbeidsuren. huit heures de travail.
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval effectuent habituellement. Dans ce cas, le salaire
is het loon van hun normale functie gewaarborgd. de leur fonction normale est garanti.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-510eeb102fe6545ae73a5de3 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 e r . En exécution des dispositions
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-8e621a5018fba82c21b5d594 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur § 2. La durée hebdomadaire moyenne du travail,
berekend op jaarbasis gaande van 1 april tôt 31 calculée sur une période d'un an débutant le 1 e r
maart van het daaropvolgend jaar kan de 40 uren avril et se terminant le 31 mars de l'année
ni et overschrijden. suivante, ne peut excéder 40 heures.
De inhaalrust wordt toegekend in voile dagen. Le repos compensatoire est attribué sous forme de
journées complètes.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-541d74391833e1f1e27a5fac (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e82fb505221191bf9f81339f (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. De toeslag voor overuren is verschuldigd Article 5. Le supplément de salaire pour heures
wanneer de arbeidstijd ofwel 10 uren per dag ofwel supplémentaires est dû lorsque le temps de travail
1752 uren tijdens de période zoals vastgesteld in dépasse soit 10 heures par jour soit 1752 heures
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-2daf2afadd7924b219a2c77c (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de CAO van 22 juni 2006 tôt uitwerking pour objet de modifier la CCT du 22 juin 2006
van nieuwe arbeidsregelingen in de ondernemingen relative à la mise en œuvre de nouveaux régimes de
bedoeld in artikel 1 te wijzigen. travail dans les entreprises visées à l'article 1 er .
Zij is gesloten in uitvoering van de bepalingen van Elle est conclue en exécution des dispositions de la
de wet van 17 maart 1987 en de collectieve arbeids- loi du 17 mars 1987 et de la convention collective de
overeenkomst nr. 42 van 2 juni 1987 betreffende de travail n° 42 du 2 juin 1987 relatives à l'instauration
invoering van nieuwe arbeidsregelingen in de de nouveaux régimes de travail dans les entreprises.
ondernemingen.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du travail
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-bd9b4d8616997908cff4aecb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. De artikelen 3 en 4 van de voormelde Article 3. Les articles 3 et 4 de la CCT du 22 juin
CAO van 22 juni 2006 worden vervangen door de 2006 précitée sont remplacés par les dispositions
volgende bepalingen: suivantes:
"Artikel 3. § 1. Het normale aanvangsuur van de "Article 3. § 1er. L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur en journée de travail peut être fixée entre 6 et 9 heures
maximum 9 uur 's morgens. Het aanvangsuur kan du matin au plus tard. L'heure de début peut être
individueel en dagelijks wijzigen op voorwaarde dat modifiée individuellement et de jour en jour, à la
de procédure van verwittiging zoals vastgesteld in condition que la procédure de notification telle que
het arbeidsreglement wordt gerespecteerd. fixée par le règlement de travail soit respectée.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-4d92c63a1e92b15b9297791e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van acht l'ouvrier se voit garantir une journée complète de
arbeidsuren. huit heures de travail.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 1
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval is effectuent habituellement. Dans ce cas, le salaire de
het loon van hun normale functie gewaarborgd. leur fonction normale est garanti.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-687f69158c9553dc25e22d3b (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-6c32c084910966b48b099de7 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 er . En exécution des dispositions visées
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-676c6abd1bf6909b1f5b5326 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. Artikel 7 van de voormelde CAO van 22 Article 4. L'article 7 de la CCT du 22 juin 2006
juni 2006 wordt aangevuld met volgende bepaling: précitée est complété par la disposition suivante:
"§ 5. De door paragraaf 4 van artikel 4bis bepaalde "§ 5. Le régime de travail visé au paragraphe 4 de
arbeidsregeling kan in de in artikel 1 bedoelde l'article 4bis peut être instauré dans les entreprises
ondernemingen worden ingevoerd mits akkoord van visées à l'article 1 er moyennant l'accord de la
de syndicale afvaardiging. délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan A défaut de délégation syndicale, ce régime peut
deze arbeidsregeling mits akkoord van de werk- être instauré moyennant l'accord des travailleurs.
nemers worden ingevoerd. Dit akkoord wordt via een Cet accord est soumis par une organisation
werkgeversorganisatie aan het Paritair Comité ter patronale à la Commission paritaire pour
goedkeuring voorgelegd. approbation.
De organisaties die deze collectieve arbeidsovereen- Les organisations signataires de cette convention
komst hebben ondertekend, verbinden zich uitdruk- collective de travail s'engagent expressément à ne
kelijk niet te onderhandelen over bijkomende voor- pas négocier d'avantages supplémentaires lors de
delen bij de invoering van deze arbeidsregeling." l'introduction de ce régime de travail. "
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 3
Hoofdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-cf6bacf9d2b81d5c8cbabc7a (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. Cette convention entre en vigueur le 1 er
treedt in werking op 1 oktober 2009. Zij heeft octobre 2009. Elle a une durée identique et des
dezelfde geldigheidsduur en dezelfde opzeggings- modalités de préavis identiques à la convention
modaliteiten als de collectieve arbeidsovereenkomst collective de travail qu'elle modifie,
die zij wijzigt.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 4
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-2370a287d063c54bcc66f9da (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 8 oktober 2009, du 8 octobre 2009, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la modification de la convention
wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 collective de travail du 22 juin 2006 relative à la mise en œuvre de
betreffende de uitwerking van nieuwe arbeidsregelingen voor bepaalde nouveaux régimes de travail dans certaines entreprises ressortissant à
ondernemingen die ressorteren onder het Paritair Comité voor het la Commission paritaire de la construction.
bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5a701f8e812e1ea890d1b5ef (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 13 juni 2010. Donné à Bruxelles, le 13 juin 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 8 oktober 2009 Convention collective de travail du 8 octobre 2009
Wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 Modification de la convention collective de travail du 22 juin 2006
betreffende de uitwerking van nieuwe arbeidsregelingen voor relative à la mise en œuvre de nouveaux régimes de travail dans
bepaalde ondernemingen die ressorteren onder het Paritair Comité certaines entreprises ressortissant à la Commission paritaire de la
voor het bouwbedrijf (Overeenkomst geregistreerd op 10 decem- construction (Convention enregistrée le 10 décembre 2009 sous le
ber 2009 onder het nummer 96323/CO/124) numéro 96323/CO/124)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-0e937fb4b3b1387dc9f25c84 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5c57316e61ae87e00f7eaf6 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 5. Artikel 7 van de voormelde collectieve arbeidsovereenkomst Art. 5. L’article 7 de la convention collective de travail du 22 juin 2006
van 22 juni 2006 wordt aangevuld met volgende bepaling : précitée est complété par la dispositions suivante :
″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling ″ § 5. Le régime de travail visé au paragraphe 4 de l’article 4bis peut
kan in de in artikel 1 bedoelde ondernemingen worden ingevoerd mits être instauré dans les entreprises visées à l’article 1er moyennant
akkoord van de syndicale afvaardiging. l’accord de la délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre- A défaut de délégation syndicale, ce régime peut être instauré
geling mits akkoord van de werknemers worden ingevoerd. Dit moyennant l’accord des travailleurs. Cet accord est soumis par une
akkoord wordt via een werkgeversorganisatie aan het paritair comité organisation patronale à la commission paritaire pour approbation.
ter goedkeuring voorgelegd.
De organisaties die deze collectieve arbeidsovereenkomst hebben Les organisations signataires de cette convention collective de travail
ondertekend, verbinden zich uitdrukkelijk niet te onderhandelen over s’engagent expressément à ne pas négocier d’avantages supplémentai-
bijkomende voordelen bij de invoering van deze arbeidsregeling.″. res lors de l’introduction de ce régime de travail.″.
HOOFDSTUK III. — Slotbepalingen CHAPITRE III. — Dispositions finales
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5acc2e6829642847142b06f8 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le
1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde 1er octobre 2009. Elle a une durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij identiques à la convention collective de travail qu’elle modifie.
wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 13 juin 2010.
13 juni 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2884 [2010/203216] F. 2010 — 2884 [2010/203216]
15 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 15 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 6 okto- collective de travail du 6 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor de maatschappijen Commission paritaire pour les sociétés de prêts hypothécaires,
voor hypothecaire leningen, sparen en kapitalisatie, tot wijziging d’épargne et de capitalisation, modifiant la convention collective de
van de collectieve arbeidsovereenkomst van 19 september 2001 tot travail du 19 septembre 2001 déterminant l’intervention de
vaststelling van de tussenkomst van de werkgever in de vervoers- l’employeur dans les frais de transport des travailleurs (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-9ff901e9d70df7ccfee1d7a4 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
kosten van de werknemers (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-1871a46469b2d5845039bf58 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour objet de
collectieve arbeidsovereenkomst van 22 juni 2006 tot uitwerking van modifier la convention collective de travail du 22 juin 2006 relative à la
nieuwe arbeidsregelingen in de ondernemingen bedoeld in artikel 1 te mise en œuvre de nouveaux régimes de travail dans les entreprises
wijzigen. visées à l’article 1er.
Zij is gesloten in uitvoering van de bepalingen van de wet van Elle est conclue en exécution des dispositions de la loi du 17 mars 1987
17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van et de la convention collective de travail no 42 du 2 juin 1987 relatives à
2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in l’instauration de nouveaux régimes de travail dans les entreprises.
de ondernemingen.
BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE 54223
HOOFDSTUK II. — Organisatie en arbeidsduur CHAPITRE II. — Organisation et durée du travail
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-e912e9fa29063c71aaeaa0eb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover- Art. 3. Les articles 3 et 4 de la convention collective de travail du
eenkomst van 22 juni 2006 worden vervangen door de volgende 22 juin 2006 précitée sont remplacés par les dispositions suivantes :
bepalingen :
″Art. 3. § 1. Het normale aanvangsuur van de arbeidsdag kan worden ″Art. 3. § 1er. L’heure normale de début de la journée de travail peut
vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het être fixée entre 6 et 9 heures du matin au plus tard. L’heure de début
aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat peut être modifiée individuellement et de jour en jour, à la condition
de procedure van verwittiging zoals vastgesteld in het arbeidsregle- que la procédure de notification telle que fixée par le règlement de
ment wordt gerespecteerd. travail soit respectée.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-97ba58746f2ae32abe6948fd (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de arbeider recht op § 2. Quelle que soit l’heure de début des activités, l’ouvrier se voit
een volledige arbeidsdag van acht arbeidsuren. garantir une journée complète de huit heures de travail.
Teneinde een dagtaak van acht uren te kunnen waarborgen, kunnen Afin de garantir la journée complète de huit heures de travail, les
de arbeiders ingezet worden om andere taken of opdrachten inherent ouvriers peuvent être affectés à d’autres tâches ou missions inhérentes
aan de exploitatie van de betoncentrales uit te voeren dan deze die zij à l’exploitation des centrales à béton que celles qu’ils effectuent
normaal uitoefenen. In dergelijk geval is het loon van hun normale habituellement. Dans ce cas, le salaire de leur fonction normale est
functie gewaarborgd. garanti.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-67d96507cd12dc7b40c24541 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-7f3cfc57f909cb76c372e81e (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 4. § 1. In uitvoering van de bepalingen van artikel 2, kan de Art. 4. § 1er. En exécution des dispositions visées à l’article 2, la
arbeidsduur vastgesteld worden op 10 uren per dag. durée du travail par jour peut être fixée à 10 heures.
De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er ne porte pas préjudice au temps de
toepassing van de beschikbaarheidstrijd zoals vastgesteld door het disponibilité tel que défini par l’arrêté royal portant exécution de
koninklijk besluit ter uitvoering van artikel 19, lid 3, 2o van de l’article 19, alinéa 3, 2o de la loi sur le travail du 16 mars 1971 dans les
arbeidswet van 16 maart 1971 in de ondernemingen bedoeld in artikel entreprises visées à l’article 1er de cette convention collective de travail.
1 van deze collectieve arbeidsovereenkomst.
Wanneer een beroep gedaan wordt op de bepaling van artikel 3, § 1, Lorsqu’il est fait application de l’article 3, § 1er, l’intervalle de repos
is de rusttijd tussen twee prestaties ten minste 11 uren. entre deux présentations est de minimum 11 heures.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-fe7a0fca80c7dcf63e80acee (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel nieuwe Art. 2. La présente convention collective de travail a pour objet la
arbeidsregelingen in te voeren in de ondernemingen bedoeld in mise en œuvre de nouveaux régimes de travail dans les entreprises
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
W: 199091/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de coUectieve Modification de la convention
arbeidsovereenkomst van 22 juni collective de travail du 22 juin 2006
2006 tot uitwerking van nieuwe relative à la mise en œuvre de
arbeidsregetingen voor bepaaLde nouveaux régimes de travail dans
ondernemingen die ressorteren certaines entreprises
onder het Paritair Comité voor het ressortissant à la Commission
Bouwbedrijf paritaire de la Construction
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er. Cette convention collective de
komst, is van toepassing op: travail est applicable:
1° de arbeiders en arbeidsters tewerkgesteld 1° aux ouvriers et ouvrières occupés dans les
door de ondernemingen die stortklaar beton entreprises qui produisent et/ou fournissent du
produceren en/of leveren; béton prêt à l'emploi;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
2° de werkgevers die de arbeiders en 2° aux employeurs qui occupent des ouvriers et
arbeidsters bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention
overeenkomst van 22 juni 2006 tot uitwerking collective de travail du 22 juin 2006 relative à la
van nieuwe arbeidsregelingen in de onder- mise en œuvre de nouveaux régimes de travail
nemingen bedoeld in artikel 1 (registratie- dans les entreprises visées à l'article 1er (n°
nummer 80435/CO/124) zoals reeds gewijzigd d'enregistrement 80435/CO/124), telle que
door de collectieve arbeidsovereenl<omst van déjà modifiée par la convention collective de
s oktober 2009 (registratienummer 96323/ travail du 8 octobre 2009 (n" d'enregistrement
CO/124) te wijzigen. 96323/CO/124).
Zij is gesloten in uitvoering van de bepalingen Elle est conclue en exécution des dispositions
van de wet van 17 maart 1987 en de collectieve de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe relatives à l'instauration de nouveaux régimes
arbeidsregelingen in de ondernemingen. de travail dans les entreprises.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 - CCT - Nouveaux régimes de travail centrales à béton - 1
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artlkel 3. Vanaf 1 april 2026 worden de Article3.Apartirdu 1eravril2026, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la convention collective
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
bovengenoemde collectieve arbeidsovereen- de travail du 22 juin 2006 précitée sont
I<omst van 22 juni 2006 verhoogd met € 0,50. augmentés de 0,50 €. A cette fin, l'article 11 est
Daartoe wordt artil<el 11 vervangen door de remplacé par la disposition suivante:
volgende bepaling:
"Artikel11. Een maaltijdvergoeding van € 6,00 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,00 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,25 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,25 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-502f72b2177cc902cc147674 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De rust moet ook in volledige dagen op andere ogenblikken dan § 3. Le repos doit aussi être octroyé sous forme de journées complètes
bedoeld in paragraaf 2 worden toegekend wanneer : à d’autres moments que ceux visés au paragraphe 2 dans les cas où :
— de interne limiet van 65 uren, bedoeld in artikel 26bis van de — la limite interne de 65 heures visée à l’article 26bis de la loi sur le
arbeidswet van 16 maart 1971, werd bereikt; travail du 16 mars 1971 est atteinte;
— de dagen of periodes die in paragrafen 1 en 2 worden bepaald, — les journées ou périodes déterminées par les paragraphes 1er et 2
onvoldoende zijn om het saldo van bijkomende uren weg te werken sont insuffisantes pour résorber le solde d’heures complémentaires
vóór het einde van de ononderbroken periode van 12 maanden, avant la fin de la période ininterrompue de 12 mois visée à
bedoeld in artikel 4, § 2. l’article 4, § 2.
54224 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-207049a491c4d0ee30d27243 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 4. Boven een pot van 24 uren die onder de vorm van volledige § 4. Au-delà d’un pot de 24 heures à récupérer sous forme de journées
dagen moeten gerecupereerd worden, kan de in artikel 4, § 2 complètes, le respect de la durée hebdomadaire fixée à l’article 4, § 2
vastgestelde wekelijkse duur worden nageleefd door het invoeren van peut être réalisé par l’introduction d’horaires d’une durée inférieure à
uurrelingen van kortere duur dan in de artikel 3, § 2 van deze la durée fixée à l’article 3, § 2 de cette convention. Dans ce cas, la durée
overeenkomst voorgeschreven duur. In dat geval mag de minimale minimale de travail par jour ne peut être inférieure à 6 heures. La
dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet journée de travail ne peut pas être entrecoupée. Il est interdit d’avoir
onderbroken worden. Het is verboden om negatieve saldi te hebben. des soldes négatifs.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-3b9debf016b10b94e07b14fe (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 4ter. Artikel 4bis doet geen afbreuk aan de toepassing van de Art. 4ter. L’article 4bis ne porte pas préjudice à l’application de la
regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de règle de la limite interne des 130 heures, déterminée par l’article 3 de la
collectieve arbeidsovereenkomst van 29 september 2005 ter uitvoering convention collective de travail du 29 septembre 2005 portant exécution
van artikel 26bis van de arbeidswet van 16 maart 1971.″. de l’article 26bis de la loi sur le travail du 16 mars 1971.″.
```

