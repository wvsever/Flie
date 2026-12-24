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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 }
]
```

## lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387

- inputSha256: `20d37b199508b2201327e6d6d491f50cbbb7ec7104fb2ff38fccf4bd3105028c`
- dependencyDigests: `{}`
- passages: pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (context), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387","kind":"definition","title":"PC 124 category II (agreement 123570, art. 6): workers not fully familiar with a trade of arts. 8 and 9, and workers who show some skill in their usual work, with a list of example functions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Tot de categorie II behoren de arbeiders die niet volledig vertrouwd"},{"id":"e2","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Behoren verder tot deze categorie : de arbeiders die bij de uitvoering"},{"id":"e3","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"zijn met één der in de artikelen 8 en 9 opgesomde beroepen."},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"van hun gewoon werk enige vaardigheid aan de dag leggen."},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Onder meer worden volgende taken door de arbeiders van"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"gewone betonwerkers; gewone polijsters van beton; grondwerkers;"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b9e32635c48d9dbfaa44adcd","quote":"Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."}],"actor":{"text":"Blue-collar workers under joint committee 124.","evidenceIds":["e1","e2"]},"action":{"text":"Category II covers workers who are not fully familiar with one of the trades listed in arts. 8 and 9, and also workers who show some skill in carrying out their usual work.","evidenceIds":["e1","e3","e2","e4"]},"conditions":[{"text":"The list of functions is given 'among others' ('onder meer'): for example ordinary concrete workers, navvies, mason's and plasterer's assistants, demolishers and rail layers, certain work in compressed air, asbestos demolition or removal workers who use specific protective equipment and are exposed to asbestos, and operators of simple lifting equipment.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"In force from 1 July 2014 for an indefinite period (agreement 123570, art. 15), made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015). The asbestos item was replaced from 1 December 2021 by agreement 172483.","evidenceIds":["e9","e10","e11"]}],"limitations":["Category II A (art. 7) and categories III and IV (arts. 8 and 9) are separate rules and are not stated here. Amendments after 2022 were not searched for.","Split on 23 December 2026 from lk-69851fdc-ced9-456e-86f0-5c1685dc143d; this record states only the definition of category II.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e1"],"note":"Atomic successor: the definition of category II."}]}
```

## lk-184a284d-0122-40b1-b4f1-5dfc6732683f

- inputSha256: `620f353fd663d46f5d367273d13790085be6a48bb0e25162adce4bd5c2a57e4f`
- dependencyDigests: `{}`
- passages: pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (context), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (cited), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-184a284d-0122-40b1-b4f1-5dfc6732683f","kind":"reference","title":"Royal decree of 6 September 2020 (Gazette 7 October 2020) declares generally binding the PC 124 travel-cost CAO of 30 September 2019 (156421/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e2","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e3","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"Gelet op het verzoek van het Paritair Comit"},{"id":"e4","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"betreffende de tegemoetkoming in de reiskosten."},{"id":"e6","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e7","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e8","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-5b840e083428d4c78d360f4c","quote":"de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR."}],"actor":{"text":"The King (royal decree of 6 September 2020, on the request of the Joint Committee for the construction industry, PC 124).","evidenceIds":["e1","e3"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 30 September 2019 on the contribution to travel costs, reproduced as an annex to the decree.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Adopted under the Act of 5 December 1968 on collective agreements and joint committees, in particular its art. 28, at the request of the joint committee.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Decree dated 6 September 2020; published in the Belgian Official Gazette of 7 October 2020 (Gazette PDF reference on the archived page).","evidenceIds":["e1","e7"]},{"text":"The annexed agreement (registered 16 January 2020, 156421/CO/124) replaces the travel-cost CAO of 12 June 2014; its arts. 1 and 10 take effect from 1 January 2019 (art. 12 §§ 2-3; its general entry into force, 1 December 2019, is in art. 12 § 1, recorded in existing proposition lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3).","evidenceIds":["e6","e8","e9"]},{"text":"Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication. Published on 7 October 2020, the decree gives the agreement general binding effect from its entry into force on 1 December 2019 (art. 12, § 1), less than one year before publication; arts. 1 and 10, which the agreement makes effective from 1 January 2019 (art. 12, § 3), bind generally only from 7 October 2019.","evidenceIds":["e7","e9","e10","e11","e12"]},{"text":"By derogation from art. 12, § 1, art. 5, § 5 of the annexed agreement takes effect only when the royal decree enters into force that raises the ceiling for the mobility allowance in the royal decree of 28 November 1969 to at least EUR 0.1579; until then the earlier driver rules listed in art. 12, § 4 stay in force, with EUR 0.1316 per kilometre (rule recorded in lk-4c0758e1-a6d5-407f-b86e-24cff272902b).","evidenceIds":["e13"]}],"limitations":["Research package rq-ee324df86c968725d52f71e877e291fd. Assigned passages cited here: p-2ea7b7bdf00ece43f5a51340 (title and preamble), p-a53255fc3d1bd0c39471a5c5 (art. 1), p-8f1e22026bff8b2811e48e85 (art. 2 and annex heading), p-f0ca026f5264d89acb617943 (annex art. 12 § 2) and p-5b840e083428d4c78d360f4c (annex art. 12 § 3); p-1e2cfa2094d9c720769c7c00 (page footer with the Gazette image link) is context.","The substantive annex articles in this package (arts. 2 § 1, 2 § 2, 3, 4, 5 § 1, 5 § 5, 9, 10, 12 § 4) state the same rules already recorded from the deposited CAO (source pc124-cao-2019-09-30-travel) in existing propositions lk-940116fc-c2fe-44fd-b947-c654e43af560 (art. 2), lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c (art. 3), lk-9747ec07-467f-4889-8ef5-66d5a5dcd787 (art. 4), lk-110377b1-8485-4e3d-a7bd-856be708a419 (art. 5 §§ 1-3), lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 (art. 5 §§ 5-6), lk-c065dfa8-d7d3-4033-aba4-daff86430744 (art. 9), lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e (art. 10, original text), lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3 (art. 12 §§ 1-3) and lk-4c0758e1-a6d5-407f-b86e-24cff272902b (art. 12 § 4); the Gazette annex wording was compared with those propositions and no difference in substance was found, so they are not duplicated.","Later amendments: the agreement was amended by the PC 124 CAOs of 26 June 2023 (181686/CO/124, generally binding by royal decree of 1 September 2024, archived as pc124-travel-cao-binding-2024-09-01) and 5 February 2026 (198496/CO/124; no binding royal decree archived). The 2019 table amounts and the 43,000 km mobility-day threshold were changed by those agreements.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 extends its normative provisions to all employers and workers within the committee's scope; that general effect is stated from the Act's mechanism and the decree's wording, and the date from which the binding effect runs follows from art. 32 of the Act (see timing: 1 December 2019; arts. 1 and 10 from 7 October 2019) [corrected LR5 2026-12-11; earlier text: not verified from the Act's text].","The Gazette publication date is taken from the archived page footer; the decree text itself does not state it.","For Flie, this decree is the evidence that the 2019 travel-cost rules (mileage allowances, monthly kilometre detail, mobility day) bind every PC 124 employer, not only members of signatory organisations.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: a timing entry quoting art. 32 of the Act of 5 December 1968 (e11, e12) and art. 12, § 1 of the annexed agreement (e10) was added: the decree, published on 7 October 2020, binds the agreement generally from 1 December 2019; the retroactive effect of arts. 1 and 10 from 1 January 2019 binds generally only from 7 October 2019. The limitation saying the binding date was not verified from the Act was corrected and its double comma removed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the delayed effect of art. 5, § 5, under art. 12, § 4, is stated in the timing."]}
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `ce1ae26c99a7a44d40d3decd3a29f65e5353ecd8c4eab89270214e4b07a3b704`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context), employment-contracts-act-1978/p-c31e1b75796fc2a909e390ed (cited), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (cited), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (context), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (context), employment-contracts-act-1978/p-e61844f8077ddb2905fab5e4 (cited), employment-contracts-act-1978/p-08d8ea4057b8711c0d292ae6 (cited), employment-contracts-act-1978/p-b491d1a09e7b1a08d4fc1536 (context), employment-contracts-act-1978/p-8dc2df2af5f63adea9f49d6b (cited), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt"}],"actor":{"text":"Employer or employee giving notice.","evidenceIds":["e1","e6"]},"action":{"text":"Must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6"]},"exceptions":[{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the notice period of art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules of that date; part two on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority; 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority; 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Arts. 37/1, 37/3 and 37/4 were not read for this record. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; empty collections do not imply absence.","Change 2026-12-08: added the entry-into-force footnotes from neighbouring passage p-338c65a89b82c464c2010fef (same article). The scales described here are the wording in force from 1 August 2026 (one week below six months of seniority); the scales that applied before that date and the Act of 3 June 2026 with its transitional rules (which notices or contracts the new scales apply to) were not found in the archive. Do not apply these figures to notices given before 1 August 2026 without reading that Act. The Act of 18 May 2026 is archived as source labour-act-2026-05-18 (art. 24, passage p-a0babd7ba82737b2e2054fbc) and matches § 1/1. The rest of the employee scale (up to thirteen weeks from eight years) and the § 3 counter-notice are in p-338c65a89b82c464c2010fef.","Update 2026-12-09: the Act of 3 June 2026 (notice-periods-act-2026-06-03) and the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023) are now archived and were read. They settle the point left open on 8 December: the Act of 3 June 2026 changes only the rows below six months of seniority (art. 37/2 § 1 first paragraph, § 2 and § 3 third paragraph: one week), and its art. 5 limits the new rows to contracts whose performance starts from 1 August 2026, not to notices given from that date. So the one-week figures in this proposition must not be applied to a contract that started before 1 August 2026. Two timing entries and one exception (two-part calculation for contracts from before 2014) were added with quotes. Still open: [settled by the second update of 2026-12-09 below] the Act of 26 March 2018 is not archived, so the employer periods below six months that apply to contracts started between 1 May 2018 and 31 July 2026 cannot be read from the archive (only the 2014 wording and the wording from 1 August 2026 can); whether art. 5 also keeps the old § 3 counter-notice rows for older contracts follows from its wording ('the changes provided by this Act') but was not tested against the parliamentary documents. Not described here: art. 68, third paragraph (white-collar workers earning more than EUR 32,254 on 31 December 2013); art. 70 of the Act of 26 December 2013, which set shorter periods until 31 December 2017 for sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note); art. 37/3 (no derogation by sector agreement).","Update 2026-12-09 (second): the Act of 26 March 2018 on the strengthening of economic growth and social cohesion is now archived (economic-growth-social-cohesion-act-2018-03-26, Justel Dutch text updated to 10 November 2022) and its title 2, chapter 1, section 1 (arts. 2 to 4, 'Wijziging opzeggingstermijnen') was read. It settles the point left open earlier that day: art. 2 replaced only the first paragraph of art. 37/2 § 1 (employer notice) and changed only the rows below six months of seniority, to one, three, four and five weeks (under three months, three to under four, four to under five, five to under six months); the section entered into force on 1 May 2018 (art. 4, publication of 30 March 2018) and applies by the date of the notice, since art. 3 only preserves notices notified before that date. The earlier statement that these periods 'cannot be read from the archive' is superseded, and its framing by contract start date was imprecise for the 2018 change: the 2018 rows applied to every employer notice given from 1 May 2018, whatever the start date of the contract, and since 1 August 2026 they continue to apply only to contracts whose performance started before that date (art. 5 of the Act of 3 June 2026). The timing entry on the earlier wording was corrected with quotes. The header date of the Act in Justel (9 April 2018) is the general commencement, not that of this section. Still open: the two-part calculation for contracts from before 2014 and the points listed as not described in the first update of 9 December are unchanged; the other sections of the 2018 Act were not read for this proposition.","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, still not described here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated."]}
```

## lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd

- inputSha256: `1c48926638805a4e713ccade6edaa0830c0420c6469571d483253fe606a1efde`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (cited), construction-works-act-1960/p-975d7e2cb4a7c33ccbc7c28b (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), labour-act-2026-05-18/p-ee2ac9d30f1dd5f007cf45eb (cited), labour-act-2026-05-18/p-a0babd7ba82737b2e2054fbc (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","kind":"prohibition","title":"Ban on construction works on Saturdays, Sundays and public holidays (Act of 6 April 1960, art. 4, 2° to 4°, as in force from 1 June 2026): works covered by the Act may not be carried out on Saturday (or the part of Saturday on which construction workers have rest under the law or a generally binding joint-committee agreement), on Sunday, or on a public holiday or replacement day for which the person concerned is paid under the Public Holidays Act of 4 January 1974; derogations under working-time and rest-day legislation remain possible (art. 5) and infringements are handled under the Social Penal Code (art. 6); art. 4, 1° and art. 4bis were repealed from 1 June 2026 by arts. 19 and 20 of the Act of 18 May 2026, which leave 2° to 4° unchanged","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-66615fc5718399624c7d620f","quote":"De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"Afdeling 4. - Nachtarbeid"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-ee2ac9d30f1dd5f007cf45eb","quote":"Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e16","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."}],"actor":{"text":"Anyone carrying out works covered by the Act of 6 April 1960 (see its arts. 1-3).","evidenceIds":["e1"]},"action":{"text":"Do not carry out the covered works on Saturdays (or the part of Saturday that is rest time for construction workers by law or a generally binding collective agreement), on Sundays, or on public holidays or paid replacement days.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Infringements of the Act and its implementing decrees are detected, established and punished under the Social Penal Code.","evidenceIds":["e8"]}],"exceptions":[{"text":"Derogations in the laws and decrees on working time and rest days remain applicable (art. 5; see the separate proposition on notifying them).","evidenceIds":["e7"]},{"text":"Limits of art. 5: work done under these derogations outside the bounds of art. 4 must be reported to the competent minister unless it follows a schedule in the work rules, and an employer that has no work rules available at the place where the works are carried out cannot rely on the derogations (notification: lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb).","evidenceIds":["e15","e16"]}],"timing":[{"text":"Art. 4, 1° was repealed by art. 19 of the Act of 18 May 2026, which repeals point 1° only, so points 2° to 4° keep their wording. Art. 19 sits in section 4 (night work) of that Act, between the headings of sections 4 and 5, and art. 27 brings section 4 into force on 1 June 2026; the Justel note under art. 4 gives the same date. Art. 19 does not touch 2° to 4°; on the saved texts their wording, last amended in 1971 and 1978, is the one in force on 10 December 2026.","evidenceIds":["e6","e9","e10","e11","e12"]},{"text":"Art. 4bis was repealed by art. 20 of the same Act, in the same section, also from 1 June 2026.","evidenceIds":["e13","e14","e10"]}],"limitations":["Research package rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960). Assigned passages p-986609faabbe7913c762783c, p-fe1d1ca5e81626ec3fc990c0; art. 6 (p-66615fc5718399624c7d620f) is neighbouring context. Added on 10 December 2026 for the repeals: art. 4bis of the 1960 Act (p-971950b6d9bd33b7075df9f9) and arts. 19, 20 and 27 and the headings of sections 4 and 5 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-85e756603e1922d816b60b99, p-c7941fd8be18b89d8707f501, p-f8b8c21d2b3ecefc6036adf2, p-ee2ac9d30f1dd5f007cf45eb).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026; its list of amendments ends with the Act of 18 May 2026 (arts. 4 and 4bis). The wording of art. 4, 1° and art. 4bis before 1 June 2026 is not in the copy or in the Act of 18 May 2026; that the repeals sit in that Act's section on night work does not say what they provided, so no claim is made about them. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","The exemptions of art. 3 (owner, mutual help, household works, ancillary works, self-employed working alone) limit who the ban reaches. Joint-committee 124 agreements allow specific Saturday work (for example students and up to 96 hours a year in listed cases), already proposed from other sources; how they interact with art. 4 is outside this proposition. The level of sanction in the Social Penal Code was not read. The royal decree of 17 January 2002 (pc124-working-day-limits-royal-decree-2002), which makes binding the PC 124 agreement extending the start and end limits of the working day, cites art. 4 of this Act as its basis; since the Saturday, Sunday and holiday points remain and point 1° is gone, whether those working-day limits still rest on the Act after 1 June 2026 was not checked here.","For Flie: an office warning when work is planned, or a worker records time, on a Saturday, Sunday or public holiday on a site the administrator marked as covered. The warning must not block the worker or rewrite the record, and must say that derogations may apply.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 5 on the derogations are stated."]}
```

