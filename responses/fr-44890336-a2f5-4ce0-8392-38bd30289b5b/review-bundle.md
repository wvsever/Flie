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
  "seconds": 15.8,
  "detail": "run by the remote factory executor at 752622393c7e8d013cf6aebdf30a762fe7cbedf1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 752622393c7e8d013cf6aebdf30a762fe7cbedf1"
 }
]
```

## lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6

- inputSha256: `f342ef72f91d23ba2537bdb676b3df5bd343a878857aa681ef64fa4be05a37d4`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (cited), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6","kind":"definition","title":"National Labour Council agreement no. 108, art. 6: list of works that count as exceptional work when they are outside the employer's ordinary activities, limited to three months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever\nwordt als uitzonderlijk werk beschouwd:\n1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-\nlons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-\nties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;\n2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die\neen beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;\n3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;\n4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-\nsche representatieve werknemersorganisaties vooraf toelating hebben verleend;\n5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een\nbijzondere beroepsbekwaamheid vereisen;\n6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;\n7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-\nven dagen per kalenderjaar."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-\ntenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair\ncomité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert."},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep\nte hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-\ngever gevestigd is."},{"id":"e6","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."}],"actor":{"text":"An employer who has exceptional work done as temporary work.","evidenceIds":["e1"]},"action":{"text":"Treats as exceptional work only the listed works, as far as they are outside the employer's ordinary activities: preparing, running and completing fairs, congresses, exhibitions and similar events; unloading lorries; secretarial work for business people who stay in Belgium temporarily; work for embassies, consulates and international bodies; short specialised assignments that require particular professional skill; works referred to in art. 26 of the Labour Act of 16 March 1971; and stocktaking and balance sheets.","evidenceIds":["e1"]},"conditions":[{"text":"Unloading lorries requires the prior agreement of the union delegation; work for embassies, consulates and international bodies requires prior permission of the representative worker organisations.","evidenceIds":["e1"]},{"text":"Short specialised assignments (§ 1, 5°): the employer first calls on the director of the subregional employment service and asks the prior consent of the union delegation or, without one, of the representative worker organisations in the joint committee.","evidenceIds":["e5","e4"]}],"timing":[{"text":"The works may not exceed three months.","evidenceIds":["e2"]},{"text":"Short specialised assignments: the employer notifies the designated official at least 24 hours beforehand.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Stocktaking and balance sheets: at most seven days per calendar year.","evidenceIds":["e1"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The first list item is summarised; the quotation gives all its examples.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only exceptional work (art. 6).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: exceptional work (art. 6)."}]}
```

## lk-764001e2-cfd2-473a-a933-8f079270ef98

- inputSha256: `1fd006e70e1f6b913f324c4c0a8042db82abe56c7895cbbe4dc2e2878f306359`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-4a0d41b744b731813a52d157 (context), dimona-royal-decree-2002-recopy-2026-12/p-e74d69280d4e4abef0f43563 (cited), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-aa67cabb87bb556af21aff77 (context), dimona-royal-decree-2002-recopy-2026-12/p-4d9dd2329f1d5d5dfc0d6ebe (cited), dimona-royal-decree-2002-recopy-2026-12/p-f96bb6e19d102acafe9002eb (context), dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (cited), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (cited), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (cited), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-764001e2-cfd2-473a-a933-8f079270ef98","kind":"definition","title":"Dimona royal decree of 5 November 2002, scope (arts. 1 and 3, as archived): employers declare the employment of their employees, except the persons listed in art. 3, § 1, 2°","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4d9dd2329f1d5d5dfc0d6ebe","quote":"Dit besluit is van toepassing op de werkgevers en op de werknemers."},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"Evenwel worden uit het toepassingsgebied uitgesloten :"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"ophouden uitwerking te hebben op (1 januari 2005)."},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-65ade6229837ffa353b2111d","quote":"deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee"},{"id":"e13","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :"},{"id":"e14","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969"},{"id":"e15","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"5° [1 [4 ...]4;]1\n[1 6° [4 ...]4.]1"},{"id":"e16","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"1° [3 ...]3"},{"id":"e17","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"}],"actor":{"text":"The employer. Employees are the persons whose employment is declared; the decree covers them but does not give them the duty to declare.","evidenceIds":["e7","e13"]},"action":{"text":"Communicates the data of the declaration to the institution that collects the social security contributions. In principle this covers all employers and all employees, in the private and the public sector.","evidenceIds":["e13","e1","e7"]},"conditions":[{"text":"For the persons referred to in art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, the employer also communicates the data of art. 7/2.","evidenceIds":["e12"]}],"exceptions":[{"text":"Excluded are the persons referred to in arts. 16, 16bis, 17ter, § 1, 17quinquies, 17sexies and 18 of the royal decree of 28 November 1969 (art. 3, § 1, 2°). Points 1° and 3° to 6° of art. 3, § 1 no longer contain an exclusion in the archived text.","evidenceIds":["e8","e14","e16","e10","e17","e15"]}],"timing":[{"text":"A temporary exclusion of occasional workers in horticulture and in hotels and catering has ended. Art. 13 says that it ceased to have effect on 1 January 2005; the notes in art. 3 date the removal of points 3° and 4° from 1 July 2006. The exact end date is not settled here.","evidenceIds":["e5","e11","e10","e17"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","The statement that the declaration covers all employers and employees in both sectors, and the description of the temporary exclusion, come from the 2002 Report to the King: explanatory text, not operative law.","History only: the 2002 Report to the King lists more exclusions (among them miners, merchant seamen, occasional work, volunteers and trainees within their traineeship). That list no longer matches art. 3, § 1 and must not be used for current exclusions.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","The royal decree of 28 November 1969 was not read, so who the persons named in point 2° are is not described here.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce

- inputSha256: `cd89bff12a08259f0875d86e7efc09b91dd130fc0383852a7f9e50a55e41d792`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce","kind":"prohibition","title":"PC 124 agency-work agreement of 4 December 2014, art. 12, second paragraph: after a collective dismissal the undertaking may not use agency workers for six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."}],"actor":{"text":"An undertaking that falls under Joint Committee 124 (construction) in which a collective dismissal took place.","evidenceIds":["e1"]},"action":{"text":"May not use agency workers.","evidenceIds":["e1"]},"timing":[{"text":"Within a period of six months following the collective dismissal.","evidenceIds":["e1"]}],"quantities":[{"text":"Six months.","evidenceIds":["e1"]}],"limitations":["Read in the archived Gazette text of the royal decree of 26 October 2015 that makes the agreement generally binding. Later amendments of the agreement were not verified.","The article does not say from which moment of a collective dismissal the six months run, and does not define collective dismissal. Both are UNKNOWN here.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the ban after a collective dismissal.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the ban after a collective dismissal."}]}
```

## lk-7cf34716-000a-41f7-89d3-638e066372a6

- inputSha256: `7ba95521e4abc1afcc178e9a8a99b5e804e470c5720691c2a2e3c1cb9cb07e35`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a16320018968adeabedc8c48 (context), social-penal-code-2010/p-9456c4936951d8bfa76902fd (cited), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-c8dc74f40e8243c3b57e74a7 (context), social-penal-code-2010/p-4c3bdc6889985bcf36129f53 (cited), social-penal-code-2010/p-7ce9a3031f0ce58a2010394a (context), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), social-penal-code-2010/p-3f91a00b79a77682a359f6b3 (context), social-penal-code-2010/p-e883483edb6eb643587bd161 (cited), social-penal-code-2010/p-ccdc2aa03a0518de161c4b2a (context), social-penal-code-2010/p-d5a23f2f5a12f32e12046dec (context), social-penal-code-2010/p-90ffbba0fe38bf8907e94c54 (cited), social-penal-code-2010/p-ea0f0eb783e909530305d0ec (context), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cf34716-000a-41f7-89d3-638e066372a6","kind":"prohibition","title":"Social Penal Code art. 233 § 1: intentionally false, incomplete or withheld declarations to obtain or keep a social benefit are a level 4 offence; fine multiplied per worker when the employer acts for its workers; not for an insured person already excluded from the benefit (§ 3)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"die vallen onder de bevoegdheid van de arbeidsgerechten;"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e18","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e27","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e28","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e29","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e30","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e31","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e38","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e39","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e40","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze\nvan de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties."},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het\nmaximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e44","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e45","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet\nnemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4."},{"id":"e46","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het\nmaximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e47","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e48","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e49","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e50","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e51","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken\nwerden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel\ntoekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd\nuitgesloten van het recht op dat voordeel gedurende een bepaalde periode."},{"id":"e52","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e53","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:\n- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de\nminimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000\neuro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het\ndubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e54","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e55","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e56","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"Anyone, including an employer, its appointees or agents acting so that a worker obtains or keeps a social benefit to which the worker has no right.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Commits a level 4 offence by intentionally making a false or incomplete declaration, or omitting or refusing a mandatory declaration or information, to wrongly obtain or keep a social benefit, or by obtaining a benefit not (fully) due as a result.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"'Social benefit' (art. 230, 1°) means a subsidy, allowance, benefit or other financial support granted under the laws and decrees on one of the matters within the competence of the labour courts; which benefits that covers (for example unemployment benefits such as temporary unemployment) depends on that competence, which was not read.","evidenceIds":["e8","e9"]},{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e21","e22","e23","e24","e25","e36","e37","e38","e39","e40"]},{"text":"Aggravating factor for level 4 offences (arts. 110/1 and 115/1, since 1 July 2024): that the offence was committed intentionally is an aggravating factor that the court must consider when choosing the level 4 penalty and the special penalties, and the administration when setting the administrative fine. Art. 233 already makes intent an element of the offence; the text does not say how the factor works in that case, so its effect on art. 233 is UNKNOWN.","evidenceIds":["e41","e43","e45","e47","e11","e12","e1"]}],"exceptions":[{"text":"Art. 233 § 3 (since 1 July 2024): §§ 1 and 2 do not apply where the offences were committed by a socially insured person whom the institution granting the benefit has, for those reasons, already excluded from the benefit to which the person has no right and has also excluded from the right to that benefit for a certain period. The exception names the insured person, not the employer.","evidenceIds":["e51","e52"]},{"text":"Arts. 110/1 and 115/1 (the aggravating factor and the minimum fines) do not apply to offences where the fact that they were committed knowingly and wilfully was already taken into account as an aggravating element to raise the penalty from a lower level to level 4. Whether an offence under art. 233 falls under this exclusion is not stated and is UNKNOWN.","evidenceIds":["e49","e50"]}],"timing":[{"text":"Until 31 August 2026 the introductory sentence of § 1 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e10","e13","e14","e26","e27"]},{"text":"For offences from 1 July 2024 to 31 August 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024, which Justel dates from 1 July 2024): level 4 was imprisonment of six months to three years and a criminal fine of EUR 600-7,000, or one of those penalties alone, or an administrative fine of EUR 300-3,500, before surcharge. The Act of 16 March 2026 replaced that article. The amounts for offences before 1 July 2024 are UNKNOWN here, because the still earlier wording of art. 101 is not archived.","evidenceIds":["e15","e16","e17","e55"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e28","e29","e25","e34","e35"]}],"quantities":[{"text":"When the employer, its appointee or agent commits the offence so that a worker obtains or keeps an undue benefit, the fine is multiplied by the number of workers concerned.","evidenceIds":["e5","e6","e7"]},{"text":"Level 4 fines for natural persons from 1 September 2026: criminal EUR 4,800-56,000 or administrative EUR 2,400-28,000 (other level 4 penalties exist).","evidenceIds":["e11","e12"]},{"text":"Criminal fine for legal persons at level 4 (art. 101/1): at least EUR 4,000 times the number of months of the minimum prison sentence, and not below the minimum fine set for the offence; at most EUR 16,000 times the number of months of the maximum prison sentence, and not below double the maximum fine. These amounts apply from 1 September 2026. Art. 101/1 entered into force together with the Act introducing Book I of the Penal Code (art. 138 of the Act of 15 May 2024).","evidenceIds":["e53","e54","e56"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts from 1 July 2024 to 31 January 2026 (the factor for older offences was not established); the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e18","e19","e20","e30","e31","e32","e33"]},{"text":"Minimum fines since 1 February 2026 (Act of 19 December 2025, arts. 3 and 4), where arts. 110/1 and 115/1 apply: a criminal fine may not be lower than half of the level 4 maximum of art. 101, and an administrative fine not lower than half of its level 4 maximum. On the ranges in force from 1 September 2026 that is EUR 28,000 (half of EUR 56,000) and EUR 14,000 (half of EUR 28,000), before the surcharge.","evidenceIds":["e42","e44","e46","e48","e11","e12","e1"]}],"limitations":["The rule for legal persons before 1 September 2026 was not read. The Justel note on art. 101/1 dates it from 8 April 2026, the date first set for the new Penal Code; the Act introducing Book I now gives 1 September 2026.","Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-9456c4936951d8bfa76902fd, p-4c3bdc6889985bcf36129f53, p-e88ae434c4427dac8975636b). Context passage: p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","Whether a particular employer statement (for example temporary-unemployment communications or forms) is a 'declaration' under art. 233 was not analysed. For Flie, records feeding such declarations should match actual attendance.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exception of art. 233 § 3 and the rules of arts. 110/1 and 115/1 on intentional level 4 offences were added."]}
```

## lk-9d60611f-e0dc-492d-9e4f-2109e5797208

- inputSha256: `656fda04c97cf81115e05c9a892520f13c8243ec0757df69bb2178300dbbe34f`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d60611f-e0dc-492d-9e4f-2109e5797208","kind":"prohibition","title":"PC 124 agency-work agreement of 4 December 2014, art. 12, first paragraph: during temporary unemployment in the undertaking, no agency workers may be used for the work normally done by the temporarily unemployed workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993"}],"actor":{"text":"An undertaking that falls under Joint Committee 124 (construction) and has temporary unemployment.","evidenceIds":["e1"]},"action":{"text":"May not use agency workers for the work that is normally done by the workers who are temporarily unemployed.","evidenceIds":["e1"]},"conditions":[{"text":"The article applies to temporary unemployment in the undertaking and does not name its cause. It refers to National Labour Council agreement no. 53 of 23 February 1993.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Gazette text of the royal decree of 26 October 2015 that makes the agreement generally binding. National Labour Council agreement no. 53 was not read for this record. Later amendments of the agreement were not verified.","The article covers any temporary unemployment. That is wider than the exclusion in art. 1, § 2, 1° of the Act of 24 July 1987, which concerns suspension for lack of work for economic reasons or bad weather.","Whether agency workers may do other work in the undertaking during that period is not stated in the article.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the ban during temporary unemployment.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the ban during temporary unemployment."}]}
```

## lk-bee6f095-281a-404c-abcb-fe60eac26c79

- inputSha256: `37c3d74b5328391dfb4d85c127cb92583d4aa4d6997efdaefb3c980c51a9b545`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-60c5f4f0b756908dd8f273fd (context), foreign-workers-act-1999-recopy-2026-12/p-e4fd9011c2bfd869e0941e3f (cited), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (cited), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (cited), flemish-foreign-workers-government-decree-2018/p-9f25dc26c8931c50cd3bbd39 (context), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-bee6f095-281a-404c-abcb-fe60eac26c79","kind":"obligation","title":"Foreign Workers Act art. 5 (Flemish variant): a foreign worker needs a prior work card and may work only within its limits; no card is needed with a joint or provisional work permit (art. 6)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-71ad866bf10517fd958372bf","quote":"Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :\n1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;\n2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4."},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-f0677303d073b8693cb1a5ef","versionId":"1532207","versionStart":"2025-10-01","quote":"kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"(1)<DVR 2024-03-22/15, art. 4, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."}],"actor":{"text":"A foreign worker who wants to work in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Obtains a work card beforehand from the staff designated by the competent authority, and works only within the limits of that card.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"No work card is needed where the employer has obtained a joint work permit (art. 4, § 3) or a provisional work permit (art. 4, § 4).","evidenceIds":["e3"]},{"text":"In Flanders a joint work permit can be issued, for applications based on art. 18 of the decree of 7 December 2018, for a group of at least fifteen workers.","evidenceIds":["e4"]},{"text":"Implementing rules can exempt categories of foreign workers from the work card (art. 7).","evidenceIds":["e5"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e6"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","For longer employment the Flemish decree works with an authorisation to work ('toelating tot arbeid') in the combined procedure, which this record does not cover.","No provision on provisional work permits (art. 4, § 4) was found in the archived Flemish Government decree of 7 December 2018; whether they are still issued in Flanders is UNKNOWN.","The employer's duty to have a work permit is recorded in lk-85725166-d918-4cf5-b130-1879661daa97.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the foreign worker's prior work card.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the foreign worker's prior work card."}]}
```

## lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc

- inputSha256: `5a5417654e7de9e37bff5566a1fc2edfa20c23e26d00c389cf6bb9f392072264`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (cited), temporary-work-act-1987-recopy-2026-12/p-ca8de52067cd476553ffed1e (context), temporary-work-act-1987-recopy-2026-12/p-1aeb5583bec4e4a40371c13e (context), temporary-work-act-1987-recopy-2026-12/p-5375cf025f5b74b0a17111d1 (cited), temporary-work-act-1987-recopy-2026-12/p-3a607250f2490c6e0d10905e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc","kind":"definition","title":"Temporary Work Act art. 1: temporary work means replacing a permanent worker, a temporary increase in work, exceptional work or (via an agency) filling a vacancy for permanent hire; replacing workers suspended for economic reasons or bad weather is excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd"},{"id":"e13","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-724010f7078cfeb44b4529a0","quote":"De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning."},{"id":"e14","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"Inwerkingtreding : 30 augustus 1987"},{"id":"e15","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"tekstbijwerking tot 01-06-2026"}],"actor":{"text":"Employers hiring temporary workers directly and users of temporary agency workers.","evidenceIds":["e1","e2"]},"action":{"text":"Temporary work is work under an employment contract to replace a permanent worker, meet a temporary increase in work or perform exceptional work; agency work also qualifies when it aims at filling a vacancy with the intention that the user hires the agency worker permanently for that post. Art. 1 also lets artistic performances or works paid by wage for an occasional employer or user be temporary work (§ 6), and employment in a regionally recognised employment trajectory under an agency contract, after prior notice, for six months renewable by six (§ 7); § 5bis leaves the procedure, duration and numbers for the vacancy-filling reason to a generally binding National Labour Council agreement.","evidenceIds":["e1","e2","e10","e11","e12","e13"]},"conditions":[{"text":"Replacing a permanent worker covers the temporary replacement of a worker whose contract is suspended, but not a suspension for lack of work for economic reasons or for bad weather; of a worker whose contract has ended; of a person with public-law status who does not or only partly exercises the function; and of a worker who reduced working time under art. 102 of the Recovery Act of 22 January 1985, where the change was not agreed for an indefinite time.","evidenceIds":["e3","e7","e8","e9"]},{"text":"A replacement temporary worker must belong to the same occupational category (only blue-collar or white-collar).","evidenceIds":["e4","e5"]},{"text":"The procedure and the duration for replacing a dismissed worker, a temporary increase in work and strike or lock-out cases are set by a generally binding collective agreement of the National Labour Council.","evidenceIds":["e6"]}],"timing":[{"text":"The Act entered into force on 30 August 1987; the archived consolidated text is updated to 1 June 2026.","evidenceIds":["e14","e15"]}],"limitations":["Read in the archived Dutch consolidation of the Act of 24 July 1987 (Justel, updated to 1 June 2026). Implementing royal decrees, including those for §§ 6 and 7, and case law were not read.","Rules of other instruments have their own records: the ban during temporary unemployment (lk-9d60611f-e0dc-492d-9e4f-2109e5797208) and after a collective dismissal (lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce) in PC 124; the PC 124 bar on workers dismissed in the previous 12 months (lk-58f62193-c9f4-47ed-8873-368de4650e07); the three cases in which PC 124 allows agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5); the ban on general sector prohibitions in art. 23 of the Act (lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f); and National Labour Council agreement no. 108 (lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-d159d78d-d242-44a5-999f-c713f03bc7b4, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e).","The Joint Committee 322 agreement of 10 December 2001 is archived only as a scan without a text layer, so its bearing on these rules is not recorded.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the definition of temporary work in art. 1 of the Act.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the definition of temporary work in art. 1 of the Act."}]}
```

## lk-c2556e80-ae06-4775-a81e-ff9336f64cff

- inputSha256: `84284857d777e46a1d52552fe57dd3db2c6df6484f6c935bfe60b336bb0b59ff`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-e777438428110c081d684b6d (cited), nar-cao-108-temporary-work-coordinated/p-fe61edf3c28bb0671d044d90 (cited), nar-cao-108-temporary-work-coordinated/p-697e132e7c3bb0be7991295f (cited), nar-cao-108-temporary-work-coordinated/p-b99aed30b8f780e8b9797567 (context), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-108-temporary-work-coordinated/p-a6f2b79b98802f35ed2504c8 (cited), nar-cao-108-temporary-work-coordinated/p-c588ff0035509590c9845079 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2556e80-ae06-4775-a81e-ff9336f64cff","kind":"deadline","title":"National Labour Council agreement no. 108, art. 3: maximum duration of temporary work without an agency to replace a worker whose contract has ended: three months after dismissal with notice, six months after dismissal for urgent cause, otherwise three months, extendable by at most three","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-e777438428110c081d684b6d","quote":"§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met\neen opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij\nde beëindiging van de overeenkomst."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-fe61edf3c28bb0671d044d90","quote":"§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om\ndringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-\neindiging van de overeenkomst."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-697e132e7c3bb0be7991295f","quote":"§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door\nontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-\nperkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen\nmet een totale duur van maximaal drie maanden zijn echter mogelijk."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a6f2b79b98802f35ed2504c8","quote":"wanneer deze vervanging gebeurt door middel van uitzendarbeid"},{"id":"e5","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."}],"actor":{"text":"An employer who temporarily replaces a worker whose employment contract has ended.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Limits the replacement to the maximum duration for the way in which the contract ended.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Replacement through temporary agency work has its own durations in chapter III of the agreement (art. 7), which this record does not state.","evidenceIds":["e4"]}],"timing":[{"text":"Dismissal with notice: at most three months from the end of the contract.","evidenceIds":["e1"]},{"text":"Dismissal for urgent cause: at most six months from the end of the contract.","evidenceIds":["e2"]},{"text":"Any other end of the contract: at most three months from the end of the contract; extensions of at most three months in total are possible.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e5","e6"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The consent and notification procedure of art. 4 is not stated here.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the maximum duration for replacing a worker whose contract has ended (art. 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the maximum duration for replacing a worker whose contract has ended (art. 3)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 6
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-3b2c17a1290a3d0ee05aac78 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 7
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
103/6 27.09.2022 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 19.10.2022 Algemeen verbindend verklaard bij KB van 7
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2022 (BS van 19 december 2022)
en landingsbanen
103/7 21.10.2025 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 14.11.2025 Algemeen verbindend verklaard bij KB van 19
invoering van een stelsel van tijdskrediet, loopbaanvermindering december 2025 (BS van 31 december 2025)
en landingsbanen
104 27.06.2012 Cao over de uitvoering van een werkgelegenheidsplan oudere 18.07.2012 Algemeen verbindend verklaard bij KB van 24
werknemers in de onderneming oktober 2012 (BS van 8 november 2012)
105 28.03.2013 Cao tot vaststelling van de voorwaarden voor de toekenning van een 10.04.2013 Algemeen verbindend verklaard bij KB van 14
aanvullende vergoeding in het kader van de werkloosheid met oktober 2013 (BS van 24 oktober 2013)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij worden
ontslagen
50.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
106 28.03.2013 Cao tot vaststelling, voor 2013 en 2014, van de voorwaarden voor 10.04.2013 Algemeen verbindend verklaard bij KB van 14
de toekenning van een aanvullende vergoeding in het kader van de oktober 2013 (BS van 24 oktober 2013)
regeling van werkloosheid met bedrijfstoeslag voor sommige
oudere werknemers die worden ontslagen en die 20 jaar
```

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
nachtarbeid hebben verricht of tewerkgesteld zijn in het
bouwbedrijf en arbeidsongeschikt zijn
107 28.03.2013 Cao betreffende het kliksysteem voor het behoud van de 10.04.2013 Algemeen verbindend verklaard bij KB van 7
aanvullende vergoeding in het kader van bepaalde stelsels van november 2013 (BS van 21 november 2013)
werkloosheid met bedrijfstoeslag
108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26
januari 2014 (BS van 10 februari 2014)
108/2 24.07.2018 Cao tot aanpassing van de cao nr. 108 van 16 juli 2013 betreffende 07.11.2018 Algemeen verbindend verklaard bij KB van 20
de tijdelijke arbeid en de uitzendarbeid januari 2019 (BS van 4 februari 2019)
108/3 29.11.2022 Cao tot wijziging van de cao nr. 108 van 16 juli 2013 betreffende 22.12.2022 Algemeen verbindend verklaard bij KB van 15
de tijdelijke arbeid en de uitzendarbeid januari 2023 (BS van 27 maart 2023)
109 12.02.2014 Cao betreffende de motivering van het ontslag 18.02.2014 Algemeen verbindend verklaard bij KB van 9
maart 2014 (BS van 20 maart 2014)
110 12.02.2014 Cao betreffende de techniek voor de omrekening van het "gezond- 18.02.2014 Algemeen verbindend verklaard bij KB van 9
heidsindexcijfer" (basis 2004 = 100) naar het "gezondheidsindex- maart 2014 (BS van 20 maart 2014)
cijfer" (basis 2013 = 100) in de collectieve arbeidsovereenkomsten
51.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
111 27.04.2015 Cao tot vaststelling, voor 2015 en 2016, van de voorwaarden voor 19.05.2015 Algemeen verbindend verklaard bij KB van 19
```

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
de toekenning van een bedrijfstoeslag in het kader van het stelsel juni 2015 (BS van 15 juli 2015)
van werkloosheid met bedrijfstoeslag voor sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en arbeids-
ongeschikt zijn
112 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015 en 19.05.2015 Algemeen verbindend verklaard bij KB van 19
2016, van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en
arbeidsongeschikt zijn
113 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015-2016, 19.05.2015 Algemeen verbindend verklaard bij KB van 19
van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers in een zwaar beroep die worden ontslagen
114 27.04.2015 Cao tot vaststelling van de voorwaarden voor de toekenning van 19.05.2015 Algemeen verbindend verklaard bij KB van 19
een bedrijfstoeslag in het kader van de werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 2. De collectieve arbeidsovereenkomst nr. 58 van 7 juli 1994 tot vervanging van de collectieve arbeidsover-
eenkomst nr. 47 van 18 december 1990 betreffende de na te leven procedure en de duur van de tijdelijke
arbeid, gewijzigd door de collectieve arbeidsovereenkomsten nr. 58 bis van 25 juni 1997 en nr. 58 ter van
19 december 2001, wordt opgeheven en vervangen door deze overeenkomst.
6
Ingevoegd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 4).
cao 108/20. 24.07.2018
HOOFDSTUK IX - SLOTBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 43
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd.
Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende
de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,
met uitzondering van § 2 van artikel 28, die in werking zal treden op hetzelfde ogenblik als de wetsbepalingen
die zijn aangenomen naar aanleiding van arrest nr. 125/2011 van 7 juli 2011 van het Grondwettelijk Hof.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
Gedaan te Brussel, op zestien juli tweeduizend dertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van de artikelen 9 en 40.
------------------------
cao 108/21. 24.07.2018
BIJLAGE 1: OVEREENSTEMMINGSTABEL
Cao nr. 108 Cao nr. 36/cao nr. 58/nieuwe bepalingen
```

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### dimona-royal-decree-2002-recopy-2026-12 p-4a0d41b744b731813a52d157 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt de veralgemening van de Onmiddellijke Aangifte van Tewerkstelling zoals deze werd ingevoerd door middel van twee Koninklijke Besluiten :
1. het Koninklijk Besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, dat de onmiddellijke aangifte invoerde voor de bouwsector en de sector van het personenvervoer;
2. het Koninklijk Besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Oorspronkelijk was de Dimona-aangifte slechts verplicht voor bepaalde werknemers binnen deze sectoren.
Het initiële toepassingsgebied van de Dimona-aangifte werd inmiddels geleidelijk verder uitgebreid, zodat de aangifte nu bestaat voor alle werknemers in de bouwsector, de sector van het vervoer, en de uitzendsector, en voor de werknemers die in dienst zijn van werkgevers die op vrijwillige basis in het systeem ingestapt zijn.
De geleidelijke uitbreiding ging gepaard met een gerichte informatie- en sensibiliseringscampagne naar de werkgevers toe.
Voorliggend ontwerp vormt de volgende stap in deze geleidelijke uitbreiding : de veralgemening van de Dimona-aangifte tot alle werknemers en werkgevers.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
Ook de veralgemening van de Dimona-aangifte kadert in dit project, dat tot doel heeft tegen 1 januari 2003 de administratieve verplichtingen voor werkgevers op het vlak van de sociale zekerheid drastisch te vereenvoudigen via een doorgedreven informatisering van het beheer van de sociale zekerheid.
De veralgemeende Dimona-aangifte garandeert immers een juiste en snelle identificatie van werknemers en stelt op ondubbelzinnige en uniforme wijze de band vast tussen een werknemer en diens werkgever. Beide elementen zijn onontbeerlijk in een gemoderniseerd beheer van de sociale zekerheid.
Bovendien laat de veralgemening van de Dimona-aangifte toe dat een aantal verplichtingen op het vlak van sociale documenten worden vereenvoudigd.
Zo kunnen worden gerealiseerd :
- de afschaffing van het personeelsregister;
- de afschaffing van het individueel document;
- de vereenvoudiging van het speciaal personeelsregister;
- de afschaffing van de verplichting tot het toezenden van een kopie van de arbeidsovereenkomst voor studenten aan de Inspectie van de sociale wetten.
In welbepaalde sectoren is het om technische redenen nodig de invoering van de onmiddellijke aangifte uit te stellen. Dit is het geval voor de tijdelijke werknemers in de tuinbouwsector en de gelegenheidswerknemers in de horeca.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e74d69280d4e4abef0f43563 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Concrete oplossingen voor de betrokken sectoren zullen geen afbreuk doen aan het principe van de veralgemening van de onmiddellijke aangifte.
In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen.
Tenslotte laat de veralgemeende Dimona-aangifte, door het vaststellen van de relatie tussen een werknemer en een werkgever, toe dat er een interactief gegevensverkeer ontstaat tussen de werkgever en de instellingen van sociale zekerheid.
Nu reeds kan een werkgever die de aangifte verricht het resultaat van deze aangifte on-line consulteren via het internet. Andere interactieve toepassingen worden in het vooruitzicht gesteld.
Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer.
Onderzoek van de artikelen :
Artikelen 1, 2 en 3. Deze artikelen bepalen het toepassingsgebied van de verplichting tot Onmiddellijke Aangifte van Tewerkstelling.
De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector.
De gelijkstellingen, opgesomd in artikel 2, zijn geënt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt.
De uitzonderingen waarin artikel 3 voorziet betreffen personen die niet aan de toepassing van de sociale zekerheid der werknemers onderworpen zijn, of situaties waar de invoering van de onmiddellijke aangifte op geen enkele wijze de vooropgestelde doelstellingen zou dienen.
Meer bepaald worden uit het toepassingsgebied uitgesloten :
- de mijnwerkers;
- de zeelieden ter koopvaardij;
- werknemers die occasionele arbeid verrichten, zoals dit gedefinieerd wordt in het Koninklijk Besluit van 28 november 1969 dat het toepassingsgebied van de sociale zekerheid voor werknemers regelt;
- werknemers die arbeidsprestaties verrichten in het kader van een P.W.A.-arbeidsovereenkomst;
- werknemers die minder dan 25 dagen per jaar zijn tewerkgesteld in de socio-culturele sector;
- vrijwilligers, zoals gedefinieerd in het voornoemd Besluit van 1969;
- niet-inwonende dienstboden met beperkte prestaties;
- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst.
Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca, conform het advies van de Nationale Arbeidsraad. In deze sectoren is het immers om technische redenen niet haalbaar de aangifteverplichting in te voeren vóór 1 januari 2004.
```

### dimona-royal-decree-2002-recopy-2026-12 p-74df6399c1a2667dab6fe47a (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-aa67cabb87bb556af21aff77 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4d9dd2329f1d5d5dfc0d6ebe (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werknemers.
```

### dimona-royal-decree-2002-recopy-2026-12 p-f96bb6e19d102acafe9002eb (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 2.Voor de toepassing van dit besluit worden gelijkgesteld met :
1° werknemers :
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheid van de werknemers;
c) [2 de leerlingen zoals bepaald in uitvoering van artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;]2
[1 d) [3 de personen bedoeld in artikel 1/1 van de arbeidsongevallenwet van 10 april 1971;]3
e) [3 de personen bedoeld in artikel 1ter van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg van en naar het werk en voor beroepsziekten in de overheidssector.]3.]1
2° werkgevers : de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de socialezekerheidswetgeving.
----------
(1)<KB 2013-01-14/05, art. 1, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2014-05-15/02, art. 25, 014; Inwerkingtreding : 01-07-2015>
(3)<W 2018-12-21/49, art. 22, 021; Inwerkingtreding : 01-01-2020>
```

### dimona-royal-decree-2002-recopy-2026-12 p-13c2e4d93ac408aec5defacd (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 3.§ 1. Evenwel worden uit het toepassingsgebied uitgesloten :
1° [3 ...]3
2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders; <KB 2003-03-27/54, art. 2, 002; Inwerkingtreding : 01-01-2003> <KB 2005-07-03/49 art. 2, 006 ; Inwerkingtreding : 01-07-2004>
3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
5° [1 [4 ...]4;]1
[1 6° [4 ...]4.]1
§ 2. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in § 1 bedoelde toepassingsgebied wijzigen.
----------
(1)<KB 2013-01-14/05, art. 2, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2016-12-25/48, art. 23, 018; Inwerkingtreding : 01-01-2017>
(3)<KB 2018-05-15/05, art. 28, 020; Inwerkingtreding : 01-01-2018>
(4)<W 2018-12-21/49, art. 23, 021; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II. - Gegevens op de aangifte.
Afdeling I. - Aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :
1° het nummer waaronder de werkgever is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4° van het koninklijk besluit van 18 december 1996 houdende maatregelen met het oog op de invoering van een sociale identiteitskaart ten behoeve van alle sociaal verzekerden, met toepassing van de artikelen 38, 40, 41 en 49 van de wet van 26 juli 1996 houdende de modernisering van de sociale zekerheid en tot vrijwaring van de wettelijke pensioenstelsels of, bij ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;
3° het nummer van de sociale identiteitskaart, bedoeld in artikel 2, derde lid, 7°, van voormeld koninklijk besluit van 18 december 1996;
4° de datum van indiensttreding van de werknemer;
5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;
6° in voorkomend geval, de datum van uitdiensttreding van de werknemer;
7° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-56686a83a32a56b95e63cd88 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002-recopy-2026-12 p-66c7682040fae864da1cabc1 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### dimona-royal-decree-2002-recopy-2026-12 p-31060e4fc903d2499f3e8644 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 14. Onze Minister van Werkgelegenheid en Onze Minister van Sociale Zaken en Pensioenen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### pc124-agency-work-binding-2015-10-26 p-f22077f6985fe543f1326528 (context by lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Artikel 11, § 2 van dezelfde collectieve arbeidsovereenkomst voorziet dat de duur van de tewerkstelling van de uitzendkracht in de bouwsector in hetzelfde bouwbedrijf geen 6 maanden mag overschrijden.
```