## lk-35e63822-750a-4e53-ae39-93cc11489579

- inputSha256: `d908b0745e17bfa90cf6671436317b316d96bd3d55ce27bf81bbc9e233fa8662`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-ae536d830197768ff8f54646 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-242ce678ca2c1965df7c018d (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-55c2505d86bcd254aec52d48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35e63822-750a-4e53-ae39-93cc11489579","kind":"financial","title":"KB/WIB 92 art. 63/19 (version for income 2026): the worker's tax reduction for overtime (art. 154bis ITC 1992) is raised from 24.75% to 66.81% for an hour with a 20% statutory premium and to 57.75% for an hour with a 50 or 100% premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag"},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag"},{"id":"e3","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e4","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e5","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e6","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e7","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:"},{"id":"e8","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;"},{"id":"e10","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e11","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e12","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)"},{"id":"e13","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\"."},{"id":"e14","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Inwerkingtreding : 16 juni 2017"}],"actor":{"text":"Workers who perform overtime that gives a right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 of 26 September 1983 (construction joint committee), within the scope of art. 154bis ITC 1992.","evidenceIds":["e1"]},"action":{"text":"Receive a tax reduction for that overtime at a percentage of the calculation base for the overtime premium that art. 63/19 raises above the 24.75% of the Code.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The raised rates apply within the hour ceilings of the Code, which the decree does not change; they are recorded in lk-afe1853b-9049-4d80-aa73-173dbe78ea04.","evidenceIds":["e6"]},{"text":"No construction-specific rate: the decree distinguishes only by the statutory overtime premium of the hour (20%, or 50 or 100%). Construction enters only through art. 7 of royal decree no. 213 as a source of a statutory premium and through the hour ceilings.","evidenceIds":["e4","e5","e1"]},{"text":"The rates are the maxima the Code allows the King to set (art. 154bis, fifth paragraph after the 2026 renumbering, which art. 63/19 cites).","evidenceIds":["e3","e7","e8"]}],"exceptions":[{"text":"Not for overtime that qualifies for the exemption of art. 38, § 1, first paragraph, 29°/1 or 30° (exempt voluntary overtime). Other cases in which art. 154bis does not apply are recorded with that article.","evidenceIds":["e9"]}],"timing":[{"text":"Set by the royal decree of 3 June 2007 for overtime pay paid or granted from 1 April 2007, confirmed by the Act of 24 July 2008 (art. 12).","evidenceIds":["e10","e11"]},{"text":"The royal decree of 22 May 2017 (art. 7, in force 16 June 2017) only updated the reference to the paragraph of art. 154bis; no rate changed.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"66.81% for an overtime hour with a 20% statutory premium; 57.75% for an hour with a 50 or 100% premium; instead of 24.75%.","evidenceIds":["e4","e5","e2"]}],"limitations":["Source: FisconetPlus consolidated text of the royal decree implementing the Income Tax Code 1992 (KB/WIB 92), version for income 2026, read with the FisconetPlus versions of the Code and the Justel text of the royal decree of 3 June 2007. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Read 9 December 2026.","Which statutory premium an hour carries (20%, 50% or 100%), and therefore which rate applies, follows from the Labour Act and royal decree no. 213, not from this decree; not examined here.","For Flie: overtime hours recorded in approved time entries can be totalled per worker for payroll, but the tax reduction and the withholding exemption are computed by the employer or social secretariat; Flie must not compute or claim them.","Stale cross-reference, documentation only: in the income-2026 version of art. 154bis the confirmation paragraph still speaks of decrees taken 'ter uitvoering van het zesde lid', while after the 2026 renumbering the power to raise the percentage is the fifth paragraph (the paragraph art. 63/19 cites). No Flie behaviour depends on it.","Split on 23 December 2026 from lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7; this record states only the worker's tax reduction (art. 63/19).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7","evidenceIds":["e2"],"note":"Atomic successor: the worker's tax reduction (art. 63/19)."},{"type":"IMPLEMENTS","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e2"],"note":"Art. 63/19 implements art. 154bis ITC 1992, whose hour ceilings that record holds."}]}
```

## lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25

- inputSha256: `07afbc0e5d1b272a8ae86052e270efdcd25bf4de8d5600f651a5714c6f9e94e9`
- dependencyDigests: `{"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387": "20d37b199508b2201327e6d6d491f50cbbb7ec7104fb2ff38fccf4bd3105028c"}`
- passages: pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25","kind":"obligation","title":"PC 124 asbestos demolition and removal workers (agreement 123570, art. 6, as replaced from 1 December 2021): category II A pay after the person's certificate and two positive evaluations, then category III after 2 years; new entrants not enrolled in the training within a year move to II A after 1 year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e2","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico."},{"id":"e3","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e4","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"caat hebben behaald na 32 uur basisopleiding en na twee positieve"},{"id":"e5","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te"},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na"},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"de opleiding, een tweede evaluatie 1 jaar na de opleiding)."},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"gebeuren aan de hand van de criteria om tot een positieve evaluatie te"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"komen opgenomen in het standaard evaluatieformulier opgemaakt"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"De nieuwkomers die binnen het jaar na aanwerving niet werden"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"ingeschreven in een opleiding om het bedoelde persoonscertificaat te"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer of workers in the demolition and/or removal of asbestos or asbestos-containing materials who use specific protective equipment and are exposed to the asbestos risk.","evidenceIds":["e1","e2"]},"action":{"text":"Raises their wage to at least that of category II A once they have obtained the person's certificate after 32 hours of basic training and two positive evaluations with the same employer; after a positive evaluation they move to category III after 2 years.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The first evaluation takes place 6 months after the training and the second 1 year after the training.","evidenceIds":["e6","e7"]},{"text":"The evaluation uses the criteria in the standard evaluation form of Constructiv.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"New entrants who were not enrolled, within the year after recruitment, in a training for the person's certificate move automatically to category II A after 1 year.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"The asbestos rule is the third indent of the third paragraph of art. 6 of agreement 123570/CO/124 as replaced by art. 3 of agreement 172483/CO/124 of 20 January 2022, in force from 1 December 2021. That agreement was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced rule binds generally from 22 December 2021 at the earliest.","evidenceIds":["e13","e14","e15","e16","e3","e5","e12","e17","e18"]}],"quantities":[{"text":"32 hours of basic training; evaluations at 6 months and 1 year; category III after 2 years.","evidenceIds":["e4","e6","e7","e5"]}],"limitations":["The text does not say whether the 2 years to category III run from the second evaluation or from another moment. For 1 to 21 December 2021 the position of employers not bound through a signatory organisation was not established (art. 26 of the Act of 5 December 1968; the publication date it depends on was not read). The extension to workers who process weakly bound asbestos waste (art. 11bis) is recorded in lk-e9100432-4505-45e0-8f68-dbe1270807b8. Amendments after 2022 were not searched for.","Split on 23 December 2026 from lk-69851fdc-ced9-456e-86f0-5c1685dc143d; this record states only the category steps of asbestos workers.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e3"],"note":"Atomic successor: the category steps of asbestos workers."},{"type":"DEPENDS_ON","target":"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387","evidenceIds":["e3"],"note":"The asbestos item is part of the category II list of art. 6."}]}
```

## lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46

- inputSha256: `33730ab9a9846431512941d7fde18e45a759389887c6e145365984916ad6fec3`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6d7aa774c8c5d647972f888 (context), labour-act-1971/p-8a5e742519652ba0b24b6d24 (cited), labour-act-1971/p-8dd885806e7bf645e3bb084c (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (context), flexi-job-act-2015-11-16/p-38a6af6c8693b61a41b3aedb (context), flexi-job-act-2015-11-16/p-aed1b12aafaf41b8b5c4a8df (cited), flexi-job-act-2015-11-16/p-4ae4f9f693d3bea39d1ed126 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46","kind":"prohibition","title":"Labour Act art. 38bis: no work outside the working hours in the work rules (or notice, alternating-week agreement, core and flexible time) for workers covered by chapter III, section V, subject to the article's eight exceptions and other statutory exclusions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"voor het uitvoeren van werken van vervoer, laden en lossen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in ondernemingen voor scheepsherstellingen en -onderhoud;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8a5e742519652ba0b24b6d24","quote":"in geval van toepassing van de afwijking bedoeld bij artikel 24"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de handelsvertegenwoordigers."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e22","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"In geval van een variabel werkrooster, zijn"},{"id":"e23","sourceId":"flexi-job-act-2015-11-16","passageId":"p-aed1b12aafaf41b8b5c4a8df","quote":"en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing."}],"actor":{"text":"Employer (and anyone having work performed) of workers covered by Labour Act chapter III, section V; workers excluded from that section by arts. 3, 3bis, 3ter or 3quater are outside the prohibition (see exceptions).","evidenceIds":["e1","e11","e15"]},"action":{"text":"It is prohibited to perform or have work performed outside the working hours set in the work rules, the art. 14 notice (art. 25 cases), the art. 20quater agreement, or the core and flexible time of an art. 20ter schedule.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not applicable to: work for an actual or imminent accident; urgent work on machines or equipment; unforeseen necessity under the art. 26, § 1, 3° procedure; inventories and balance sheets (max seven days per worker per year); ship repair; transport, loading and unloading; art. 24, § 2 derogations; voluntary overtime under art. 25bis.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"Scope exclusions: chapter III, sections 1, 2 and 4 to 7 (section 5 holds art. 38bis) do not apply to staff of the State, provinces, municipalities and their public bodies (art. 3, § 1, 1°, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care), family undertakings where usually only blood relatives, relatives by marriage or foster children work under the sole authority of the father, the mother or the guardian (art. 3, § 1, 3°), fishing-vessel crews (art. 3, § 1, 5°), homeworkers (art. 3bis), physicians, veterinarians, dentists, specialists in training and their student trainees (art. 3ter) and air-transport flying crew (art. 3quater); sections 2 and 4 to 7 also do not apply to workers in a managerial or confidential post designated by the King, domestic workers and commercial representatives (art. 3, § 3). The King may extend the provisions to homeworkers and flying crew; see records lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba and lk-72064e21-63f7-4e94-a74c-ea15809960af. The royal decree designating managerial and confidential posts was not read.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Flexi-job contracts: art. 38bis does not apply to a flexi-job employment contract with a variable work schedule (Act of 16 November 2015, art. 11, last amended by the Act of 7 October 2022, in force 10 November 2022). Which sectors may use flexi-jobs is set by that Act and was not checked here; no separate record on art. 11 exists yet.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"Inventory work at most seven days per worker per calendar year.","evidenceIds":["e6"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Relevant to comparing recorded attendance with the schedule in the work rules: a check-in outside scheduled hours may signal a breach or an exception; Flie cannot decide which exception applies. Change 2026-12-10: e1 now carries the art. 25 reference of the notice, and e9 (ship repair) and e10 (art. 24, § 2) were added for exceptions the text named without a quote.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-12: narrowed the actor and title to workers covered by chapter III, section V, and added as exceptions the scope exclusions of arts. 3 (§§ 1 and 3), 3bis, 3ter and 3quater (e11 to e21) and the flexi-job exclusion for variable schedules in art. 11 of the Act of 16 November 2015 (e22, e23); the title no longer suggests the article's own list is complete. Negative scenario: a commercial representative, a designated manager or a flexi-job worker on a variable schedule who works outside the work-rules hours is not caught by art. 38bis; a check-in outside scheduled hours stays a warning, never a block.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: an outdated remark was removed and the family-undertaking exclusion is complete."]}
```

## lk-60643af3-448d-40f1-9551-22d7e9b1e0fe

- inputSha256: `0a43dd757f2ee49e9eb60a579ca8bb22720d4532018f5b3140d55a16b74e45ae`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-a4066e06c352bcce4773202e (context), nar-cao-108-temporary-work-coordinated/p-37146261ce389e1db803172b (cited), nar-cao-108-temporary-work-coordinated/p-75f5345b229089a1227b6c91 (cited), nar-cao-108-temporary-work-coordinated/p-ac0de99c0d447c7a3e1a998e (context), nar-cao-108-3-temporary-agency-work-2022/p-79cfe269e8e0775b093810f1 (context), nar-cao-108-3-temporary-agency-work-2022/p-67701f441734aac36ce69e8a (cited), nar-cao-108-3-temporary-agency-work-2022/p-eb1a2c6b090bff4f7867db71 (cited), nar-cao-108-temporary-work-coordinated/p-37ff7e0d2f78e84c01648b46 (context), nar-cao-108-temporary-work-coordinated/p-1cd564fa59dba156d3fc16d6 (cited), nar-cao-108-temporary-work-coordinated/p-a912797047f318a627127ef5 (context), nar-cao-108-3-temporary-agency-work-2022/p-b2cbd58fddd6413611ff0ea4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60643af3-448d-40f1-9551-22d7e9b1e0fe","kind":"obligation","title":"National Labour Council agreement no. 108, art. 34: a user of successive daily agency contracts informs the works council or, failing that, the union delegation every semester and consults it once a year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"§ 1. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt elk\nsemester door de gebruiker geïnformeerd over het gebruik van opeenvolgende dagcontracten voor uit-\nzendarbeid."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-75f5345b229089a1227b6c91","quote":"§ 2. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt\njaarlijks geraadpleegd over het gebruik van opeenvolgende dagcontracten voor uitzendarbeid en de moti-\nvatie om blijvend gebruik te maken van opeenvolgende dagcontracten."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"- Het aantal opeenvolgende dagcontracten in voorgaand semester\n- Het aantal uitzendkrachten dat in voorgaand semester met een opeenvolgend dagcontract werd te-\nwerkgesteld."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"3° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers van de ondernemingsraad, of bij ont-\nstentenis, de vakbondsafvaardiging, worden deze geïnformeerd over het aantal uitzendkrachten per\nschijf van opeenvolgende dagcontracten."},{"id":"e5","sourceId":"nar-cao-108-3-temporary-agency-work-2022","passageId":"p-67701f441734aac36ce69e8a","quote":"\"2° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers\ndie zitting hebben in de ondernemingsraad en, bij ontstentenis van een ondernemingsraad, de\nvakbondsafvaardiging, wordt het bewijs voor de nood aan flexibiliteit, dat de gebruiker krach-\ntens artikel 33 moet aanleveren om gebruik te maken van opeenvolgende dagcontracten voor\nuitzendarbeid, statistisch onderbouwd en kan dit aangevuld worden met elementen die aanto-\nnen dat de gebruiker alternatieven heeft onderzocht voor het gebruik van opeenvolgende dag-\ncontracten voor uitzendarbeid.\""},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 1)."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"2° Het door de gebruiker volgens artikel 33 aan te leveren bewijs voor de nood aan flexibiliteit om ge-\nbruik te maken van opeenvolgende dagcontracten, wordt statistisch onderbouwd en kan aangevuld\nworden met elementen die aantonen dat de gebruiker alternatieven heeft onderzocht voor het gebruik\nvan opeenvolgende dagcontracten."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-1cd564fa59dba156d3fc16d6","quote":"§ 3. Bij de rechtbanken kan maar beroep worden ingesteld indien de in § 1 en § 2 bepaalde procedure niet tot\neen compromis heeft geleid."},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-37146261ce389e1db803172b","quote":"In dit kader wordt één keer bij het begin van elk semester volgende informatie van het afgelopen semester"},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-75f5345b229089a1227b6c91","quote":"Deze informatie- en raadplegings-\nverplichting moet samenvallen met één van de twee semestriële informatieverstrekkingen zoals voorzien\nin § 1."},{"id":"e11","sourceId":"nar-cao-108-3-temporary-agency-work-2022","passageId":"p-eb1a2c6b090bff4f7867db71","quote":"Ze treedt in werking op 1 januari 2023."}],"actor":{"text":"A user of successive daily agency contracts that has a works council or, failing that, a union delegation.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the works council or, failing that, the union delegation every semester about the use of successive daily agency contracts, and consults it every year about that use and the reasons for continuing it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The semester information gives the number of successive daily contracts in the past semester and the number of agency workers employed under them; at the express request of the representatives also the number of agency workers per bracket of successive daily contracts.","evidenceIds":["e3","e4"]},{"text":"From 1 January 2023 (agreement no. 108/3) the proof of the need for flexibility is statistically supported at the express request of the worker representatives and may be supplemented with elements showing that the user examined alternatives. Before that date this proof was part of the information in every case.","evidenceIds":["e5","e6","e7"]},{"text":"A court action is possible only if the dispute procedure of art. 35, §§ 1 and 2 brought no compromise.","evidenceIds":["e8"]}],"timing":[{"text":"Information once at the start of each semester about the past semester; the yearly consultation coincides with one of the two semester rounds.","evidenceIds":["e9","e10"]},{"text":"Agreement no. 108/3 of 29 November 2022 is in force from 1 January 2023 for an indefinite period.","evidenceIds":["e11"]}],"limitations":["Sources: National Labour Council agreement no. 108 of 16 July 2013, coordinated with no. 108/2 of 24 July 2018, and agreement no. 108/3 of 29 November 2022, in the texts of the Council. The coordinated text stops at no. 108/2. The royal decree that makes no. 108/3 generally binding is not archived.","Not recorded: the procedure for users without a works council or union delegation (arts. 36 to 38) and art. 39, which lets joint committees set their own arrangements.","The recitals of agreement no. 108/3 mention a special social security contribution for users above certain thresholds of successive daily contracts; its legal basis was not read and no contribution is recorded here.","In construction, daily agency contracts are excluded (lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e), so this duty should not arise for a PC 124 user that follows the ban.","Split on 23 December 2026 from lk-e3535fea-65e8-49d5-842e-95019cfa7b82; this record states only the duty to inform and consult worker representatives (agreement no. 108, art. 34).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-e3535fea-65e8-49d5-842e-95019cfa7b82","evidenceIds":["e1"],"note":"Atomic successor: the duty to inform and consult worker representatives (agreement no. 108, art. 34)."}]}
```

## lk-61abf022-af54-4387-833c-667afbb277c7

- inputSha256: `0cbeaece547521244b485b6a8fbc01cbbc4cc700e067c802fb43d962080a208d`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-9f7d8f191112eff5ba181e25 (context), fps-employment-posting-sheet-pc124-fr/p-5be6f579d881e0acb628296a (cited), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61abf022-af54-4387-833c-667afbb277c7","kind":"threshold","title":"PC 124 posting sheet (FR): working day between 06:00 and 19:00 by derogation from art. 4 of the 1960 Act, read as a derogation up to 31 May 2026; whether the limits bind from 1 June 2026 is unknown","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"1er, sont fixées à 6 heures et à 19 heures."},{"id":"e4","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e5","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e6","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"}],"actor":{"text":"PC 124 undertakings covered by art. 1 of the working-time agreement 78810 (as reproduced in the sheet).","evidenceIds":["e1","e2"]},"action":{"text":"Up to 31 May 2026: may set working days within the limits of 06:00 (start) and 19:00 (end), by derogation from art. 4 of the Act of 6 April 1960 on the execution of construction works. From 1 June 2026 art. 4, 1° and art. 4bis of that Act are repealed and the remaining art. 4, 2° to 4° concern Saturdays, Sundays and public holidays; whether the agreement's 06:00-19:00 limits still bind from that date (for example as the agreement's own sectoral limits) is unknown and is not inferred either way.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"timing":[{"text":"Derogation reading only for periods up to 31 May 2026. Art. 19 of the Act of 18 May 2026 repeals art. 4, 1° of the Act of 6 April 1960 and art. 20 repeals its art. 4bis; both sit in section 4 of that Act, which art. 27 brings into force on 1 June 2026, and the consolidated 1960 Act gives the same date for both repeals.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"From 1 June 2026: whether the 06:00 and 19:00 limits still bind is unknown; no saved text settles it.","evidenceIds":["e4","e6"]}],"quantities":[{"text":"Start no earlier than 06:00; end no later than 19:00.","evidenceIds":["e3"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","The sheet's § 2 (not in this passage) widens the limits to 05:00-19:30 from 1 April to 31 October for building-materials delivery staff on request to the committee. Art. 4 of the 1960 Act and the royal decree of 30 May 1960 are not in this source.","Flie may show a note, never a block, for entries outside these limits; for dates from 1 June 2026 the note must say that whether the limits still bind is unknown.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Note 2026-12-10: art. 4, 1° of the Act of 6 April 1960, from which this article derogates, was repealed from 1 June 2026 by the Act of 18 May 2026 (arts. 19 to 21; see the source catalogue and the saved copy of the 1960 Act). Whether the agreement's 06:00-19:00 limits still bind after that date is not settled by the saved texts.","LR5 improvement 2026-12-11: the claim was stated as a current derogation. Verified in the archive: labour-act-2026-05-18 art. 19 (p-f3bbac31fd30bbde2ace9ece), art. 20 (p-85e756603e1922d816b60b99) and art. 27 (p-c7941fd8be18b89d8707f501), and the consolidated construction-works-act-1960 art. 4 and 4bis notes (p-986609faabbe7913c762783c, p-971950b6d9bd33b7075df9f9). Title, action and timing now limit the derogation reading to 31 May 2026 and state the position from 1 June 2026 as unknown. The wording of art. 4, 1° and art. 4bis before repeal is not archived, so no claim is made about what they provided; whether the royal decree of 30 May 1960 or the binding decree of the agreement keeps the limits in force was not checked. An open-question register entry may be warranted; the company administrator, not Flie, would settle the value the company applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-61fd2755-c590-4499-aa69-d5eb053452ee

- inputSha256: `26dcf3d9993f7168dc3f0851f352ebb7d3e276da5a951f72bcba90cc0318fbca`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-caf4d4a6eeb52bebc51dfd50 (context), programme-act-2006-12-27/p-0df49b78a6cb1871f3009edd (cited), programme-act-2006-12-27/p-2a38b990d780981e521ab4a1 (context), programme-act-2006-12-27/p-58162a7a82afb4bd40b67b7e (context), programme-act-2006-12-27/p-9912590ecdf3cdf7e7c6c9c8 (cited), programme-act-2006-12-27/p-4e84af92c8e933a18cd81fc3 (context), programme-act-2006-12-27/p-9d1620120a39b1354ce7c13f (context), programme-act-2006-12-27/p-52dce2271fd71f484fe6887e (cited), programme-act-2006-12-27/p-768a0016687e84f1f369a677 (context), programme-act-2006-12-27/p-23ccee812a94e833752b33fc (context), programme-act-2006-12-27/p-cb58e1ec79060b9f94d07978 (cited), programme-act-2006-12-27/p-d8d3c239079c87437b07109d (context), programme-act-2006-12-27/p-73553fbc96b8253da6ef50e6 (context), programme-act-2006-12-27/p-e4b315befbfbf3ab1d7d950a (cited), programme-act-2006-12-27/p-3956ef9a6ee3c373def1179f (context), crb-advice-2009-251-overtime/p-ab668bfa5e54c8386748a9f4 (context), crb-advice-2009-251-overtime/p-84b6fe4fcaec6a6881cf7a8e (cited), crb-advice-2009-251-overtime/p-a590e1cac968a37981deba01 (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (context), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), overtime-relief-royal-decree-2007-06-03/p-ae054213380b9ec6e21b711c (context), overtime-relief-royal-decree-2007-06-03/p-0c1bac979f2179df77bb909f (cited), overtime-relief-royal-decree-2007-06-03/p-4e0078011b25912abfd88bcb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (cited), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-86031c5a47cc1d060c36754c (cited), overtime-relief-royal-decree-2007-06-03/p-8b29dc49d17896e2b6988025 (cited), overtime-relief-royal-decree-2007-06-03/p-982e29d9f8252501730e834b (context), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-ae536d830197768ff8f54646 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-242ce678ca2c1965df7c018d (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-55c2505d86bcd254aec52d48 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-aba1c70fe273a338891fde44 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-9504e9a4b9f985a06ec1827c (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-80303f4e118cef660fda1e06 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-0c4d5b2afda4dcdb2e719987 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-3d62ced32e91da3e51776444 (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-92fc22681b94d62dee593507 (context), programme-act-2021-12-27/p-637c682ae033f739bd1e6fb7 (context), programme-act-2021-12-27/p-a0af64248d64cfa3dad0af99 (cited), programme-act-2021-12-27/p-175f4dd429b22af85842fd88 (context), programme-act-2021-12-27/p-610517e4eca67fc1add67d90 (context), programme-act-2021-12-27/p-8be443140378026aa6df444b (cited), programme-act-2021-12-27/p-3d7b85927e176037f2c721c8 (context), programme-act-2021-12-27/p-f5980bc9c551900a32d95106 (context), programme-act-2021-12-27/p-9d03b8c85f28540622e675c7 (cited), programme-act-2021-12-27/p-79f7c1877baa52218983276c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61fd2755-c590-4499-aa69-d5eb053452ee","kind":"amendment","title":"Historical: Programme Act (I) 2006 arts. 16, 18 and 29, 33: the King may raise the overtime tax reduction for workers (art. 154bis ITC 1992) to at most 66.81% and the employer's partial exemption from remitting withholding tax on overtime (art. 275.1 ITC) to at most 32.19%, for overtime pay paid from 1 April 2007 (not used in this single-ceiling form; the Act of 17 May 2007 introduced two-tier maxima, which the royal decree of 3 June 2007 applied: 66.81/57.75% and 32.19/41.25%)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-0df49b78a6cb1871f3009edd","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-9912590ecdf3cdf7e7c6c9c8","quote":"Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-cb58e1ec79060b9f94d07978","quote":"Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-52dce2271fd71f484fe6887e","quote":"In artikel (275.1)"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e4b315befbfbf3ab1d7d950a","quote":"Publicatie: 28 december 2006"},{"id":"e9","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"Dit koninklijk besluit werd evenwel nooit genomen."},{"id":"e10","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"De Koning heeft van deze mogelijkheid effectief gebruik gemaakt"},{"id":"e11","sourceId":"crb-advice-2009-251-overtime","passageId":"p-84b6fe4fcaec6a6881cf7a8e","quote":"bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e15","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992."},{"id":"e16","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e17","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Publicatie: 19 juni 2007"},{"id":"e18","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Inwerkingtreding : 29 juni 2007"},{"id":"e19","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-0c1bac979f2179df77bb909f","quote":"In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd"},{"id":"e20","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e21","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e22","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-4e0078011b25912abfd88bcb","quote":"- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e23","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In artikel 95.1 van hetzelfde koninklijk besluit"},{"id":"e24","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot"},{"id":"e25","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;"},{"id":"e26","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is."},{"id":"e27","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e28","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007"},{"id":"e29","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-86031c5a47cc1d060c36754c","quote":"rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag"},{"id":"e30","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"Wet van 24-07-2008 gepubliceerd op 07-08-2008"},{"id":"e31","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-8b29dc49d17896e2b6988025","quote":"GEWIJZ. ART: BEKRACHTIGD"},{"id":"e32","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)"},{"id":"e33","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e34","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e35","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e36","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e37","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e38","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e39","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e40","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\"."},{"id":"e41","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Publicatie: 6 juni 2017"},{"id":"e42","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Inwerkingtreding : 16 juni 2017"},{"id":"e43","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-9504e9a4b9f985a06ec1827c","quote":"Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan."},{"id":"e44","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-3d62ced32e91da3e51776444","quote":"In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden."},{"id":"e45","sourceId":"programme-act-2021-12-27","passageId":"p-a0af64248d64cfa3dad0af99","quote":"tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven."},{"id":"e46","sourceId":"programme-act-2021-12-27","passageId":"p-8be443140378026aa6df444b","quote":"De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend."},{"id":"e50","sourceId":"programme-act-2021-12-27","passageId":"p-9d03b8c85f28540622e675c7","quote":"Publicatie: 31 december 2021"}],"actor":{"text":"The King (by decree deliberated in the Council of Ministers), with effects for workers who perform overtime and their employers.","evidenceIds":["e2","e5"]},"action":{"text":"Art. 16 inserts in art. 154bis of the Income Tax Code 1992 a power for the King to raise the percentage of its second paragraph (the tax reduction for overtime pay) to at most 66.81%; art. 29 inserts in art. 275.1 of the same Code a power to raise the percentage of its third paragraph (the part of withholding tax on overtime pay the employer need not remit) to at most 32.19%.","evidenceIds":["e1","e2","e4","e5","e7"]},"timing":[{"text":"Both changes apply to pay for hours performed as overtime that is paid or granted from 1 April 2007 (art. 18, third paragraph, and art. 33). Act published 28 December 2006.","evidenceIds":["e3","e6","e8"]},{"text":"Historical: according to the Central Economic Council (advice 2009-251), no royal decree was taken under the 2006 single-ceiling power; the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007, which implements art. 154bis, third paragraph, and art. 275.1, fourth paragraph, as inserted by the Programme Act 2006 and amended by the Act of 17 May 2007, raised the 24.75% base to those maxima: worker 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), employer 32.19% and 41.25%, for overtime pay paid or granted from 1 April 2007. It was published on 19 June 2007, entered into force on 29 June 2007 and was confirmed by the Act of 24 July 2008 (art. 12) with effect from its entry into force. The current Income Tax Code (version for income 2026) keeps 57.75% (worker) and 41.25% (employer) for hours with a 50 or 100% surcharge; from income 2027 the employer's non-remitted amount is reduced in proportion to a correction factor.","evidenceIds":["e9","e10","e11","e15","e16","e17","e18","e20","e21","e22","e24","e25","e26","e27","e28","e29","e12","e13","e14","e19","e23","e30","e31"]},{"text":"Current text (FisconetPlus, version for income 2026): art. 63/19 KB/WIB 92 still raises the worker's 24.75% to 66.81% (20% statutory surcharge) and 57.75% (50 or 100%), now citing art. 154bis, fifth paragraph (art. 7 of the royal decree of 22 May 2017, Gazette 6 June 2017, in force 16 June 2017, only replaced 'artikel 154bis, derde lid' by 'artikel 154bis, vijfde lid'); art. 95/1 still raises the employer's 24.75% to 32.19% and 41.25%, citing art. 275/1, fourth paragraph. The percentages set in 2007 are unchanged; what changed since are the hour ceilings in the Code (see lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7). The other paragraphs of art. 95/1 never carried the overtime rates; since 1 January 2022 the overtime paragraph is the only one left (see the limitations).","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e50"]}],"quantities":[{"text":"Ceilings: 66.81% (art. 154bis, worker's tax reduction) and 32.19% (art. 275.1, employer's non-remittance).","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-fca341f97a988aecb432fc237dd789b0 (arts. 16 and 18) and rq-925921b940429a637779fcc659b1ccbc (arts. 29 and 33). The index labels p-9912590ecdf3cdf7e7c6c9c8 'Art. 16'; it is the third paragraph of art. 18 (application rule for art. 16). The royal decree of 3 June 2007 confirms that the percentage in art. 154bis, second paragraph (worker's tax reduction), and in art. 275.1, third paragraph (employer's non-remittance), was 24.75% in 2007; the 2006 wording of the amended articles themselves was not read.","Instrument: Programme Act (I) of 27 December 2006 (federal statute), consolidated Justel text updated to 4 June 2024; published 28 December 2006, general entry into force 7 January 2007 per the Justel title block (p-e4b315befbfbf3ab1d7d950a), erratum Gazette 24 January 2007. The cited articles are amending provisions: the operative text sits in the amended code or decree, which may have been changed many times since 2006; the current wording of the amended provisions was not read.","Historical provision. The 2006 power was not used in its single-ceiling form (CRB advice no. 1.671, doc. CRB 2009-251, footnote 3, archived as crb-advice-2009-251-overtime; the advice misdates the Programme Act as '27 december 2007'). Arts. 25-26 of the Act of 17 May 2007 replaced it with two-tier maxima. The royal decree of 3 June 2007 (overtime-relief-royal-decree-2007-06-03, Justel consolidation) confirms the CRB: its art. 1 inserts section XXVduodecies with art. 63^19 in the royal decree implementing the ITC 1992 (worker 66.81% / 57.75%) and its art. 2 adds a first paragraph to the existing art. 95^1 (employer 32.19% / 41.25%), for hours with a 20% and with a 50 or 100% statutory surcharge, applying to overtime pay paid or granted from 1 April 2007; its preamble cites arts. 154bis and 275.1 as amended by the Programme Act (I) 2006 and the Act of 17 May 2007, and the interprofessional agreement 2007-2008 that set the rates at the legal maxima. The CRB's 'arts. 63/19 and 95/1' is correct, except that art. 95^1 was amended, not inserted. Justel lists no amendment of the 2007 decree itself, only its confirmation by the Act of 24 July 2008 (art. 12) with effect from its entry into force on 29 June 2007; the current arts. 63^19 and 95^1 were read on 9 December 2026 in their FisconetPlus versions for income 2026 (itc-royal-decree-art-63-19-income-2026, itc-royal-decree-art-95-1-income-2026): the four percentages are unchanged since 2007; art. 63^19 now cites art. 154bis, fifth paragraph (from 16 June 2017, art. 7 of the royal decree of 22 May 2017, archived as kb-wib-92-amendment-royal-decree-2017-05-22: a cross-reference update only), and art. 95^1's second paragraph was repealed from 1 January 2022 (arts. 3 and 12 of the Programme Act of 27 December 2021, archived as programme-act-2021-12-27). Settled from the two decrees, read 9 December 2026 (kb-wib-92-amendment-royal-decree-2006-08-22, kb-wib-92-amendment-royal-decree-2007-12-20, both Justel, LEGISLATION, VERIFIED): the royal decree of 22 August 2006 (art. 2; Gazette 28 August 2006; remuneration paid or granted from 1 January 2006) inserted art. 95/1 with a single paragraph that raised, under art. 275/3, last paragraph, ITC, the non-remitted withholding tax of universities, colleges, the FNRS and the FWO from 50% to 65% (scientific research). The royal decree of 3 June 2007 (art. 2) put the overtime paragraph before it and edited 'het tweede lid', so that research paragraph became the second paragraph: that is the paragraph the 2007 overtime decree attributes to the decree of 22 August 2006. The royal decree of 20 December 2007 (art. 1; Gazette 31 December 2007; income paid or granted from 1 January 2008) then added a further paragraph raising, under art. 275/6, last paragraph, ITC (paid sports practitioners; the preamble speaks of the wages sports clubs pay their players), the non-remitted 70% to 80%. That sports paragraph is the one art. 3 of the Programme Act of 27 December 2021 calls 'tweede lid ... ingevoegd bij het koninklijk besluit van 20 december 2007' and repealed for remuneration paid or granted from 1 January 2022, in the subsection reforming withholding tax for sports practitioners. The two sources therefore describe different paragraphs and do not contradict each other; the 2022 repeal did not concern overtime, and the first paragraph with the overtime rates (32.19% / 41.25%) was not touched. The two intermediate decrees, now archived and read (kb-wib-92-amendment-royal-decree-2006-12-21, kb-wib-92-amendment-royal-decree-2007-03-12, Justel, LEGISLATION), remove nothing: the royal decree of 21 December 2006 (art. 1; Gazette 29 December 2006; shift and night premiums paid or granted from 1 April 2007) added a paragraph raising, under art. 275/5, § 1, last paragraph, ITC, the non-remitted withholding tax on shift and night premiums from 5.63% to 10.7%; the royal decree of 12 March 2007 (art. 6; Gazette 20 March 2007; remuneration from 1 January 2007) only replaced 'artikel 275.3, laatste lid' by 'artikel 275.3, § 1, laatste lid' in the research paragraph. Paragraph order therefore was: August 2006 research; December 2006 research, shift/night; June 2007 overtime, research (the 'tweede lid' the June 2007 decree edits, the only one still reading 'van het Wetboek van de inkomstenbelastingen 1992'), shift/night; from 2008 overtime, research, shift/night, sports. Answered (read 9 December 2026; kb-wib-92-justel-amendments-table, kb-wib-92-amendment-royal-decree-2009-01-27, kb-wib-92-amendment-royal-decree-2009-07-31, various-tax-provisions-act-2019-05-02, all Justel, LEGISLATION): the research and shift/night paragraphs were both repealed by art. 1 of the royal decree of 31 July 2009 (Gazette 7 August 2009), the research paragraph ('het tweede lid') with effect from 1 January 2009 and the shift/night paragraph ('het derde lid') with effect from 1 June 2009 (art. 5); the royal decree of 27 January 2009 (art. 12, in force 13 February 2009) had just renamed the research funds in that second paragraph, so its change was overtaken retroactively. Between the two repeals the decree speaks of the paragraphs by their numbers at the time it was made; the two-paragraph article that remained (overtime, sports) is consistent with what followed: a royal decree of 15 December 2013 inserted a 'derde lid', and art. 48 of the Act of 2 May 2019 (in force 25 May 2019) repealed that third paragraph by that name. In 2021 the sports paragraph was therefore the second paragraph, and the Programme Act's 'tweede lid' was accurate, not a miscount. The third paragraph came from the royal decree of 15 December 2013 published 20 December 2013 (kb-wib-92-amendment-royal-decree-2013-12-15-art-275-7, Justel, LEGISLATION, read 9 December 2026): art. 1 added it ('wordt aangevuld met een lid'), setting the non-remitted percentage of art. 275/7, third paragraph, ITC at 1.12% under art. 275/7, fourth paragraph; it applied from 1 January 2014 (art. 2). Its amending formula says art. 95/1 was inserted by a decree of '28 augustus 2006' (the publication date of the decree of 22 August 2006) and lists a decree of 8 June 2007 that the Justel table does not show for art. 95/1; neither point changes the sequence. The other royal decree of that date (kb-wib-92-amendment-royal-decree-2013-12-15, published 18 December 2013) only replaces Annex III (the withholding-tax scales) and does not touch art. 95/1. Remaining gaps: The wording of art. 48 of the 2019 Act before its correction by art. 11 of the Act of 27 June 2021 (in force 10 July 2021) was not read; the corrected text names art. 95/1 of the KB/WIB 92. The FisconetPlus version for income 2026 shows the overtime paragraph followed by '(...)' and a note only on the second paragraph's repeal; it does not show the 2019 repeal. The current rule is recorded in lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7. The current ITC (income-tax-code-art-154bis-income-2026, income-tax-code-art-275-1-income-2026) keeps the 24.75% base, these maxima and the rule that a raising decree lapses unless confirmed by law within 12 months; from 1 January 2027 the employer's non-remittance is reduced by the correction factor of art. 275^0/2 (income-tax-code-art-275-1-income-2027; inserted by the Programme Act of 30 May 2026, arts. 20 and 33). The yearly hour caps have changed several times (180, 280 or 360 hours in the version for income 2026). These are tax rules, not employment-law rules; they do not change the overtime premium owed under the Labour Act of 16 March 1971.","History of the paragraphs of art. 95/1 that do not concern overtime, kept as context: its second paragraph was repealed for remuneration paid or granted from 1 January 2022 (Programme Act of 27 December 2021, arts. 3 and 12, Gazette 31 December 2021); that paragraph was the one added by the royal decree of 20 December 2007 (from 1 January 2008), which raised the non-remitted withholding tax for paid sports practitioners (art. 275/6 ITC) from 70% to 80%; it never carried the overtime rates. The 'second paragraph' that the royal decree of 3 June 2007 attributes to the decree of 22 August 2006 is a different paragraph: the original art. 95/1 on scientific research (50% raised to 65%), which became the second paragraph when the overtime paragraph was put before it; a paragraph on shift and night premiums added by the royal decree of 21 December 2006 (5.63% raised to 10.7%) then became the third, and the royal decree of 12 March 2007 only updated a cross-reference in the research paragraph. Later history, read 9 December 2026 from the Justel table of amending acts (kb-wib-92-justel-amendments-table) and the amending texts: the table lists for art. 95/1, after 2007, only the royal decrees of 27 January 2009 and 31 July 2009, a royal decree of 15 December 2013 published 20 December 2013, the Act of 2 May 2019 and the Act of 27 December 2021. The royal decree of 27 January 2009 (art. 12; Gazette 3 February 2009, in force 13 February 2009) only renamed the research funds in the second (research) paragraph. The royal decree of 31 July 2009 (art. 1; Gazette 7 August 2009) repealed the second (research) paragraph with effect from 1 January 2009 and the third (shift/night) paragraph with effect from 1 June 2009 (art. 5), which left overtime and sports. The royal decree of 15 December 2013 (numac 2013003421; Gazette 20 December 2013; in force 1 January 2014, art. 2; confirmed by the Act of 19 December 2014, art. 63, 1°, with effect from its entry into force), art. 1, then added a third paragraph: under art. 275/7, fourth paragraph, ITC (the general exemption from remitting withholding tax), the percentage of art. 275/7, third paragraph, was set at 1.12% for those employers. That paragraph, not overtime, is the one art. 48 of the Act of 2 May 2019 (Title 8, 'repeal of a provision of the KB/WIB 92 confirmed by law'; Gazette 15 May 2019, in force 25 May 2019) repealed, describing it as 'het derde lid, ingevoegd bij het koninklijk besluit van 15 december 2013 en bekrachtigd bij de programmawet van 19 december 2014'. Paragraph sequence: from 1 January 2006 research; from 1 April 2007 overtime, research, shift/night; from 1 January 2008 overtime, research, shift/night, sports; from 1 January 2009 overtime, (research repealed), shift/night, sports; from 1 June 2009 overtime, sports; from 1 January 2014 overtime, sports, general exemption under art. 275/7 (1.12%); from 25 May 2019 overtime, sports; from 1 January 2022 overtime only. The Programme Act's 'tweede lid, ingevoegd bij het koninklijk besluit van 20 december 2007' was therefore accurate: in 2021 the sports paragraph was the second paragraph. Sources: kb-wib-92-amendment-royal-decree-2006-08-22, -2006-12-21, -2007-03-12, -2007-12-20, -2009-01-27, -2009-07-31 and -2013-12-15-art-275-7, various-tax-provisions-act-2019-05-02, programme-act-2021-12-27 and kb-wib-92-justel-amendments-table.","For Flie, overtime hours recorded in time entries feed payroll; the tax relief is computed by the payroll provider, not by Flie.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from kb-wib-92-amendment-royal-decree-2009-07-31 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the history of the paragraphs of art. 95/1 that do not concern overtime moved from the timing to a limitation; an outdated remark was removed."]}
```

## lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73

- inputSha256: `d398a439723c36c215e4a8259c188a209c037bf0cf0c5ef81e81cdacdb8d15bd`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-676237caa4f6d0aa10833fab (context), construction-works-act-1960/p-65c89598b89d2464a4f3e90a (cited), construction-works-act-1960/p-fee80bd5b667f5d08508ac73 (context), construction-works-act-1960/p-1cf998ca07adf6d29e91b4d9 (context), construction-works-act-1960/p-429078831b051d27fa3e9ae8 (cited), construction-works-act-1960/p-2c69dabf6c1f15420fa59e66 (cited), construction-works-act-1960/p-4a521767c701965a47644925 (cited), construction-works-act-1960/p-0c102377645fc933f9e8f671 (cited), construction-works-act-1960/p-986609faabbe7913c762783c (context), construction-works-royal-decree-1960-05-30/p-2d45b8b46753ec4f7c5cbf22 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (cited), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73","kind":"definition","title":"Scope of the Act of 6 April 1960 on the execution of construction works (arts. 1-3; royal decree of 30 May 1960 art. 1): the Act covers the listed works, from ground, foundation, road, masonry and concrete, demolition, roofing, carpentry, glazing, painting, heating, ventilation and sanitary works, scaffolding and underground pipes to electrical installations and metal construction in the building industry, and the King may change the list; it does not apply to works by the owner alone or with spouse or relatives up to the fourth degree, unpaid mutual help or social service, occasional household works within royal maxima (four days a year per owner), ancillary works by own staff of a non-construction business not for third parties, and self-employed persons working alone or with family helpers who are registered or present themselves as contractors","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-65c89598b89d2464a4f3e90a","quote":"6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De werken voor het aanleggen van verwarming, verluchting en luchtverversing;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-4a521767c701965a47644925","quote":"kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"Art. 3. Deze wet is niet van toepassing op :"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;"},{"id":"e11","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;)"},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze."},{"id":"e13","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-7f5d2994b4b36454c4b1b754","quote":"mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden."}],"actor":{"text":"Anyone carrying out the construction works listed in art. 1 of the Act of 6 April 1960.","evidenceIds":["e1","e2"]},"action":{"text":"The Act applies to the works listed in art. 1, 1° to 25° (for example ground works, heating and ventilation works, electrical installations and metal construction in the building industry).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The King may remove works from the list or add other works within the competence of the joint committee for construction, after the proposal or advice of the listed bodies.","evidenceIds":["e6"]}],"exceptions":[{"text":"Works by the owner (meester van het werk) alone or helped only by spouse or relatives up to the fourth degree.","evidenceIds":["e7","e8"]},{"text":"Occasional works with unpaid help as mutual aid for one's own home or as social service.","evidenceIds":["e9"]},{"text":"Occasional household works within the maxima set by the King: four days a year per owner (royal decree of 30 May 1960, art. 1).","evidenceIds":["e10","e13"]},{"text":"Ancillary works in a business whose main activity is not listed construction works, carried out by its own staff and not for third parties.","evidenceIds":["e11"]},{"text":"Work by a self-employed person alone or with family helpers, if registered as contractor or presenting itself as such to the public.","evidenceIds":["e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passages p-65c89598b89d2464a4f3e90a, p-4a521767c701965a47644925, p-0c102377645fc933f9e8f671) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30). Art. 1 (p-429078831b051d27fa3e9ae8, p-2c69dabf6c1f15420fa59e66) and the decree's art. 1 (p-7f5d2994b4b36454c4b1b754) are neighbouring context.","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Force on 9 December 2026 and later amendments were not verified.","Only some of the 25 listed works are quoted; the full list is in art. 1. The reference to the 'handels- of ambachtsregister' is historic (now the Crossroads Bank for Enterprises); how that maps today was not verified. Wording '(en het geen werken betreft voor rekening van derden;)' was inserted by royal decree no. 5 of 23 October 1978.","For Flie: the company administrator could mark which work types or sites fall under the Act, as the company's own value, so that Flie can warn (never block) when work is planned or recorded on a Saturday, Sunday or public holiday.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-works-act-1960 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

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
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### employment-contracts-act-1978 p-b8f90bb5e16cc97e4971b681 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-c31e1b75796fc2a909e390ed (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/2.[1 � 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anci�nniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anci�nniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anci�nniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen.]4]2
Vanaf vijf jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anci�nniteit.
Vanaf twintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anci�nniteit.
Vanaf eenentwintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met ��n week per begonnen jaar anci�nniteit.
[3 � 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci�nniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
� 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anci�nniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anci�nniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anci�nniteit tellen;
```

### employment-contracts-act-1978 p-338c65a89b82c464c2010fef (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anci�nniteit tellen.]5
� 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, � 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- ��n week wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anci�nniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anci�nniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978 p-1f301fb5cb41c4ecdc16a91e (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comit� of paritair subcomit�.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>
```

### notice-periods-act-2026-06-03 p-b57cc5ba3d42dee95cfef2d1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2026060304
Naar boven
Naar boven
```

### notice-periods-act-2026-06-03 p-5924b8ff13a9595089b4c1ac (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2026201577
3 JUNI 2026. - Wet tot wijziging van artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de opzeggingstermijnen betreft wanneer de werknemer niet meer dan zes maanden anciënniteit telt
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 15 juni 2026
Nummer: 2026201577
bladzijde: 31986
Dossiernummer: 2026-06-03/04
Inwerkingtreding : 1 augustus 2026
Deze tekst wijzigt de volgende tekst:
1978070303
```

### notice-periods-act-2026-06-03 p-a1c66ca599918dddd4a37320 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### notice-periods-act-2026-06-03 p-8f6ddfbd2569525680e0a833 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In artikel 37/2, § 3, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt het derde lid vervangen als volgt:
"De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.".
HOOFDSTUK 3. - Overgangsbepaling
```

### notice-periods-act-2026-06-03 p-d3c8f9a36e52ed883cc9a477 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden anciënniteit telt, zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet.
HOOFDSTUK 4. - Inwerkingtreding
```

### notice-periods-act-2026-06-03 p-6ed6a3e11f7bc9913bb85ce6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 6. Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### notice-periods-act-2026-06-03 p-5e2f9c5b1f177cf11446d2bf (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 56 1346/ (2025/2026): 001: Wetsontwerp. 002: Verslag van de eerste lezing. 003: Artikelen aangenomen in eerste lezing. 004: Verslag van de tweede lezing. 005: Tekst aangenomen in tweede lezing. 006: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 21 mei 2026.
```

### notice-periods-act-2026-06-03 p-ecd43189223350b647dbfd44 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de opzeggingstermijnen
```

### notice-periods-act-2026-06-03 p-230115811614637416317aae (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### notice-periods-act-2026-06-03 p-1da7cae447e3176d6d4514e5 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. Artikel 37/2, § 2, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:
" § 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.".
```

### unified-status-act-2013-12-26 p-cee909f21de8182fbac08cee (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 37/1 ingevoegd, luidende :
"Art. 37/1. De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.".
```

### unified-status-act-2013-12-26 p-127dbfd51e6ad65aef7922ea (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. In dezelfde wet wordt een artikel 37/2 ingevoegd, luidende :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
§ 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op :
- één week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
```

### unified-status-act-2013-12-26 p-143605cc87fbda2795384171 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
De opzeggingstermijn wordt vastgelegd op :
- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;
- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.".
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-259cbe16b268befac66c9bd3 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 66. In artikel 4 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen wordt paragraaf 1 opgeheven.
HOOFDSTUK 4. - Overgangsbepalingen van toepassing in geval van ontslag door de werkgever of ontslag door de werknemer en bijzondere bepalingen
Afdeling 1. - Berekening van de duur van de opzeggingstermijnen en vergoedingen
```

### unified-status-act-2013-12-26 p-121cac168b882ef0e255ed53 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 67.De na te leven opzeggingstermijn in geval van ontslag door de werkgever [1 ...]1 van werknemers wier arbeidsovereenkomst een aanvang heeft genomen vóór 1 januari 2014, wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen.
----------
(1)<W 2023-03-20/07, art. 2, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-685c522352731d4143c80b7f (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 68.Het eerste deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven op 31 december 2013.
Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum.
[2 Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar anci&#1099;nniteit bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule.]2
----------
(1)<W 2023-03-20/07, art. 3, 003; Inwerkingtreding : 28-10-2023>
(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### economic-growth-social-cohesion-act-2018-03-26 p-05a8188a9f5958e25e091162 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Werk
HOOFDSTUK 1. - Competitiviteit en Werk
Afdeling 1. - Wijziging opzeggingstermijnen
```

### economic-growth-social-cohesion-act-2018-03-26 p-32fa47e567caad6a41a17bc4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### economic-growth-social-cohesion-act-2018-03-26 p-6bee939b0777ada28605c66b (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden.
```

### economic-growth-social-cohesion-act-2018-03-26 p-8a3a8d9bc83da0e0a96e7d51 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad.
Afdeling 2. - Opheffing van de bestaande sectorale verboden op de inzet van uitzendkrachten
```

### economic-growth-social-cohesion-act-2018-03-26 p-eb95eb4300233878edb21057 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. Artikel 23 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers wordt vervangen als volgt :
"Art. 23. Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen.".
Afdeling 3. - Wijziging referteperiode waarborg Sluitingsfonds
```

### economic-growth-social-cohesion-act-2018-03-26 p-9c1dd34612dd5edbcf79a246 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2018032601
Naar boven
Naar boven
```

### economic-growth-social-cohesion-act-2018-03-26 p-6b5533515547a569f75a1064 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2018011490
26 MAART 2018. - Wet betreffende de versterking van de economische groei en de sociale cohesie(NOTA : Raadpleging van vroegere versies vanaf 30-03-2018 en tekstbijwerking tot 10-11-2022)
Bron: Kanselarij van de Eerste Minister
Publicatie: 30 maart 2018
Nummer: 2018011490
bladzijde: 31620
Dossiernummer: 2018-03-26/01
Inwerkingtreding : 9 april 2018
Deze tekst heeft de volgende teksten gewijzigd:
1999012230 2012003119 1938092952 2017011012 2008003450 2003003146 2002012847 1965112350 2000012029 1936033102 1939113002 2005011238 1987022077 1987012597 1978070303 2006021363 1927030350 1969070305 2014003229
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### economic-growth-social-cohesion-act-2018-03-26 p-9e0a478e383b35ce0a15cdba (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### employment-contracts-act-1978 p-39beb5ef41a41f434b5ce2b0 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/5. [1 De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6, � 1, IX, 2�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-e61844f8077ddb2905fab5e4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/6. [1 Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat.
Wanneer de opzegging wordt gegeven aan de werknemer bedoeld in het eerste lid, geniet deze het voordeel van het bepaalde in artikel 41.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-08d8ea4057b8711c0d292ae6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/7. [1 � 1. Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te be�indigen.
Als de in het artikel 50 bedoelde schorsing ��n maand overschrijdt, heeft de werknemer hetzelfde recht.
� 2. Zowel de werknemer als de werkgever kunnen de overeenkomst opzeggen tijdens de schorsing van de uitvoering van de overeenkomst bij toepassing van artikel 50, 51 of 77/4.
Bij opzegging door de werknemer gegeven v��r of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
Bij opzegging door de werkgever gegeven v��r of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens de schorsing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 8, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-b491d1a09e7b1a08d4fc1536 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/8. [1 In geval van arbeidsongeschiktheid die het gevolg is van een ziekte die of een ongeval dat zich voordoet na de kennisgeving door de werkgever van een ontslag door middel van een opzeggingstermijn, geeft de verbreking van de arbeidsovereenkomst door de werkgever tijdens deze periode van arbeidsongeschiktheid aanleiding tot de betaling van een vergoeding die overeenstemt met de nog te lopen opzeggingstermijn. Voor de berekening van deze vergoeding, wordt de periode gedekt door het gewaarborgd loon dat op basis van deze wet werd betaald in het begin van deze arbeidsongeschiktheid, afgetrokken van de nog te lopen opzeggingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 9, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8dc2df2af5f63adea9f49d6b (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/9. [1 Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding be�indigen, indien de periode van opzegging bedoeld in artikel 40, � 2, eerste lid is verstreken.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-856f01a076de808c8f0e307c (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/10. [1 Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding. Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### construction-works-act-1960 p-975d7e2cb4a7c33ccbc7c28b (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 7.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 15°, 004; Inwerkingtreding : 01-07-2011>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### labour-act-2026-05-18 p-f8b8c21d2b3ecefc6036adf2 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 10. In artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "op het loon" opgeheven;
2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord "déduites" vervangen door het woord "retenues";
3° in paragraaf 5 worden de woorden "binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan" vervangen door de woorden "voor 1 juni 2026".
Afdeling 4. - Nachtarbeid
Onderafdeling 1. - Wijzigingen van de Arbeidswet van 16 maart 1971
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-1fbc7e78e4b43d985f8c49e7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 22. In artikel 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, laatstelijk gewijzigd bij de wet van 15 januari 2018, wordt de bepaling onder 2° opgeheven.
Onderafdeling 7. - Evaluatie
```

### labour-act-2026-05-18 p-ee2ac9d30f1dd5f007cf45eb (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 23. De bepalingen van deze afdeling maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door de Centrale Raad voor het Bedrijfsleven voor 30 juni 2027.
Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn
```

### labour-act-2026-05-18 p-a0babd7ba82737b2e2054fbc (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 24. In artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en gewijzigd bij de wet van 26 maart 2018, wordt een paragraaf 1/1 ingevoegd, luidende:
" § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.".
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### itc-royal-decree-art-63-19-income-2026 p-af2abed6f4c83e0e998ef3cb (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
​Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)
In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2007060351
Naar boven
Naar boven
```

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2007003204
3 JUNI 2007. - Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992. (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10).
Bron: Financiën
Publicatie: 19 juni 2007
Nummer: 2007003204
bladzijde: 33485
Dossiernummer: 2007-06-03/51
Inwerkingtreding : 29 juni 2007
```

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-7a00610c43514f7df964ca2c (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 6. In artikel 637 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 1 september 1995 en gewijzigd bij de koninklijke besluiten van 20 juli 2000 en 1 september 2006, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1 worden de woorden "de twee bestuurders bedoeld in artikel 3, § 1, 8°, van het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging" vervangen door de woorden "de leiders bedoeld in artikel 25, van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders";
2° in paragraaf 3 worden de woorden "in artikel 68, § 1, van voormeld koninklijk besluit van 4 maart 1991 en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 8 maart 1994 op de boekhouding en de jaarrekening van bepaalde instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming" vervangen door de woorden "in B van onderafdeling I, Afdeling II, Hoofdstuk 3, Titel I, Boek I, deel II van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders, in de afdelingen IV en V, van hoofdstuk II, van titel II van het koninklijk besluit van 12 november 2012 met betrekking tot bepaalde openbare instellingen voor collectieve belegging en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 10 november 2006 op de boekhouding, de jaarrekening en de periodieke verslagen van bepaalde openbare instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-16ff33c3d635299451d6792a (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden "artikel 154bis, derde lid," vervangen door de woorden "artikel 154bis, vijfde lid,".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-e8423a37abc00e5bb73bf12d (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 8. In artikel 65 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 20 mei 1997, worden de woorden "of meewerkende echtgenoot" ingevoegd tussen de woorden "bezoldigen van bedrijfsleiders" en de woorden "behalen en die voorafbetalingen".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-ae536d830197768ff8f54646 (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2017052210
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-242ce678ca2c1965df7c018d (cited by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2017030371
22 MEI 2017. - Koninklijk besluit houdende diverse bepalingen tot wijziging van het KB/WIB 92
Bron: Financiën
Publicatie: 6 juni 2017
Nummer: 2017030371
bladzijde: 62026
Dossiernummer: 2017-05-22/10
Inwerkingtreding : 16 juni 2017
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-55c2505d86bcd254aec52d48 (context by lk-35e63822-750a-4e53-ae39-93cc11489579, lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-1971 p-8dd885806e7bf645e3bb084c (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 38ter. <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> § 1. De werknemers (...) hebben in elk tijdvak van vierentwintig uur tussen de beëindiging en de hervatting van de arbeid recht op ten minste elf opeenvolgende uren rust. <W 1998-12-04/31, art. 8, 1°, 019; Inwerkingtreding : 27-12-1998>
§ 2. Van het in § 1 bepaalde recht kan worden afgeweken :
1° in de gevallen bedoeld bij artikel 26;
2° voor werkzaamheden die gekenmerkt worden door opgesplitste werkperiodes;
3° in geval van continu-arbeid of van arbeid in opeenvolgende ploegen en uitsluitend in het geval van wisseling van ploegen; het is evenwel verboden om een werknemer in twee opeenvolgende ploegen tewerk te stellen;
4° in de gevallen bedoeld bij een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
(§ 3. De duur van de rusttijd toegekend krachtens § 1 komt bovenop de zondagsrust bedoeld in artikel 11 of bovenop de inhaalrust bedoeld in artikel 16 zodanig dat de werknemer geniet van een werkonderbreking van vijfendertig opeenvolgende uren.
Er kan worden afgeweken van hetgeen bepaald is door het eerste lid, in de gevallen bedoeld in § 2.
In afwijking van het eerste lid kunnen de werknemers tewerkgesteld aan werken van vervoer, hetzij een werkonderbreking overeenkomstig het eerste lid, hetzij een werkonderbreking van zeventig opeenvolgende uren gedurende een periode van twee weken genieten. Deze periode van twee weken kan bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst worden verlengd, op voorwaarde dat de werkonderbreking in dezelfde verhouding wordt verlengd.) <W 1998-12-04/31, art. 8, 2°, 019; Inwerkingtreding : 27-12-1998>
Afdeling 7. - (Pauzes). <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### flexi-job-act-2015-11-16 p-38a6af6c8693b61a41b3aedb (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten.
```

### flexi-job-act-2015-11-16 p-aed1b12aafaf41b8b5c4a8df (cited by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 11.In geval van een variabel werkrooster, zijn [1 ...]1 onderafdeling 2 van afdeling 2 van hoofdstuk 4 van titel II van de programmawet van 22 december 1989 en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing.
----------
(1)<W 2022-10-07/09, art. 29, 010; Inwerkingtreding : 10-11-2022>
Onderafdeling 3. - Gemeenschappelijke bepalingen
```

### flexi-job-act-2015-11-16 p-4ae4f9f693d3bea39d1ed126 (context by lk-47edbfc0-1d51-4b51-b3fe-927e7eb56f46)

```text
Art. 12. De werkgever houdt de raamovereenkomst en de flexi-jobarbeidsovereenkomst bij op de plaats van de tewerkstelling van de flexi-jobwerknemer.
Afdeling 3/1. [1 - Overleg over de toepassing van de flexi-jobs]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 185, 014; Inwerkingtreding : 01-01-2024>
```

### nar-cao-108-temporary-work-coordinated p-a4066e06c352bcce4773202e (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de
nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden bewezen
door de gebruiker.
[§ 3. De nood aan flexibiliteit wordt door de gebruiker bewezen voor zover en in de mate dat het werkvolume
bij de gebruiker afhankelijk is van externe factoren of het werkvolume sterk fluctueert of gekoppeld is
aan de aard van de opdracht.]1
Commentaar
Het begrip "gewone inactiviteitsdag", bedoeld in § 1, zoals het al is opgenomen in artikel 6 van de wet van 4
januari 1974 betreffende de feestdagen, heeft volgens het arrest van het Hof van Cassatie van 22 september 1980
betrekking op de inactiviteitsdagen die eigen zijn aan de arbeidsregeling die van toepassing is in de onderneming
of in een van de afdelingen van de onderneming, en niet op de gewone inactiviteitsdagen die eigen zijn aan de
arbeidsregeling die voor elke werknemer individueel geldt.
Afdeling II - Informatieverstrekking, raadpleging en betwistingen
Onderafdeling I - Gebruiker met een ondernemingsraad of een vakbondsafvaardiging
[Artikel 34
```

### nar-cao-108-temporary-work-coordinated p-37146261ce389e1db803172b (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 1. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt elk
semester door de gebruiker geïnformeerd over het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid.
1
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 1).
cao 108/17. 24.07.2018
In dit kader wordt één keer bij het begin van elk semester volgende informatie van het afgelopen semester
ter beschikking gesteld van de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vak-
bondsafvaardiging, ongeacht de concrete datum van het sociaal overleg:
1° Gedetailleerde informatie over het gebruik van opeenvolgende dagcontracten:
- Het aantal opeenvolgende dagcontracten in voorgaand semester
- Het aantal uitzendkrachten dat in voorgaand semester met een opeenvolgend dagcontract werd te-
werkgesteld.
2° Het door de gebruiker volgens artikel 33 aan te leveren bewijs voor de nood aan flexibiliteit om ge-
bruik te maken van opeenvolgende dagcontracten, wordt statistisch onderbouwd en kan aangevuld
worden met elementen die aantonen dat de gebruiker alternatieven heeft onderzocht voor het gebruik
van opeenvolgende dagcontracten.
3° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers van de ondernemingsraad, of bij ont-
stentenis, de vakbondsafvaardiging, worden deze geïnformeerd over het aantal uitzendkrachten per
schijf van opeenvolgende dagcontracten.
```

### nar-cao-108-temporary-work-coordinated p-75f5345b229089a1227b6c91 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt
jaarlijks geraadpleegd over het gebruik van opeenvolgende dagcontracten voor uitzendarbeid en de moti-
vatie om blijvend gebruik te maken van opeenvolgende dagcontracten. Deze informatie- en raadplegings-
verplichting moet samenvallen met één van de twee semestriële informatieverstrekkingen zoals voorzien
in § 1.
Commentaar
Het aantal opeenvolgende dagcontracten moet proportioneel zijn ten opzichte van de aangetoonde nood aan
flexibiliteit.
Het aantal uitzendkrachten per schijf van opeenvolgende dagcontracten wordt collectief en niet-nominatief mee-
gedeeld. Het indicatief modelformulier dat als bijlage bij deze overeenkomst is gevoegd, kan hiervoor gebruikt
worden. Indien gebruik wordt gemaakt van een bedrijfseigen systeem van informatieverstrekking moeten min-
stens de in het modelformulier opgenomen rubrieken worden weergegeven.
De informatie- en raadplegingsverplichting opgenomen in § 1 en § 2 heeft de bedoeling om het oneigenlijk ge-
bruik van opeenvolgende dagcontracten te bestrijden."]2
```

### nar-cao-108-temporary-work-coordinated p-ac0de99c0d447c7a3e1a998e (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 35
```

### nar-cao-108-3-temporary-agency-work-2022 p-79cfe269e8e0775b093810f1 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
- De organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en
Middelgrote Ondernemingen
- De Boerenbond
- “La Fédération wallonne de l’Agriculture”
- De Unie van socialprofitondernemingen
- Het Algemeen Christelijk Vakverbond van België
- Het Algemeen Belgisch Vakverbond
- De Algemene Centrale der Liberale Vakbonden van België
op 29 november 2022 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereen-
komst gesloten.
```

### nar-cao-108-3-temporary-agency-work-2022 p-67701f441734aac36ce69e8a (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 1
In artikel 34 van de collectieve arbeidsovereenkomst nr. 108 van 16
juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid, wordt paragraaf 1, 2°, als volgt
vervangen:
"2° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers
die zitting hebben in de ondernemingsraad en, bij ontstentenis van een ondernemingsraad, de
vakbondsafvaardiging, wordt het bewijs voor de nood aan flexibiliteit, dat de gebruiker krach-
tens artikel 33 moet aanleveren om gebruik te maken van opeenvolgende dagcontracten voor
uitzendarbeid, statistisch onderbouwd en kan dit aangevuld worden met elementen die aanto-
nen dat de gebruiker alternatieven heeft onderzocht voor het gebruik van opeenvolgende dag-
contracten voor uitzendarbeid."
cao nr. 108/3
-3-
```

### nar-cao-108-3-temporary-agency-work-2022 p-eb1a2c6b090bff4f7867db71 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 2
Deze collectieve arbeidsovereenkomst wordt voor onbepaalde
tijd gesloten.
Ze treedt in werking op 1 januari 2023.
Ze heeft dezelfde geldigheidsduur en kan volgens dezelfde ter-
mijnen en nadere regels worden herzien of opgezegd als de collectieve arbeidsovereenkomst
die ze wijzigt. Zij kan op verzoek van de meest gerede ondertekenende partij geheel of ge-
deeltelijk worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes
maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een ge-
wone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en
amendementsvoorstellen indienen. De andere organisaties verbinden er zich toe deze binnen
een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Overeenkomstig artikel 14 van de wet van 5 december 1968 be-
treffende de collectieve arbeidsovereenkomsten en de paritaire comités, wat de ondertekening
van deze collectieve arbeidsovereenkomst betreft, worden de handtekeningen van de perso-
nen die ze sluiten in naam van de werknemersorganisaties enerzijds en in naam van de werk-
geversorganisaties anderzijds, vervangen door de notulen van de vergadering die zijn goed-
gekeurd door de leden en ondertekend door de voorzitter en de secretaris.
Gedaan te Brussel op, negenentwintig november tweeduizend
tweeëntwintig.
```

### nar-cao-108-temporary-work-coordinated p-37ff7e0d2f78e84c01648b46 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 2. Wanneer wordt geconstateerd dat eventueel oneigenlijk gebruik wordt gemaakt van opeenvolgende dag-
contracten voor uitzendarbeid, wordt het geschil voorgelegd aan het paritair comité.
```

### nar-cao-108-temporary-work-coordinated p-1cd564fa59dba156d3fc16d6 (cited by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
§ 3. Bij de rechtbanken kan maar beroep worden ingesteld indien de in § 1 en § 2 bepaalde procedure niet tot
een compromis heeft geleid.
2
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 2).
cao 108/18. 24.07.2018
Onderafdeling II - Gebruiker zonder ondernemingsraad of vakbondsafvaardiging
```

### nar-cao-108-temporary-work-coordinated p-a912797047f318a627127ef5 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Artikel 36
[§ 1. Dezelfde informatie zoals bepaald in artikel 34 van deze overeenkomst wordt voor elke betrokken ge-
bruiker en volgens dezelfde periodiciteit door het Fonds voor bestaanszekerheid voor de uitzendkrachten
ter beschikking gesteld van de representatieve werknemersorganisaties. Daartoe bezorgt elk uitzendkan-
toor de nodige gegevens aan het Fonds voor bestaanszekerheid voor de uitzendkrachten.]3
```

### nar-cao-108-3-temporary-agency-work-2022 p-b2cbd58fddd6413611ff0ea4 (context by lk-60643af3-448d-40f1-9551-22d7e9b1e0fe)

```text
Voor goedkeuring Voor goedkeuring
J.-P. Delcroix R. Delarue
Secretaris Voorzitter
Voor het Verbond van Belgische Ondernemingen
C. VERMEERSCH
cao nr. 108/3
-4-
Voor de Unie van Zelfstandige Ondernemers en “l’Union des Classes moyennes”, organisaties
voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Onder-
nemingen
M. DEWEVRE
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
C. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. DE GOLS
Voor het Algemeen Christelijk Vakverbond van België
M. VERJANS
Voor het Algemeen Belgisch Vakverbond
M. ULENS
Voor de Algemene Centrale der Liberale Vakbonden van België
```

### fps-employment-posting-sheet-pc124-fr p-9f7d8f191112eff5ba181e25 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 54. Avec l'accord de l'ouvrier et moyennant l'autorisation de la Commission paritaire de la
construction, il peut être dérogé au repos obligatoire du samedi pour l'ouvrier au service de la clientèle
ce jour dans les entreprises de négoce de matériaux de construction
L'ouvrier occupé le samedi a droit à un repos compensatoire d'une durée équivalente aux heures
prestées le samedi.
4.4.8 Elargissement des limites de début et de fin de la journée de travail
```

### fps-employment-posting-sheet-pc124-fr p-5be6f579d881e0acb628296a (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de
construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article
1er, sont fixées à 6 heures et à 19 heures.
```

### fps-employment-posting-sheet-pc124-fr p-b32f6e9e59dd2a628dce8751 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
§ 2. Par dérogation au § 1er, les limites de début et de fin de la journée de travail dans les entreprises
du négoce des matériaux de construction, sont fixées, pendant la période allant du 1er avril au 31
octobre inclus, à 5 heures et 19 heures 30 pour les ouvriers préposés à la livraison des matériaux de
construction. Ce régime ne peut cependant être appliqué que si l'employeur en a introduit la demande
auprès de la Commission paritaire124.
4.4.9 Dispositions finales
```

### programme-act-2006-12-27 p-caf4d4a6eeb52bebc51dfd50 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 145.31. Een belastingvermindering wordt verleend voor de uitgaven die tijdens het belastbare tijdperk werkelijk zijn betaald voor de beveiliging van een woning tegen inbraak of brand waarvan de belastingplichtige eigenaar, bezitter, erfpachter, opstalhouder, vruchtgebruiker of huurder is.
De belastingvermindering is niet van toepassing op uitgaven die :
a) genomen zijn als werkelijke beroepskosten;
b) recht geven op de in artikel 69 bedoelde investeringsaftrek;
c) in aanmerking komen voor de toepassing van de artikelen 104, 8�, 145/24, 145/25 of 145/30.
De belastingvermindering is gelijk aan 50 pct. van de in het eerste lid bedoelde uitgaven.
Het totaal van de belastingvermindering mag per belastbaar tijdperk niet meer dan 130 EUR per woning bedragen.
Wanneer een gemeenschappelijke aanslag wordt gevestigd, wordt de belastingvermindering voor de uitgaven met betrekking tot de in het eerste lid bedoelde woning evenredig omgedeeld in functie van :
- het aandeel van elk der echtgenoten in het kadastraal inkomen van die woning, voor de echtgenoten die eigenaar, bezitter, erfpachter, opstalhouder of vruchtgebruiker zijn;
- het belastbaar inkomen van elk der echtgenoten ten opzichte van de som van de belastbare inkomsten van de beide echtgenoten, voor echtgenoten die huurder zijn.
De Koning bepaalt de voorwaarden waaraan de werken met betrekking tot de uitgaven bedoeld in het eerste lid moeten voldoen.
Hij zal bij de wetgevende kamers, onmiddellijk indien ze in zitting zijn, zoniet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten.
De Koning bepaalt tevens de toepassingsmodaliteiten van de vermindering. "
```

### programme-act-2006-12-27 p-0df49b78a6cb1871f3009edd (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 16. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het tweede en derde lid, een nieuw lid ingevoegd, luidende :
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage tot maximaal 66,81 pct. verhogen. "
```

### programme-act-2006-12-27 p-2a38b990d780981e521ab4a1 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 17. Artikel 494, � 6, van hetzelfde Wetboek, ingevoegd bij de wet van 8 april 2003, wordt vervangen als volgt :
" � 6. In afwijking van � 5 hebben, voor de toepassing van dit Wetboek, met uitzondering van de bepalingen van titel VI, hoofdstuk I, afdeling II, de uit een herschatting voortspruitende verhoging van de kadastrale inkomens slechts uitwerking :
- vanaf de eerste dag van het zesde jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen betreft die volledig zijn gelegen in een zone voor positief grootstedelijk beleid in de zin van artikel 145.25;
- vanaf de eerste dag van het negende jaar dat volgt op het feit waarvan de aangifte bij artikel 473 is voorgeschreven, wat de onroerende goederen bedoeld in artikel 145.30.
Het eerste lid is slechts van toepassing op de herschattingen bedoeld in � 1, 2� en 3�.
Aan de periodes van 6 en 9 jaar komt een einde bij de eerstvolgende algemene perequatie. "
```

### programme-act-2006-12-27 p-58162a7a82afb4bd40b67b7e (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 18. De artikelen 12 en 13 zijn van toepassing op de uitgaven gedaan vanaf 1 januari 2007 tot 31 december van het jaar voorafgaand aan het jaar in hetwelk de Europese Commissie de verplichting invoert dat alle voertuigen standaard moeten worden uitgerust met een roetfilter.
De artikelen 11, 14 en 15 zijn van toepassing vanaf aanslagjaar 2008.
```

### programme-act-2006-12-27 p-9912590ecdf3cdf7e7c6c9c8 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 16 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-4e84af92c8e933a18cd81fc3 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 17 treedt in werking op 1 januari 2007.
Afdeling 2. - Vennootschapsbelasting.
```

### programme-act-2006-12-27 p-9d1620120a39b1354ce7c13f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 28. In artikel 67 van het Wetboek van de inkomstenbelastingen 1992, gewijzigd bij de wet van 27 oktober 1997 en bij de koninklijke besluiten van 20 juli 2000 en 13 juli 2001, worden de volgende wijzigingen aangebracht :
1� de � 1, 1�, en � 3 worden opgeheven;
2� � 5 wordt vervangen als volgt :
" � 5. De Koning regelt de wijze van uitvoering van dit artikel. ";
3� in � 6 worden de woorden " de in de �� 1 tot 3 vermelde bedragen " vervangen door de woorden " de in �� 1 en 2 vermelde bedragen ".
```

### programme-act-2006-12-27 p-52dce2271fd71f484fe6887e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 29. In artikel (275.1) van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, wordt tussen het derde en vierde lid een nieuw lid ingevoegd, luidende : <Erratum, zie B.St. 24-01-2007, p. 3067>
" De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage tot maximaal 32,19 pct. verhogen. "
```

### programme-act-2006-12-27 p-768a0016687e84f1f369a677 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 30. In artikel (275.3) van hetzelfde Wetboek, ingevoegd en gewijzigd bij de wet van 23 december 2005, worden de volgende wijzigingen aangebracht : <Erratum, zie B.St. 24-01-2007, p. 3067>
1� in de huidige tekst die � 1 wordt, wordt het derde lid, 3�, vervangen als volgt :
" 3� met dien verstande dat het percentage van 50 pct. wordt verminderd tot 25 pct., aan ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in � 2 bedoeld diploma hebben. ";
2� � 1 wordt aangevuld als volgt :
" Eenzelfde bezoldiging of eenzelfde deel ervan kan slechts in aanmerking komen voor ��n van de in deze paragraaf bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing. ";
3� het artikel wordt aangevuld met een � 2, luidende :
" � 2. De in � 1, derde lid, 3�, bedoelde diploma's zijn :
1� ofwel, een diploma van doctor in de toegepaste wetenschappen, in de exacte wetenschappen, in de geneeskunde, in de diergeneeskunde of in de farmaceutische wetenschappen, of van burgerlijk ingenieur;
2� ofwel, een diploma van master of een gelijkwaardig diploma in de studiegebieden of combinaties van studiegebieden van :
a) voor de Vlaamse gemeenschap
- wetenschappen;
- toegepaste wetenschappen;
- toegepaste biologische wetenschappen;
- geneeskunde;
- diergeneeskunde;
- farmaceutische wetenschappen;
- biomedische wetenschappen;
- industri�le wetenschappen, technologie en nautische wetenschappen;
- biotechniek;
- architectuur;
```

### programme-act-2006-12-27 p-23ccee812a94e833752b33fc (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 32. De artikelen 28 en 31 zijn van toepassing vanaf aanslagjaar 2008.
Elke wijziging die vanaf 17 oktober 2006 aan de afsluitingsdatum van de jaarrekening wordt aangebracht, is zonder uitwerking op de toepassing van de in het eerste lid vermelde bepalingen.
```

### programme-act-2006-12-27 p-cb58e1ec79060b9f94d07978 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 33. Artikel 29 is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### programme-act-2006-12-27 p-d8d3c239079c87437b07109d (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 34. Artikel 30 is van toepassing op de bezoldigingen die vanaf 1 januari 2007 worden betaald of toegekend.
Afdeling 4. - Diverse bepalingen.
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2006122730
Naar boven
Naar boven
```

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2006021362
27 DECEMBER 2006. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 28-12-2006 en tekstbijwerking tot 04-06-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 28 december 2006
Nummer: 2006021362
bladzijde: 75178
Dossiernummer: 2006-12-27/30
Inwerkingtreding : 7 januari 2007
Opheffing : 1 april 2007 (ART. 206)
Erratum :Publicatie van 24 januari 2007, nummer 2007200103, bladzijde 3067 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2004003022 2005003682 2006003099 2006003339 2003012228 2006022887 2003003368 1991071751 2006014273 1968080501 2005021090 1971063001 1947062660 2006202314 2005021182 1993009167 1923053150 2006022703 2000003794 2003021248 2006022732 1939121901 1991022051 1978080401 2006202312 1978102310 2002012455 1967102410 2005021099 1997003241 1996022170 2000022082 1970060309 1971041001 2003003367 2003022481 2005021175 1970072012 1865050550 1936033102 1939113002 1984021127 1965041207 2006009449 1981001048 1991003014 1997022063 2001022201 1927030201 1944122850 1967101056 1969062710 2001012803 1998021488 1994021117 1984022160 1997022010 1967111030 2002021488 1969070305 2004021170 2003012302 1991021064
49 gearchiveerde versies
111 uitvoeringbesluiten
```

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### crb-advice-2009-251-overtime p-ab668bfa5e54c8386748a9f4 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
worpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 voor de toe-
passing van de structurele vermindering van de RSZ-werkgeversbijdragen;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking
stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten
worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij
overwerk presteren.
De niet te storten bedrijfsvoorheffing bedraagt een percentage van het bruto bedrag van de
bezoldigingen dat als berekeningsgrondslag heeft gediend voor de overwerktoeslag voor de
uren die als overuren gepresteerd werden (sociaal bruto). De berekeningsgrondslag voor de
overwerktoeslag omvat alle overuren, d.w.z. ook de uren die niet uitbetaald worden, maar wor-
den omgezet in inhaalrust.
Dat percentage bedraagt thans3 :
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van
toepassing is (bouwsector);
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 %.
van toepassing is.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 65 uren die hij als over-
werk presteert.
3 Oorspronkelijk bedroeg het percentage 24,75 %. De programmawet van 27 december 2007 liet de Koning toe om vanaf
1 april 2007 het voordeel te verhogen voor de werknemer tot maximaal 66,81 % en voor de werkgever tot maximaal
```

### crb-advice-2009-251-overtime p-84b6fe4fcaec6a6881cf7a8e (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
32,19 %. Dit koninklijk besluit werd evenwel nooit genomen. De artikelen 25 en 26 van de wet van 17 mei 2007 hou-
dende de uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 past de artikelen 154bis, derde lid
en 275/1 van de WIB 1992 zoals gewijzigd door de programmawet aan en machtigt de Koning om vanaf 1 april 2007
het percentage voor de vrijstelling van de doorstortingsverplichting in hoofde van de werkgever te verhogen tot 32,19
% voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is en 41,25 % voor een
gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is en het percentage van de
belastingvermindering in hoofde van de werknemer te verhogen tot 66,81 % voor een gepresteerd uur waarop een
wettelijke overwerktoeslag van 20 % van toepassing is en 57,75 % voor een gepresteerd uur waarop een wettelijke
overwerktoeslag van 50 of 100 % van toepassing is. De Koning heeft van deze mogelijkheid effectief gebruik gemaakt
bij koninklijk besluit van 3 juni 2007 tot uitvoering van de artikelen 154bis, derde lid en 275/1 van de WIB 1992 waarbij
voormelde percentages werden ingeschreven in de artikelen 63/19 en 95/1 van het koninklijk besluit ter uitvoering van
de WIB 1992.
Advies nr. 1.671
- 12 - CRB 2009-251 DEF
CCR 10
Om de bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werk-
gever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de
werknemers voor wie de vrijstelling wordt gevraagd, overwerk hebben gepresteerd tijdens de
periode waarop die aangifte betrekking heeft.
De schuldenaar van de bedrijfsvoorheffing moet een nominatieve lijst ter beschikking van de
```

### crb-advice-2009-251-overtime p-a590e1cac968a37981deba01 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
administratie houden met daarin, voor elke werknemer, de volledige identiteit, het aantal uren
overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode van het jaar gedu-
rende dewelke die werknemer overwerk heeft gepresteerd.
De werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op de door de
werknemer gepresteerd overwerk moeten twee aangiften in de bedrijfsvoorheffing indienen:
Een eerste aangifte die betrekking heeft op de aan al de werknemers betaalde of toegekende
bezoldigingen. Deze aangifte moet volgende vermeldingen bevatten:
- in het vak “belastbare inkomsten”: het bruto belastbaar inkomen;
- in het vak “verschuldigde bedrijfsvoorheffing”: de uiteindelijk verschuldigde bedrijfsvoorhef-
fing.
Een tweede aangifte heeft uitsluitend betrekking op bezoldigingen van werknemers waarvoor
vrijstelling van storting van de bedrijfsvoorheffing gevraagd wordt. Deze aangifte moet volgen-
de specifieke vermeldingen bevatten:
- in het vak “aard van de inkomsten”: een code 08 voor overuren van toepassing tot en met 31
maart 2007 en voor overuren van toepassing vanaf 1 april 2007 een code 44 als de vermin-
dering 41,25% bedraagt en een code 45 als de vermindering 32,19 % bedraagt;
- in het vak “belastbare inkomsten”: de berekeningsgrondslag die heeft gediend voor de bere-
kening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode. Hier
mogen enkel de eerste 65 uren overwerk van iedere werknemer worden vermeld;
- in het vak “verschuldigde bedrijfsvoorheffing”: een negatief bedrag gelijk aan 24,75 %, 32,19
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2751, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 20 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### overtime-relief-royal-decree-2007-06-03 p-ae054213380b9ec6e21b711c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Tekst
```

### overtime-relief-royal-decree-2007-06-03 p-0c1bac979f2179df77bb909f (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 1. In hoofdstuk I van het KB/WIB 92 wordt een afdeling XXVduodecies ingevoegd die luidt als volgt :
" Afdeling XXVduodecies - Vermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag (Wetboek van de inkomstenbelastingen 1992, artikel 154bis )
```

### overtime-relief-royal-decree-2007-06-03 p-4e0078011b25912abfd88bcb (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 63. 19. In uitvoering van artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
```

### overtime-relief-royal-decree-2007-06-03 p-86031c5a47cc1d060c36754c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, inzonderheid op de artikelen :
- 154bis, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
- 275.1, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de programmawet (I) van 27 december 2006 en de wet van 17 mei 2007;
Gelet op het KB/WIB 92, inzonderheid op artikel 95.1, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijk besluit van 21 december 2006 en 12 maart 2007;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 17 april 2007;
Gelet op de akkoordbevinding van Onze Minister van Begroting van 20 april 2007;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende :
- dat de wet van 17 mei 2007 houdende uitvoering van het interprofessioneel akkoord voor de periode 2007-2008 bepaalt dat in het kader van de fiscale voordelen die worden verleend voor de uren die als overwerk worden gepresteerd, de Koning bij in Ministerraad overlegd besluit het percentage van de belastingvermindering voor de bezoldigingen van werknemers en het percentage van de vrijstelling inzake doorstorting van bedrijfsvoorheffing voor bepaalde werkgevers kan verhogen, rekening houdend met welbepaalde maxima in functie van de hoogte van de overwerktoeslag;
- dat in het interprofessioneel akkoord werd overeengekomen om deze percentages vast te stellen op de in de voormelde wet bepaalde maxima voor de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd;
- dat dit besluit louter het sluitstuk vormt op reglementair vlak van de omzetting in wettelijke bepalingen, zoals gewild door de wetgever, van wat werd overeengekomen in het interprofessioneel akkoord 2007-2008;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van Onze Vice-Eerste Minister en Minister van Financiën en op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### overtime-relief-royal-decree-2007-06-03 p-8b29dc49d17896e2b6988025 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Wijziging(en)
Wet van 24-07-2008 gepubliceerd op 07-08-2008
GEWIJZ. ART: BEKRACHTIGD
```

### overtime-relief-royal-decree-2007-06-03 p-982e29d9f8252501730e834b (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2007/06/03/2007003204/justel Link kopiëren
Beeld van de officiële publicatie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-aba1c70fe273a338891fde44 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Gelet op de akkoordbevinding van de Minister voor Begroting, gegeven op 23 januari 2017;
Gelet op het advies nr. 61.165/3 van de Raad van State, gegeven op 18 april 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973
Op de voordracht van de Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-9504e9a4b9f985a06ec1827c (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het besluit dat ter ondertekening aan Uwe Majesteit wordt voorgelegd, strekt ertoe :
- verwijzingen naar artikelen van het Wetboek van de Inkomstenbelastingen 1992 (WIB 92) aan te passen ingevolge recente wijzigingen;
- verwijzingen naar bepaalde recent gewijzigde financiële wetgeving aan te passen;
- een technische wijziging aan te brengen die noodzakelijk is ingevolge de aanpassing van de terminologie in het WIB 92 en in het KB/WIB 92, en die sindsdien niet is gedaan.
In die zin voegen de artikelen 3, 11 tot 14, 15 tot 17, 19 tot 22 en 25 tot 26 in het KB/WIB 92 nieuwe verwijzingen naar artikel 90 van het WIB 92 in. Sinds de wet van 26 december 2015 houdende maatregelen inzake versterking van jobcreatie en koopkracht (wet op "Tax Shift") in artikel 90 van het WIB 92 immers onderverdeeld in leden. Het paste dus om de verwijzingen naar dit bestaand artikel in het KB/WIB 92 te herzien.
Overeenkomstig dezelfde logica passen de artikelen 2, 4 en 7 respectievelijk de verwijzingen naar de artikelen 201, 1458 en 154bis van het WIB 92 aan.
De artikelen 5, 6, 18, 23 en 24 vervangen de verwijzingen naar de wet van 4 december 1990 op de financiële transacties en de financiële markten en de verwijzingen naar het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging door verwijzingen naar de nieuwe wetten van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders en van 3 augustus 2012 betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen.
Ingevolge de recente staatshervormingen heft artikel 1 de verwijzing naar het Instituut tot aanmoediging van het wetenschappelijk onderzoek in nijverheid en landbouw op en vervangt het door verwijzingen naar het Agentschap Innoveren en Ondernemen voor het Vlaamse Gewest en naar de Direction générale opérationnelle de l'Economie, de l'Emploi et de la Recherche (DGO6) voor het Waalse Gewest.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-80303f4e118cef660fda1e06 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 8 bevat enkel aanpassing van de terminologie ingevolge gelijkaardige aanpassingen in het WIB 92 en in het KB/WIB 92.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-0c4d5b2afda4dcdb2e719987 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 2
5. Het in artikel 2 van het ontwerp vermelde te vervangen zinsdeel in artikel 49bis van het KB/WIB 92 ("in artikel 69, § 2") komt niet voor in de eerste paragraaf van dat artikel (daarin komt het zinsdeel "van artikel 69, § 2" voor). Doch ook in die paragraaf zou de verwijzing naar artikel 69, § 2, dat is opgeheven, vervangen moeten worden door een verwijzing naar artikel 201, § 2.
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-3d62ced32e91da3e51776444 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Artikel 7
6. Artikel 7 van het ontwerp strekt ertoe om in artikel 6319 van het KB/WIB 92 het zinsdeel "artikel 154bis, derde lid" te vervangen door het zinsdeel "artikel 154bis, vierde lid". In het genoemde vierde lid komt echter geen delegatie aan de Koning voor. Er dient allicht naar het vijfde lid verwezen te worden.
De griffier,
A. Goossens
De voorzitter,
J. Baert
----------
(1) Wet van 3 augustus 2012 "betreffende de instellingen voor collectieve belegging die voldoen aan de voorwaarden van Richtlijn 2009/65/EG en de instellingen voor belegging in schuldvorderingen".
(2) Wet van 19 april 2014 "betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-92fc22681b94d62dee593507 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2017/05/22/2017030371/justel Link kopiëren
Beeld van de officiële publicatie
```

### programme-act-2021-12-27 p-637c682ae033f739bd1e6fb7 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 2. In artikel 2756 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de wet van 11 februari 2019, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "70 pct." vervangen door de woorden "75 pct.";
b) het eerste lid wordt aangevuld met de woorden ", op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.";
c) in het tweede lid worden de woorden "de helft van deze vrijstelling" vervangen door de woorden "55 pct. van deze vrijstelling";
d) tussen het derde en het vierde lid wordt een lid ingevoegd, luidende:
"De in het eerste en tweede lid bedoelde bezoldigingen komen enkel in aanmerking in de mate dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie deze bezoldigingen werden betaald of toegekend sportprestaties hebben geleverd voor de in het eerste lid bedoelde schuldenaar.";
e) het zesde lid wordt opgeheven.
```

### programme-act-2021-12-27 p-a0af64248d64cfa3dad0af99 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 3. Artikel 951, tweede lid, van het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij het koninklijk besluit van 20 december 2007, wordt opgeheven.
Onderafdeling 2. - Harmonisatie van het begrip "jonge sportbeoefenaar"
```

### programme-act-2021-12-27 p-175f4dd429b22af85842fd88 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 4. In artikel 171 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 24 december 2020, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder 1°, i), eerste streepje, worden de woorden "26 jaar" vervangen door de woorden "23 jaar";
2° in de bepaling onder 4°, j), worden de woorden "26 jaar" vervangen door de woorden "23 jaar".
Onderafdeling 3. - Beperking van de sportmakelaarsvergoedingen
```

### programme-act-2021-12-27 p-610517e4eca67fc1add67d90 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 11. In artikel 171, 3° bis, b), tweede streepje, van hetzelfde Wetboek, vervangen bij de wet van 24 december 2020, worden de woorden "zoals en voor zover het krachtens artikel 94, tweede en derde lid, van de programmawet van 27 december 2021 van kracht blijft," ingevoegd tussen de woorden "in artikel 27, § 3, van de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake Sociale Zekerheid," en de woorden "vóór het bereiken van de leeftijd van 61 jaar".
Onderafdeling 5. - Inwerkingtreding
```

### programme-act-2021-12-27 p-8be443140378026aa6df444b (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Art. 12.Deze afdeling is van toepassing vanaf 1 januari 2022.
De artikelen 2 en 3 zijn van toepassing op de bezoldigingen die vanaf 1 januari 2022 worden betaald of toegekend.
In afwijking van het eerste lid blijft voor de sportbeoefenaars die op [1 1 januari 2023]1 de leeftijd van 23 jaar hebben bereikt doch jonger zijn dan 26 jaar en die bezoldigingen ontvangen als bedoeld in artikel 30, 1°, WIB 92, artikel 171, 4°, j), WIB 92 van toepassing zoals het bestond vooraleer het door artikel 4 werd gewijzigd.
----------
(1)<W 2022-07-05/03, art. 52, 003; Inwerkingtreding : 01-01-2022>
Afdeling 2. - Regeling houdende invoering van een bijzonder belastingstelsel voor ingekomen belastingplichtigen en ingekomen onderzoekers
```

### programme-act-2021-12-27 p-3d7b85927e176037f2c721c8 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee; excerpt; retrieve the complete passage with source.passages)

```text
Art. 13. In titel II, hoofdstuk II, afdeling IV, onderafdeling I, onderdeel F, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 32/1 ingevoegd, luidende:
"Art. 32/1. § 1. In hoofde van ingekomen belastingplichtigen die in artikel 30, 1° of 2°, bedoelde bezoldigingen verkrijgen, wordt het ten laste nemen van bepaalde kosten door de werkgever of de vennootschap beschouwd als een terugbetaling van eigen kosten van de werkgever binnen de voorwaarden en binnen de grenzen voorzien in dit artikel.
Voor de toepassing van dit artikel wordt onder "eigen kosten van de werkgever" verstaan, in het geval van een werknemer, de eigen kosten van de werkgever en, in het geval van een bedrijfsleider, de eigen kosten van de vennootschap waarbinnen een mandaat of soortgelijke functies worden uitgeoefend.
Voor de toepassing van dit artikel wordt onder "bedrijfsleider" een natuurlijke persoon verstaan, die een mandaat of soortgelijke functies zoals bedoeld in artikel 32, eerste lid, 1°, uitoefent en belast is met het dagelijks bestuur van de onderneming of in de onderneming een functie of werkzaamheid als bedoeld in artikel 32, eerste lid, 2° uitoefent, uitgezonderd een natuurlijke persoon die een dergelijk mandaat, functie of werkzaamheid uitoefent in de eigen onderneming waarvan hij oprichter of medeoprichter is of waarin hij aandelen bezit die 30 pct. of meer van het kapitaal van die vennootschap vertegenwoordigen.
§ 2. Voor de toepassing van dit artikel wordt onder "ingekomen belastingplichtige", verstaan:
1° de werknemer of bedrijfsleider die rechtstreeks wordt aangeworven in het buitenland door een binnenlandse vennootschap, door een Belgische inrichting van een buitenlandse vennootschap of door een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, met het doel er een in België belastbare bezoldigde activiteit uit te oefenen;
2° de werknemer of bedrijfsleider die door een buitenlandse onderneming die deel uitmaakt van een multinationale groep ter beschikking wordt gesteld van één of meer binnenlandse vennootschappen, van één of meer Belgische inrichtingen van een buitenlandse vennootschap die tot dezelfde multinationale groep behoren, of van een in artikel 1:6, § 2, van het Wetboek van vennootschappen en verenigingen bedoelde vereniging met rechtspersoonlijkheid, teneinde een bezoldigde activiteit in België uit te oefenen.
Voor de toepassing van dit artikel wordt onder "multinationale groep", elke groep verstaan die twee of meer ondernemingen omvat die inwoner zijn van verschillende rechtsgebieden, of die een onderneming omvat die inwoner is van het ene rechtsgebied en in een ander rechtsgebied aan belasting onderworpen is ter zake van de werkzaamheden die met behulp van een Belgische of buitenlandse inrichting worden uitgeoefend.
§ 3. De volgende voorwaarden moeten bovendien cumulatief worden vervuld in hoofde van de in paragraaf 2 bedoelde belastingplichtige:
1° in de loop van de 60 maanden voorafgaand aan de indiensttreding in België, geen rijksinwoner zijn geweest, noch gewoond hebben binnen een afstand van 150 kilometer van de grens, noch onderworpen zijn geweest aan de belasting van niet-inwoners voor beroepsinkomsten in België;
2° van de in paragraaf 2, eerste lid, 1° of 2°, bedoelde werkgever of vennootschap, een bezoldiging ontvangen voor de in België geleverde prestaties die meer bedraagt dan 75 000 euro per kalenderjaar;
3° het akkoord verkrijgen van de administratie in het kader van de bij paragraaf 8 bepaalde procedure.
De in het eerste lid, 2°, bedoelde bezoldiging omvat de brutobezoldiging, vóór aftrek van sociale zekerheidsbijdragen, met uitsluiting van de opzeggingsvergoedingen, de vergoedingen tot herstel van een tijdelijke derving van bezoldigingen en de bij toepassing van artikel 38 vrijgestelde bezoldigingen en met uitsluiting van de terugbetalingen van de in paragraaf 5 bedoelde terugkerende uitgaven.
Voor het jaar van aankomst in België, alsook voor het jaar van vertrek uit België of het jaar waarin dit stelsel overeenkomstig paragraaf 7 een einde neemt, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen dat de arbeidsverhouding in België dat jaar heeft bestaan en aan de voorwaarden van dit artikel is voldaan.
In het geval dat de ingekomen belastingplichtige zijn werkzaamheid moet onderbreken en zijn bezoldiging niet wordt doorbetaald, wordt het in het eerste lid, 2°, bedoelde bedrag pro rata berekend op basis van het aantal dagen waarop de ingekomen belastingplichtige zijn beroepswerkzaamheid wel kon uitoefenen.
Onverminderd de toepassing van paragraaf 4, wordt het voldoen aan de in het eerste lid, 2°, bedoelde voorwaarde beoordeeld op het moment van de indiening van de in paragraaf 8 bedoelde aanvraag.
De Koning kan het in het eerste lid, 2°, vermelde bedrag om de drie jaar en voor het eerst voor het inkomstenjaar 2024 aanpassen aan de stijging van de afgevlakte gezondheidsindex bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen. Hiertoe wordt het in het eerste lid, 2°, vermelde bedrag vermenigvuldigd met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarvoor het nieuwe bedrag voor het eerst van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2020 (107,85). Het aldus bekomen bedrag wordt afgerond tot het hogere of lagere honderdtal naargelang het cijfer van de tientallen al dan niet 5 bereikt.
Ten laatste op 31 januari van elk kalenderjaar deelt de werkgever of de vennootschap een nominatieve lijst van de werknemers en bedrijfsleiders, die in de loop van het voorafgaande jaar dit stelsel genoten, mee aan de administratie die belast is met de ves
[... 765 more characters]
```

### programme-act-2021-12-27 p-f5980bc9c551900a32d95106 (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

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
Dossiernummer : 2021122701
Naar boven
Naar boven
```

### programme-act-2021-12-27 p-9d03b8c85f28540622e675c7 (cited by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Titel
2021043625
27 DECEMBER 2021. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 31-12-2021 en tekstbijwerking tot 26-01-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 december 2021
Nummer: 2021043625
bladzijde: 126438
Dossiernummer: 2021-12-27/01
Inwerkingtreding :
1 oktober 2021 (Art.106) (Art.106-Art.108) (Art.109) (Art.111-Art.112) (Art.113) (Art.113-Art.115)
31 december 2021 (Art.151) (Art.151-Art.153) (Art.152) (Art.24) (Art.26-Art.28) (Art.32) (Art.37) (Art.56-Art.63) (Art.62)
1 januari 2022 (Art.118-Art.120) (Art.121) (Art.121-Art.123) (Art.122) (Art.124) (Art.124-Art.130) (Art.125) (Art.126) (Art.127) (Art.128) (Art.129) (Art.13-Art.16) (Art.131) (Art.131-Art.138) (Art.132) (Art.134) (Art.135) (Art.136) (Art.139-Art.148) (Art.149) (Art.154) (Art.154-Art.155) (Art.2-Art.12) (Art.20-Art.22) (Art.34-Art.35) (Art.36) (Art.38) (Art.38-Art.43) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.45-Art.47) (Art.48-Art.51) (Art.52-Art.55) (Art.64) (Art.64-Art.66) (Art.65) (Art.72) (Art.72-Art.73) (Art.74-Art.79) (Art.75) (Art.80) (Art.80-Art.94) (Art.81) (Art.82) (Art.83) (Art.84) (Art.85) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.95) (Art.95-Art.96) (Art.98-Art.102)
10 januari 2022 (Art.104) (Art.105) (Art.116) (Art.117) (Art.67) (Art.68) (Art.69) (Art.70) (Art.71) (Art.97)
1 juli 2022 (Art.110)
onbepaald (Art.29-Art.31)
Erratum :Publicatie van 24 januari 2022, nummer 2022200302, bladzijde 3008, Rechtzetting beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1969110710 1977030302 2020043771 2021040211 2020044510 2020020937 1967102410 1971041001 2003022481 2021033910 2006021362 2000022052 1969062710 1984022160 1997022010 1965041214 1967111030 1999011160 2002021488 1969070305 2004021170 1967072702
12 gearchiveerde versies
17 uitvoeringbesluiten
```

### programme-act-2021-12-27 p-79f7c1877baa52218983276c (context by lk-61fd2755-c590-4499-aa69-d5eb053452ee)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### construction-works-act-1960 p-676237caa4f6d0aa10833fab (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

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
Dossiernummer : 1960040601
Naar boven
Naar boven
```

### construction-works-act-1960 p-65c89598b89d2464a4f3e90a (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Titel
1960040602
6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Publicatie: 7 mei 1960
Nummer: 1960040602
bladzijde: 3394
Dossiernummer: 1960-04-06/01
Inwerkingtreding : 17 mei 1960
Erratum :Publicatie van 25 mei 1960, nummer 1960040603, ERRATUM
4 gearchiveerde versies
3 uitvoeringbesluiten
```

### construction-works-act-1960 p-fee80bd5b667f5d08508ac73 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Inhoudstafel
```

### construction-works-act-1960 p-1cf998ca07adf6d29e91b4d9 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-act-1960 p-429078831b051d27fa3e9ae8 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :
1° De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;
2° De funderingswerken, daaronder begrepen heipalen, paalplanken en werken tot versteviging van de grond door alle stelsels;
3° De werken aan wegen, fietspaden, voeging van bestrating en aanlegging van verkeerssignalen;
4° De metsel- en betonwerken, daaronder begrepen het metselen van ketels, nijverheidsovens en ander dergelijke werken, het aanleggen van riolen en bouwen van fabrieksschoorstenen en het plaatsen van geprefabriceerde elementen;
5° De slopings- en effeningswerken;
6° De werken voor het bestrijken met asfalt en aardpek;
7° De tegel- en mozaïekvloering en alle andere werken voor muur- en grondbedekking, hout uitgezonderd;
8° Het stukadoors- en pleisterwerk;
9° Het voegwerk;
10° Het stuc- en staffwerk;
11° De thermische en acoustische isoleringswerken;
12° De werken voor het bedekken van gebouwen;
13° De timmerwerken, uitgezonderd het monteren van metalen gebinten;
14° De glazenmakerij, het plaatsen van spiegels en van gebrande glasramen;
15° Het schilder-, decoratie- en behangerswerk;
16° De marmerbewerking, voor zover zij niet ressorteert onder het Nationaal Paritair Comité van de groefbedrijven en voor zover het geen bewerkingen in groeven en fabrieken geldt;
17° De werken voor het aanleggen van verwarming, verluchting en luchtverversing;
18° De werken voor sanitaire inrichtingen, de inrichtingen voor waterzuivering inbegrepen;
19° De werken voor het plaatsen van stellingen;
```

### construction-works-act-1960 p-2c69dabf6c1f15420fa59e66 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
(20° De werken voor het aanleggen, inplanten en onderhouden van wegbermen, speel- en sportpleinen, vliegpleinen, parken en tuinen;) <KBN5 23-10-1978, art. 19.>
21° De werken voor het aanleggen van allerlei ondergrondse leidingen en inzonderheid van watervoorziening, elektrische kabels, enz.;
22° Het plaatsen van alle houten voorwerpen;
23° De werken voor het houwen van steen, uitgenomen die welke onder de bevoegdheid van het Nationaal Paritair Comité van de groefbedrijven vallen;
24° De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.) <KBN5 23-10-1978, art. 20.>
```

### construction-works-act-1960 p-4a521767c701965a47644925 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 2. Op voorstel of na advies van de Centrale Raad voor het bedrijfsleven van het Nationaal Paritair Comité van het bouwbedrijf en van de Bedrijfsraad van het bouwbedrijf, kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken die onder de bevoegdheid van het Nationaal Paritair Comité van het bouwbedrijf vallen.
Het besluit moet met redenen omkleed zijn, wanneer van die voorstellen of adviezen afgeweken wordt.
De geraadpleegde organismen beschikken over een termijn van twee maanden om hun advies uit te brengen. Na het verstrijken van die termijn, is het advies niet meer vereist.
```

### construction-works-royal-decree-1960-05-30 p-2d45b8b46753ec4f7c5cbf22 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-royal-decree-1960-05-30 p-7f5d2994b4b36454c4b1b754 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1. De gelegenheidswerken van huishoudelijke aard bedoeld in artikel 3, 3°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden.
```

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
```