### pc124-agency-work-binding-2015-10-26 p-8948372cbdd1714f4734e43e (cited by lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 12. Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993 kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn.
Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (context by lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### social-penal-code-2010 p-a16320018968adeabedc8c48 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 233. Onjuiste of onvolledige verklaringen betreffende de sociale voordelen
```

### social-penal-code-2010 p-9456c4936951d8bfa76902fd (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### social-penal-code-2010 p-e88ae434c4427dac8975636b (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### social-penal-code-2010 p-c8dc74f40e8243c3b57e74a7 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 229. Tewerkstelling van een werkloze of van een persoon die een uitkeringsverzekering geniet
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die een persoon
doet werken of laat werken van wie hij weet dat deze uitkeringen wegens primaire ongeschiktheid of invaliditeit
geniet krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen,
gecoördineerd op 14 juli 1994, of dat die werkloosheidsuitkeringen geniet waarop hij geen recht heeft uit hoofde
van die tewerkstelling.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
HOOFDSTUK 10. - De inbreuken van valsheid, van het gebruik van valse stukken, van onjuiste of onvolledige
verklaringen en van oplichting in het sociaal strafrecht
```

### social-penal-code-2010 p-4c3bdc6889985bcf36129f53 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 230. Definities
Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° " sociaal voordeel " : een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming
die verleend of toegekend wordt op grond van de wetten en besluiten betreffende één van de aangelegenheden
die vallen onder de bevoegdheid van de arbeidsgerechten;
2° " bijdrage " : een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten betreffende één
van de aangelegenheden die vallen onder de bevoegdheid van de arbeidsgerechten.
```

### social-penal-code-2010 p-7ce9a3031f0ce58a2010394a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 231. Uitsluitingen
De in de artikelen 232 tot 235 bedoelde sancties worden toegepast met uitsluiting van de toepassing van [1 de
artikelen 451, 479, 480 en 691 van het Strafwetboek]1.
----------
(1)<W 2026-03-16/16, art. 55, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### social-criminal-law-amendment-act-2026-03-16 p-30f7408518c075f230eb2b24 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 55. In artikel 231 van hetzelfde Wetboek, worden de woorden "de artikelen 196, 197, 210bis en 496 van het Strafwetboek en van de bepalingen van het koninklijk besluit van 31 mei 1933 betreffende de verklaringen af te leggen in verband met subsidies, vergoedingen en toelagen" vervangen door de woorden "de artikelen 451, 479, 480 en 691 van het Strafwetboek".
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-1bce43449a6eb63f8a16f497 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 9, eerste lid van het wetsontwerp betreffende de de loi relatif à la numérotation du nouveau Code pénal.
nummering van het nieuwe Strafwetboek.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
46 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-2234b6e075b7b51a1fe55cc3 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56 Art. 56
Dit artikel wijzigt artikel 233 van het Sociaal Straf- Cet article modifie l’article 233 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### social-penal-code-2010 p-3f91a00b79a77682a359f6b3 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
, loon- en tewerkstellingsvoorwaarden, wordt er rekening gehouden met dit gebrek aan informatie bij het bepalen
van de sanctie overeenkomstig het eerste en derde lid van dit artikel.]1
Pagina 62 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2020-06-12/05, art. 18, 046; Inwerkingtreding : 30-07-2020>
(2)<W 2026-03-16/16, art. 1, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-e883483edb6eb643587bd161 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 110/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze
van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.]1
[2 Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het
maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 31, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 4. - De op de administratieve geldboeten toepasselijke regels
```

### social-penal-code-2010 p-ccdc2aa03a0518de161c4b2a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 111.Herhaling
[1 In geval van herhaling binnen de drie jaar die volgen op een administratieve of gerechtelijke beslissing tot
schuldigverklaring, op een administratieve beslissing tot oplegging van een administratieve geldboete van niveau
1, 2, 3 of 4 of op een gerechtelijke beslissing tot veroordeling tot een sanctie van niveau 1, 2, 3 of 4, kan het
bedrag van de administratieve geldboete op het dubbele van het maximum worden gebracht.
Deze termijn van drie jaar gaat in op de dag waarop de administratieve beslissing niet meer vatbaar is voor
beroep of op de dag waarop de gerechtelijke beslissing in kracht van gewijsde is gegaan.
De termijn wordt van de zoveelste tot de dag vóór de zoveelste berekend, vanaf de dag na de handeling of
gebeurtenis die er aanleiding toe geeft.
Deze regels zijn ook van toepassing in geval van herhaling binnen de voormelde termijn van drie jaar die volgt
op een administratieve beslissing tot schuldigverklaring of tot het opleggen van een administratieve geldboete
van een overheid die afhangt van de gefedereerde entiteiten, voor inbreuken van sociaal strafrecht, of op
gerechtelijke beslissingen tot veroordeling of tot schuldigverklaring met betrekking tot deze inbreuken.]1
----------
(1)<W 2024-05-15/19, art. 53, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-d5a23f2f5a12f32e12046dec (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
----------
(1)<W 2020-06-12/05, art. 19, 046; Inwerkingtreding : 30-07-2020>
```

### social-penal-code-2010 p-90ffbba0fe38bf8907e94c54 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 115/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet
nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4.]1
[2 Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het
maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 33, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ea0f0eb783e909530305d0ec (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 116. Uitstel
```

### social-penal-code-2010 p-adddcd9d69ae5f908379cd55 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/2. [1 De vervangende straffen bij niet-uitvoering van de probatiestraffen en werkstraffen
Wanneer de rechter een probatiestraf of een werkstraf van niveau 2 of 3 uitspreekt, legt hij een geldboete van
minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten
hoogste zes maanden op.
Wanneer hij een probatiestraf of een werkstraf van niveau 4 uitspreekt, legt de rechter een geldboete van
minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten
hoogste één jaar op.
Deze vervangende straffen kunnen worden toegepast in geval van de niet-uitvoering van de probatiestraf of
van de werkstraf.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 23, 073; Inwerkingtreding : 01-09-2026>
```

### subcontracting-act-2024-05-15 p-34adafa647783ac63b78aaa4 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 137. In artikel 3 van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "of de beslissing tot schuldigverklaring" ingevoegd tussen het woord "Strafwetboek" en het woord "betwist";
2° tussen het eerste en het tweede lid wordt een lid ingevoegd, luidende:
"Wanneer de overtreder in België noch een woonplaats, noch een verblijfplaats, noch een gekozen woonplaats heeft, wordt de hem verleende termijn verlengd als volgt:
1° vijftien dagen, wanneer hij in een aangrenzend land of in het Verenigd Koninkrijk verblijft;
2° dertig dagen, wanneer hij in een ander land van Europa verblijft;
3° tachtig dagen, wanneer hij in een ander werelddeel verblijft.".
HOOFDSTUK 9. - Inwerkingtreding
```

### subcontracting-act-2024-05-15 p-1ae8874e7bd71226e0701f79 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek.
HOOFDSTUK 10. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### subcontracting-act-2024-05-15 p-cb1643e119db2f18ea0fb3c0 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 139. Artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt vervangen als volgt:
"Art. 39ter. § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden op het loon.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan.".
```

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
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

### foreign-workers-act-1999-recopy-2026-12 p-71ad866bf10517fd958372bf (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :
1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;
2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4.
```

### foreign-workers-act-1999-recopy-2026-12 p-dec522fca0e66c93a5707fad (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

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

### flemish-foreign-workers-government-decree-2018 p-91d486a8f2424b81759715ab (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§2. De geldigheidsduur van de arbeidsvergunning en de arbeidskaart stemmen overeen met de geldigheidsduur van de toelating tot arbeid.
De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is.
```

### flemish-foreign-workers-government-decree-2018 p-f0677303d073b8693cb1a5ef (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§3. In toepassing van de eerste paragraaf, 1°, kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers.
Het personeelslid van de bevoegde overheid dat conform paragraaf 4 is aangewezen wint, bij de beoordeling van de aanvraag vermeld in het eerste lid, het advies in van het bevoegde paritaire comité.
```

### flemish-foreign-workers-government-decree-2018 p-9f25dc26c8931c50cd3bbd39 (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§4. Het hoofd van het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie van het Vlaams Ministerie van Werk, Economie, Wetenschap, Innovatie, Land-bouw en Sociale Economie, vermeld in artikel 29/1, eerste lid van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse ad-ministratie wijst bij de bevoegde overheid de personeelsleden aan die op basis van de wet van 30 april 1999 en conform dit besluit bevoegd zijn om te beslissen over al de volgende elementen:
1° de toelatingen tot arbeid;
2° de hernieuwing van de toelatingen tot arbeid;
3° de weigering en intrekking van de toelatingen tot arbeid.
```

### foreign-workers-act-1999-recopy-2026-12 p-4594972da054853359396096 (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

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

### flemish-foreign-workers-government-decree-2018 p-72f712f823b504f7509df339 (context by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### flemish-foreign-workers-government-decree-2018 p-ee3570c683f925fa933305e7 (cited by lk-bee6f095-281a-404c-abcb-fe60eac26c79)

```text
§1. Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:
1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen, berekend conform artikel 6, tweede en derde lid, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;
3° hij wordt toegelaten als au pair op grond van hoofdstuk VI, afdeling 2, van het koninklijk besluit van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers.
In het eerste lid, 2°, wordt verstaan onder grensarbeider: de werknemer die op het grondgebied van het Vlaamse Gewest werkt, maar die zijn verblijfplaats heeft op het grondgebied van een aangrenzend land en daarheen in principe dagelijks of ten minste een keer per week terugkeert.
De bepalingen van hoofdstuk 10 zijn van toepassing op de aanvragen van toelating tot arbeid als vermeld in het eerste lid.
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Artikel 1.§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987-recopy-2026-12 p-ca8de52067cd476553ffed1e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-1aeb5583bec4e4a40371c13e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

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
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987-recopy-2026-12 p-5375cf025f5b74b0a17111d1 (cited by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987-recopy-2026-12 p-3a607250f2490c6e0d10905e (context by lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-e777438428110c081d684b6d (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met
een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij
de beëindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-fe61edf3c28bb0671d044d90 (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-
eindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-697e132e7c3bb0be7991295f (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-
perkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen
met een totale duur van maximaal drie maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-b99aed30b8f780e8b9797567 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 4
```

### nar-cao-108-temporary-work-coordinated p-a6f2b79b98802f35ed2504c8 (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag
met een opzeggingstermijn en wanneer deze vervanging gebeurt door middel van uitzendarbeid, is de
duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de beëindiging van de
overeenkomst. Verlenging met een duur van zes maanden is mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-c588ff0035509590c9845079 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden en wanneer deze vervanging gebeurt door middel van uitzendarbeid, is de duur van de
vervanging beperkt tot een periode van zes maanden, die ingaat bij de beëindiging van de overeenkomst.
Verlenging met een duur van zes maanden is mogelijk.
```

