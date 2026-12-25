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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb

- inputSha256: `67f91194ca81ce643f642b163a021d9dc2a1a9d358d683465fa105d85bae86de`
- dependencyDigests: `{"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418": "23e70b0c93d31bd0f382f17d111dc39e6bdb03fa7827461c1c2d83056fa10ba0"}`
- passages: pc124-training-employment-cao-2021-12-16/p-403ab7e8ec6d66c1fd6a6116 (context), pc124-training-employment-cao-2021-12-16/p-d34e974b62911e2f818487f1 (cited), pc124-training-employment-cao-2021-12-16/p-e6a9334d45901d53efca8c5e (cited), pc124-training-employment-cao-2021-12-16/p-5bc5e6b25743bc292b0ecbbd (cited), pc124-training-employment-cao-2021-12-16/p-41f65fa6c2ad6161b01f84e9 (context), pc124-training-employment-cao-2021-12-16/p-436a6ee16f19fa20da5f3962 (cited), pc124-training-employment-cao-2021-12-16/p-336b8199708dbdc48349beef (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-c7754e5361b5532951a674f4 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-69f436bbe25aeecbf21c0c09 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-254316d5fdce564a1df26aae (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-278a7df193c0d6addcdf4006 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eef5322448fea8fdd656ffb0 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-7ee4a4f90e19b2c537df2bdf (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a8fea41f2233beba1874d978 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-65527ee480f5a3420b856fc3 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b677c4ed960a3a0b4e91557e (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6b394aea195c429377933a3d (cited), pc124-training-employment-cao-2021-12-16/p-ad1aa5a00544f4043f15c72d (context), pc124-training-employment-cao-2021-12-16/p-1545778ab61106865117c066 (cited), pc124-training-employment-cao-2021-12-16/p-bf0463d41abfed834c083a36 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6eae464f7491dd406a1cd942 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-8ec4c463cdd05a2ba28d821d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb","kind":"financial","title":"PC 124 training CAO 2021 art. 31 §§ 3-4 (historical, 1 September 2021 to 31 December 2022): for weekday training recognised for paid educational leave, Constructiv advances EUR 25 per hour and tops it up by the difference between the regional wage-cost intervention and EUR 15","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d34e974b62911e2f818487f1","quote":"regeling betaald educatief verlof georganiseerd"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"toestaat om Constructiv aan te stellen om alle"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-5bc5e6b25743bc292b0ecbbd","quote":"kalenderjaar de minimumduur bereikt van de"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"§ 4. Als de opleiding aanleiding geeft tot een"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"tussenkomst van de bevoegde gewestelijke of"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"zover het niet om een bedrijfsinterne opleiding gaat,"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"aangevuld met een bijkomend bedrag dat"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"overeenstemt met het verschil tussen de"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"het bedrag van € 15. Dit bijkomende bedrag wordt"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"uitbetaald aan de onderneming bij de definitieve"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"afrekening die plaatsvindt vóór het einde van het"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-436a6ee16f19fa20da5f3962","quote":"kwartaal dat volgt op de periode bedoeld bij artikel"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6a9334d45901d53efca8c5e","quote":"betalingen aan Constructiv verschuldigd zijn, met"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6a9334d45901d53efca8c5e","quote":"weerverletzegels, worden uitgesloten uit de"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e20","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-69f436bbe25aeecbf21c0c09","quote":"§ 3. Als het aantal opleidingsuren gevolgd per werknemer en per jaar dat begint op 1 september en eindigt op 31 augustus van het volgende kalenderjaar de minimumduur bereikt van de opleidingen erkend in het kader van de regeling betaald educatief verlof"},{"id":"e25","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-69f436bbe25aeecbf21c0c09","quote":"de onderneming toestaat om Constructiv aan te stellen om alle administratieve en financiële opvolging van haar dossier uit te voeren."},{"id":"e26","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-eef5322448fea8fdd656ffb0","quote":"Om in aanmerking te komen voor de sectorale steunmaatregelen waarin de artikelen 30 en 31 van deze overeenkomst voorzien, moet de beroepsopleiding worden georganiseerd door een opleidingscentrum dat over een structurele sectorale erkenning beschikt"},{"id":"e27","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a8fea41f2233beba1874d978","quote":"kent Constructiv de sectorale tussenkomst toe als het centrum beschikt over een erkenning verleend door Constructiv of een dergelijke erkenning heeft behaald"},{"id":"e28","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b677c4ed960a3a0b4e91557e","quote":"In dit geval zal geen enkele tussenkomst ten laste van Constructiv vallen."},{"id":"e29","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-6b394aea195c429377933a3d","quote":"heeft de werkgever de keuze om zijn aanvraag tot terugbetaling rechtstreeks naar de bevoegde gewestelijke administratie te sturen of een beroep te doen op het stelsel van \"terugbetaling-indeplaatsstelling\""},{"id":"e30","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-278a7df193c0d6addcdf4006","quote":"Ongeacht de in het kader van § § 5 en 6 gemaakte keuze, kan de onderneming Constructiv opdracht geven"},{"id":"e31","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"§ 3. De bij artikels 30 en 31 van deze overeenkomst"},{"id":"e32","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"gecumuleerd met de premies die werden"},{"id":"e33","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e34","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III."}],"actor":{"text":"PC 124 undertaking whose workers follow weekday training recognised by Constructiv for paid educational leave (Recovery Act of 22 January 1985, chapter 4 section 6).","evidenceIds":["e1","e4"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Receives from Constructiv an advance of EUR 25 per hour of training actually followed and, where a regional or community authority intervenes in the wage costs, an additional amount equal to the difference between that regional intervention and EUR 15.","evidenceIds":["e2","e5","e6","e8","e9","e10"]},"conditions":[{"text":"Art. 31 § 3 (context): the hours followed per worker in the year 1 September-31 August reach the minimum duration of trainings recognised for paid educational leave, and the regional rules applicable to the establishment unit allow the undertaking to mandate Constructiv for the full administrative and financial follow-up (sector 'reimbursement-subrogation' system).","evidenceIds":["e4","e3","e24","e25"]},{"text":"The top-up applies only if the training is not an in-company training.","evidenceIds":["e7"]},{"text":"Art. 32 §§ 1 and 3 (cumulative eligibility condition for all sector support under arts. 30 and 31, recorded separately as lk-2d23fe78-1ae2-4d27-b4f4-3738baead418): the training is organised by a training centre with structural sector recognition under one of the listed public and sector partners (VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie, FEMA), or by another centre that has or has obtained a recognition granted by Constructiv.","evidenceIds":["e26","e27"]},{"text":"Art. 31 §§ 6-7 (context): where the regional rules allow the sector 'reimbursement-subrogation' system, the employer may choose either to send its reimbursement claim directly to the competent regional administration or to use the sector system; whatever the choice under §§ 5 and 6, the undertaking may mandate Constructiv for the full administrative and financial follow-up of its dossier. The text does not say expressly whether the Constructiv advance is paid when the employer chooses the direct regional route, nor how a § 7 mandate relates to the advance where the sector system cannot be applied (§ 5); not resolved.","evidenceIds":["e29","e30"]}],"exceptions":[{"text":"Art. 31 § 2 (context): employers that still owe Constructiv payments, including for the fidelity and bad-weather stamps, are excluded from the sector system until they have regularised.","evidenceIds":["e14","e15"]},{"text":"Art. 31 § 5 (context): where the sector 'reimbursement-subrogation' system cannot be applied, the employer sends its reimbursement claim to the competent regional administration and no intervention is borne by Constructiv (no advance and no top-up).","evidenceIds":["e28"]},{"text":"Art. 55 § 3 (context, recorded as lk-72b6266c-dd27-41f2-ab5f-db19907c521e): the advantages of arts. 30 and 31 may not be cumulated with the premiums set by the collective agreement referred to in art. 55 § 1.","evidenceIds":["e31","e32"]}],"timing":[{"text":"The additional amount is paid at the final settlement before the end of the quarter following the period referred to in art. 30 § 2 (the 1 September-31 August year).","evidenceIds":["e11","e12","e13"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e16"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"Advance EUR 25 per hour actually followed; top-up = difference between the regional intervention and EUR 15.","evidenceIds":["e2","e9","e10"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-436a6ee16f19fa20da5f3962, which the index labels 'Art. 23 § 4'; it is art. 31 § 4 (its § 3 reference and the reference to art. 30 § 2 confirm the numbering). Art. 31 §§ 1-3 (p-d34e974b62911e2f818487f1, p-e6a9334d45901d53efca8c5e, p-5bc5e6b25743bc292b0ecbbd) are context).","The opening words of art. 31 § 3 are lost in the deposited PDF's text layer (page 11, garbled bottom line); the Dutch Gazette annex 1 of the royal decree of 7 October 2022 gives § 3 in full and confirms the reading (p-69f436bbe25aeecbf21c0c09). The text does not say in which direction the 'difference' is calculated if the regional intervention exceeds EUR 15; the arithmetic was not resolved.","Paid educational leave has since been regionalised (for example Flemish training leave); the regional rules and amounts were not read. Training hours themselves are paid as normal wage by the employer (art. 29, context).","For Flie: concerns company reimbursements, not worker pay; recorded for training-cost history only.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 31, §§ 3 and 4 (EUR 25.00 advance; top-up by the difference with EUR 15.00).","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Binding status under art. 32 of the Act of 5 December 1968: the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022).","Negative scenario: training given by a centre that is neither structurally recognised under a listed partner nor recognised by Constructiv (art. 32 §§ 1 and 3) gives no advance and no top-up; an in-company training can give the advance but not the top-up (§ 4); where the regional rules do not allow the subrogation system, Constructiv pays nothing (§ 5)."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418","evidenceIds":["e26","e27"],"note":"Art. 32 § 1 makes eligibility for the sector support of arts. 30 and 31 (including this advance and top-up) conditional on the training being organised by a structurally recognised centre of the listed partners; § 3 extends it to centres recognised by Constructiv. The target records that condition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e33"],"note":"Art. 75: the agreement entered into force on 1 September 2021. This is the start under the agreement itself; it is generally binding only from 30 January 2022 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e33","e34"],"note":"Exclusive. Art. 75: the agreement ended on 31 December 2022. The survival rule of the same article covers only agreements concluded under Title II and Title III, chapter 5, not art. 31 (Title III, chapter 2)."},"verifiedOn":"2026-12-25"}}
```

## lk-ab2fe062-e476-42d7-ac89-ef4c0911c429

- inputSha256: `5b9967f82a0ecd51ffc708158697c0df11a08f684cae718a4d9671020e9f15b6`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-69788da4426985f03bda3db5 (context), pc124-training-employment-cao-2021-12-16/p-fdc691ca89255ea38349680e (cited), pc124-training-employment-cao-2021-12-16/p-83dcd907764ad6ed47fd13c6 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6eae464f7491dd406a1cd942 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-8ec4c463cdd05a2ba28d821d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab2fe062-e476-42d7-ac89-ef4c0911c429","kind":"financial","title":"PC 124 training CAO 2021 art. 35 § 1 (historical, 1 September 2021 to 31 December 2022): Constructiv refunds the employer EUR 10 per hour of evening or Saturday training, evening training capped at 40 hours per worker per year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"zaterdagopleiding betrokken arbeider voldoet aan"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"arbeidsovereenkomst bedoeld in artikel 55, § 1 om"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"de werkgever een forfaitair bedrag van € 10 per"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"effectief gevolgd opleidingsuur terug."},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"deze terugbetaling beperkt tot 40 uur per"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-fdc691ca89255ea38349680e","quote":"september en eindigt op 31 augustus van het"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III."}],"actor":{"text":"Constructiv (sector fund), towards a PC 124 employer whose worker follows a vocational evening or Saturday training at the competent training centre.","evidenceIds":["e1","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Constructiv bears part of the training cost by refunding the employer a flat EUR 10 per training hour actually followed.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The worker meets the conditions for a premium under the separate collective agreement referred to in art. 55 § 1 (employment or training premiums).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For training organised in the evening the refund is limited to 40 hours per worker per year running from 1 September to 31 August.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Training year 1 September - 31 August; agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e6","e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"EUR 10 per hour actually followed; evening training at most 40 hours per worker per year.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-fdc691ca89255ea38349680e is art. 35 § 1 (chapter 4 of Title III, evening or Saturday training).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 35, § 1 (EUR 10.00 per hour; evening training capped at 40 hours).","The successor rule for 2023 onwards is existing proposition lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6 (art. 43 of the CAO of 26 June 2023, same amounts); this proposition records the 2021-2022 version only. Art. 35 § 2 (Constructiv's management committee lists the training centres that open the right to the refund) is procedural and not proposed.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the refund goes to the employer and depends on hours actually attended; attendance records per worker and per training year (September-August) would support a claim. Not verified how Constructiv processes claims.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Binding status under art. 32 of the Act of 5 December 1968: the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e15"],"note":"Art. 75: the agreement entered into force on 1 September 2021. This is the start under the agreement itself; it is generally binding only from 30 January 2022 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e15","e16"],"note":"Exclusive. Art. 75: the agreement ended on 31 December 2022. The survival rule of the same article covers only agreements concluded under Title II and Title III, chapter 5, not art. 35 (Title III, chapter 4)."},"verifiedOn":"2026-12-25"}}
```

## lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d

- inputSha256: `a441357fd496fbe41393826abc6501af8ebf982900fa5ffaf8546f0211161f27`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-9154f1ffffa8fa4dca85ce1d (context), programme-act-2023-12-22/p-c8b92979e91abdcd0887f4cd (cited), programme-act-2023-12-22/p-fe315faefa3700edbf2facb8 (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context), programme-act-2023-12-22/p-80f36cd2ea2f1237dc3aaffc (context), programme-act-2023-12-22/p-16aab71845c2bb6471a5eab9 (cited), programme-act-2023-12-22/p-4fa31a2eeb171420f8845766 (context), flexi-job-amendment-act-2026-06-28/p-15ae8ac41759c97e83b5db08 (context), flexi-job-amendment-act-2026-06-28/p-fdfbf393a43e7a6c6593fb10 (cited), flexi-job-amendment-act-2026-06-28/p-074b14f11a9ed9ae0afb2693 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d","kind":"financial","title":"Flexi-wage, historical rule from 1 January 2024 to 30 June 2026 (Act of 16 November 2015, art. 5, as amended by the Programme Act of 22 December 2023): base wage at least equal to the CAO wage scale and a flexi-wage of at most 150 percent of the minimum base wage, unless a generally binding CAO set another ceiling","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-c8b92979e91abdcd0887f4cd","quote":"§ 2. Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-c8b92979e91abdcd0887f4cd","quote":"\"Het mag niet meer bedragen dan 150 procent van het minimale basisloon zoals bepaald in paragraaf 2, tenzij een ander maximum is vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.\";"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-c8b92979e91abdcd0887f4cd","quote":"Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988"},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-c8b92979e91abdcd0887f4cd","quote":"is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is."},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-c8b92979e91abdcd0887f4cd","quote":"In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal 10,97 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen"},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302)."},{"id":"e7","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>"},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024."},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad"},{"id":"e10","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-fdfbf393a43e7a6c6593fb10","quote":"a) Paragraaf 1 wordt vervangen als volgt:"},{"id":"e11","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Art. 17. Deze wet treedt in werking op 1 juli 2026."}],"actor":{"text":"Employer paying a flexi-job worker.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 January 2024 to 30 June 2026): had to pay a base wage at least equal to the hourly wage derived from the CAO wage scale for the function exercised. The flexi-wage could not exceed 150 % of that minimum base wage, unless a CAO declared generally binding by the King set a different ceiling.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where no wage scale has been set, the floor is the hourly wage derived from the guaranteed average minimum monthly income of national CAO no. 43; for workers outside the Act of 5 December 1968, the floor follows the wage scale under their statutory rules.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For activities in the hotel and catering joint committee (PC 302) the base wage was at least EUR 11.19 per hour, linked to the consumer price index. The Programme Act itself had EUR 10.97, replaced from the same date.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"In force from 1 January 2024. According to the Justel note under art. 194, the Constitutional Court (judgment 8/2025 of 30 January 2025) annulled that start insofar as it made art. 184 apply to flexi-job contracts concluded before the Act was published in the Belgian Official Gazette.","evidenceIds":["e8","e9"]},{"text":"Ended on 30 June 2026: from 1 July 2026 art. 5, § 1, has another ceiling rule (lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Ceiling 150 % of the minimum base wage; PC 302 minimum EUR 11.19 per hour from 1 January 2024, before indexation.","evidenceIds":["e2","e6","e7"]}],"limitations":["Split on 25 December 2026 from lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9, which joined rules with different periods. This record holds the floor and the ceiling as they applied from 1 January 2024 to 30 June 2026.","The rule from 1 July 2026 is in lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31.","The bill (DOC 55 3697/016) and art. 184 of the Programme Act as adopted give EUR 10.97 for PC 302. The Act of 21 March 2024, art. 31, replaced it by EUR 11.19 from the same day, 1 January 2024; that Act is known only from the consolidated text of the Act of 16 November 2015. PC 302 is outside Flie's construction scope and recorded only as an exception. Its indexed amounts are not in an archived legal text; FOD WASO guidance (fod-waso-flexi-job-contract, p-1d76f262cc08fadc971732e4) gives EUR 11.87 per hour from 1 March 2026.","The judgment of the Constitutional Court is not archived; only the Justel note under art. 194 is. Which rule applied to contracts concluded before publication is not recorded here. The archive holds no generally binding CAO that set another ceiling; whether one existed was not checked.","The rate and base of flexi holiday pay are not part of this record.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9","evidenceIds":["e1","e2"],"note":"This record holds the floor and the ceiling as they applied from 1 January 2024 to 30 June 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e8","e7"],"note":"Art. 194 of the Programme Act of 22 December 2023: art. 184 in force from 1 January 2024; the PC 302 amount of EUR 11.19 has the same start."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e10","e11"],"note":"Exclusive. Art. 7 of the Act of 28 June 2026, in force 1 July 2026, replaces § 1, so the possibility of another ceiling by generally binding CAO ended on 30 June 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d

- inputSha256: `281be297edafe42ca458445e403d5ba96e82583eead6e125bdd791922d36a3a2`
- dependencyDigests: `{}`
- passages: pc124-public-holidays-replacement-decision-2026-07-02/p-7b5b3431813f4122815f25b2 (context), pc124-public-holidays-replacement-decision-2026-07-02/p-e09ce623cbe3005f1b1ca3af (cited), pc124-public-holidays-replacement-decision-2026-07-02/p-10f781d7fc242d0b7dcde548 (cited), pc124-public-holidays-replacement-binding-2026-09-07/p-b389332a5b7e523a460442d9 (context), pc124-public-holidays-replacement-binding-2026-09-07/p-2aecb1e98d1ef99b45a87529 (cited), pc124-public-holidays-replacement-binding-2026-09-07/p-03eba25de0f4531b40fd4ff4 (context), pc124-public-holidays-replacement-decision-2026-07-02/p-20005068a2c233dfe540c885 (cited), pc124-public-holidays-replacement-decision-2026-07-02/p-967932132e07037a0b1f940f (context), pc124-public-holidays-replacement-binding-2026-09-07/p-c257d110316cb4630ffab260 (context), pc124-public-holidays-replacement-binding-2026-09-07/p-2613838024573546a0f03b93 (cited), pc124-public-holidays-replacement-binding-2026-09-07/p-648795fa40945f1e22c639b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d","kind":"obligation","title":"PC 124 public holidays 2027 and 2028: replacement days 7 May, 13 August and 27 December 2027, and 3 January and 26 December 2028 (joint committee decision of 2 July 2026, generally binding by royal decree of 7 September 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-public-holidays-replacement-decision-2026-07-02","passageId":"p-e09ce623cbe3005f1b1ca3af","quote":"Deze beslissing is van toepassing op de werknemers en de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf."},{"id":"e2","sourceId":"pc124-public-holidays-replacement-binding-2026-09-07","passageId":"p-2aecb1e98d1ef99b45a87529","quote":"Artikel 1. De in bijlage overgenomen beslissing van 2 juli 2026 van het Paritair Comité voor het bouwbedrijf betreffende de vervanging van feestdagen in de periode 2027-2028 wordt algemeen verbindend verklaard."},{"id":"e3","sourceId":"pc124-public-holidays-replacement-decision-2026-07-02","passageId":"p-10f781d7fc242d0b7dcde548","quote":"- de feestdag van 1 mei 2027 die samenvalt met een zaterdag, vervangen door vrijdag 7 mei 2027;\n- de feestdag van 15 augustus 2027 die samenvalt met een zondag, vervangen door vrijdag 13 augustus 2027;\n- de feestdag van 25 december 2027 die samenvalt met een zaterdag, vervangen door maandag 27 december 2027."},{"id":"e4","sourceId":"pc124-public-holidays-replacement-decision-2026-07-02","passageId":"p-20005068a2c233dfe540c885","quote":"- de feestdag van 1 januari 2028 die samenvalt met een zaterdag, vervangen door maandag 3 januari 2028;\n- de feestdag van 11 november 2028 die samenvalt met een zaterdag, vervangen door dinsdag 26 december 2028."},{"id":"e5","sourceId":"pc124-public-holidays-replacement-binding-2026-09-07","passageId":"p-2613838024573546a0f03b93","quote":"Publicatie: 14 september 2026"},{"id":"e6","sourceId":"pc124-public-holidays-replacement-binding-2026-09-07","passageId":"p-2613838024573546a0f03b93","quote":"Inwerkingtreding : 24 september 2026"}],"actor":{"text":"Employers and workers of undertakings under PC 124.","evidenceIds":["e1"]},"action":{"text":"Public holidays that fall on a Saturday or Sunday in 2027 and 2028 are replaced by the days fixed by the joint committee. 2027: 1 May by Friday 7 May, 15 August by Friday 13 August and 25 December by Monday 27 December. 2028: 1 January by Monday 3 January and 11 November by Tuesday 26 December.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Only for public holidays in the years 2027 and 2028. The royal decree was published on 14 September 2026 and is in force from 24 September 2026.","evidenceIds":["e2","e5","e6"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-bac26262-b3dd-434a-90a2-6e4653da3fd2, which joined rules with different periods. This record holds the replacement days for 2027 and 2028. The original keeps its text and history.","The replacement days for 2023-2026 are in lk-a5525523-667c-4dda-98e6-60a4a26ad6e3, the ten public holidays in lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383, the general replacement rule in lk-ef17af57-85db-49dc-93b9-f47dfc22b03c.","Sources: the royal decree of 7 September 2026 (pc124-public-holidays-replacement-binding-2026-09-07) and the annexed decision (pc124-public-holidays-replacement-decision-2026-07-02). The FPS Employment posting sheet for PC 124 of 13 October 2026 does not mention them.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2026-09-24","evidenceIds":["e6"],"note":"Entry into force of the royal decree of 7 September 2026 as shown by Justel."},"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"First day of the period 2027-2028 that the decision covers. The decree itself is in force from 24 September 2026."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e2","e4"],"note":"Exclusive: the decision covers the period 2027-2028, so the last day is 31 December 2028."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-bac26262-b3dd-434a-90a2-6e4653da3fd2","evidenceIds":["e2"],"note":"This record holds the replacement days for 2027 and 2028."}]}
```

## lk-d068f894-2ae0-4532-91e4-256a26f1762c

- inputSha256: `9856772509a7b26844991356da72828bdcc017032909c48fee3167d747a8a86c`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-814e4223f3eeffab6eae5920 (context), pc124-training-employment-cao-2021-12-16/p-e6bca10949a10df821933ddb (cited), pc124-training-employment-cao-2021-12-16/p-905df2e6c119c52c9b1490e6 (cited), pc124-training-employment-cao-2021-12-16/p-da1f2123a8a9e715e76bf712 (context), pc124-training-employment-cao-2021-12-16/p-9ea9fd02413f94bd6d36f399 (cited), pc124-training-employment-cao-2021-12-16/p-399fb23ea6b7f9ca79c21a07 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6eae464f7491dd406a1cd942 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-8ec4c463cdd05a2ba28d821d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d068f894-2ae0-4532-91e4-256a26f1762c","kind":"obligation","title":"PC 124 training CAO 2021 art. 6 §§ 1-2 (historical, 1 September 2021-31 December 2022): to use the sector training and employment schemes the employer completes the training table and returns it via the local employers' organisation to Constructiv's regional manager","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"Artikel 6. § 1. Om gebruik te kunnen maken van de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"werkgever de opleidingstabel gebruiken en"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"Wordt met de opleidingstabel gelijkgesteld de eer-"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6bca10949a10df821933ddb","quote":"ste aanvraag om gebruik te kunnen maken van één"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"spreid door de lokale werkgeversorganisaties."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"gevuld, moet ze terugsturen naar de lokale werkge-"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-905df2e6c119c52c9b1490e6","quote":"overmaakt aan de bevoegde regiomanager van"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-9ea9fd02413f94bd6d36f399","quote":"pleegt de werkgever de syndicale afvaardiging over"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III."}],"actor":{"text":"PC 124 employer that wants to use the training and employment schemes organised by the CAO of 16 December 2021.","evidenceIds":["e1"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Must use and complete the training table (opleidingstabel).","evidenceIds":["e2"]},"conditions":[{"text":"The employer's first application to use one of the schemes is treated as the training table.","evidenceIds":["e3","e4"]},{"text":"The table is distributed by the local employers' organisations; once completed, the employer returns it to a local employers' organisation, which forwards it to the competent Constructiv regional manager.","evidenceIds":["e5","e6","e7"]},{"text":"Related separate duty, not a precondition for using or returning the training table (art. 6 § 4, context): where there is a union delegation, the employer consults it, by analogy with art. 8 of national CAO no. 9, on how the schemes in the training table are applied in the company.","evidenceIds":["e8"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e9"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-e6bca10949a10df821933ddb and p-905df2e6c119c52c9b1490e6, art. 6 §§ 1-2; art. 6 § 4 p-9ea9fd02413f94bd6d36f399 is context).","The duty to consult the union delegation (art. 6, § 4) is a separate duty. It stays here, marked as such, because it concerns only the schemes in the training table of the same article and the agreement ended on 31 December 2022.","Art. 6 § 3 (context, not cited): the regional manager contacts the employer to put the schemes into operation and compiles a training dossier holding only the table and the documents needed.","For Flie: an administrative precondition for sector training support; no worker-facing rule.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 6, §§ 1, 2 and 4.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-52e05ac6-9365-4576-908b-53c657fbc87d (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Binding status under art. 32 of the Act of 5 December 1968: the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e17"],"note":"Art. 75: the agreement entered into force on 1 September 2021. This is the start under the agreement itself; it is generally binding only from 30 January 2022 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e17","e18"],"note":"Exclusive. Art. 75: the agreement ended on 31 December 2022. The survival rule of the same article covers only agreements concluded under Title II and Title III, chapter 5, not art. 6 (Title I)."},"verifiedOn":"2026-12-25"}}
```

## lk-d089d470-fc13-4907-9a6c-dc29d9598565

- inputSha256: `5663ce571b242fdd70123c9b5f1f7a80f5185b428767120273d56055a295ca6f`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-4f881a95c47e52bae2f5cbab (context), programme-act-2023-12-22/p-2f60489d86e2dd052591fb51 (cited), programme-act-2023-12-22/p-8143d1ede4506f37b66e30ed (cited), programme-act-2023-12-22/p-208acd46ffd21d473da3ab4b (cited), programme-act-2023-12-22/p-92bfd43962a6ffc6103dbe44 (context), programme-act-2026-05-30-justel/p-35d03ff1c712ff86f0284eed (context), programme-act-2026-05-30-justel/p-fe9ac2239ddf70d6ee072771 (cited), programme-act-2026-05-30-justel/p-c914e5478faa290b77caf5bb (cited), programme-act-2026-05-30-justel/p-55304240b827920f0c60b6cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d089d470-fc13-4907-9a6c-dc29d9598565","kind":"financial","title":"Work bonus reduction of employee social security contributions split into parts A and B with wage thresholds S1, S1bis and S2; maximum amounts of parts A and B set by royal decree (×1.08 for manual workers), from 1 April 2024 to 31 December 2027","actor":{"text":"Employers (and their payroll providers) applying the work bonus reduction of personal social security contributions for low-wage employees under the Law of 20 December 1999.","evidenceIds":["e1"]},"action":{"text":"The work bonus is split into part A and part B. For full-time employees with full performance, part A is 0 above S2, a maximum amount set by royal decree (times 1.08 for manual workers) at or below S1bis, and decreasing proportionally between S1bis and S2; part B is 0 above S1bis, a maximum amount (times 1.08 for manual workers) at or below S1, and decreasing proportionally between S1 and S1bis; the structure applies proportionally to part-time, incomplete-performance, non-monthly and successive-contract cases.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 2, § 2, second paragraph, of the Act of 20 December 1999, as replaced by art. 179, 7° of the Programme Act of 22 December 2023: the King may, by royal decree deliberated in the Council of Ministers, change the amounts of the wage thresholds and of the contribution reduction of §§ 1, 1/1 and 1/2, for all or for some groups of workers. Whether any such royal decree has changed S1, S1bis, S2 or the reduction is unknown: the consolidated Act and the royal decrees are not archived.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Chapter 3 (work bonus) enters into force on 1 April 2024.","evidenceIds":["e4"]},{"text":"Future change: from 1 January 2028 (Programme Act of 30 May 2026, arts. 101 and 102) S2 = average minimum monthly income × 156.9662 percent (no longer the 1 April 2022 value indexed) and S1bis = average minimum monthly income × 132.1751 percent, which also sets the upper limit of part B (§ 1/2 a) refers to S1bis); S1 (103 percent) is not amended. The archived texts show no other statutory change before that date, but the King may change the wage thresholds and the reduction by royal decree (art. 2, § 2, second paragraph, as replaced by art. 179, 7°); such decrees are not archived, so whether one changed the values, before or after 1 January 2028, is unknown.","evidenceIds":["e5","e6","e7","e8","e9"]}],"quantities":[{"text":"Statutory formulas as enacted by art. 179, from 1 April 2024 to 31 December 2027; any change by royal decree under art. 2, § 2, second paragraph, is unknown (not archived): S2 = average minimum monthly income on 1 April 2022 × 157.6814 percent, indexed; S1bis = average minimum monthly income × 131.5328 percent; S1 = average minimum monthly income × 103 percent. The factor 1.08 for manual workers applies to the maximum amounts of parts A and B set by royal decree (§ 1/1 b) and § 1/2 b)), not to the thresholds S1, S1bis and S2.","evidenceIds":["e2","e3","e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Flie does not calculate pay or social contributions; this is context for the payroll file handed to the social secretariat, not a rule for Flie to compute.","Maximum amounts are set by royal decree and are not in this source; the related fiscal work bonus (articles 19-20) and later amendments are not covered.","Cross-check 2026-12-08: no archived source on the work bonus (werkbonus) maximum amounts was found by search of the source list for 'work bonus' or 'werkbonus'; the generic royal decree no. 38 and Code of Economic Law caution in this proposition does not concern the work bonus.","Cross-check 2026-12-09 (round N): the related fiscal work bonus mentioned above is now archived as consolidated art. 289ter/1 WIB 92 (income-tax-code-art-289ter-1-income-2026, p-1a0398a7103f4a848e1a2c56; FisconetPlus, administrative publication): a tax credit equal to 33.14 % of part A and 63 % of part B of the social work-bonus reduction actually granted under art. 2, §§ 1/1 and 1/2, of the Act of 20 December 1999, at most EUR 2,000 (indexed amount) per taxable period. These figures are the version for income 2026 (assessment year 2027): personal-income-tax-reform-act-2026-07-15 art. 96, 2° and 4° (p-fa3fb45a8c3744853caf3d1b) raised part B from 52.54 to 63 pct. and the base maximum from EUR 765 to EUR 970 from assessment year 2027 (art. 97, p-7859d7db058d7e63c7598e94), so for 2024 and 2025 income, the first periods this proposition covers, the text read 52.54 pct. and a base of EUR 765; art. 96, 1° and 3° raise the percentages to 35 and 72 pct. from assessment year 2029 (p-c486a94a1427985de9fc7365). EUR 2,000 is the base EUR 970 indexed (970 × 2.0592 = 1,997.42, rounded to the nearest EUR 10; coefficient from an administrative notice). It does not state the social work-bonus maximum amounts, which remain without an archived source. Flie does not calculate pay or social contributions. Current force not certified.","The consolidated Act of 20 December 1999 and any royal decree under its art. 2, § 2, second paragraph, are not archived, so any change by royal decree, other later amendments and the maximum amounts of parts A and B stay unchecked. In § 1/1 b) and § 1/2 b) the words '(maal 1,08 voor de handarbeiders)' qualify the maximum amount set by the King, not the thresholds S1, S1bis and S2.","lk-0ee34613-8427-48ba-ae0b-81862d433e75 states the same work bonus rule and the same period, partly from the bill; it also gives the percentages from 1 January 2028. No separate record for the period from 1 January 2028 was found."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"Art. 179. In artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, laatst gewijzigd bij de wet van 10 augustus 2015, worden volgende wijzigingen aangebracht:\n1° in paragraaf 1, eerste lid, worden de woorden \"opgedeeld in een luik A en een luik B\" ingevoegd tussen de woorden \"een werkbonus\" en de woorden \"onder de vorm van een vermindering\";\n2° het tekstgedeelte van paragraaf 1, dat aanvangt met de woorden \"Voor de voltijdse werknemers met volledige prestaties:\" en eindigt met de woorden \"bij koninklijk besluit vastgestelde nadere bepalingen.\" wordt opgeheven;\n3° er wordt een nieuwe paragraaf 1/1 ingevoegd, luidende als volgt:"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"\" § 1/1. Het luik A wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:\na) voor de werknemers met een maandelijks loon groter dan S2: 0 euro.\nS2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet.\nb) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1bis: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent.\nc) voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/1, b), tot 0,00 euro.\nd) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.\";"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"\" § 1/2. Het luik B wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:\na) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro.\nS1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.\nb) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent.\nc) voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/2, b), tot 0,00 euro.\nd) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.\";"},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-208acd46ffd21d473da3ab4b","quote":"Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024."},{"id":"e5","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fe9ac2239ddf70d6ee072771","quote":"vervangen door de woorden \"vermenigvuldigd met 156,9662 procent\";"},{"id":"e6","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fe9ac2239ddf70d6ee072771","quote":"in de bepaling onder b) wordt het getal \"131,5328\" vervangen door het getal \"132,1751\"."},{"id":"e7","sourceId":"programme-act-2026-05-30-justel","passageId":"p-c914e5478faa290b77caf5bb","quote":"Art. 102. Artikel 101 treedt in werking op 1 januari 2028."},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"7° in paragraaf 2 wordt het tweede lid vervangen als volgt:"},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4"],"note":"Art. 180 of the Programme Act of 22 December 2023: the work bonus chapter is in force from 1 April 2024."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e5","e6","e7"],"note":"Exclusive, for the thresholds S2 and S1bis as stated here: arts. 101 and 102 of the Programme Act of 30 May 2026 replace their percentages from 1 January 2028. The division into parts A and B and S1 continue."},"verifiedOn":"2026-12-25"}}
```

## lk-d8834d9f-1065-4251-bc28-88b037e5f2a0

- inputSha256: `da30224a88bc4fc1abd62b48df65c09ed87f55ea02de9f9e057607bb273581e9`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-176325024dd1390703c07732 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-54b25dbd55c9d19a80c164ce (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b510aee7af0fca0ca9be736f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (context), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-0da39344a29de0f7ba4b84e5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8834d9f-1065-4251-bc28-88b037e5f2a0","kind":"threshold","title":"PC 124 category IV wage for operators of listed machines of at least 50 hp (historical: 2011 wording, art. 10, 1 January 2011 to 30 June 2014; continued from 1 July 2014 as art. 9 of 123570/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"- torenkranen met een minimumcapaciteit van 50 ton/meter;"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"50 PK, het loon van de arbeider van categorie IV te krijgen, als zij"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e17","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-54b25dbd55c9d19a80c164ce","quote":"a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van"},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b510aee7af0fca0ca9be736f","quote":"b) in de dakbedekkingsondernemingen kan het aantal arbeiders van de categorie IV de verhouding van"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"a) in de ruwbouwondernemingen kan het aantal arbeiders van de"},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 workers operating the civil-engineering machines listed in art. 10 (2011 numbering). The machine-operator sentence is placed inside point a) of art. 10 (structural-work companies, 'ruwbouwondernemingen'), before point b) (roofing companies); the 2014 text (art. 9) keeps the same placement. Whether the 50 hp rule also applies to operators in other PC 124 undertakings is not settled by the text.","evidenceIds":["e2","e18","e19","e20"]},"action":{"text":"HISTORICAL wording (1 January 2011 to 30 June 2014; the rule goes on in art. 9 of the 2014 agreement, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74): had to receive the category IV wage when the machine developed at least 50 hp and they had at least two years' practice (one year after successfully completing courses at a centre for civil-engineering machine operators recognised by the construction training fund). The text grants this 'evenwel' (nevertheless): it does not depend on the general category IV criterion of skill clearly higher than category III.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The machine develops at least 50 hp and the operator has at least two years' practice (reduced to one year after successful recognised training).","evidenceIds":["e2"]},{"text":"The machine is one of those listed in art. 10; the list includes, among others, tower cranes of at least 50 tonne-metres and hydraulic excavators on tracks or trucks.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e21","e22","e11","e12","e23"]},{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 9 of the binding text keeps the category IV wage for operators of the listed machines of at least 50 hp.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 9 (category IV wage for operators of the listed machines of at least 50 hp) unchanged.","evidenceIds":["e13","e14","e15","e16","e17"]}],"quantities":[{"text":"At least 50 hp; at least two years' practice; tower cranes at least 50 t/m.","evidenceIds":["e2","e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Historical wording: chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (123570/CO/124, art. 15), generally binding by the royal decree of 10 April 2015 (see timing). The current text is art. 9 of that agreement: lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. Do not use this record as the current rule.","The machine list continues beyond the assigned passage; read the full Art. 10.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Binding status (consolidated from the notes of 8, 9 and 10 December 2026, whose open points were later settled): the royal decrees binding 123570/CO/124 (10 April 2015, Gazette of 29 April 2015, pc124-worker-categories-cao-binding-2015-04-10) and its amendments of 30 September 2019 (155214: 6 March 2020, Gazette of 13 May 2020, pc124-cao-binding-2020-03-06-worker-categories-155214), 9 January 2020 (157427: 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and 20 January 2022 (172483: 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived and were read. The amendments change only arts. 5 and 6 and add art. 11bis; none touches art. 9. The amendment 155214 only adds to art. 5 (category I A) workers hired after an individual vocational training (lk-8c17c6ec-6ecd-452f-be3b-7c299b071967). The effective dates (1 July 2014; 1 September 2019) are applications of art. 32 of the Act of 5 December 1968, confirmed on 2026-12-10. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the general category IV criterion (skill clearly higher than category III, e1) was listed as a condition alongside the machine rule, which made it a cumulative prerequisite; the text gives operators of the listed machines of at least 50 hp the category IV wage 'evenwel' (nevertheless), so it was removed from the conditions and the action now states the machine entitlement on its own. The title now marks the 2011 wording and where the rule sits now. The superseded limitation lines of 8 and 9 December 2026 ('very likely amended or replaced', 'binding decree not verified', 'no royal decree ... is archived') and the 2026-12-09/10 follow-ups were consolidated into the binding-status line above; their history stays in git.","LR5 improvement 2026-12-11: the actor stated the 50 hp rule for all PC 124 machine operators; in both the 2011 art. 10 and the 2014 art. 9 the sentence sits inside point a) on structural-work companies, before point b). The actor now states this placement, quoted, and that the text does not settle whether the rule is limited to structural-work companies. The current record lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 is outside this package and was not changed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the start of the 2011 text and the date of its general binding effect were added to the timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e21"],"note":"Art. 35: the 2011 agreement is in force from 1 January 2011. This is the start under the agreement itself; on art. 32 of the Act of 5 December 1968 it is generally binding from 11 October 2011 at the earliest (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e9"],"note":"Exclusive. Art. 15 of the agreement of 12 June 2014 on worker categories, in force 1 July 2014, replaces chapters III, IV and IX of the 2011 agreement. Only the 2011 wording ends: art. 9 of the 2014 agreement continues the rule."},"verifiedOn":"2026-12-25"}}
```

## lk-dce3d43b-2196-4423-9978-b7db8309f0fb

- inputSha256: `958f66c8994015186bb4d21768727e384490292101a90bef4c24046080e8d8a4`
- dependencyDigests: `{}`
- passages: programme-act-2025-07-18/p-ac2e5e63234db8287739051c (context), programme-act-2025-07-18/p-0d003ee94f4f6f0ed99a152e (cited), programme-act-2025-07-18/p-56981f4faa6bf8bea1de7147 (context), programme-act-2025-07-18/p-3d67c113b833c52aaa9f906d (context), programme-act-2025-07-18/p-8f51c4d254188891ed8d1d75 (cited), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (cited), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (cited), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), overtime-annex-iii-royal-decree-2025-08-18/p-402a5cf764b4010ad2bb6520 (context), overtime-annex-iii-royal-decree-2025-08-18/p-4da825fe1e39780057ba1c11 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-1371d241384e69e7f99c6e6a (context), overtime-annex-iii-royal-decree-2025-08-18/p-2303f7ae247ef50a738430c4 (context), overtime-annex-iii-royal-decree-2025-08-18/p-668fec4074fd33185ff93162 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-46ae91778c1f0d43b9a1cf44 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-e8c16bfe77501d07fd9d988e (context), overtime-annex-iii-royal-decree-2025-08-18/p-5a0f78537c8ef18cce341fa8 (context), overtime-annex-iii-royal-decree-2025-08-18/p-04f4eae0bc2ba70c50e1eb45 (cited), overtime-annex-iii-royal-decree-2025-08-18/p-594274be144c094d750e107e (context), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (context), circular-2025-c-53-overtime/p-5ca3ab2c55771c7ce4a503a5 (context), circular-2025-c-53-overtime/p-8c40651a50904483d3e73b2c (cited), circular-2025-c-53-overtime/p-a780695f01af65c62d75ac6e (context), circular-2025-c-53-overtime/p-8f821f972d56b74652b9a67d (context), circular-2025-c-53-overtime/p-55114c1cb6ff51c5c01afaee (cited), circular-2025-c-53-overtime/p-5e0b9585eccf76116d2ac8ce (context), jobsdeal-act-2019-03-23/p-26242d071d76b898b7a76723 (context), jobsdeal-act-2019-03-23/p-8cd3794a56b5bb88120d330f (cited), jobsdeal-act-2019-03-23/p-ac076f2346391004b686c29e (cited), jobsdeal-act-2019-03-23/p-4226b8ca2a4b8dce28f61eb4 (cited), jobsdeal-act-2019-03-23/p-151e744bdf16bb23774dcd2f (context), social-agreement-act-2021-12-12/p-0b2ba3b985205b4e593fb1a4 (context), social-agreement-act-2021-12-12/p-68a1bc1ff81acf5fdabf13a9 (cited), social-agreement-act-2021-12-12/p-d8ec13402d2675427262e47e (cited), social-agreement-act-2021-12-12/p-4605cce88ad3ee651a3ec062 (cited), social-agreement-act-2021-12-12/p-15e98588c3fcef1e9b8f0fda (context), income-tax-code-art-275-1-historical/p-328394a86a3ae9478b4af5b5 (context), income-tax-code-art-275-1-historical/p-4123cde08d7215830c475750 (cited), income-tax-code-art-275-1-historical/p-f7ae995bf492f86a549345b4 (context), income-tax-code-art-154bis-historical/p-000a604e23270292a42cb06b (context), income-tax-code-art-154bis-historical/p-904ed118342857aa267dceea (cited), income-tax-code-art-154bis-historical/p-fa294d72b998338a7615efe1 (context), programme-act-2025-07-18-erratum/p-ebdd0f57c087da89d68ea248 (context), programme-act-2025-07-18-erratum/p-9dbd73a27df85a282cb21323 (cited), programme-act-2025-07-18-erratum/p-56d106487f7920492bebe7c1 (context), itc-annex-iii-student-work-royal-decree-2025-05-17/p-8ed522637b13bbb45c0b0b98 (context), itc-annex-iii-student-work-royal-decree-2025-05-17/p-1046f6332a67d11f29f342b2 (cited), itc-annex-iii-student-work-royal-decree-2025-05-17/p-a3c74718c28817c1c6a86d7a (context), income-tax-ratifying-act-2025-12-11/p-d234d78c6211c3874b8f8148 (context), income-tax-ratifying-act-2025-12-11/p-0668fdb8f0f54bfd25dffa8e (cited), income-tax-ratifying-act-2025-12-11/p-67620345ae8a910abb8dfc79 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-7a3b7acaa02c7313788ace5a (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-f5ff9910d58a05012d1ac260 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-113e5a3ed9cc0ab230fba418 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-7642943eba86c5fd46c4ad46 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-f86e806e252acbe87f81c5ab (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dce3d43b-2196-4423-9978-b7db8309f0fb","kind":"amendment","title":"Historical (1 July 2025 to 31 December 2025): Programme Act of 18 July 2025 arts. 65, 66 and 69 and royal decree of 18 August 2025: temporary all-sector 180-hour overtime ceiling extended to all of 2025 (art. 154bis: assessment year 2026; art. 2751: remuneration paid up to 31 December 2025; annex III no. 45.2), effect 1 July 2025","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2025-07-18","passageId":"p-0d003ee94f4f6f0ed99a152e","quote":"Publicatie: 29 juli 2025"},{"id":"e2","sourceId":"programme-act-2025-07-18","passageId":"p-8f51c4d254188891ed8d1d75","quote":"HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK"},{"id":"e3","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e4","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"de woorden \"2024 en 2025\" worden vervangen door de woorden \"2024, 2025 en 2026\""},{"id":"e5","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025"},{"id":"e6","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e7","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"de woorden \"31 december 2024\" worden vervangen door de woorden \"31 december 2025\""},{"id":"e8","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd"},{"id":"e9","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e10","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-4da825fe1e39780057ba1c11","quote":"Publicatie: 22 augustus 2025"},{"id":"e11","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-668fec4074fd33185ff93162","quote":"worden de woorden \"tot en met 30 juni 2025\" vervangen door de woorden \"tot en met 31 december 2025\""},{"id":"e12","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-668fec4074fd33185ff93162","quote":"vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025"},{"id":"e13","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-46ae91778c1f0d43b9a1cf44","quote":"Dit besluit heeft uitwerking met ingang van 1 juli 2025."},{"id":"e14","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-04f4eae0bc2ba70c50e1eb45","quote":"het basiscontingent van 130 uren voor alle sectoren werd verhoogd tot 180 uren tot en met 30 juni 2025"},{"id":"e15","sourceId":"overtime-annex-iii-royal-decree-2025-08-18","passageId":"p-04f4eae0bc2ba70c50e1eb45","quote":"dat de programmawet van 18 juli 2025 voorziet in de verlenging van deze regeling tot 31 december 2025"},{"id":"e16","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het zevende lid wordt opgeheven"},{"id":"e17","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"en derde lid (opgeheven)"},{"id":"e19","sourceId":"circular-2025-c-53-overtime","passageId":"p-8c40651a50904483d3e73b2c","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend"},{"id":"e20","sourceId":"circular-2025-c-53-overtime","passageId":"p-55114c1cb6ff51c5c01afaee","quote":"Er is nu beslist om die tijdelijke verhoging van het aantal fiscaal voordelige overuren te verlengen tot 31.12.2025"},{"id":"e21","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-8cd3794a56b5bb88120d330f","quote":"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020 en 2021."},{"id":"e22","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-ac076f2346391004b686c29e","quote":"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 worden betaald of toegekend."},{"id":"e23","sourceId":"jobsdeal-act-2019-03-23","passageId":"p-4226b8ca2a4b8dce28f61eb4","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2019."},{"id":"e24","sourceId":"social-agreement-act-2021-12-12","passageId":"p-68a1bc1ff81acf5fdabf13a9","quote":"de woorden \"voor de aanslagjaren 2020 en 2021\" vervangen door de woorden \"voor de aanslagjaren 2020, 2021 en 2023\""},{"id":"e25","sourceId":"social-agreement-act-2021-12-12","passageId":"p-d8ec13402d2675427262e47e","quote":"en vanaf 1 januari 2022 tot en met 31 december 2022"},{"id":"e26","sourceId":"social-agreement-act-2021-12-12","passageId":"p-d8ec13402d2675427262e47e","quote":"voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd"},{"id":"e27","sourceId":"social-agreement-act-2021-12-12","passageId":"p-4605cce88ad3ee651a3ec062","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2021."},{"id":"e28","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-4123cde08d7215830c475750","quote":"(art. 7 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)"},{"id":"e29","sourceId":"income-tax-code-art-154bis-historical","passageId":"p-904ed118342857aa267dceea","quote":"(art. 6 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)"},{"id":"e30","sourceId":"programme-act-2025-07-18-erratum","passageId":"p-9dbd73a27df85a282cb21323","quote":"in artikel 66 dient te worden gelezen"},{"id":"e31","sourceId":"itc-annex-iii-student-work-royal-decree-2025-05-17","passageId":"p-1046f6332a67d11f29f342b2","quote":"In nummer 71. van de toepassingsregels van de bijlage III van het KB/WIB 92"},{"id":"e32","sourceId":"itc-annex-iii-student-work-royal-decree-2025-05-17","passageId":"p-1046f6332a67d11f29f342b2","quote":"worden de woorden \"gedurende 475 aangegeven uren\" vervangen door de woorden \"gedurende 650 aangegeven uren\""},{"id":"e33","sourceId":"income-tax-ratifying-act-2025-12-11","passageId":"p-0668fdb8f0f54bfd25dffa8e","quote":"het koninklijk besluit van 17 mei 2025 tot wijziging van de bijlage III van het KB/WIB 92 op het stuk van studentenarbeid"},{"id":"e34","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f5ff9910d58a05012d1ac260","quote":"vervangen door de woorden \"voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025\";"},{"id":"e35","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f5ff9910d58a05012d1ac260","quote":"in de tweede zin worden de woorden \"voor het aanslagjaar 2024\" vervangen door de woorden \"voor het aanslagjaar 2026\";"},{"id":"e36","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-113e5a3ed9cc0ab230fba418","quote":"in de eerste zin worden de woorden \"tot en met 31 december 2022\" vervangen door de woorden \"tot en met 31 december 2024\";"},{"id":"e37","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-113e5a3ed9cc0ab230fba418","quote":"vervangen door de woorden \"voor de bezoldigingen die in 2025 worden betaald of toegekend\";"},{"id":"e38","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-7642943eba86c5fd46c4ad46","quote":"Art. 8. Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend."},{"id":"e39","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e40","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-f86e806e252acbe87f81c5ab","quote":"de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend."},{"id":"e41","sourceId":"programme-act-2025-07-18","passageId":"p-afcde47aa5ecb7c400c805c6","quote":"de woorden \"30 juni 2025\" vervangen door de woorden \"31 december 2025\"."}],"actor":{"text":"The federal legislature and the King (Minister of Finance); the rules concern employees with overtime giving right to an overtime premium (art. 154bis WIB 92), employers withholding payroll tax on that overtime (art. 2751 WIB 92) and payroll withholding under annex III KB/WIB 92.","evidenceIds":["e2","e3","e6","e11"]},"action":{"text":"HISTORICAL rule (effect 1 July 2025; no longer for overtime worked from 1 January 2026): Chapter 9 of the Programme Act of 18 July 2025 ('extension of the existing overtime rules') extends the temporary raise of the overtime ceiling from 130 to 180 hours for all sectors: art. 65 replaces '2024 en 2025' with '2024, 2025 en 2026' in art. 154bis, third paragraph, and repeals the clause that limited assessment year 2026 to hours performed from 1 January to 30 June 2025; art. 66 replaces '31 december 2024' with '31 december 2025' in art. 2751, seventh paragraph, and repeals the clause that limited remuneration paid or granted in 2025 to hours performed from 1 January to 30 June 2025. The royal decree of 18 August 2025 replaces 'tot en met 30 juni 2025' with 'tot en met 31 december 2025' in annex III no. 45.2, third paragraph, KB/WIB 92.","evidenceIds":["e2","e4","e5","e7","e8","e11"]},"conditions":[{"text":"Both amended paragraphs were inserted by the Act of 23 March 2019 and amended by the Acts of 12 December 2021 and 31 July 2023, as the Programme Act recites; annex III was replaced by the royal decree of 12 December 2024 and amended by the royal decree of 17 May 2025.","evidenceIds":["e3","e6","e12"]},{"text":"The employer-side paragraph (art. 2751) is keyed to remuneration paid or granted in a period; the employee-side paragraph (art. 154bis) to assessment years. Guidance (circular 2025/C/53, coordinated text, not law) reproduces the resulting art. 2751 wording: 180 hours for remuneration paid or granted from 1 January 2019 to 31 December 2020 and from 1 January 2022 to 31 December 2025.","evidenceIds":["e4","e7","e8","e19","e20"]},{"text":"Recitals of the royal decree of 18 August 2025 (legislation, explanatory): the 130-hour base had been raised to 180 hours for all sectors up to 30 June 2025 under the interprofessional agreement, and the Programme Act of 18 July 2025 extends this to 31 December 2025.","evidenceIds":["e14","e15"]},{"text":"Earlier steps (legislation): art. 6 of the Act of 23 March 2019 inserted the employee paragraph of art. 154bis (180 hours for assessment years 2020 and 2021) and art. 7 the employer paragraph of art. 2751 (remuneration paid or granted from 1 January 2019 to 31 December 2020), with effect from 1 January 2019 (art. 8). Arts. 18 and 19 of the Act of 12 December 2021 (effect 1 July 2021, art. 20) added assessment year 2023 and remuneration paid or granted in 2022, the 2021 split, and for remuneration paid or granted in 2023 a condition that the 130 and 50 hours be performed from 1 January to 30 June 2023. The Act of 31 July 2023 implementing the 2023-2024 interprofessional framework (Gazette 5 September 2023, numac 2023044881) set the 180 hours for assessment years 2020, 2021, 2023, 2024 and 2025 (art. 6) and remuneration paid or granted up to 31 December 2024 (art. 7), and moved the condition on hours performed to assessment year 2026 and remuneration paid or granted in 2025, for hours performed from 1 January to 30 June 2025; it entered into force on 1 July 2023 for remuneration paid or granted from that date (art. 8).","evidenceIds":["e21","e22","e23","e24","e25","e26","e27","e28","e29","e34","e35","e36","e37","e38"]}],"exceptions":[{"text":"Not for exempt 'relance' hours: the employee reduction of art. 154bis and the employer exemption of art. 2751 do not apply to overtime that qualifies for the income tax exemption of art. 9 § 1 of the Act of 31 July 2023 (art. 9 § 3 of that Act). For 2025 that exemption covers the pay for 120 voluntary overtime hours performed under art. 2 of that Act from 1 January to 31 December 2025 (end date moved from 30 June 2025 by art. 68 of the Programme Act of 18 July 2025) and paid or granted by 31 December 2027 at the latest.","evidenceIds":["e39","e40","e41"]}],"timing":[{"text":"Programme Act published 29 July 2025; chapter 9 has effect from 1 July 2025 (art. 69). Royal decree published 22 August 2025, with effect from 1 July 2025 (art. 2).","evidenceIds":["e1","e9","e10","e13"]},{"text":"End of the temporary paragraphs (legislation): the Act of 15 July 2026 art. 48 repeals the seventh paragraph of art. 2751, and the income-2026 version of art. 154bis shows the third paragraph repealed; under art. 49 those changes take effect on 1 January 2026 and apply to overtime performed from that date, when 180 hours becomes the general ceiling.","evidenceIds":["e16","e17","e18"]},{"text":"The erratum to the Programme Act (Gazette, legislation) corrects only the typography of the article number in art. 66 ('2751'); it does not change the overtime rule.","evidenceIds":["e30"]},{"text":"The royal decree of 17 May 2025 that the decree of 18 August 2025 cites as amending annex III concerns only no. 71 (student work: 475 declared hours become 650); it was ratified by art. 2, 3° of the Act of 11 December 2025. It does not touch no. 45.2 on overtime.","evidenceIds":["e31","e32","e33"]}],"quantities":[{"text":"130 hours raised to 180 hours for all sectors: for the employee reduction up to assessment year 2026 (income 2025); for the employer exemption for remuneration paid or granted up to 31 December 2025.","evidenceIds":["e4","e7","e14"]}],"limitations":["Sources: Justel texts of the Programme Act of 18 July 2025 (programme-act-2025-07-18, LEGISLATION, text updated to 4 August 2026) and the royal decree of 18 August 2025 (overtime-annex-iii-royal-decree-2025-08-18, LEGISLATION); Act of 15 July 2026 (personal-income-tax-reform-act-2026-07-15) and the FisconetPlus income-2026 version of art. 154bis (legislation; FisconetPlus is an administrative consolidation, the Official Gazette text governs); circular 2025/C/53 is guidance (INSTRUCTION). The amending articles show only the replaced words, not the full paragraphs.","The Acts of 23 March 2019 (jobsdeal-act-2019-03-23), 12 December 2021 (social-agreement-act-2021-12-12) and 31 July 2023 (interprofessional-agreement-2023-2024-act-2023-07-31, numac 2023044881, as published) and the royal decree of 17 May 2025 (itc-annex-iii-student-work-royal-decree-2025-05-17, ratified by income-tax-ratifying-act-2025-12-11) are archived and read. The archived `various-fiscal-provisions-act-2023-07-31` is a different Act of 31 July 2023 (numac 2023044178) that amends neither art. 154bis nor art. 2751. The royal decree of 12 December 2024 publishes annex III only as an image, but the annex is archived as text from FisconetPlus (itc-royal-decree-annex-iii-income-2025 and itc-royal-decree-annex-iii-income-2026).","Open: remuneration paid in 2026 for overtime performed in 2025. The employer paragraph ends with remuneration paid or granted up to 31 December 2025 and the 2026 rules apply to overtime performed from 1 January 2026, so such remuneration appears to fall outside both the temporary paragraph and the 2026 text; no archived text says which ceiling or declaration code applies. See the art. 2751 (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7), art. 154bis (lk-afe1853b-9049-4d80-aa73-173dbe78ea04) and codes (lk-7801bf03-6473-42f5-a903-064dd8a2c1dd) propositions.","Notable for Flie: for remuneration paid or granted in 2025 the 180-hour ceiling did not depend on construction-site presence registration for any sector (it still did for the 280-hour road/rail ceiling), so for construction the registration mainly decided which code carried hours 131-180. Flie could at most supply overtime hour totals per worker by month performed and month paid; it must not decide ceilings or codes. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie. Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Annex III KB/WIB 92 is archived as text as `itc-royal-decree-annex-iii-income-2025` (income paid or granted from 1 January 2025) and `itc-royal-decree-annex-iii-income-2026` (from 1 January 2026), both FisconetPlus, and no. 45.2 was read. In the 2025 version the third paragraph (applicable from 1 July 2025 under the royal decree of 18 August 2025) raises 130 to 180 hours for all workers 'voor zover dat die bijkomende uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 31 december 2025': the date refers to when the hours were performed, not paid. This confirms the replacement of 'tot en met 30 juni 2025' by 'tot en met 31 december 2025' stated in the action. This withholding rule is keyed to hours performed and starts its period on 1 January 2023, while the art. 2751 paragraph is keyed to remuneration paid or granted. The 2026 version of no. 45.2 (effect 1 January 2026, royal decree of 24 July 2026) has 180 hours as the base with no date condition. The annex header also shows that the royal decree of 17 May 2025 concerns no. 71, not overtime, and was ratified by the Act of 11 December 2025 (both texts are archived, see the timing claims). The pre-2026 art. 2751 is now archived as `income-tax-code-art-275-1-historical` (FisconetPlus) and was read: its version applicable from 1 July 2025 states 180 hours for remuneration paid or granted from 1 January 2019 to 31 December 2020 and from 1 January 2022 to 31 December 2025, with the 2021 split, as the circular reproduces.","Overtime performed in 2025 and paid in 2026 stays open; one fact narrows it: annex IIIbis in the version of the royal decree of 22 July 2026 applies to all remuneration paid or granted from 1 January 2026 and has no code for the 2025 immovable-works or temporary hours (see lk-7801bf03-6473-42f5-a903-064dd8a2c1dd).","The same chapter 9 of the Programme Act of 18 July 2025 also extends the 'relance' hours, with effect from 1 July 2025 (art. 69): arts. 67 and 68 (p-a8497067759df0dfcd9fa88f, p-afcde47aa5ecb7c400c805c6) replace '30 juni 2025' by '31 december 2025' in art. 2, §§ 1 to 3, and art. 9, § 1, first paragraph, 3°, of the Act of 31 July 2023 (interprofessional-agreement-2023-2024-act-2023-07-31). Art. 2 raises the 100 hours of Labour Act art. 25bis, § 1, first paragraph, to 220 hours in all sectors for set periods, without the art. 29 § 1 overtime premium for these additional hours; art. 9 exempts pay for 120 such hours per period from income tax. Arts. 53 to 55 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10, p-9538f5ae2620ff4d1798990a, p-ce8b9af85c8cd411f28dd9ee, p-6b41d99aff1ab9f8a49869ef) add the period from 1 January to 31 March 2026. This record states the relance rules only as far as they limit arts. 154bis and 2751."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e9","e13"],"note":"Art. 69 of the Programme Act of 18 July 2025 and art. 2 of the royal decree of 18 August 2025: effect from 1 July 2025. The temporary 180 hours existed before that date under earlier acts, with other periods (see conditions)."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e16","e17","e18"],"note":"Exclusive, for overtime worked from this date: arts. 48 and 49 of the Act of 15 July 2026 repeal the temporary paragraph from 1 January 2026. For overtime worked in 2025 and paid in 2026 no archived text says which ceiling applies."},"verifiedOn":"2026-12-25"}}
```

## lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63

- inputSha256: `868bc0a1b5c30925d39c8bf8ec9058e72e83c9c91628013c8bae23b0383dc517`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-b00c63781bb8df69dc2a76f2 (context), programme-act-2023-12-22/p-8b65136e7210d0c3c44a10bd (cited), programme-act-2023-12-22/p-7f80a149d93a2988465ac9ff (cited), programme-act-2023-12-22/p-23029f801c1a859a5e5c6456 (cited), programme-act-2023-12-22/p-3cf4172f5b738f9cb2ca2e38 (cited), programme-act-2023-12-22/p-c91f1a025e84b7bee43538f3 (context), circular-2026-c-40-overtime-road-rail-works/p-596e6752503f43ff94af052a (context), circular-2026-c-40-overtime-road-rail-works/p-0aed704a21af0181cc9f28b5 (cited), circular-2026-c-40-overtime-road-rail-works/p-649b141c8c5c9cf338028392 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63","kind":"financial","title":"Fiscal work bonus (CIT 92, art. 289ter/1), historical figures for assessment year 2025 (income 2024): 33.14% of part A and 52.54% of part B of the social work bonus for reductions granted from 1 April 2024, base maximum EUR 710","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-8b65136e7210d0c3c44a10bd","quote":"- 33,14 pct. van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-8b65136e7210d0c3c44a10bd","quote":"- 52,54 pct. van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-8b65136e7210d0c3c44a10bd","quote":"2° in het derde lid wordt het bedrag \"570 euro\" vervangen door het bedrag \"710 euro\";"},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-7f80a149d93a2988465ac9ff","quote":"Art. 20. Artikel 19, 1°, is van toepassing op de verminderingen van de persoonlijke bijdragen van sociale zekerheid die vanaf 1 april 2024 worden verleend."},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-23029f801c1a859a5e5c6456","quote":"Artikel 19, 2°, is van toepassing vanaf aanslagjaar 2025."},{"id":"e6","sourceId":"programme-act-2023-12-22","passageId":"p-3cf4172f5b738f9cb2ca2e38","quote":"Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026."},{"id":"e7","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-0aed704a21af0181cc9f28b5","quote":"Voor het inkomstenjaar 2024, aanslagjaar 2025"}],"actor":{"text":"Employees receiving the social work bonus (reduction of personal social security contributions) under the Act of 20 December 1999.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL figures (income 2024): the tax credit was 33.14% of the part A reduction and 52.54% of the part B reduction actually granted on pay of the taxable period, up to a base maximum of EUR 710.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The percentages apply to reductions granted from 1 April 2024; the base maximum was raised from EUR 570 to EUR 710 for assessment year 2025.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"33.14% (part A), 52.54% (part B); base maximum EUR 710.","evidenceIds":["e1","e2","e3"]}],"limitations":["Split on 25 December 2026 from lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed, which joined rules with different periods. This record holds assessment year 2025.","The figures are those of the adopted Act (Programme Act of 22 December 2023, arts. 19 and 20). The bill text DOC 55 3697/016 had the same figures and is not used as evidence.","Next year: lk-5f4a6518-01f7-4386-b787-09ed1438a54e. The percentages for reductions granted before 1 April 2024 are not recorded here.","The base maximum is an amount that is indexed each year; the indexed maximum for assessment year 2025 is not archived.","In practice the fiscal work bonus is granted through payroll withholding tax; that mechanism is in the withholding tax rules, not in these passages. Flie does not compute withholding tax.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed","evidenceIds":["e1","e2","e3"],"note":"This record holds assessment year 2025."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5","e7"],"note":"Art. 20: the percentages apply to reductions granted from 1 April 2024. The maximum of EUR 710 applies to the whole of assessment year 2025, that is income year 2024 (correspondence quoted from a circular of the FPS Finance)."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6"],"note":"Exclusive, read as the end of income year 2024. From assessment year 2026 the base maximum is EUR 765; the percentages did not change then."},"verifiedOn":"2026-12-25"}}
```

## lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89

- inputSha256: `7af4d58cf6fbd85273e7cf732a8441a77b97c351c19e72fc08cbbbd4ff87f6ed`
- dependencyDigests: `{}`
- passages: pc200-cao-2025-09-11-construction-white-collar-pension/p-16d61760480ab78232eb2d10 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-6c98c6803c77f1ee4bf27f3a (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-29d75c374689b84e997fab85 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-7b08dfbd335b036a065fe454 (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-366a1694db94c97fb1b8748e (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-d7a2c70040adb821ce24129c (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-7f6c4f25e168c46852076071 (context), pc200-cao-2025-09-11-construction-white-collar-pension/p-af80d2df0f31afdf17895d20 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-35915c67895f55555d7a2b00 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-02453ef9d839eced1f9d39e0 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-e46c43c7b632a676560af09f (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-fa208103d8c486fc8f3b4d54 (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-e6bb0c60b2fadfdcd2489558 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-ec0d2f64432b495c0dfbd91f (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-7803a5beb92e6770f9abadff (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-17a532824c3ecaee7cbd8350 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-d14b29893114de825791bf1c (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-20e05e9cb495fc4d3db1dc71 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cba0f2e6063c52bce540eb86 (context), pc200-pension-binding-royal-decree-2025-08-29/p-f9741516433e976c13896263 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-ef21cba3e604c6fff2f2dad2 (context), pc200-pension-binding-royal-decree-2025-08-29/p-6e2f8d09255341a390ff601f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-442eec56a905a90168046243 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-fecacf755ae153bc67d6f950 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-e2fba0b44943d9d6875a157b (context), pc200-pension-binding-royal-decree-2025-08-29/p-92660ca9d1390e4355ac2640 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-52d95bf356eb0e5a354abf4d (context), pc200-pension-binding-royal-decree-2026-03-01/p-3c6e9e9b9ffd2d3e2eb77446 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-c1a5f77a0e869f3d63ac406c (context), pc200-pension-binding-royal-decree-2026-03-01/p-6789bf04c4eb374275870312 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-e144dbb45576abdbb13e0588 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-0e56a54fd3ebd06863cbe1fd (context), pc200-pension-binding-royal-decree-2026-03-01/p-c36516ca13e7520d9f8a9d03 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-eae6eee0c290259a98aedabd (context), pc200-pension-binding-royal-decree-2025-08-29/p-3df1f5fab22c1387e0182833 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-f20deb30ba712eb6ca2d55e8 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-4e4410fa8efecd357e316d32 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fb35debc8dcff33105da45b0 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fa19c87496731ddf5a20fa86 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-d407d2f03b77bf31ad0d399d (context), pc200-pension-binding-royal-decree-2025-08-29/p-c65b2a08fd4d86685d7a3de6 (context), pc200-pension-binding-royal-decree-2025-08-29/p-53df2c7a5c3642992b1c948f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-35a283af671aea619a1675b6 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-949f951921da063c949e0111 (context), pc200-pension-binding-royal-decree-2025-08-29/p-a4b0dbefbd0e551024a51d3b (context), pc200-pension-binding-royal-decree-2025-08-29/p-daa7aaef9c7e0b55ea9d9245 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-c00a7bfbe0221a223030fcbb (context), pc200-pension-binding-royal-decree-2025-08-29/p-7942b847ba04e8fbceff9045 (context), pc200-pension-binding-royal-decree-2025-08-29/p-ae31450c948c9df8d8008ed7 (context), pc200-pension-binding-royal-decree-2025-08-29/p-e6271c54b721f154fdee079c (context), pc200-pension-binding-royal-decree-2025-08-29/p-9f402fe4a31fe3ad2e4e918a (cited), pc200-pension-binding-royal-decree-2025-08-29/p-87ca3f31ffbd37ee40c0b0e9 (context), pc200-pension-binding-royal-decree-2025-08-29/p-5702cf43fd3e0c0197996237 (context), pc200-pension-binding-royal-decree-2025-08-29/p-c5cb3ebb101484d6dbc7295e (cited), pc200-pension-binding-royal-decree-2025-08-29/p-bef70ba90898fa1fc32f5f6c (cited), pc200-pension-binding-royal-decree-2025-08-29/p-c666011bca7d3032f1b51a6d (cited), pc200-pension-binding-royal-decree-2025-08-29/p-aaccf3c6cf3fc76605f8bce1 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fe5f3d4ea1deb35ae45971be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89","kind":"financial","title":"PC 200 construction white-collar sector pension, 1 January to 31 December 2026 (CAO 13 March 2025, 192922, art. 11, as amended by CAO 11 September 2025, 195635, art. 2): global employer contribution 2.23% of the reference salary, collected by RSZ; reference salary = gross salary under DmfA codes 1, 3, 4, 14 and 15 x 1.0368","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-16d61760480ab78232eb2d10","quote":"passing op de Werkgevers en de Bedienden Onder-"},{"id":"e2","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-16d61760480ab78232eb2d10","quote":"nemingsactiviteit Bouw die ressorteren onder het"},{"id":"e3","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"§2 Met ingang van 1 januari 2026 wordt de"},{"id":"e4","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"2,23 % van het referteloon."},{"id":"e5","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"bijdrage van 8,86%, is gelijk aan 2,105%"},{"id":"e6","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"0,085% van het referteloon;"},{"id":"e7","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"beheerskosten, gelijk aan 0,04% van het"},{"id":"e8","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e9","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-d7a2c70040adb821ce24129c","quote":"§3 De globale patronale bijdrage, zal door de"},{"id":"e10","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-d7a2c70040adb821ce24129c","quote":"Rijksdienst voor Sociale Zekerheid (RSZ),"},{"id":"e11","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-6c98c6803c77f1ee4bf27f3a","quote":"DmfA bezoldigingscode 15."},{"id":"e12","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-6c98c6803c77f1ee4bf27f3a","quote":"Bijgevolg is het referteloon, zoals vermeld in artikel"},{"id":"e13","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"aangegeven met DmfA bezoldigingscodes 1,3,4, 14"},{"id":"e14","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"en 15, zoals dit uitdrukkelijk blijkt uit de betrokken"},{"id":"e15","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"1,0368."},{"id":"e16","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-35915c67895f55555d7a2b00","quote":"werking op 1 januari 2026 en wordt gesloten voor on-"},{"id":"e17","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-fa208103d8c486fc8f3b4d54","quote":"in werking op 1 januari 2026 en wordt gesloten"},{"id":"e18","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-fa208103d8c486fc8f3b4d54","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e19","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7803a5beb92e6770f9abadff","quote":"1,80% van het referteloon voor een"},{"id":"e20","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7803a5beb92e6770f9abadff","quote":"kwartaal, vanaf 1 januari 2026;"},{"id":"e21","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"in werking op 1 januari 2027 en wordt gesloten"},{"id":"e22","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e23","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"192922/CO/200) die de collectieve"},{"id":"e24","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-f9741516433e976c13896263","quote":"Inhoudstafel van 2 oktober 2025"},{"id":"e25","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-6e2f8d09255341a390ff601f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 maart 2025"},{"id":"e26","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-442eec56a905a90168046243","quote":"(Overeenkomst geregistreerd op 7 april 2025 onder het nummer 192922/CO/200)"},{"id":"e27","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-92660ca9d1390e4355ac2640","quote":"opgetrokken naar 2,23 pct. van het referteloon."},{"id":"e28","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-3c6e9e9b9ffd2d3e2eb77446","quote":"Inhoudstafel van 13 maart 2026"},{"id":"e29","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-6789bf04c4eb374275870312","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2025"},{"id":"e30","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-e144dbb45576abdbb13e0588","quote":"(Overeenkomst geregistreerd op 6 oktober 2025 onder het nummer 195635/CO/200)"},{"id":"e31","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e32","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"zoals vermeld in artikel 4.28 van het Pensioenreglement"},{"id":"e33","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-f20deb30ba712eb6ca2d55e8","quote":"alsook vanaf 1 januari 2024 met DmfA bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e34","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"De Werkgevers, die voor al hun Bedienden Ondernemingsactiviteit Bouw uiterlijk op 1 januari 2023 in de betrokken Technische Bedrijfseenheid reeds voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw, worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw"},{"id":"e35","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"op voorwaarde dat zij aantonen dat zij op dat moment voor al hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn"},{"id":"e36","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"in zoverre en voor zolang de ondernemingspensioenstelsels van de betrokken Werkgevers te allen tijde gelijkwaardig zijn"},{"id":"e37","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest"},{"id":"e38","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw."},{"id":"e39","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging"},{"id":"e40","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200"},{"id":"e41","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging"},{"id":"e42","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"De datum op de poststempel geldt als bewijs van verzending."},{"id":"e43","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen."},{"id":"e44","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de betrokken Werkgever voor alle arbeiders of een deel van de arbeiders die hij tewerkstelt valt onder de bevoegdheid van PC 124;"},{"id":"e45","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de PC 200 Bedienden volledig of deels tewerkgesteld zijn in de Ondernemingsactiviteit Bouw, en;"},{"id":"e46","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de PC 200 Bedienden door de betrokken Werkgever tewerkgesteld worden in een Technische Bedrijfseenheid waarin deze Werkgever ook arbeiders tewerkstelt waarvoor hij valt onder de bevoegdheid van PC 124."},{"id":"e47","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fecacf755ae153bc67d6f950","quote":"die werkzaam zijn in de Ondernemingsactiviteit Bouw (met uitsluiting van de studenten en leerlingen)"},{"id":"e48","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-3df1f5fab22c1387e0182833","quote":"personen tewerkgesteld als uitzendkracht, via uitzendarbeid of terbeschikkingstelling, alsook deze tewerkgesteld krachtens een overeenkomst voor studentenarbeid, leerovereenkomst of leerverbintenis, niet beschouwd worden als Bediende."},{"id":"e49","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-9f402fe4a31fe3ad2e4e918a","quote":"beschouwd als Bedienden Ondernemingsactiviteit Bouw indien het hoogste aantal arbeiders van de Werkgever ressorteert onder PC 124;"},{"id":"e50","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-92660ca9d1390e4355ac2640","quote":"wordt de globale patronale bijdrage voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw opgetrokken naar 2,23 pct. van het referteloon."},{"id":"e51","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-c5cb3ebb101484d6dbc7295e","quote":"Bedienden Ondernemingsactiviteit Bouw, die hun wettelijk (vervroegd) pensioen hebben opgenomen, maar verder of opnieuw tewerkgesteld worden met een arbeidsovereenkomst gesloten met een Werkgever"},{"id":"e52","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-c5cb3ebb101484d6dbc7295e","quote":"in het kader van \"toegelaten arbeid voor gepensioneerden\", blijven of worden niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw"},{"id":"e53","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-c5cb3ebb101484d6dbc7295e","quote":"blijven aangesloten aan het SAP Bedienden Ondernemingsactiviteit Bouw tot aan hun uittreding, pensionering of overlijden."},{"id":"e54","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-c666011bca7d3032f1b51a6d","quote":"5.4. De aansluiting houdt op voor alle Aangeslotenen die Pensioneren, ook al zijn ze vervolgens opnieuw of blijven ze verbonden met een arbeidsovereenkomst."},{"id":"e55","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-bef70ba90898fa1fc32f5f6c","quote":"die na een initiële uitsluiting uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw heeft geopteerd voor deelname"},{"id":"e56","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-bef70ba90898fa1fc32f5f6c","quote":"die gebruik hebben gemaakt van hun wettelijk weigeringsrecht"},{"id":"e57","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-bef70ba90898fa1fc32f5f6c","quote":"niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw en dit tot zolang dit weigeringsrecht verder uitwerking heeft."}],"actor":{"text":"Employers and white-collar employees in construction business activity ('Bedienden Ondernemingsactiviteit Bouw') under the auxiliary joint committee for white-collar workers (PC 200) within the scope of the sector pension agreement of 13 March 2025 (192922/CO/200); a PC 200 employer without manual workers under PC 124 is not covered (see the scope condition).","evidenceIds":["e1","e2","e44","e46"]},"action":{"text":"From 1 January 2026 until 31 December 2026 the employer owes, for each active member of the sector pension scheme, a global employer contribution of 2.23% of the reference salary, collected by RSZ under art. 7 of the Act of 7 January 1958 on subsistence funds. White-collar employees who are not members, and excluded employers, are named in the exceptions below.","evidenceIds":["e3","e4","e9","e10","e27","e50","e21","e22","e23"]},"conditions":[{"text":"Reference salary (art. 11 of 192922 and art. 4.28 of the pension rules, as amended by art. 2 of 195635): the gross salary subject to social security contributions declared under DmfA remuneration codes 1, 3, 4, 14 and 15, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368. Code 15 is the new DmfA code created after the change in the law on annual holidays for workers who fall ill during their holiday and on holiday pay for carried-over days.","evidenceIds":["e11","e12","e13","e14","e15","e31","e32","e33"]},{"text":"Scope (art. 2 § 1 of 192922): the agreement applies to PC 200 employers and the PC 200 white-collar employees they employ only if, cumulatively, (i) the employer falls under PC 124 for all or part of its manual workers, (ii) the PC 200 employees work wholly or partly in the construction business activity, and (iii) they are employed in a technical business unit in which the employer also employs manual workers under PC 124. Students and apprentices are not covered (art. 1), and the pension rules do not count temporary agency workers as white-collar employees of the scheme (art. 4.5). Where the manual workers of the business unit fall under PC 124 and other joint committees, PC 200 employees with supporting tasks, or tasks in several activities, belong to the scheme if the largest number of the employer's manual workers (in full-time equivalents) falls under PC 124; art. 2 § 4 sets the reference dates and the rule for equal numbers.","evidenceIds":["e44","e45","e46","e47","e48","e49"]}],"exceptions":[{"text":"Exclusion (art. 10 § 1 of 192922): employers that, by 1 January 2023 at the latest, already provided for all their construction-activity white-collar employees in the technical business unit concerned one or more company-level supplementary pension schemes at least equivalent to the sector scheme are excluded from its scope, under the rules of annex 2; employers founded, or first falling within the scheme because of changed circumstances, on or after 1 January 2023 may also be excluded if they prove such an equivalent scheme at that time. The exclusion lasts only as long as the company scheme stays equivalent and the annex 2 conditions are met.","evidenceIds":["e34","e35","e36"]},{"text":"An earlier exclusion does not continue by itself in 2026 (annex 2, art. 4 § 1): the employer had to send the organiser of the scheme its declaration and an actuarial certificate by registered letter by 15 September 2025; excluded employers without a valid request by that date have fallen under the sector scheme since 1 January 2026. Employers founded or first falling within the scheme on or after 1 January 2023 must send the organiser the declaration, the actuarial certificate and the supporting documents by registered letter as soon as possible after the founding or legal change, or after they first fall under PC 200 for these white-collar employees, first employ them or first fall under PC 124 for part of their manual workers. For an exemption that starts at once, the organiser must have received all these documents at the latest 6 months after that founding, change or date; the postmark date counts as proof of sending. The request can be made only once, and declarations and certificates submitted after those 6 months are not taken into account (annex 2, art. 4 § 2).","evidenceIds":["e37","e38","e39","e40","e41","e42","e43"]},{"text":"Working pensioners (art. 4 § 2 of 192922; art. 5.4 of the pension rules): white-collar employees who have taken their statutory (early) pension and continue or resume work under an employment contract as permitted work for pensioners do not remain or become members of the scheme. The contribution is due for each active member, so it is not due for them.","evidenceIds":["e51","e52","e53","e54","e50"]},{"text":"Refusal (art. 4 § 3 of 192922): where an initially excluded employer later chooses to join the sector scheme, employees who used their statutory right to refuse the change are not members for as long as that refusal has effect.","evidenceIds":["e55","e56","e57"]}],"timing":[{"text":"Agreement 192922 in force 1 January 2026 for an indefinite period (art. 12 § 1); it replaces the agreements of 8 December 2022 (177842/CO/200) and 14 September 2023 (182603/CO/200). Amending agreement 195635 in force 1 January 2026 for an indefinite period (art. 3 § 1).","evidenceIds":["e16","e17","e18"]},{"text":"From 1 January 2027 the agreement of 8 October 2026 (202739/CO/200) replaces 192922 (its art. 12 § 1).","evidenceIds":["e21","e22","e23"]},{"text":"Agreement 192922 generally binding by royal decree of 29 August 2025 (Official Gazette 2 October 2025), whose annex reproduces it (registered 7 April 2025) with its annexed pension rules; amending agreement 195635 generally binding by royal decree of 1 March 2026 (Official Gazette 13 March 2026), whose annex reproduces it (registered 6 October 2025).","evidenceIds":["e24","e25","e26","e28","e29","e30"]}],"quantities":[{"text":"2.23% in total, split into 2.105% for the pension commitment (pension contribution, buffer and the 8.86% special RSZ contribution), 0.085% for the solidarity commitment and 0.04% for management costs; the multiplication by 1.0368 is implemented by raising those percentages accordingly.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Pension contribution credited to the members' individual accounts: 1.80% of the reference salary per quarter from 1 January 2026 (art. 11 § 4).","evidenceIds":["e19","e20"]}],"limitations":["Sources: deposited PC 200 agreements of 13 March 2025 (192922/CO/200, pc200-cao-2025-03-13-construction-white-collar-pension) and 11 September 2025 (195635/CO/200, pc200-cao-2025-09-11-construction-white-collar-pension); collective agreements, not legislation. Binding royal decrees, now archived and confirming FOD WASO's agreement search read 8 December 2026: 29 August 2025 (Official Gazette 2 October 2025, numac 2025005287, pc200-pension-binding-royal-decree-2025-08-29) for 192922 and 1 March 2026 (Official Gazette 13 March 2026, numac 2025203576, pc200-pension-binding-royal-decree-2026-03-01) for 195635. The Gazette annexes match the deposited texts quoted here (compared 9 December 2026; the Gazette writes 'pct.' for '%').","Art. 11 § 1 of 192922 describes the 2023-2025 financing (1.28% plus 0.02% for management costs) and the reference salary with codes 1, 3, 4 and 14; art. 2 of 195635 restates the reference salary with code 15. 192922 does not name the agreement of 20 February 2024 (186314/CO/200, see lk-54f4d192), whose code-14 rule it restates. Which payments DmfA code 15 covers is not stated beyond the reason given in art. 2 of 195635.","Applies only from 1 January to 31 December 2026: the agreement of 8 October 2026 (202739/CO/200) replaces 192922 from 1 January 2027 and keeps the 2.23% until 1 January 2030 (next version: lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4). Its binding royal decree had not been issued on 8 December 2026. The archived texts do not say whether the general binding effect of 192922 ends on the same day for an employer that is not bound by agreement 202739 in another way.","For Flie: concerns PC 200 white-collar staff of construction companies, not PC 124 manual workers. RSZ collects the contribution through the DmfA, which Flie does not produce; Flie computes no pension and at most shows these values as reference with their source.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","What the amending agreements change: the agreement of 20 February 2024 (186314, lk-54f4d192) added DmfA code 14 to the reference salary from 1 January 2024 (after the royal decree of 28 September 2023 on the offsetting of white-collar departure holiday pay); the agreement of 11 September 2025 (195635) adds code 15 from 1 January 2026 to both art. 11 of 192922 and art. 4.28 of the pension rules. Art. 4.28 (i) of the pension rules as annexed to 192922 in the Gazette (evidence e33) still lists codes 1, 3, 4 and 14 only; 195635 amends it from the same date, so the 2026 reference salary includes code 15. The multiplier 1.0368 is unchanged throughout.","The equivalence test for company schemes (annex 2 of 192922, art. 3, passages p-cccdca6b0766c20fca88d735 to p-4de35b16a1217acba2b8fd3a of pc200-pension-binding-royal-decree-2025-08-29) is not stated in this record.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Annex 2, art. 4 § 2, of 192922: the text sets the limit on the date by which the organiser must have received the documents, and adds that the postmark date counts as proof of sending; it does not say whether a letter posted within the 6 months but received later is in time."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3","e16","e17"],"note":"Art. 12 § 1 of agreement 192922 and art. 3 § 1 of agreement 195635; the 2.23% itself applies from the same day (art. 11 § 2)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e21","e22","e23"],"note":"Exclusive: the last day is 31 December 2026. Agreement 202739 of 8 October 2026 enters into force on 1 January 2027 and replaces 192922."},"verifiedOn":"2026-12-25"}}
```

## lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc

- inputSha256: `fb33b5622faf64dbb122ce2c4510244030be54d4421c2f508066750da6857097`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-edc060ba716d6479065d7fd7 (context), pc124-training-employment-cao-2021-12-16/p-629c777fcf0d167ccf2d736c (cited), pc124-training-employment-cao-2021-12-16/p-2ec382bb78d5af87b807cd43 (context), pc124-training-employment-cao-2021-12-16/p-e8ecb322b4eee6b04224865a (cited), pc124-training-employment-cao-2021-12-16/p-d384a3d8257f36907a3ceb98 (cited), pc124-training-employment-cao-2021-12-16/p-ba088acb410d403240c0918b (context), pc124-training-employment-cao-2021-12-16/p-c7256056988e0c8c23a7b7a4 (context), pc124-training-employment-cao-2021-12-16/p-e091b962b8895edd79bb0faf (cited), pc124-training-employment-cao-2021-12-16/p-63614f227be4331467de9740 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a68d5f1da3c7c6d9c6998080 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-9970c457d749caf1cde21394 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-91dfe164eb42e539457dcba7 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0bf86f4b71cd13b9acd83447 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-5a0fc4c9de80002889a0f837 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-f382171b5dd06a4d658b1a6d (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-18273e6b5f913087acec935f (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-2179d509b7516c1465eba1d2 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-330aec7694b59b72192fb91e (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a7bab99b026ba7588647e0d1 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-d5f623e0e6a30c7bc4ac8aaa (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-6eae464f7491dd406a1cd942 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-8ec4c463cdd05a2ba28d821d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc","kind":"financial","title":"PC 124 training CAO 2021 arts. 12 § 1 and 13 §§ 1-2 (historical, 1 September 2021 to 31 December 2022): Constructiv premiums of EUR 400 and EUR 500 for young people progressing in two- or three-year recognised alternating training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"Artikel 12. § 1. Wanneer een door de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"twee jaar wordt georganiseerd, dan wordt door"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"Constructiv een aanmoedigingspremie van € 400"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"eerste jaar heeft voltooid, op voorwaarde dat hij aan"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"het einde van het eerste kwartaal van zijn tweede"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"de premie ten vroegste betaald de tweede maand"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-629c777fcf0d167ccf2d736c","quote":"van het eerste opleidingsjaar."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"Beheerscomité is erkend, over een duurtijd van drie"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"een aanmoedigingspremie van € 400 toegekend"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"aan de jongere op voorwaarde dat hij aan het einde"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e8ecb322b4eee6b04224865a","quote":"van het tweede opleidingsjaar."},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"§ 2. Wanneer de jongere met succes zijn tweede"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"Constructiv een aanmoedigingspremie van € 500"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"aan het einde van het eerste kwartaal van zijn derde"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d384a3d8257f36907a3ceb98","quote":"de premie ten vroegste betaald eind december van"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e091b962b8895edd79bb0faf","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Het 1ste lid van artikel 13, § 1 moet als volgt"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"zijn eerste opleidingsjaar heeft voltooid op"},{"id":"e20","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e21","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e22","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e23","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e24","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-9970c457d749caf1cde21394","quote":"over een duurtijd van drie jaar wordt georganiseerd, wordt door Constructiv een aanmoedigingspremie van 400 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn tweede opleidingsjaar nog actief is."},{"id":"e25","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-5a0fc4c9de80002889a0f837","quote":"(Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)"},{"id":"e26","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-2179d509b7516c1465eba1d2","quote":"une prime d'encouragement de 400 EUR est octroyée par Constructiv au jeune qui a terminé avec succès sa première année pour autant qu'il soit toujours actif à la fin du premier trimestre de sa deuxième année de formation."},{"id":"e27","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-2179d509b7516c1465eba1d2","quote":"la prime est payée au plus tôt le deuxième mois du premier trimestre qui suit la deuxième année de formation."},{"id":"e28","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-91dfe164eb42e539457dcba7","quote":"op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is."},{"id":"e29","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-330aec7694b59b72192fb91e","quote":"pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e33","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e34","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-8ec4c463cdd05a2ba28d821d","quote":"Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III."}],"actor":{"text":"Young person in an alternating training organised by the communities or regions and recognised by Constructiv's management committee under art. 2 § 3, lasting two or three years.","evidenceIds":["e1","e2","e8"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): Receives from Constructiv EUR 400 after the first training year and, in a three-year training, EUR 500 after successfully completing the second training year.","evidenceIds":["e3","e9","e12","e13"]},"conditions":[{"text":"Two-year training (art. 12 § 1): the first year was successfully completed and the young person is still active at the end of the first quarter of the second training year.","evidenceIds":["e4","e5"]},{"text":"Three-year training (art. 13 § 1): the young person is still active at the end of the first quarter of the second training year; the French text, in the deposited agreement and in the French Gazette annex, also requires a successfully completed first year, which the Dutch text (deposited and Gazette) does not repeat (see limitations); the registry's erratum to the 2023 successor agreement adds that condition to the equivalent Dutch paragraph, matching the French.","evidenceIds":["e9","e10","e18","e19","e24","e26"]},{"text":"Three-year training, EUR 500 (art. 13 § 2): the second training year was successfully completed and the young person is still active at the end of the first quarter of the third training year.","evidenceIds":["e12","e14","e28","e29"]}],"exceptions":[{"text":"Paid within the limits of Constructiv's available resources (art. 15).","evidenceIds":["e16"]}],"timing":[{"text":"EUR 400 in a two-year training: paid at the earliest in the second month of the first quarter after the end of the first training year.","evidenceIds":["e6","e7"]},{"text":"EUR 400 in a three-year training: paid at the earliest in the second month of the first quarter after the end of the second training year, as the text reads.","evidenceIds":["e11","e27"]},{"text":"EUR 500: paid at the earliest at the end of December of the third training year.","evidenceIds":["e15"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022. It keeps its effects for the duration of agreements concluded in that period under Title II and Title III, chapter 5 (art. 75, second paragraph).","evidenceIds":["e17","e33","e34"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. The French Gazette text reproduces the same agreement as annex 1 with the same registration. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e20","e21","e22","e23","e25","e30","e31","e32"]}],"quantities":[{"text":"EUR 400 and EUR 500.","evidenceIds":["e3","e9","e13"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-629c777fcf0d167ccf2d736c, p-e8ecb322b4eee6b04224865a and p-d384a3d8257f36907a3ceb98; art. 15 (p-e091b962b8895edd79bb0faf, also assigned) for the budget limit).","Text differences: the Dutch art. 13 § 1 omits 'met succes zijn eerste jaar heeft voltooid' while the French column requires a successfully completed first year ('qui a terminé avec succès sa première année'); for the 2023 successor CAO the registry's erratum printed on page 1 of the archived copy (pc124-cao-2023-06-26-training-employment) corrects exactly this Dutch paragraph to '... die met succes zijn eerste opleidingsjaar heeft voltooid op voorwaarde dat ...' (proposition lk-2a6e913a, P1-039), so the French reading was kept for the successor. Whether the same applies to this 2021 text was not settled: both Gazette annexes of the royal decree of 7 October 2022 keep the difference (see the Gazette limitation below). Language difference in a historical text; documentation only. Both columns of art. 13 § 1 set payment after the second training year ('suit la deuxième année'). In art. 13 § 2 a line is missing from the deposited PDF text layer in both columns (between 'aanmoedigingspremie van € 500' and 'aan het einde van het eerste kwartaal van zijn derde'); the Gazette annexes give the full wording, 'op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is' (Dutch, e28) and 'pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation' (French, e29), which confirms the reading.","The premiums are paid by Constructiv to the young person, not by the employer.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr) was read on 9 December 2026 for arts. 13 and 41 only; it differs from the deposited French column editorially ('EUR' for '€', 'six' for '6').","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Gazette annexes (evidence e24 to e29): annex 1 to the royal decree of 7 October 2022 reproduces the Dutch art. 13, § 1 without the condition of a successfully completed first year, as in the deposited Dutch column, and the French annex 1 (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, passage p-2179d509b7516c1465eba1d2, read 9 December 2026) keeps the French reading 'au jeune qui a terminé avec succès sa première année', as in the deposited French column. Both languages of the Official Gazette therefore keep the difference; the publication does not settle it. Art. 12, § 1 (two-year training) states the condition in the Dutch Gazette text too ('aan de jongere die met succes zijn eerste jaar heeft voltooid'). The difference stays documentation only (row 32 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Binding status under art. 32 of the Act of 5 December 1968: the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e33"],"note":"Art. 75: the agreement entered into force on 1 September 2021. This is the start under the agreement itself; it is generally binding only from 30 January 2022 (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e33","e34"],"note":"Exclusive. Art. 75: the agreement ended on 31 December 2022. It keeps its effects for the duration of agreements concluded between 1 September 2021 and 31 December 2022 under Title II and Title III, chapter 5; that covers arts. 12 and 13 (Title II), so for such a running agreement the rule can still have applied after this date."},"verifiedOn":"2026-12-25"}}
```

## lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383

- inputSha256: `55d487c7de52ac7acc6b6c8e377bc2f28a61100322de92e70d9d9042dffd5fdd`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18-recopy-2026-12/p-5c7b78694fe26405fdf8de00 (context), royal-decree-1974-04-18-recopy-2026-12/p-83a08af0e2c4231ecb111f27 (cited), royal-decree-1974-04-18-recopy-2026-12/p-12b2e29241b8ccc9a9cdde6d (context), fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (context), fps-employment-posting-sheet-pc124-en/p-7a8c3d24f71275b4942f1c09 (cited), fps-employment-posting-sheet-pc124-en/p-6c4483c7d8d619052c6b29d4 (cited), fps-employment-posting-sheet-pc124-en/p-f0e8a44a011b49a422cf011f (context), pc124-public-holidays-replacement-binding-2026-09-07/p-b389332a5b7e523a460442d9 (context), pc124-public-holidays-replacement-binding-2026-09-07/p-2aecb1e98d1ef99b45a87529 (cited), pc124-public-holidays-replacement-binding-2026-09-07/p-03eba25de0f4531b40fd4ff4 (context), royal-decree-1974-04-18-recopy-2026-12/p-f7a2be83e993b376051eaa1e (context), royal-decree-1974-04-18-recopy-2026-12/p-e6816936f0d946b8a2fbd7c0 (cited), royal-decree-1974-04-18-recopy-2026-12/p-da6dece069ecd28a5566177a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383","kind":"definition","title":"The ten public holidays on which employees may not be put to work: 1 January, Easter Monday, 1 May, Ascension Day, Whit Monday, 21 July, 15 August, 1 November, 11 November and 25 December (royal decree of 18 April 1974, art. 1); also for PC 124 and posting employers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18-recopy-2026-12","passageId":"p-83a08af0e2c4231ecb111f27","quote":"De tien feestdagen tijdens welke de werknemers krachtens de wet van 4 januari 1974 niet mogen worden tewerkgesteld, zijn :\n1 januari;\nPaasmaandag;\n1 mei;\nHemelvaartsdag;"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7a8c3d24f71275b4942f1c09","quote":"10 Public Holidays (R.D.18 April 1974 art.1) :"},{"id":"e3","sourceId":"royal-decree-1974-04-18-recopy-2026-12","passageId":"p-83a08af0e2c4231ecb111f27","quote":"Pinkstermaandag;\n21 juli;\nTenhemelopneming;\nAllerheiligen;\n11 november;\nKerstmis."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7a8c3d24f71275b4942f1c09","quote":"• New Year's Day (1/1)\n• Easter Monday\n• Labour Day (1/5)\n• Ascension\n• Whit Monday"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"• National Holiday (21/7)\n• Ascension (15/8)\n• All Saints day (1/11)\n• Armistice Day (11/11)\n• Christmas (25/12)"},{"id":"e6","sourceId":"royal-decree-1974-04-18-recopy-2026-12","passageId":"p-83a08af0e2c4231ecb111f27","quote":"Wanneer een of meer van die feestdagen voor bepaalde bedrijfstakken worden vervangen, mogen die vervangingen jaarlijks geen verplichting meebrengen om voor een kleiner aantal feestdagen loon uit te betalen."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6c4483c7d8d619052c6b29d4","quote":"Decision of 10/02/2022 concerning the replacement of public holidays in in period 2023-2026 (R.D."},{"id":"e8","sourceId":"pc124-public-holidays-replacement-binding-2026-09-07","passageId":"p-2aecb1e98d1ef99b45a87529","quote":"Artikel 1. De in bijlage overgenomen beslissing van 2 juli 2026 van het Paritair Comité voor het bouwbedrijf betreffende de vervanging van feestdagen in de periode 2027-2028 wordt algemeen verbindend verklaard."},{"id":"e9","sourceId":"royal-decree-1974-04-18-recopy-2026-12","passageId":"p-e6816936f0d946b8a2fbd7c0","quote":"Inwerkingtreding : 24 april 1974"}],"actor":{"text":"Employers under the Public Holidays Act of 4 January 1974, including employers of workers in PC 124 and posting employers.","evidenceIds":["e1","e2"]},"action":{"text":"Must respect these ten public holidays: 1 January, Easter Monday, 1 May, Ascension Day, Whit Monday, 21 July, Assumption (15 August), All Saints (1 November), 11 November and Christmas (25 December).","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Where one or more of these holidays are replaced for certain sectors, the replacements may not lead to pay for a smaller number of public holidays in a year.","evidenceIds":["e6"]}],"timing":[{"text":"Replacement days for PC 124 are fixed per period by the joint committee.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Ten public holidays a year.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-bac26262-b3dd-434a-90a2-6e4653da3fd2, which joined rules with different periods. This record holds the list of ten public holidays. The original keeps its text and history.","The ban on work on public holidays and its exceptions are in lk-68f21792-e93a-4de1-aff5-e97061e467a2, the replacement of a holiday that falls on a Sunday or a usual day off in lk-ef17af57-85db-49dc-93b9-f47dfc22b03c. PC 124 replacement days: lk-a5525523-667c-4dda-98e6-60a4a26ad6e3 (2023-2026) and lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d (2027-2028).","The FPS Employment posting sheet for PC 124 (English version, last changed 13 October 2026) is guidance, not law. It lists the same ten days but labels 15 August as \"Ascension\" (it is Assumption), a translation error.","Royal decree of 18 April 1974: Justel consolidated text, updated to 14 February 2008. For the year 2008 only, Ascension Day was replaced by 2 May.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1974-04-24","evidenceIds":["e9"],"note":"Entry into force that Justel shows for the royal decree of 18 April 1974; it shows only a change for the year 2008 in art. 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-bac26262-b3dd-434a-90a2-6e4653da3fd2","evidenceIds":["e1"],"note":"This record holds the list of ten public holidays."}]}
```

## lk-f63431b6-3151-4d97-b396-72b7e7b1a205

- inputSha256: `ce74862bacc0cbb1ca5b2a8534552ce03ad47442c95aa49db5add7bf89bddd3c`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-a136d7fea7a45ddb4588105c (context), presence-registration-act-2013-12-08/p-aa38bac53d8adf9100f616be (cited), presence-registration-act-2013-12-08/p-8254dc035bf2edfce7a8f664 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (cited), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (cited), social-security-act-1969/p-6b2cc2930a5bc682b64a5828 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f63431b6-3151-4d97-b396-72b7e7b1a205","kind":"definition","title":"Historical (1 January 2014 to 31 March 2019): 'works' in art. 30bis, § 1, 1°, of the Act of 27 June 1969 as defined by the Act of 8 December 2013: the activities of art. 20, § 2, of VAT royal decree no. 1 and, for §§ 7 to 9, other works needing a prior notice","actor":{"text":"Principals and contractors of works under art. 30bis of the Act of 27 June 1969, as amended by the Act of 8 December 2013.","evidenceIds":["e1"]},"action":{"text":"Past definition, from 1 January 2014 to 31 March 2019. 'Works' meant: (a) the activities in art. 20, § 2, of VAT royal decree no. 1; (b) additionally, for §§ 7 to 9 (declaration of works, its sanction and the King's limits), other works requiring a prior notice for workers' safety and health under the Welfare Act of 4 August 1996.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Art. 2 in force on 1 January 2014.","evidenceIds":["e7"]},{"text":"From 1 April 2019 (Act of 21 December 2018, art. 45) the definition of works in art. 30bis, § 1, 1°, a) also covers the delivery of ready-mixed concrete as referred to in art. 1, a, fourth paragraph, 28th indent of the royal decree of 4 March 1975 (joint committee for construction), and excludes a list of 33 agricultural, forestry and landscaping activities (from crop growing to landscape care). The 2013 wording of point a) stated here applies as such only until 31 March 2019. Point b) did not change on that date. The current definition is in lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","Several references (section and degree signs) appear as U+FFFD in the extraction; quotes are cut around them. The 2024 Act changed the 'own account' assimilation for public bodies and cleaning (see register REG-d2071c64 notes); check the current text.","Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 1, 1° and § 7, fifth paragraph (passages p-e912ae67d2080c9e4ec2ce1c, p-a964831a4a1f524fc32f8353, p-d256381376ae461ceb970f84, Justel text updated to 2 July 2026) contain the 2013 structure of point 1° (a) and b)), but point a) no longer has the 2013 wording: it was amended by the Act of 21 December 2018, art. 45, in force 1 April 2019 (see timing), and the Act of 15 May 2024, art. 205 (annotated in force 1 April 2022) excluding public bodies without economic activity and cleaning and/or maintenance activities from the own-account assimilation. That exclusion refers to cleaning 'in de zin van artikel 1, § 1, zesde lid' of the royal decree of 9 February 1971, whereas programme-act-2022-12-26 art. 22, 2° (passage p-c5fc14d2c5c093cce4712085) defines the cleaning activity by reference to its 'vijfde lid'; the divergence is unresolved. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-catena-chain-declaration-faq (passage p-b6db50a680cb8d09b84670a7) says only subcontractors performing works in immovable property are declared under art. 30bis, so surveyors, safety coordinators, design offices and other pure service providers are not declared as subcontractors, and that cleaning of site huts must be declared only if the huts are immovable; passage p-d82cab9b44277444b636d4dc says works for a private person, works for a Belgian undertaking without an enterprise number and subcontractors without staff must all be declared. This is RSZ practice under the 'works' definition and settles nothing beyond the law text. Current force not certified.","Cross-check 2026-12-09 (round M): joint-committees-royal-decree-1971-02-09 art. 1, § 1 (passages p-10435762d4155c792932ce97, p-e8ae0cc866ad5ae87b0a1f9c and p-22cbb9da7165a6ebeec5af82, Justel consolidated text) has now been read for the 'vijfde lid' and 'zesde lid' references. The text does not number its paragraphs, and the cleaning committee entry itself runs over several paragraphs. § 1 opens with an introductory sentence (inserted by a later amendment) and then lists the committees; counting each committee entry as one paragraph, the cleaning committee is the fifth, after the quarrying, iron, non-ferrous metals and ceramics committees, which fits the Justel note that the royal decree of 10 February 2010 repeals 'lid 6' (the committee for 'gewoon pottengoed in potaarde', listed directly after the cleaning entry) and the '[Lid 7 opgeheven]' placeholder after it. Counting the introductory sentence as a paragraph would make the cleaning entry the sixth. Both references therefore appear to point at the same and only cleaning committee entry of § 1, but which counting each legislator used is not stated in the archived texts; the divergence about the paragraph number noted above stays open for a human reviewer. Current force not certified.","Cross-check 2026-12-09: in the round M line above, 'inserted by a later amendment' is not shown by the text; the opening sentence of § 1 is only bracketed as changed by the royal decree of 22 November 2022, art. 1, in force 1 January 2023 (Justel annotation 10 of joint-committees-royal-decree-1971-02-09, passage p-10435762d4155c792932ce97), and both referring provisions are later than that date, so it does not explain the difference. The Justel note in passage p-e8ae0cc866ad5ae87b0a1f9c also says § 1 was amended by a royal decree of 20 September 2009 'waarvan Justel geen kennis heeft', so the consolidated order of paragraphs is not certain. The paragraph number stays open for a human reviewer with the Gazette texts. Current force not certified.","LR5 improvement 2026-12-15 (package lp-b42c97fc19cc0b35080e3866, CURRENCY): the cross-check line of 2026-12-08 said the consolidated art. 30bis, § 1, 1° contains the 2013 wording. The archived consolidated social-security-act-1969 art. 30bis (passages p-e912ae67d2080c9e4ec2ce1c and p-a964831a4a1f524fc32f8353, amendment marker 11; footnote in passage p-2cb6eaeb3ed75a7ea7fd01ac) shows that point a) was amended by the Act of 21 December 2018, art. 45, in force 1 April 2019: it adds the delivery of ready-mixed concrete and excludes 33 agricultural, forestry and landscaping activities. Point b) and the own-account assimilation are not affected by that amendment as archived. Read the current consolidated art. 30bis, not this amending act, for the present meaning of 'works'. Current force not certified.","LR5 improvement 2026-12-25: narrowed to the definition of works. Who was treated as the contractor for § 7 (art. 2, 2°, of the same act) is held by lk-5654ec6f-922a-4032-b790-9da26377e845 (1 January 2014 to 31 March 2022) and lk-267340fe-3146-4f8f-91cf-41c97bdad85f (from 1 April 2022). The notes above on the reference to the cleaning committee concern that part."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"de werkzaamheden die zijn vermeld in artikel 20,"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"bovendien, voor de toepassing van de"},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-aa38bac53d8adf9100f616be","quote":"de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996"},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 2 tot 5 treden in werking op 1 januari 2014;"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"met uitzondering van de volgende werkzaamheden :"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"33) landschapsverzorging;]11"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-2cb6eaeb3ed75a7ea7fd01ac","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Art. 16, 1°, of the Act of 8 December 2013: arts. 2 to 5 in force on 1 January 2014."},"applicationUntil":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e8","e9","e10","e11"],"note":"Exclusive: the last day of this wording of point a) is 31 March 2019. Justel dates the new point a) (Act of 21 December 2018, art. 45) from 1 April 2019. Point b) continues in the current text."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-6eae464f7491dd406a1cd942 (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 4. Het uitvoerend bureau van het regionale platform van Constructiv Building on People is paritair samengesteld uit vertegenwoordigers van de patronale en syndicale organisaties van de bouwsector. Het spant zich over het algemeen in om :
- bouwopleidingen te bevorderen;
- de beroepsoriëntatie van met name de jongeren naar de bouwsector te stimuleren;
- de bijzonderheden van de plaatselijke arbeidsmarkt te analyseren en er de lessen uit te trekken voor de volbrenging van de algemene promotieactie.
TITEL VI. - Slotbepalingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-8ec4c463cdd05a2ba28d821d (cited by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 75. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2021 en eindigt op 31 december 2022.
Ze behoudt echter haar uitwerking tijdens de looptijd van de overeenkomsten die tijdens de in lid 1 vastgestelde geldigheidsperiode werden gesloten overeenkomstig de bepalingen van titel II en van hoofdstuk V van titel III.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 oktober 2022.
De Minister van Werk,
P.-Y. DERMAGNE
Annexe 2
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 mei 2022
Wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 18 juli 2022 onder het nummer 174205/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-837a39978a7c5635efc4e7da (context by lk-a5ed4a2c-5eb9-4acc-98b1-c959d9500ebb, lk-ab2fe062-e476-42d7-ac89-ef4c0911c429, lk-d068f894-2ae0-4532-91e4-256a26f1762c, lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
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

### programme-act-2023-12-22 p-9154f1ffffa8fa4dca85ce1d (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 183. In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd door de wet van 1 april 2022, worden de volgende wijzigingen aangebracht:
1° de bepaling onder a) wordt vervangen als volgt:
"a) niet voorafgaandelijk, noch bijkomend is tewerkgesteld onder een andere arbeidsovereenkomst of statutaire aanstelling bij de werkgever bij wie hij de flexi-job uitoefent;";
2° er wordt aangevuld met de bepaling onder e), luidende:
"e) niet is tewerkgesteld bij een onderneming die verbonden is, zoals gedefinieerd in artikel 1.20 van het Wetboek van Vennootschappen en Verenigingen, aan de onderneming waarbij men een arbeidsovereenkomst heeft voor een tewerkstelling van minimaal 4/5e van een voltijdse job van een referentiepersoon van de sector.";
3° paragraaf 1 wordt aangevuld met één lid, luidende:
"Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1.".
```

### programme-act-2023-12-22 p-c8b92979e91abdcd0887f4cd (cited by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 184. In artikel 5 van dezelfde wet, laatstelijk gewijzigd bij de wet van 16 oktober 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met de volgende zin:
"Het mag niet meer bedragen dan 150 procent van het minimale basisloon zoals bepaald in paragraaf 2, tenzij een ander maximum is vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.";
2° paragraaf 2 wordt vervangen als volgt:
" § 2. Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal 10,97 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.".
```

### programme-act-2023-12-22 p-fe315faefa3700edbf2facb8 (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 185. In hoofdstuk 2 van dezelfde wet wordt een afdeling 3/1 ingevoegd, luidende "Overleg over de toepassing van de flexi-jobs".
```

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (cited by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 5.§ 1. [6 Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling]6.
§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). [6 Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4
§ 3. Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer.
----------
(1)<W 2015-12-26/03, art. 91, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2022-12-26/01, art. 147, 011; Inwerkingtreding : 01-01-2023>
(3)<W 2023-10-16/03, art. 17, 013; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>
(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>
(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>
Afdeling 2/1. [1 - Toezicht van het toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 148, 011; Inwerkingtreding : 01-01-2023>
```

### flexi-job-act-2015-11-16 p-e120ea10299a8aedf7039e1f (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 5/1. [1 De Rijksdienst voor Sociale Zekerheid controleert of de werknemer, aangeworven in het kader van een flexi-job, niet wordt aangeworven bij een werkgever of voor functies die vallen buiten het toepassingsgebied zoals bepaald in artikel 2.
Daartoe kan de Rijksdienst voor Sociale Zekerheid de databanken raadplegen van de werknemers die een artistieke, artistiek-technische of artistiek-ondersteunende functie uitoefenen of een activiteit die onder het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen valt.
De Rijksdienst voor Sociale Zekerheid verwerkt de volgende persoonsgegevens en categorieën van persoonsgegevens van de werknemer:
- de naam;
- de voornaam;
- het geslacht;
- de geboortedatum;
- de taal;
- het identificatienummer van de sociale zekerheid INSZ (rijksregisternummer of nummer in het BIS-register);
- het adres;
- het e-mailadres;
- het telefoonnummer;
- de categorieën van gegevens betreffende de uitgevoerde activiteit binnen het paritair comité voor het vermakelijkheidsbedrijf (PC 304) of het paritair comité voor gezondheidsinrichtingen en diensten (PC 330) en van de publieke zorgsector.
De verwerking van deze gegevens is noodzakelijk voor de adequate uitoefening van de wettelijke opdrachten van de Rijksdienst van Sociale Zekerheid.
Deze persoonsgegevens evenals de categorieën van persoonsgegevens worden bewaard gedurende een periode die niet langer is dan de verjaringstermijn voor de erkenning van de rechten van de flexi-jobwerknemer of voor de vorderingen tot terugvordering van onverschuldigde betalingen.
De in het derde lid vermelde persoonsgegevens en categorieën van persoonsgegevens worden geschrapt na het verstrijken van de verjaringstermijn, bedoeld in het vijfde lid.
De Rijksdienst voor Sociale Zekerheid is verantwoordelijk voor de naleving van het in artikel 2 bepaalde materiële toepassingsgebied.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 149, 011; Inwerkingtreding : 01-01-2023>
Afdeling 3. - Wijzigingen inzake het arbeidsrecht [1 betreffende de uitoefening van een flexi-job]1
```

### programme-act-2023-12-22 p-80f36cd2ea2f1237dc3aaffc (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 193. Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Afdeling 8. - Inwerkingtreding
```

### programme-act-2023-12-22 p-16aab71845c2bb6471a5eab9 (cited by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024.
(NOTA : bij arrest nr. 8/2025 van 30 januari 2025 (<AGH 2025-01-30/17, art. M; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad;
- verwerpt het beroep voor het overige.
(NOTA : bij arrest nr. 66/2025 van 24 april 2025 (<AGH 2025-04-24/04, art. 1; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat artikel 183, 3°, van die wet van toepassing is op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad)
TITEL 11. - Justitie
ENIG HOOFDSTUK. - Wijziging van de wet van 3 april 1953 betreffende de rechterlijke inrichting
```

### programme-act-2023-12-22 p-4fa31a2eeb171420f8845766 (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 195. In de tabel "III. Rechtbanken van eerste aanleg" gevoegd bij de wet van 3 april 1953 betreffende de rechterlijke inrichting, vervangen bij de wet van 1 december 2013 en gewijzigd bij de wetten van 6 januari 2014, 25 april 2014 en 1 juli 2016, worden in de kolom met als opschrift "Kader Parket Substituten" de volgende wijzigingen aangebracht:
1° het cijfer "21" dat voorkomt tegenover "Brussel Nederlandstalig" wordt vervangen door het cijfer "22";
2° het cijfer "98" dat voorkomt tegenover "Brussel Franstalig" wordt vervangen door het cijfer "102".
(Beeld niet opgenomen om technische redenen, zie B.St. van 29-12-2023, p. 124044)
```

### flexi-job-amendment-act-2026-06-28 p-15ae8ac41759c97e83b5db08 (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 6. In artikel 4, van dezelfde wet, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
a) In de Franse tekst van paragraaf 1, eerste lid, worden de woorden "travailleur salarié" telkens vervangen door het woord "travailleur";
b) Paragraaf 1, eerste lid, a), wordt aangevuld met de volgende zin:
"Deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.";
c) In paragraaf 1 wordt tussen het eerste en het tweede lid, een lid ingevoegd, luidende:
"De bepaling voorzien in het eerste lid, e), is evenwel niet van toepassing indien de werknemer die tewerkgesteld is bij een verbonden onderneming reeds een reguliere voltijdse tewerkstelling heeft bij die verbonden onderneming of bij één of meer andere, al dan niet verbonden ondernemingen.";
d) In paragraaf 3, worden de woorden "T-2" vervangen door het woord "T".
```

### flexi-job-amendment-act-2026-06-28 p-fdfbf393a43e7a6c6593fb10 (cited by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 7. In artikel 5 van dezelfde wet, laatstelijk gewijzigd bij de wet van 21 maart 2024, worden de volgende wijzigingen aangebracht:
a) Paragraaf 1 wordt vervangen als volgt:
" § 1. Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling."
b) In paragraaf 2 wordt de laatste zin vervangen als volgt:
"Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024."
```

### flexi-job-amendment-act-2026-06-28 p-074b14f11a9ed9ae0afb2693 (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 8. In dezelfde wet wordt een artikel 12/2 ingevoegd, luidende:
"Art. 12/2. Met het oog op het verzekeren van veilige arbeidsomstandigheden en het voorkomen van arbeidsongevallen, bezorgen de bevoegde comités van de private en de publieke sector, één jaar na de inwerkingtreding van deze wet aan de minister van Werk en de minister van Sociale Zaken een evaluatie over het gebruik van flexi-jobwerknemers binnen hun sector, onder meer met betrekking tot het aantal door de flexi-jobwerknemers gepresteerde arbeidsuren. Zij kunnen hiervoor onder meer gebruikmaken van de nodige gegevens die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld van de sectoren. Indien bij de opmaak van het rapport vermoedens zijn van ernstige inbreuken op veilige arbeidsomstandigheden, zullen deze voor verder onderzoek overgemaakt worden aan de bevoegde diensten. Tevens zullen de daartoe bevoegde comités van de private en publieke sector in het rapport de nodige aanbevelingen formuleren om veilige arbeidsomstandigheden te waarborgen."
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-7b5b3431813f4122815f25b2 (context by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d)

```text
Tekst
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-e09ce623cbe3005f1b1ca3af (cited by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d)

```text
Artikel 1. Deze beslissing is van toepassing op de werknemers en de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf.
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-10f781d7fc242d0b7dcde548 (cited by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d)

```text
Art. 2. Voor het jaar 2027, wordt:
- de feestdag van 1 mei 2027 die samenvalt met een zaterdag, vervangen door vrijdag 7 mei 2027;
- de feestdag van 15 augustus 2027 die samenvalt met een zondag, vervangen door vrijdag 13 augustus 2027;
- de feestdag van 25 december 2027 die samenvalt met een zaterdag, vervangen door maandag 27 december 2027.
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-b389332a5b7e523a460442d9 (context by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d, lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
Tekst
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-2aecb1e98d1ef99b45a87529 (cited by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d, lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
Artikel 1. De in bijlage overgenomen beslissing van 2 juli 2026 van het Paritair Comité voor het bouwbedrijf betreffende de vervanging van feestdagen in de periode 2027-2028 wordt algemeen verbindend verklaard.
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-03eba25de0f4531b40fd4ff4 (context by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d, lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-20005068a2c233dfe540c885 (cited by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d)

```text
Art. 3. Voor het jaar 2028, wordt:
- de feestdag van 1 januari 2028 die samenvalt met een zaterdag, vervangen door maandag 3 januari 2028;
- de feestdag van 11 november 2028 die samenvalt met een zaterdag, vervangen door dinsdag 26 december 2028.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 september 2026 waarbij algemeen verbindend wordt verklaard de beslissing van het Paritair Comité voor het bouwbedrijf (PC 124) betreffende de vervanging van feestdagen in de periode 2027-2028.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### pc124-public-holidays-replacement-decision-2026-07-02 p-967932132e07037a0b1f940f (context by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d)

```text
Handtekening
Gegeven te Brussel, 7 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-c257d110316cb4630ffab260 (context by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d)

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
Dossiernummer : 2026090703
Naar boven
Naar boven
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-2613838024573546a0f03b93 (cited by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d)

```text
Titel
2026202043
7 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de beslissing van het Paritair Comité voor het bouwbedrijf (PC 124) betreffende de vervanging van feestdagen in de periode 2027-2028
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 14 september 2026
Nummer: 2026202043
bladzijde: 49871
Dossiernummer: 2026-09-07/03
Inwerkingtreding : 24 september 2026
```

### pc124-public-holidays-replacement-binding-2026-09-07 p-648795fa40945f1e22c639b9 (context by lk-cf3a53a8-20cb-4275-b6af-9acd17dfd12d)

```text
Inhoudstafel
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

### programme-act-2023-12-22 p-4f881a95c47e52bae2f5cbab (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 178. Deze afdeling treedt in werking op 1 januari 2024.
HOOFDSTUK 3. - Werkbonus
```

### programme-act-2023-12-22 p-2f60489d86e2dd052591fb51 (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 179. In artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, laatst gewijzigd bij de wet van 10 augustus 2015, worden volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "opgedeeld in een luik A en een luik B" ingevoegd tussen de woorden "een werkbonus" en de woorden "onder de vorm van een vermindering";
2° het tekstgedeelte van paragraaf 1, dat aanvangt met de woorden "Voor de voltijdse werknemers met volledige prestaties:" en eindigt met de woorden "bij koninklijk besluit vastgestelde nadere bepalingen." wordt opgeheven;
3° er wordt een nieuwe paragraaf 1/1 ingevoegd, luidende als volgt:
" § 1/1. Het luik A wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:
a) voor de werknemers met een maandelijks loon groter dan S2: 0 euro.
S2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet.
b) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1bis: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.
S1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent.
c) voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/1, b), tot 0,00 euro.
d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.";
4° er wordt een nieuwe paragraaf 1/2 ingevoegd, luidende als volgt:
" § 1/2. Het luik B wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:
a) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro.
S1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.
b) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.
S1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent.
c) voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/2, b), tot 0,00 euro.
d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.";
5° er wordt een paragraaf 1/3 ingevoegd, luidende als volgt:
```

### programme-act-2023-12-22 p-8143d1ede4506f37b66e30ed (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
" § 1/3. Voor de toepassing van deze wet wordt onder gemiddeld minimum maandinkomen verstaan het gemiddeld minimum maandinkomen zoals bepaald in artikel 3 van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.";
6° in paragraaf 2, eerste lid, worden de woorden "zoals bedoeld in artikel 2, § 1, b)" vervangen door de woorden "zoals bedoeld in artikel 2, §§ 1/1, b) en 1/2, b)";
7° in paragraaf 2 wordt het tweede lid vervangen als volgt:
"De Koning bepaalt bij een in Ministerraad overlegd besluit wat men verstaat onder loon, onder maandloon, onder voltijdse werknemers met volledige prestaties, onder voltijdse werknemers met onvolledige prestaties, onder deeltijdsen en onder een bedrag dat proportioneel afneemt. Hij kan ook, bij een besluit vastgesteld na overleg in de Ministerraad, naar maximaal bedrag verwijzen met door Hem te bepalen modaliteiten en voorzien dat het individuele loon van de werknemer een nieuwe bepalende factor is. Hij bepaalt ook de modaliteiten voor het aftoppen van de verminderingen bedoeld in § 1, § 1/1 en § 1/2 van dit artikel, artikel 3bis, artikel 3bis/1 en artikel 3bis/2, tot het bedrag aan persoonlijke werknemersbijdrage op de door Hem bepaalde loonelementen. Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen.";
8° in paragraaf 2 worden het huidige vierde en vijfde lid opgeheven.
```

### programme-act-2023-12-22 p-208acd46ffd21d473da3ab4b (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024.
HOOFDSTUK 4. - Flexi-jobs
Afdeling 1. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers
```

### programme-act-2023-12-22 p-92bfd43962a6ffc6103dbe44 (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 181. In artikel 38, § 3sexdecies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, laatstelijk gewijzigd bij de wet van 16 november 2015, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "25 %" vervangen door de woorden "28 %";
b) in het derde lid worden de woorden "de aangiften met verantwoording van de bijdragen," opgeheven;
c) een lid wordt tussen het derde en het vierde lid ingevoegd, luidende:
"Wat betreft de aangifte met verantwoording van de bijdragen gelden de termijnen bepaald in artikel 21/1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
Afdeling 2. - Wijziging van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### programme-act-2026-05-30-justel p-35d03ff1c712ff86f0284eed (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Artikel 97, 24° treedt in werking op een door de Koning te bepalen datum.
TITEL 5. - Sociale zaken
HOOFDSTUK 1. - Sociale werkbonus
```

### programme-act-2026-05-30-justel p-fe9ac2239ddf70d6ee072771 (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 101. In artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ingevoegd bij de programmawet van 22 december 2023, worden volgende wijzigingen aangebracht:
1° in de bepaling onder a) worden de woorden "geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet" vervangen door de woorden "vermenigvuldigd met 156,9662 procent";
2° in de bepaling onder b) wordt het getal "131,5328" vervangen door het getal "132,1751".
```

### programme-act-2026-05-30-justel p-c914e5478faa290b77caf5bb (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 102. Artikel 101 treedt in werking op 1 januari 2028.
HOOFDSTUK 2. - Eerste aanwervingen
```

### programme-act-2026-05-30-justel p-55304240b827920f0c60b6cd (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 103. Artikel 336, § 1, van de programmawet (I) van 24 december 2002, gewijzigd bij de wetten van 26 december 2015 en van 16 oktober 2023, wordt aangevuld met een lid, luidende:
"G21 is gelijk aan 2000 euro."
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-176325024dd1390703c07732 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 9. Categorie III
Tot de categorie III behoren de arbeiders die hun vak grondig kennen, welke kennis slechts verworven wordt dankzij een ernstige leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit vak sedert tenminste drie jaar met een normale vaardigheid en een normaal rendement uitoefenen.
Dit driejarig tijdvak kan naar het oordeel van de werkgever worden verminderd :
- voor de arbeiders die in het bezit zijn van een einddiploma, uitgereikt door een vakschool;
- voor de afbrekers en verwijderaars van asbest of van asbesthoudende materialen.
Voor zover aan bovenvermelde eisen is voldaan, worden onder meer volgende taken en beroepen door arbeiders van de categorie III uitgeoefend :
- Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen; bestuurders van een voertuig met grindzuiger; betonpolijsters-specialisten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten; bestuurders van stampen trilmachines voor wegenwerken; bouwbeeldhouwers; behangers; cementeerders; gidsen van de bedienaar van grondwerkrriachines; gipsvormers en kartonneerders; glazenmakers voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidingen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van verluchtingsinstallaties; monteerders van thermische isolatie; mozaïekbewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafonneerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; steigermakers; schilders; steenhouwers van witte of blauwe steen; tegelleggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor galerijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende zager-bereider van stenen volgens plan;
- Werken in samengeperste lucht : sasmeester (voor het versassen van personeel); aangestelden voor de erektor; ringplaatsers; duikers;
- Allerlei : boorders (putten); kraanmannen; machinisten van mechanische werktuigen; machinisten van locomotieven; mecaniciens voor het onderhoud; monteerders van pylonen; peilers; plaatsers van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III. De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-54b25dbd55c9d19a80c164ce (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 10. Categorie IV
Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III.
Hun aantal ten opzichte van het totaal der arbeiders kan variëren naar gelang van de beschouwde beroepen, onder meer :
a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één jaar teruggebracht voor arbeiders die in centra voor bestuurders van machines van burgerlijke bouwkunde erkend door het "Fonds voor Vakopleiding voor het bouwbedrijf", met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asfaltgietmachines met doseerinrichting en silo's;
- drukwalsen op ballast banden, motorisch aange- dreven of gesleept;
- dieseldumpers;
- emmergraafmachines op rupsbanden, diesel of elektrisch;
- portaalkranen;
- torenkranen met een minimumcapaciteit van 50 ton/meter;
- wegenschaafmachines voor koolwaterstofverhardingen;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
- nivelleermachines met dieselmotor;
- lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch, diesel of dieselelektrisch;
- lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;
- grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- duwtractoren op luchtbanden;
- dieselwalsrollen (type "driewieler" of "tandem") met gladde loopvlakken, motorisch aangedreven trilwalsen met gladde loopvlakken;
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b510aee7af0fca0ca9be736f (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
- trekkers op rupsbanden uitgerust met hydraulisch bediende angledozer of bulldozer, diesel, met handbediende of automatische oveffirenging;
- trilafwerkmachines met effenaar voor betonwegen;
- trilafwerkmachines voor koolwaterstofverhardingen, met of zonder toevoerband, met of zonder laadtrechter;
- trilafwerkmachines voor cementbetonwegen.
Worden eveneens beschouwd als arbeiders van de categorie IV :
- polyvalente arbeiders;
- ovenmetsers;
- de bestuurders van kranen op luchtbanden waarvan de luchtbanden noodzakelijk zijn voor de uitvoering van de werken op de bouwplaats;
- de werkhuismecaniciens werkzaam in het werkhuis of die herstellingen uitvoeren op de bouwplaats;
- de mecaniciens die voertuigen kunnen onderhouden en herstellen, de lassers, de elektriciens die tewerkgesteld zijn in de reparatieen onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-installateurs die tewerkgesteld worden door de ruwbouwondernemingen die meewerken aan de inrichting en het onderhoud van bouwplaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde voorwaarden;
- de bedienaars van teersproeimachines op vrachtwagen voor bestrijking.
b) in de dakbedekkingsondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op drie tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten;
c) in de ondernemingen voor het plaatsen van sanitaire installaties, gasverwarmingsinstallaties, de ondernemingen van lood- en zinkbewerking, kan het aantal arbeiders van de categorie IV, de verhouding van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de beroepsbekwaamheid van deze laatsten;
d) in de tegelzettersondernemingen, al de zogenaamde "tegelplaatsers-plaatsers van gleiswerk";
e) in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) in de ondernemingen voor stukadoors-, cementen voegwerk en in die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde arbeiders "stukadoorsafschrijvers van lijstwerk" en "similistukadoors" genaamd.
Onder "afschrijver van lijstwerk" wordt verstaan : de arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren en hiertoe al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwijdering van asbest of van asbesthoudende materialen : de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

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
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-17104f53c206fbaf2713a53e (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-22999a4469bac289f2390aff (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ad5c41d5de691f84b0cb7a60 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-0da39344a29de0f7ba4b84e5 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 11. Graad van beroepsbekwaamheid van geschoolde arbeiders die tewerkgesteld zijn in de ondernemingen van schrijnen timmerwerk, steenhouwerij, marmerbewerking, schilderen decorwerk.
In de ondernemingen van schrijnen timmerwerk kunen de geschoolde arbeiders, volgens de beoordeling van de werkgever een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
De zogenaamde "eerste frezers" kunnen evenwel recht hebben op een loonbijslag van tenminste 10 pct. berekend op basis van het loon van de arbeider van de categorie III.
In de ondernemingen van marmerbewerking en in diegene waar witte en blauwe steen wordt gehouwen, hebben de geschoolde arbeiders recht op een loonbijslag. Deze bijslag wordt berekend op basis van het loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
In de ondernemingen van schilderen decorwerk, kunnen de geschoolde arbeiders naar de beoordeling van de werkgever een loonbijslag ontvangen. Deze bijslag wordt berekend op het loon van arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
339 102,00 24,5097 44,6124
340 102,00 24,5820 44,7440
341 102,00 24,6543 44,8756
342 102,00 24,7266 45,0072
343 102,00 24,7989 45,1388
344 102,00 24,8712 45,2704
345 102,00 24,9435 45,4020
346 102,00 25,0158 45,5336
347 102,00 25,0881 45,6652
348 102,00 25,1604 45,7968
349 102,00 25,2327 45,9284
350 102,00 25,3050 46,0600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-d8834d9f-1065-4251-bc28-88b037e5f2a0)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2012-10-11&lg_txt=n&numac_search=2012012040 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012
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

### programme-act-2025-07-18 p-ac2e5e63234db8287739051c (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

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
Dossiernummer : 2025071806
Naar boven
Naar boven
```

### programme-act-2025-07-18 p-0d003ee94f4f6f0ed99a152e (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Titel
2025005578
18 JULI 2025. - Programmawet(NOTA : Raadpleging van vroegere versies vanaf 29-07-2025 en tekstbijwerking tot 04-08-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 29 juli 2025
Nummer: 2025005578
bladzijde: 63555
Dossiernummer: 2025-07-18/06
Inwerkingtreding : 8 augustus 2025
Opheffing : 31 december 2029 (ART. 220
Erratum :Publicatie van 29 augustus 2025, nummer 2025202568, bladzijde 68663, Rechtzetting. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1945020701 1971080201 1977030101 1996022170 2023042642 2023042860 2018011529 2016022135 1970072012 2023044881 1939113002 2022043127 1981001048 1927030201 2006022888 1944122850 2011022356 1978080501 2017012146 2002021488 1967072702 1992013272
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### programme-act-2025-07-18 p-56981f4faa6bf8bea1de7147 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Inhoudstafel
TITEL 1. - ALGEMENE BEPALING
```

### programme-act-2025-07-18 p-3d67c113b833c52aaa9f906d (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 63. In boek II, titel X, van het Wetboek diverse rechten en taksen wordt een artikel 201/9/6 ingevoegd, luidende:
"Art. 201/9/6. § 1. Voor de toepassing van dit artikel, wordt verstaan onder:
1° omzetting: de omzetting van financiële instrumenten die zijn ingeschreven op een effectenrekening naar financiële instrumenten die niet zijn ingeschreven op een dergelijke rekening, met behoud van alle andere kenmerken van het financieel instrument, voor zover dat onmiddellijk voor deze omzetting, de totale waarde van de belastbare financiële instrumenten op de betreffende rekening meer bedraagt dan 1.000.000 euro;
2° overdracht: de overdracht, naar een of meer effectenrekeningen, van een deel van de belastbare financiële instrumenten ingeschreven op een effectenrekening waarop, onmiddellijk voor deze overdracht, dergelijke instrumenten zijn ingeschreven voor een waarde van meer dan 1.000.000 euro, op voorwaarde dat:
a) de titularis van de betrokken rekeningen dezelfde is; of
b) de titularis van de rekening vanaf dewelke de overdracht wordt gedaan mede-titularis is van de rekening naar dewelke de overdracht wordt gedaan.
Uiterlijk op de laatste dag van de maand die volgt op het einde van de referentieperiode geeft de Belgische tussenpersoon of de aansprakelijke vertegenwoordiger kennis aan de administratie die belast is met de vestiging van de taksen bepaald in Boek II van elke omzetting en elke overdracht bedoeld in het eerste lid, 1° en 2°, die tijdens deze referentieperiode hebben plaatsgevonden.
Wanneer het gaat om een effectenrekening die in het buitenland wordt aangehouden en waarvoor geen aansprakelijke vertegenwoordiger is aangeduid, rust de verplichting tot kennisgeving aan de administratie, bedoeld in het tweede lid, op de titularis van de rekening.
Wordt bestraft met een boete, gaande van 250 tot 2.500 euro, volgens een schaal waarvan de trappen door de Koning worden vastgelegd, het ontbreken van de kennisgeving bedoeld in het tweede en het derde lid evenals een laattijdige, onnauwkeurige of onvolledige kennisgeving.
Bij ontstentenis van kwade trouw is er geen boete verschuldigd.
§ 2. Voor de toepassing van deze taks en om een heffing overeenkomstig het doel van de wet toe te laten kunnen, wat de titularis betreft, de omzetting en de overdracht aan de administratie niet worden tegengeworpen behalve indien de titularis bewijst dat ze hoofdzakelijk verantwoord zijn door een ander motief dan het ontwijken van de taks.
De titularis is de taks verschuldigd onder aftrek van het bedrag dat de Belgische tussenpersoon of de aansprakelijke vertegenwoordiger moet inhouden, aangeven en betalen.
De bepalingen van artikel 201/9/3 zijn van toepassing op de titularis bedoeld in het tweede lid.
§ 3. De Koning bepaalt de nadere regels van de kennisgevingsverplichtingen bedoeld in paragraaf 1.
De Koning kan in het bijzonder de vermelding voorschrijven van het identificatienummer van een natuurlijke persoon in het Rijksregister van de natuurlijke personen of in de registers van de Kruispuntbank van de sociale zekerheid wanneer deze natuurlijke persoon titularis of mede-titularis is van een effectenrekening die betrokken is bij een omzetting of een overdracht.".
```

### programme-act-2025-07-18 p-8f51c4d254188891ed8d1d75 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 64. Dit hoofdstuk treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad.
Evenwel moet de informatieverplichting bedoeld in artikel 201/9/6, § 1, tweede lid, van het Wetboek diverse rechten en taksen uiterlijk op 31 december 2025 voor het eerst worden uitgevoerd.
HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK
Afdeling 1. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992 inzake overwerk met overwerktoeslag
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### overtime-annex-iii-royal-decree-2025-08-18 p-402a5cf764b4010ad2bb6520 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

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
Dossiernummer : 2025081802
Naar boven
Naar boven
```

### overtime-annex-iii-royal-decree-2025-08-18 p-4da825fe1e39780057ba1c11 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Titel
2025005810
18 AUGUSTUS 2025. - Koninklijk besluit tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk
Bron: Financiën
Publicatie: 22 augustus 2025
Nummer: 2025005810
bladzijde: 67720
Dossiernummer: 2025-08-18/02
Inwerkingtreding : 1 juli 2025
```

### overtime-annex-iii-royal-decree-2025-08-18 p-1371d241384e69e7f99c6e6a (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Inhoudstafel
```

### overtime-annex-iii-royal-decree-2025-08-18 p-2303f7ae247ef50a738430c4 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Tekst
```

### overtime-annex-iii-royal-decree-2025-08-18 p-668fec4074fd33185ff93162 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Artikel 1. In nummer 45.2., derde lid, van de toepassingsregels van de bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025, worden de woorden "tot en met 30 juni 2025" vervangen door de woorden "tot en met 31 december 2025".
```

### overtime-annex-iii-royal-decree-2025-08-18 p-46ae91778c1f0d43b9a1cf44 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2. Dit besluit heeft uitwerking met ingang van 1 juli 2025.
```

### overtime-annex-iii-royal-decree-2025-08-18 p-e8c16bfe77501d07fd9d988e (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 3. De minister bevoegd voor Financiën, is belast met de uitvoering van dit besluit.
```

### overtime-annex-iii-royal-decree-2025-08-18 p-5a0f78537c8ef18cce341fa8 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Handtekening
Gegeven te Nantes, 18 augustus 2025.
FILIP
Van Koningswege :
De Minister van Financiën
In afwezigheid van de Minister van Financiën ondertekend door,
R. BEENDERS
```

### overtime-annex-iii-royal-decree-2025-08-18 p-04f4eae0bc2ba70c50e1eb45 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het Wetboek van de inkomstenbelastingen 1992, artikel 275, §§ 1 en 2, gewijzigd bij de wet van 31 juli 2023;
Gelet op het KB/WIB 92:
- artikel 88, gewijzigd bij het koninklijk besluit van 19 december 2022;
- bijlage III, vervangen bij het koninklijk besluit van 12 december 2024 en gewijzigd bij het koninklijk besluit van 17 mei 2025;
Overwegende de programmawet van 18 juli 2025, artikelen 65 en 66;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, artikel 3, § 1;
Gelet op de dringende noodzakelijkheid;
Overwegende:
- dat bij toepassing van artikel 154bis, van het Wetboek van de inkomstenbelastingen 1992, een belastingvermindering wordt toegekend voor de bezoldigingen voor 130 uren overwerk met overwerktoeslag die in het belastbare tijdperk worden gepresteerd door werknemers in de privésector of van bepaalde overheidsbedrijven en dat dit maximum van 130 uren verhoogd wordt voor bepaalde sectoren;
- dat in het kader van het interprofessioneel akkoord het basiscontingent van 130 uren voor alle sectoren werd verhoogd tot 180 uren tot en met 30 juni 2025;
- dat de programmawet van 18 juli 2025 voorziet in de verlenging van deze regeling tot 31 december 2025;
- dat met de verhoging van het aantal uren overwerk zo snel mogelijk rekening moet kunnen worden gehouden voor de toepassing van de bedrijfsvoorheffing;
- dat dit besluit dus van toepassing moet zijn vanaf 1 juli 2025;
- dat het ten spoedigste ter kennis moet worden gebracht van de schuldenaars van de bedrijfsvoorheffing;
- dat dit besluit dus dringend moet worden getroffen;
Op de voordracht van de Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
```

### overtime-annex-iii-royal-decree-2025-08-18 p-594274be144c094d750e107e (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2025/08/18/2025005810/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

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

### circular-2025-c-53-overtime p-5ca3ab2c55771c7ce4a503a5 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
V. PW 18.07.2025 – gecoördineerde versie van het WIB 92
16. De gecoördineerde versie van art. 154bis, WIB 92, met de wijzigingen door art. 65, PW 18.07.2025 aangeduid in vet, luidt als volgt:
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### circular-2025-c-53-overtime p-8c40651a50904483d3e73b2c (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb; excerpt; retrieve the complete passage with source.passages)

```text
[... 1748 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenw
[... 1262 characters after]
```

### circular-2025-c-53-overtime p-a780695f01af65c62d75ac6e (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
VI. Wetgeving
- Art. 65, 66 en 69, PW 18.07.2025 (BS 29.07.2025 – Numac: 2025005578)
- Art. 154bis, derde lid, WIB92
- Art. 2751, zevende lid, WIB 92
- KB 18.08.2025 (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
Interne ref.: 745.975
```

### circular-2025-c-53-overtime p-8f821f972d56b74652b9a67d (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Inhoudstafel
I. Inleiding
II. Belastingvermindering met betrekking tot overwerk dat recht geeft op een overwerktoeslag – inkomstenjaar 2025, aanslagjaar 2026
III. Vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk dat recht geeft op een overwerktoeslag – bezoldigingen betaald of toegekend in 2025
IV. Inwerkingtreding
V. PW 18.07.2025 – gecoördineerde versie van het WIB 92
VI. Wetgeving
```

### circular-2025-c-53-overtime p-55114c1cb6ff51c5c01afaee (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
I. Inleiding
1. In het kader van de jobsdeal (1) werd het aantal overuren met recht op een wettelijke overwerktoeslag (2) waarvoor een belastingvermindering bij de werknemer en een vrijstelling van doorstorting van bedrijfsvoorheffing bij de werkgever kan worden verleend (hierna het aantal fiscaal voordelige overuren), voor alle sectoren verhoogd van 130 naar 180 uren voor de jaren 2019 en 2020 (3).
(1) Art. 6 tot en met 8 van de wet van 23.03.2019 tot wijziging van het Wetboek van de inkomstenbelastingen 1992 (WIB 92) voor wat betreft de fiscale bepalingen van de jobsdeal (BS 05.04.2019, Ed. 2 - Numac: 2019011564).
(2) Overeenkomstig art. 29 van de arbeidswet van 16.03.1971 (BS 30.03.1971 – Numac: 1971031602) of art. 7 van het koninklijk besluit nr. 213 van 26.09.1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren (BS 07.10.1983 – Numac: 1983021152).
(3) Zie in dat verband de circulaire 2019/C/79 van 30.08.2019 over de belastingvermindering en de vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk.
2. In het kader van het interprofessioneel akkoord (4) werd op vraag van de sociale partners, vertegenwoordigd in de Groep van Tien, het aantal fiscaal voordelige overuren opnieuw opgetrokken van 130 tot 180 uren voor alle sectoren en dit voor de periode van 01.07.2021 tot en met 30.06.2025 (5).
(4) Art. 18 tot en met 20 van de wet van 12.12.2021 tot uitvoering van het sociaal akkoord in het kader van de interprofessionele onderhandelingen voor de periode 2021-2022 (BS 31.12.2021 - Numac: 2021034488) en art. 6 tot en met 8 van de wet van 31.07.2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 (BS 05.09.2023 - Numac: 2023044881).
(5) Zie in dat verband de circulaire 2024/C/6 van 18.01.2024 over de belastingvermindering en de vrijstelling van doorstorting van bedrijfsvoorheffing in het kader van overwerk – tijdelijke verhoging van het aantal fiscaal voordelige overuren met overwerktoeslag.
3. Er is nu beslist om die tijdelijke verhoging van het aantal fiscaal voordelige overuren te verlengen tot 31.12.2025 (6).
(6) Art. 65, 66 en 69 van de Programmawet van 18.07.2025 (BS 29.07.2025 - Numac: 2025005578) (hierna PW 18.07.2025).
```

### circular-2025-c-53-overtime p-5e0b9585eccf76116d2ac8ce (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
II. Belastingvermindering met betrekking tot overwerk dat recht geeft op een overwerktoeslag – inkomstenjaar 2025, aanslagjaar 2026
4. Wat deze belastingvermindering bij de werknemer betreft, was aanvankelijk een tijdelijke verhoging van het aantal fiscaal voordelige overuren van 130 naar 180 uren voorzien tot en met 30.06.2025.
5. Concreet betekende dit voor het inkomstenjaar 2025 dat de werknemer in de periode van 01.01.2025 tot en met 30.06.2025 eerst het basiscontingent van 130 overuren moest presteren alvorens hij voor diezelfde periode aanspraak kon maken op het bijkomend contingent van 50 overuren. Een werknemer die op 30.06.2025 nog geen 130 uren overwerk had gepresteerd (en die niet werkte in sectoren waarvoor een permanente verhoging bestaat), viel terug op het maximum van 130 overuren voor het volledige inkomstenjaar 2025.
6. Nu die tijdelijke verhoging van het aantal fiscaal voordelige overuren door de PW 18.07.2025 is verlengd tot 31.12.2025, is het bovenstaande niet langer correct (7). Voor het volledige inkomstenjaar 2025 geldt dus een maximum van 180 fiscaal voordelige overuren, ongeacht op welk moment in 2025 deze overuren zijn gepresteerd.
(7) Daarom zijn de randnummers 11 tot en met 13 en 17 van de vermelde circulaire 2024/C/6 van 18.01.2024 niet langer van toepassing.
7. Deze verlenging van de tijdelijke verhoging geldt voor alle sectoren, behalve voor de sectoren waarvoor reeds een permanente verhoging bestaat van 180, 280 of 360 uren (8).
(8) Zie art. 154bis, vierde en vijfde lid, WIB 92.
8. De belastingvermindering voor overwerk wordt ook in de bedrijfsvoorheffing verrekend. Voor de toepassing van de bedrijfsvoorheffing wordt dan ook rekening gehouden met deze verlenging van de tijdelijke verhoging van het aantal fiscaal voordelige overuren (9).
(9) Zie toepassingsregels 45.2 en 111.2 van de bijlage III van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 (KB/WIB 92), zoals vervangen bij KB 12.12.2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (BS 18.12.2024, Ed. 2 - Numac: 2024011273), van toepassing op de bezoldigingen die vanaf 01.01.2025 worden betaald of toegekend, en laatst gewijzigd door het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 - Numac: 2025005810).
9. De belastingvermindering voor overwerk wordt automatisch berekend op grond van de gegevens vermeld in de aangifte in de inkomstenbelasting, overgenomen van de inkomstenfiches 281.10. In tegenstelling tot hetgeen werd vermeld in het randnummer 17 van de vermelde circulaire 2024/C/6 van 18.01.2024 zal er voor het inkomstenjaar 2025 op de fiche 281.10 dus geen onderscheid meer moeten worden gemaakt naargelang de overuren werden gepresteerd tot en met 30.06.2025 of vanaf 01.07.2025 (10).
(10) Zie randnummer 6.
```

### jobsdeal-act-2019-03-23 p-26242d071d76b898b7a76723 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 5. Artikel 4 heeft uitwerking met ingang van 1 januari 2019 en is van toepassing op de bezoldigingen die vanaf 1 januari 2019 worden betaald of toegekend.
HOOFDSTUK 4. - Overwerk
```

### jobsdeal-act-2019-03-23 p-8cd3794a56b5bb88120d330f (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 6. In artikel 154bis van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de wetten van 27 december 2006, 17 mei 2007, 27 maart 2009, 7 november 2011, het koninklijk besluit van 11 december 2013, en de wetten van 26 december 2013, 8 mei 2014, 10 augustus 2015, 16 november 2015 en 25 december 2017, worden de volgende wijzigingen aangebracht:
1° tussen het tweede en het derde lid, dat het vierde lid wordt, wordt een lid ingevoegd, luidende:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020 en 2021. De Ministerraad evalueert de impact van deze verhoging op de arbeidsmarkt ten laatste tegen 30 juni 2020. In geval van een positieve evaluatie kan de verhoging door een besluit dat wordt vastgesteld na overleg in de Ministerraad en uiterlijk op 31 december 2020 wordt genomen voor onbepaalde duur worden verlengd.";
2° het zesde lid, dat het zevende lid is geworden, wordt vervangen als volgt:
"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het derde en zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.".
```

### jobsdeal-act-2019-03-23 p-ac076f2346391004b686c29e (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 7. In artikel 2751 van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 16 november 2015, worden de volgende wijzigingen aangebracht:
1° tussen het zesde en het zevende lid, dat het achtste lid wordt, wordt een lid ingevoegd luidende:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 worden betaald of toegekend. De Ministerraad evalueert de impact van deze verhoging op de arbeidsmarkt ten laatste tegen 30 juni 2020. In geval van een positieve evaluatie kan de verhoging bij een besluit vastgesteld na overleg in de Ministerraad voor onbepaalde duur worden verlengd.";
2° het artikel wordt aangevuld met een lid, luidende:
"De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van het ter uitvoering van het zevende lid genomen besluit. Dit besluit houdt op uitwerking te hebben indien het niet bij wet is bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn wordt het besluit geacht nooit uitwerking te hebben gehad.".
```

### jobsdeal-act-2019-03-23 p-4226b8ca2a4b8dce28f61eb4 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2019.
HOOFDSTUK 5. - Starterslonen voor jongeren
```

### jobsdeal-act-2019-03-23 p-151e744bdf16bb23774dcd2f (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 9. In artikel 38, § 1, eerste lid, 32°, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 26 maart 2018, worden de woorden "forfaitaire toeslag" vervangen door de woorden "compenserende toeslag".
```

### social-agreement-act-2021-12-12 p-0b2ba3b985205b4e593fb1a4 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Artikel 16 is van toepassing vanaf aanslagjaar 2022.
HOOFDSTUK 2. - Verhoging van het aantal fiscaal voordelige overuren met overwerktoeslag
```

### social-agreement-act-2021-12-12 p-68a1bc1ff81acf5fdabf13a9 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 18. In artikel 154bis, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 23 maart 2019, worden de volgende wijzigingen aangebracht:
1° in het derde lid worden in de eerste zin de woorden "voor de aanslagjaren 2020 en 2021" vervangen door de woorden "voor de aanslagjaren 2020, 2021 en 2023";
2° in het derde lid worden de tweede en derde zin opgeheven;
3° het derde lid wordt aangevuld met een zin, luidende:
"Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslag-jaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2024 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 30 juni 2023.";
4° in het zevende lid worden de woorden "derde en" opgeheven.
```

### social-agreement-act-2021-12-12 p-d8ec13402d2675427262e47e (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 19. In artikel 275/1, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij de wet van 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° in het zevende lid worden in de eerste zin de woorden "en vanaf 1 januari 2022 tot en met 31 december 2022" ingevoegd tussen de woorden "31 december 2020" en de woorden "worden betaald of toegekend";
2° in het zevende lid worden de tweede en derde zin opgeheven;
3° het zevende lid wordt aangevuld met een zin, luidende:
"Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.";
4° het laatste lid wordt opgeheven.
```

### social-agreement-act-2021-12-12 p-4605cce88ad3ee651a3ec062 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 20. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2021.
HOOFDSTUK 3. - Verhoging van het maximumbedrag van de fiscale werkbonus
```

### social-agreement-act-2021-12-12 p-15e98588c3fcef1e9b8f0fda (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 21.In artikel 289ter/1, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° de woorden "500 euro" worden vervangen door de woorden "515 euro";
2° [1 ...]1
----------
(1)<W 2022-07-05/03, art. 51, 002; Inwerkingtreding : 25-07-2022>
```

### income-tax-code-art-275-1-historical p-328394a86a3ae9478b4af5b5 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, achtste lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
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
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2024 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedr
[... 614 more characters]
```

### income-tax-code-art-275-1-historical p-4123cde08d7215830c475750 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2751, zevende lid, treedt in werking op 01.07.2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend (art. 7 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)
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
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2024 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-f7ae995bf492f86a549345b4 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2751, eerste en tiende lid, is van toepassing 10 dagen na publicatie van de wet in het Belgisch Staatsblad (10.04.2022) (art. 6, W 28.03.2022 - B.S. 31.03.2022; Numac: 2022031434)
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
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2022 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2023 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2023 tot en met 30 juni 2023 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-154bis-historical p-000a604e23270292a42cb06b (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, vierde lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 65 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-historical p-904ed118342857aa267dceea (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, derde lid, treedt in werking op 01.07.2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend (art. 6 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-historical p-fa294d72b998338a7615efe1 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 154bis, vierde lid, treedt in werking op een datum door de Koning bepaald op de eerste dag van de tweede maand die volgt op de voorafgaande goedkeuring door de Europese Commissie en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (art. 29 en 31, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
[Titel 2, hoofdstuk 1, afdeling 7 van de programmawet van 27 december 2021, dat de artikelen 29 tot 31 omvat, wordt ingetrokken (art. 64, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)]
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021 en 2023. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslag-jaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor het aanslagjaar 2024 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2023 tot en met 30 juni 2023.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 220 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### programme-act-2025-07-18-erratum p-ebdd0f57c087da89d68ea248 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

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
Inhoudstafel van 29 augustus 2025
Numac : 2025202568
2025202568
```

### programme-act-2025-07-18-erratum p-9dbd73a27df85a282cb21323 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
18 JULI 2025. - Programmawet. - Rechtzetting
In het Belgisch Staatsblad nr. 170 van 29 juli 2025 moeten de volgende verbeteringen worden aangebracht:
1° bladzijde 63.562, in artikel 40, 11°, dient te worden gelezen "2171 en 2172" in plaats van "2171 en 2172";
2° bladzijde 63.562, in artikel 40, 11°, dient te worden gelezen "2028 of 2029" in plaats van "2028 of 2029";
3° bladzijde 63.575, in artikel 66 dient te worden gelezen "2751" in plaats van "2751".
```

### programme-act-2025-07-18-erratum p-56d106487f7920492bebe7c1 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-08-29&lg_txt=n&numac_search=2025202568 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 29 augustus 2025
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

### itc-annex-iii-student-work-royal-decree-2025-05-17 p-8ed522637b13bbb45c0b0b98 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Tekst
```

### itc-annex-iii-student-work-royal-decree-2025-05-17 p-1046f6332a67d11f29f342b2 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Artikel 1. In nummer 71. van de toepassingsregels van de bijlage III van het KB/WIB 92, vervangen bij het koninklijk besluit van 12 december 2024, worden de woorden "gedurende 475 aangegeven uren" vervangen door de woorden "gedurende 650 aangegeven uren".
```

### itc-annex-iii-student-work-royal-decree-2025-05-17 p-a3c74718c28817c1c6a86d7a (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2. Dit besluit heeft uitwerking met ingang van 1 januari 2025.
```

### income-tax-ratifying-act-2025-12-11 p-d234d78c6211c3874b8f8148 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### income-tax-ratifying-act-2025-12-11 p-0668fdb8f0f54bfd25dffa8e (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 2. Worden bekrachtigd met ingang van hun respectieve datum van inwerkingtreding:
1° het koninklijk besluit van 12 december 2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing;
2° het koninklijk besluit van 20 december 2024 ter invoering van de investeringslijsten en de klimaat- en milieu-uitsluitingslijst bedoeld in de artikelen 69/1 en 75, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 en ter vaststelling van digitale investeringen die in aanmerking komen voor de in artikel 69, derde lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde verhoogde basisaftrek;
3° het koninklijk besluit van 17 mei 2025 tot wijziging van de bijlage III van het KB/WIB 92 op het stuk van studentenarbeid;
4° het koninklijk besluit van 12 juni 2025 tot wijziging van het KB/WIB 92 met het oog op de uitbreiding van het toepassingsgebied van de vrijstelling van de bezoldigingen voor prestaties in het kader van een flexi-job naar de sector van de zeevisserij.
```

### income-tax-ratifying-act-2025-12-11 p-67620345ae8a910abb8dfc79 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : K56-1189 Integraal verslag: 4 december 2025.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7a3b7acaa02c7313788ace5a (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 5. Dit hoofdstuk heeft uitwerking met ingang van 1 januari 2023.
TITEL 3. - Financiën
HOOFDSTUK 1. - Verhoging van het aantal fiscaal voordelige overuren met overwerktoeslag
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f5ff9910d58a05012d1ac260 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 6. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wet van 12 december 2021, worden de volgende wijzigingen aangebracht:
1° in de eerste zin worden de woorden "voor de aanslagjaren 2020, 2021 en 2023" vervangen door de woorden "voor de aanslagjaren 2020, 2021, 2023, 2024 en 2025";
2° in de tweede zin worden de woorden "voor het aanslagjaar 2024" vervangen door de woorden "voor het aanslagjaar 2026";
3° in de tweede zin worden de woorden "in de periode van 1 januari 2023 tot en met 30 juni 2023" vervangen door de woorden "in de periode van 1 januari 2025 tot en met 30 juni 2025".
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-113e5a3ed9cc0ab230fba418 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 7. In artikel 2751, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wet van 12 december 2021, worden de volgende wijzigingen aangebracht:
1° in de eerste zin worden de woorden "tot en met 31 december 2022" vervangen door de woorden "tot en met 31 december 2024";
2° in de tweede zin worden de woorden "voor de bezoldigingen die in 2023 worden betaald of toegekend" vervangen door de woorden "voor de bezoldigingen die in 2025 worden betaald of toegekend";
3° in de tweede zin worden de woorden "de periode van 1 januari 2023 tot en met 30 juni 2023" vervangen door de woorden "de periode van 1 januari 2025 tot en met 30 juni 2025".
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-7642943eba86c5fd46c4ad46 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 8. Dit hoofdstuk treedt in werking op 1 juli 2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
HOOFDSTUK 2. - Vrijstelling van de relance-uren
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-f86e806e252acbe87f81c5ab (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
Art. 9. § 1. In afwijking van de artikelen 31, tweede lid, 1°, en 32 van het Wetboek van de inkomstenbelastingen 1992, worden vrijgesteld van inkomstenbelastingen:
1° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 juli 2023 tot en met 31 december 2023 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2025 worden betaald of toegekend;
2° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2024 tot en met 31 december 2024 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2026 worden betaald of toegekend;
3° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2025 tot en met 30 juni 2025 overeenkomstig artikel 2 worden gepresteerd en uiterlijk op 31 december 2027 worden betaald of toegekend.
De in het eerste lid bedoelde vrijstelling is slechts van toepassing op voorwaarde dat de bezoldigingen voor de betrokken uren niet meer bedragen dan de bezoldigingen die overeenkomstig de arbeidsovereenkomst, het arbeidsreglement of een collectieve arbeidsovereenkomst verschuldigd zijn voor die uren wanneer ze niet als overuur zouden kwalificeren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-287dc36de1a066891c939948 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
§ 2. Wanneer de belastingplichtige bijkomende vrijwillige overuren heeft gepresteerd:
1° in 2023 en niet alle bezoldigingen voor die in 2023 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2023 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
2° in 2024 en niet alle bezoldigingen voor die in 2024 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2024 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
3° in 2025 en niet alle bezoldigingen voor die in 2025 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2025 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend.
Wanneer in een belastbaar tijdperk bezoldigingen worden betaald of toegekend voor meer dan het aantal voor dat belastbare tijdperk vrijstelbare bijkomende vrijwillige overuren, wordt de vrijstelling verhoudingsgewijs aangerekend op de bezoldigingen voor de respectievelijk in 2023, 2024 of 2025, gepresteerde bijkomende vrijwillige overuren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-164afd79d7277336e2973557 (cited by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
§ 3. De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992 en de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-a371fb6c2402026b724af2f5 (context by lk-dce3d43b-2196-4423-9978-b7db8309f0fb)

```text
§ 4. De in paragraaf 1 bedoelde bezoldigingen worden vermeld op de berekeningsnota die gevoegd is bij het aanslagbiljet inzake personenbelasting van de genieter.
```

### programme-act-2023-12-22 p-b00c63781bb8df69dc2a76f2 (context by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
Art. 18. Artikel 17 is van toepassing op de uren die vanaf 1 januari 2024 als gelegenheidsarbeider in de fruit- of groenteteelt worden gepresteerd.
Afdeling 5. - Fiscale werkbonus
```

### programme-act-2023-12-22 p-8b65136e7210d0c3c44a10bd (cited by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
Art. 19. In artikel 289ter/1 van Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de wet van 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt als volgt vervangen:
"Het belastingkrediet is gelijk aan:
- 33,14 pct. van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid; en
- 52,54 pct. van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/2 van de voormelde wet van 20 december 1999.";
2° in het derde lid wordt het bedrag "570 euro" vervangen door het bedrag "710 euro";
3° in het derde lid wordt het bedrag "710 euro" vervangen door het bedrag "765 euro".
```

### programme-act-2023-12-22 p-7f80a149d93a2988465ac9ff (cited by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
Art. 20. Artikel 19, 1°, is van toepassing op de verminderingen van de persoonlijke bijdragen van sociale zekerheid die vanaf 1 april 2024 worden verleend.
```

### programme-act-2023-12-22 p-23029f801c1a859a5e5c6456 (cited by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
Artikel 19, 2°, is van toepassing vanaf aanslagjaar 2025.
```

### programme-act-2023-12-22 p-3cf4172f5b738f9cb2ca2e38 (cited by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
Artikel 19, 3°, is van toepassing vanaf aanslagjaar 2026.
Afdeling 6. - CFC
```

### programme-act-2023-12-22 p-c91f1a025e84b7bee43538f3 (context by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
Art. 21. Deze afdeling heeft de omzetting tot doel van de artikelen 7 en 8 van Richtlijn (EU) 2016/1164 van de Raad van 12 juli 2016 tot vaststelling van regels ter bestrijding van belastingontwijkingspraktijken welke rechtstreeks van invloed zijn op de werking van de interne markt.
```

### circular-2026-c-40-overtime-road-rail-works p-596e6752503f43ff94af052a (context by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
3. In de mate dat
17. Concreet betekent dit dat de verhoging van het plafond van 180 (8) naar 280 uren enkel wordt toegestaan in de mate dat er ook overuren werden gepresteerd die recht geven op een wettelijke overwerktoeslag en die daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(8) Als bedoeld in art. 154bis, derde lid en vierde lid, eerste streepje, WIB 92.
18. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
19. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
20. Een volledige verhoging van het plafond van 180 naar 280 uren is enkel mogelijk indien de werknemer ten minste 100 overuren zou hebben gepresteerd die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
21. Dus niet alle overuren moeten bij de uitvoering van dergelijke wegenwerken of spoorwegwerken zijn gepresteerd.
22. De toepassingsvoorwaarden voor de belastingvermindering worden immers beoordeeld per werknemer, in voorkomend geval over meerdere werkgevers heen. Het feit dat een werknemer van werkgever of sector verandert tijdens een belastbaar tijdperk mag niet beletten dat het overwerk dat hij/zij effectief heeft gepresteerd bij de uitvoering van dergelijke wegenwerken of spoorwegwerken in aanmerking zou komen voor de verhoging van het plafond.
Voorbeelden
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 200 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebuikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 250 overuren van de in totaal 270 gepresteerde overuren. Dit maximum van 250 overuren is als volgt vastgesteld: van de 200 overuren bij werkgever A komen er slechts 180 in aanmerking (200 overuren > begrenzing van 180 overuren), terwijl de 70 overuren bij werkgever B volledig meetellen (180 + 70 overuren < begrenzing van 280 overuren).
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 120 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebruikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 320 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: de 120 overuren bij werkgever A tellen volledig mee (120 overuren < begrenzing van 180 overuren), terwijl de 200 overuren bij werkgever B moeten worden beperkt tot 160 overuren (120 + 200 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-0aed704a21af0181cc9f28b5 (cited by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
4. Inkomstenjaar 2024, aanslagjaar 2025
23. Voor het inkomstenjaar 2024, aanslagjaar 2025, gaat die verhoging evenwel pas in vanaf 01.06.2024.
24. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
Voorbeeld
Een werknemer is in 2024 tewerkgesteld bij een werkgever die hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
Deze werknemer kan voor het belastbaar tijdperk 2024 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 350 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: enkel de 103 en de 2 overuren komen in beginsel in aanmerking voor de verhoging naar 280 overuren, de 75, 80 en 90 overuren worden beperkt tot 180 overuren (245 overuren > begrenzing van 180 overuren), en vervolgens worden de 105 overuren beperkt tot 100 overuren (180 en 105 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-649b141c8c5c9cf338028392 (context by lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63)

```text
5. Onderaannemers
25. Eén van de voorwaarden voor de verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is dat het moet gaan om werkgevers voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken.
26. Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt. Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer. Aangezien de hoofdaannemer aansprakelijk is voor al zijn aangestelde onderaannemers werkt deze verplichting dan ook door naar die onderaannemers (onrechtstreekse verplichting). Kortom, om te kunnen voldoen aan deze voorwaarde, moet er op de onderaannemer rechtstreeks of onrechtstreeks een door de overheid opgelegde verplichting rusten om in het weekend, op feestdagen of 's nachts te werken.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-16d61760480ab78232eb2d10 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Neerlegging-Dépôt: 11/09/2025
Regist.-Enregistr.: 06/10/2025 1.
W: 195635/CO/200
AANVULLEND PARITAIR COMITÉ VOOR DE BE- COMMISSION PARITAIRE AUXILIAIRE POUR EM-
DIEN DEN PLOYÉS
Collectieve arbeidsovereenkomst Convention collective de travail
van 11 september 2025 du 11 septembre 2025
WIJZIGING VAN DE MODIFICATION DE LA CONVENTION COLLEC-
COLLECTIEVE ARBEIDSOVEREENKOMST VAN TIVE DU 13 MARS 2025 RELATIVE AU PLAN DE
13 MAART 2025 BETREFFENDE HET PENSION COMPLÉMENTAIRE SECTORIEL POUR
SECTORAALAANVULLEND LES EMPLOYÉS ACTIVITÉ D'ENTREPRISE
PENSIOENSTELSEL VOOR DE BEDIENDEN ON- CONSTRUCTION
DERNEMINGSACTVITEIT BOUW
Artikel1 Article 1er
Deze collectieve arbeidsovereenkomst is van tee- La présente convention collective de travail s'applique
passing op de Werkgevers en de Bedienden Onder- aux Employeurs et aux Employés Activité d'entreprise
nemingsactiviteit Bouw die ressorteren onder het Construction relevant de la Commission paritaire auxi-
Aanvullend Paritair Comité voor de bedienden en liaire pour employés et tombant sous le champ d'ap-
vallen onder het toepassingsgebied van de collee- plication de la convention collective de travail du
tieve arbeidsovereenkomst van 13 maart 2025 be- 13 mars 2025 relative au régime de pension complé-
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-6c98c6803c77f1ee4bf27f3a (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
treffende het sectoraal aanvullend pensioenstelsel mentaire sectoriel pour les Employés Activité d'entre-
voor de Bedienden Ondernemingsactiviteit Bouw prise Construction (numéro d'enregistrement
(met registratienummer 192922/CO/200). 192922/CO/200).
Artikel2 Article 2
Ingevolge de gewijzigde wet- en regelgeving over de À la suite de la modification de la législation et de la
jaarlijkse vakantie voor werknemers die ziek worden réglementation relatives aux congés annuels des tra-
tijdens hun jaarlijkse vakantie en het vakantiegeld vailleurs qui tombent malades pendant leurs congés
voor de overgedragen vakantiedagen, werd een annuels et au pécule de vacances pour les jours de
nieuwe DmfA bezoldigingscode gecreëerd, zijnde congé reportés, un nouveau code de rémunération
DmfA bezoldigingscode 15. DmfA a été créé, à savoir le code de rémunération
DmfA 15.
Bijgevolg is het referteloon, zoals vermeld in artikel Par conséquent, le salaire de référence, tel que visé à
11 van de collectieve arbeidsovereenkomst van 13 l'article 11 de la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension complémen-
pensioenstelsel voor de Bedienden Ondernemings- taire sectoriel pour les Employés Activité d'entreprise
activiteit Bouw (met registratienummer Construction (numéro d'enregistre-
192922/CO/200) en het referteloon voor een effec- ment 192922/CO/200) et le salaire de référence pour
tieve dienstperiode, zoals vermeld in artikel 4.28 van une période de travail effective, tel que visé à l'ar-
het Pensioenreglement van het SAP Bedienden On- ticle 4.28 du Règlement de pension de la PCS Em-
dernemingsactiviteit Bouw, gelijk aan het aan de so- ployés Activité d'entreprise Construction, correspon-
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-29d75c374689b84e997fab85 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
uit de betrokken kwartaalstaat voor de ressort explicitement du compte trimestriel
RSZlDmfA-aangifte, maal1 ,0368. correspondant de la déclaration ONSS/DmfA,
multiplié par 1,0368.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7b08dfbd335b036a065fe454 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Met ingang van 1 januari 2026 wordt de § 2 A compter du 1er janvier 2026, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar sera portée à 2,23 % du salaire de référence.
2,23 % van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld Cette cotisation patronale globale est répartie en
in
(i) de patronale bijdrage voor de (i) une cotisation patronale en vue du
financiering van de pensioentoezegging financement de l'engagement de
ter dekking van de pensioenbijdrage, de pension pour couvrir la cotisation
bijdrage voor de aanleg van een buffer pension, la cotisation pour la
binnen het Afzonderlijk Vermogen création d'un buffer au sein du
Pensioen Bedienden Patrimoine distinct Pension
Ondernemingsactiviteit Bouw van Employés Activité d'entreprise
Pensio B OFP en de bijzondere RSZ- Construction de Pensio B OFP et la
bijdrage van 8,86%, is gelijk aan 2,105% cotisation spéciale de l'ONSS de
van het referteloon. ; 8,86 %, qui correspond à 2,105 % du
(ii) de patronale bijdrage voor de salaire de référence.
financiering van de (ii) une cotisation patronale en vue du
solidariteitstoezegging ter dekking van financement de l'engagement de
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-366a1694db94c97fb1b8748e (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
de solidariteitsbijdrage is gelijk aan solidarité pour couvrir la contribution
0,085% van het referteloon; de solidarité égale à 0,085 % du
(iii) de bijdrage ter dekking van de salaire de référence;
beheerskosten, gelijk aan 0,04% van het (iii) la cotisation visant à couvrir les frais
referteloon. de gestion qui équivaut à 0,04 % du
salaire de référence.
De vermenigvuldiging met de factor 1,0368 La multiplication par le facteur 1,0368 sera
krijgt uitvoering door de bovenstaande mise en œuvre en augmentant les
percentages overeenkomstig te verhogen. pourcentages susmentionnés en
conséquence.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-d7a2c70040adb821ce24129c (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§3 De globale patronale bijdrage, zal door de § 3 La cotisation patronale sera perçue par
Rijksdienst voor Sociale Zekerheid (RSZ), l'Office national de la sécurité sociale (ONSS)
overeenkomstig artikel 7 van de wet van 7 januari conformément à l'article 7 de la loi du
1958 betreffende de Fondsen voor 7 janvier 1958 concernant les Fonds de Sécurité
bestaanszekerheid, worden geïnd bij aile d'Existence, auprès de tous les Employeurs
Werkgevers die onder het toepassingsgebied couverts par le champ d'application de la PCS
vallen van het SAP Bedienden Employés Activité d'entreprise Construction. Une
Ondernemingsactiviteit Bouw. Hiertoe wordt door convention de gestion est conclue entre
de Inrichter een beheersovereenkomst gesloten l'Organisateur et l'Office national de la sécurité
met de Rijksdienst voor Sociale Zekerheid. sociale à cette fin.
Voor de inning van de voormelde patronale Pour la perception de la contribution patronale
bijdrage wordt gebruik gemaakt van de susmentionnée, la technique de perception
gedifferentieerde RSZ-inningstechniek waarbij différenciée de l'ONSS est appliquée, qui
de bijdrage voor het SAP Bedienden distingue la contribution pour la PCS Employés
Ondernemingsactiviteit Bouw wordt Activité d'entreprise Construction des autres
afgescheiden van de andere trimestriële contributions trimestrielles destinées au fonds de
bijdragen bestemd voor het fonds voor sécurité d'existence Fonds social CP 200.
bestaanszekerheid Sociaal Fonds PC 200.
De bijzondere RSZ-bijdrage van 8,86 % op de La cotisation spéciale à l'ONSS de 8,86 % sur la
patronale bijdrage ter dekking van de cotisation patronale visant à couvrir la cotisation
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7f6c4f25e168c46852076071 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
pensioenbijdrage en de bijdrage voor de aanleg de pension ainsi que la cotisation visant à
van een buffer binnen het Afzonderlijk Vermogen constituer un buffer dans le Patrimoine distinct
Pensioen Bedienden Ondernemingsactiviteit Pension Employés Activité d'entreprise
Bouw van Pensio B OFP wordt voldaan ten Construction de Pensio B OFP, est versée à
aanzien van de Rijksdienst voor de Sociale l'Office national de la sécurité sociale et est
Zekerheid en wordt door de RSZ zelf afgehouden retenue à la source par l'ONSS même. Par
aan de bron. Bijgevolg moeten de Werkgevers, conséquent, les Employeurs entrant dans le
die onder het toepassingsgebied vallen van het champ d'application de la PCS Employés Activité
SAP Bedienden Ondernemingsactiviteit Bouw, d'entreprise Construction ne doivent pas calculer
de bijzondere RSZ-bijdrage van 8,86 % niet apart ni déclarer séparément la cotisation spéciale à
berekenen en aangeven. l'ONSS de 8,86 %.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-af80d2df0f31afdf17895d20 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
ciale zekerheidsbijdragen onderworpen brutoloon dent aux salaires bruts soumis aux cotisations de sé-
aangegeven met DmfA bezoldigingscodes 1,3,4, 14 curité sociale déclarés sous les codes de rémunéra-
en 15, zoals dit uitdrukkelijk blijkt uit de betrokken tion DmfA 1, 3, 4, 14 et 15, comme il ressort explicite-
kwartaalstaat voor de RSZ/DmfA-aangifte, maal ment du compte trimestriel correspondant de la décla-
1,0368. ration ONSS/DmfA, multiplié par 1,0368.
Artikel3 Article 3
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-35915c67895f55555d7a2b00 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt in § 1er La présente convention collective de travail entre
werking op 1 januari 2026 en wordt gesloten voor on- en vigueur le 1er janvier 2026 et est conclue pour une
bepaalde duur. durée indéterminée.
1
2.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-02453ef9d839eced1f9d39e0 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Deze collectieve arbeidsovereenkomst kan enkel § 2 La présente convention collective ne peut être dé-
bij eenparig akkoord van de partijen met inachtne- noncée qu'avec l'accord unanime des parties moyen-
ming van een opzeggingstermijn van 6 maanden nant un préavis de six mois. La dénonciation est noti-
worden opgezegd. De opzegging wordt betekend bij fiée par lettre recommandée au président de CP 200
aangetekend schrijven aan de voorzitter van PC 200 et à chacune des autres parties signataires.
en aan elk van de andere ondertekenende partijen.
Artikel4 Article 4
Deze collectieve arbeidsovereenkomst wordt neer- La présente convention collective de travail est dépo-
gelegd ter griffie van de Aigemene Directie Collee- sée au greffe de la Direction générale Relations col-
tieve Arbeidsbetrekkingen van de Federale Over- lectives de travail du Service public fédéral Emploi,
heidsdienst Werkgelegenheid, Arbeid en Sociaal Travail et Concertation sociale et il est demandé
Overleg en de algemeen verbindende kracht bij Ko- qu'elle soit rendue obligatoire par Arrêté royal.
ninklijk Besluit wordt gevraagd.
2
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-e46c43c7b632a676560af09f (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 12 - Duur van de overeenkomst - Article 12 - Durée de la convention -
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-fa208103d8c486fc8f3b4d54 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2026 en wordt gesloten entre en vigueur le 1er janvier 2026 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023. Construction s'applique depuis le
Deze collectieve arbeidsovereenkomst vervangt 1 janvier 2023.
er La présente convention
de collectieve arbeidsovereenkomst van 8 collective de travail remplace la convention
december 2022 tot invoering van een sectoraal collective de travail du 8 décembre 2022
aanvullend pensioenstelsel voor de bedienden instaurant un régime de pension complémentaire
ondernemingsactiviteit bouw (registratienummer sectoriel pour les Employés Activité d'entreprise
177842/CO/200) en de collectieve Construction (numéro d'enregistrement
arbeidsovereenkomst van 14 september 2023 tot 177842/CO/200) et la convention collective de
wijziging van de collectieve arbeidsovereenkomst travail du 14 septembre 2023 modifiant la
van 8 december 2022 tot invoering van een convention collective de travail du 8
sectoraal aanvullend pensioenstelsel voor de décembre 2022 instaurant un régime de pension
bedienden ondernemingsactiviteit bouw complémentaire sectoriel pour les Employés
(registratienummer 182603/CO/200). Activité d'entreprise Construction (numéro
d'enregistrement 182603/CO/200).
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-e6bb0c60b2fadfdcd2489558 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Deze collectieve arbeidsovereenkomst kan § 2 La présente convention collective ne peut être
enkel bij eenparig akkoord van de partijen met dénoncée qu'avec l'accord unanime des parties
inachtneming van een opzeggingstermijn van 6 et moyennant un délai de préavis de six mois. La
maanden worden opgezegd. De opzegging wordt dénonciation est notifiée par lettre recommandée
betekend bij aangetekend schrijven aan de au président de CP 200 et à chacune des autres
voorzitter van PC 200 en aan elk van de andere parties signataires.
ondertekenende partijen.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-ec0d2f64432b495c0dfbd91f (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§4 De Inrichter zal de ontvangen patronale §4 L'Organisateur transfère ensuite les
bijdragen vervolgens doorstorten naar de cotisations patronales reçues à l'organisme de
pensioeninstelling, waar: pension, où :
de patronale bijdragen voor de les cotisations patronales visant à
financiering van de pensioentoezegging financer l'engagement de pension sont
worden ondergebracht in het placées dans le Patrimoine distinct
Afzonderlijk Vermogen Pensioen Pension Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit Construction;
Bouw; les cotisations patronales visant à
de patronale bijdragen voor de financer l'engagement de solidarité sont
financlering van de placées dans le Patrimoine distinct
solidariteitstoezegging worden Solidarité Employés Activité d'entreprise
ondergebracht in het Afzonderlijk Construction.
Vermogen Solidariteit Bedienden
Ondernemingsactiviteit Bouw.
De pensioenbijdrage ("Dotatie" genoemd in het La cotisation pension (appelée « Dotation» dans
pensioenreglement), die gelijk is aan: le règl/leitension) égale:
1,10% van het referteloon voor een à 1,10 % du salaire de référence d'un
kwartaal, voor de periode van 1 januari trimestre pour la période s'étendant du
2023 t.e.m. 31 december 2025; 1er janvier 2023 au 31 décembre 2025
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7803a5beb92e6770f9abadff (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
inclus;
1,80% van het referteloon voor een
1,80 % du salaire de référence d'un
kwartaal, vanaf 1 januari 2026;
trimestre à compter du 1er janvier 2026.
wordt op de eerste dag van het kwartaal waarin est inscrite sur les comptes individuels des affiliés
de effectieve dienstperiode is gesitueerd le premier jour du trimestre qui couvre la période
ingeschreven op de individuele rekeningen van de service effective.
de aangeslotenen.
De praktische aspecten van de doorstorting van Les modalités pratiques du versement de la
patronale bijdrage naar de pensioeninstelling en cotisation patronale à l'organisme de pension et
de verdere toebedeling ervan in het Afzonderlijk de l'affectation ultérieure de cette cotisation au
Vermogen Pensioen Bedienden Patrimoine distinct Pension Employés Activité
Ondernemingsactiviteit Bouw en het Afzonderlijk d'entreprise Construction et au Patrimoine
Vermogen Solidariteit Bedienden distinct Solidarité Pension Employés Activité
Ondernemingsactiviteit Bouw worden vastgelegd d'entreprise Construction sont fixées dans une
in een beheersovereenkomst tussen de Inrichter convention de gestion conclue entre
en de pensioeninstelling. l'Organisateur et l'organisme de pension.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-17a532824c3ecaee7cbd8350 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§5 De Inrichter is verantwoordelijk voor de § 5 L'Organisateur est tenu de combler tout
aanzuivering van de tekorten van de wettelijke déficit de la garantie de rendement minimale
minimum rendementsgarantie voorzien in artikel légale prévue à l'article 24, § 2, de la LPC (ci-
24 §2 van de WAP (hierna 'WAP- après « garantie de rendement LPC»). La
rendementsgarantie'). De WAP- garantie de rendement LPC doit être assurée au
rendementsgarantie moet worden gegarandeerd moment du transfert individuel des réserves
op het moment van de individuele overdracht van acquises par les affiliés après la sortie, au
de verworven reserves door de aangeslotenen moment de la pension ou lorsque les prestations
na uittreding, op het moment van pensionering of sont exigibles, ou au moment de l'abrogation de
wanneer de prestaties verschuldigd zijn, of op het
moment van opheffing van het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw. Construction.
Onder meer in het kader van de WAP- Dans le cadre de la garantie de rendement LPC
rendementsgarantie zal in het Afzonderlijk notamment, un buffer sera constitué dans le
Vermogen Pensioen Bedienden Patrimoine distinct Pension Employés Activité
Ondernemingsactiviteit Bouw een buffer d'entreprise Construction pour couvrir toute
aangelegd worden ter dekking van het eventuele différence entre les montants inscrits sur les
verschil tussen de bedragen inschreven op de comptes individuels des affiliés à la PCS
individuele rekeningen van de aangeslotenen bij Employés Activité d'entreprise Construction et
het SAP Bedienden Ondernemingsactiviteit ces montants complétés par la garantie de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d14b29893114de825791bf1c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 12 — Duur van de overeenkomst — Article 12 — Durée de la convention —
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-20e05e9cb495fc4d3db1dc71 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2027 en wordt gesloten entre en vigueur le 1er janvier 2027 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023 en Construction s'applique depuis le 1er janvier 2023
de globale patronale bijdrage pas met ingang van et la cotisation patronale globale ne sera
1 januari 2030 zal worden opgetrokken van augmentée qu'à compter du 1er janvier 2030, de
2,23% naar 3,264% van het referteloon. 2,23 % à 3,264% du salaire de référence.
Deze collectieve arbeidsovereenkomst vervangt La présente convention collective de travail
de collectieve arbeidsovereenkomst van 13 remplace la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension
pensioenstelsel voor de bedienden complémentaire sectoriel pour les Employés
ondernemingsactiviteit bouw (registratienummer Activité d'entreprise Construction (numéro
192922/CO/200) die de collectieve d'enregistrement 192922/CO/200), laquelle a
arbeidsovereenkomst van 8 december 2022 tot remplacé la convention collective de travail du
invoering van een sectoraal aanvullend 8 décembre 2022 instaurant un régime de
pensioenstelsel voor de bedienden pension complémentaire sectoriel pour les
ondernemingsactiviteit bouw (registratienummer Employés Activité d'entreprise Construction
177842/CO/200), zoals gewijzigd door de (numéro d'enregistrement 177842/CO/200) telle
collectieve arbeidsovereenkomst van 14 que modifiée par la convention collective de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cba0f2e6063c52bce540eb86 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
september 2023 (registratienummer travail du 14 septembre 2023 (numéro
182603/CO/200), heeft vervangen. d'enregistrement 182603/CO/200).
```

### pc200-pension-binding-royal-decree-2025-08-29 p-f9741516433e976c13896263 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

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
Inhoudstafel van 2 oktober 2025
Numac : 2025005287
2025005287
```

### pc200-pension-binding-royal-decree-2025-08-29 p-ef21cba3e604c6fff2f2dad2 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
29 AUGUSTUS 2025. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 maart 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2025-08-29 p-6e2f8d09255341a390ff601f (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 maart 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-442eec56a905a90168046243 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 29 augustus 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 13 maart 2025
Sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (Overeenkomst geregistreerd op 7 april 2025 onder het nummer 192922/CO/200)
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fecacf755ae153bc67d6f950 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89; excerpt; retrieve the complete passage with source.passages)

```text
[... 8 characters before]
1. Begripsomschrijvingen
Voor de toepassing van deze collectieve arbeidsovereenkomst moeten de hierna vermelde begrippen als volgt worden begrepen :
- Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening ("WIBP"), ingericht in Pensio B OFP (instelling voor bedrijfspensioenvoorziening, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA 50.584 en met ondernemingsnummer : 0888.025.595, met maatschappelijke zetel te 1000 Brussel, Koningsstraat 132, bus 3, dat bestaat uit de activa en de verplichtingen die betrekking hebben op de pensioentoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw;
- Afzonderlijk Vermogen Solidariteit Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening ("WIBP"), ingericht in Pensio B OFP (instelling voor bedrijfspensioenvoorziening, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA 50.584 en met ondernemingsnummer : 0888.025.595, met maatschappelijke zetel te 1000 Brussel, Koningsstraat 132, bus 3), dat bestaat uit de activa en de verplichtingen die betrekking hebben op de solidariteitstoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw;
- Bedienden Ondernemingsactiviteit Bouw : de PC 200 bedienden, die werkzaam zijn in de Ondernemingsactiviteit Bouw (met uitsluiting van de studenten en leerlingen) en zich in een vergelijkbare situatie bevinden als de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw (dit is de arbeiders die onder PC 124 ressorteren) met wie zij voor doeleinden van het aanvullend pensioen "spiegelen" in de zin van artikel 14 van de WAP, en die overeenkomstig de regels van deze collectieve arbeidsovereenkomst worden toegewezen aan deze specifieke subcategorie;
- CAO van 1 juli 2019 : de collectieve arbeidsovereenkomst van 1 juli 2019 gesloten in het PC 200 betreffende de koopkracht in het kader van het koninklijk besluit van 19 april 2019 tot uitvoering van artikel 7, § 1 van de wet van 26 juli 1996 tot bevordering van de werkgelegenheid en tot preventieve vrijwaring van het concurrentievermogen met registratienummer 152849/CO/200, zoals gewijzigd inzake de termijnen door de collectieve arbeidsovereenkomst van 18 november 2021 gesloten in het PC 200 met registratienummer 168827/CO/200;
- Harmonisatieverplichting : de wettelijke verplichting tot harmonisering van de aanvullende pensioenen voor arbeiders en bedienden in de zin van de WAP;
- Hoofdzakelijkheidscriterium : in situaties waar Werkgevers ressorteren onder meerdere paritaire (sub)comités voor hun arbeiders houdt het hoofdzakelijkheidscriterium in dat de PC 200 Bedienden moeten vergeleken worden met hun collega arbeiders die werken in de hoofdactiviteit van hun Werkgever. De hoofdactiviteit wordt voor doeleinden van artikel 14 van de WAP bepaald als de Ondernemingsactiviteit waar de W
[... 4246 characters after]
```

### pc200-pension-binding-royal-decree-2025-08-29 p-e2fba0b44943d9d6875a157b (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Met ingang van 1 januari 2023 tot 1 januari 2026 gebeurde de financiering van het SAP Bedienden Ondernemingsactiviteit Bouw via een globale patronale bijdrage die voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw gelijk is aan 1,28 pct. van het referteloon (ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP om toekomstige financieringstekorten te vermijden en de bijzondere RSZ-bijdrage van 8,86 pct.), vermeerderd met 0,02 pct. van het referteloon ter dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-92660ca9d1390e4355ac2640 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. Met ingang van 1 januari 2026 wordt de globale patronale bijdrage voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw opgetrokken naar 2,23 pct. van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld in :
(i) de patronale bijdrage voor de financiering van de pensioentoezegging ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP en de bijzondere RSZ bijdrage van 8,86 pct., is gelijk aan 2,105 pct. van het referteloon;
(ii) de patronale bijdrage voor de financiering van de solidariteitstoezegging ter dekking van de solidariteitsbijdrage is gelijk aan 0,085 pct. van het referteloon;
(iii) de bijdrage ter dekking van de beheerskosten, gelijk aan 0,04 pct. van het referteloon.
De vermenigvuldiging met de factor 1,0368 krijgt uitvoering door de bovenstaande percentages overeenkomstig te verhogen.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-52d95bf356eb0e5a354abf4d (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. De globale patronale bijdrage, zal door de Rijksdienst voor Sociale Zekerheid (RSZ), overeenkomstig artikel 7 van de wet van 7 januari 1958 betreffende de fondsen voor bestaanszekerheid, worden geïnd bij alle Werkgevers die onder het toepassingsgebied vallen van het SAP Bedienden Ondernemingsactiviteit Bouw. Hiertoe wordt door de Inrichter een beheersovereenkomst gesloten met de Rijksdienst voor Sociale Zekerheid.
Voor de inning van de voormelde patronale bijdrage wordt gebruik gemaakt van de gedifferentieerde RSZ-inningstechniek waarbij de bijdrage voor het SAP Bedienden Ondernemingsactiviteit Bouw wordt afgescheiden van de andere trimestriële bijdragen bestemd voor het fonds voor bestaanszekerheid Sociaal Fonds PC 200.
De bijzondere RSZ-bijdrage van 8,86 pct. op de patronale bijdrage ter dekking van de pensioenbijdrage en de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP wordt voldaan ten aanzien van de Rijksdienst voor de Sociale Zekerheid en wordt door de RSZ zelf afgehouden aan de bron. Bijgevolg moeten de Werkgevers, die onder het toepassingsgebied vallen van het SAP Bedienden Ondernemingsactiviteit Bouw, de bijzondere RSZ-bijdrage van 8,86 pct. niet apart berekenen en aangeven.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-3c6e9e9b9ffd2d3e2eb77446 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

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
Inhoudstafel van 13 maart 2026
Numac : 2025203576
2025203576
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c1a5f77a0e869f3d63ac406c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 september 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2026-03-01 p-6789bf04c4eb374275870312 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-e144dbb45576abdbb13e0588 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 11 september 2025
Wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (Overeenkomst geregistreerd op 6 oktober 2025 onder het nummer 195635/CO/200)
```

### pc200-pension-binding-royal-decree-2026-03-01 p-0e56a54fd3ebd06863cbe1fd (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de Bedienden Ondernemingsactiviteit Bouw die ressorteren onder het Aanvullend Paritair Comité voor de bedienden en vallen onder het toepassingsgebied van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200).
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c36516ca13e7520d9f8a9d03 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. Ingevolge de gewijzigde wet- en regelgeving over de jaarlijkse vakantie voor werknemers die ziek worden tijdens hun jaarlijkse vakantie en het vakantiegeld voor de overgedragen vakantiedagen, werd een nieuwe DmfA-bezoldigingscode gecreëerd, zijnde DmfA-bezoldigingscode 15.
Bijgevolg is het referteloon, zoals vermeld in artikel 11 van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200) en het referteloon voor een effectieve dienstperiode, zoals vermeld in artikel 4.28 van het Pensioenreglement van het SAP Bedienden Ondernemingsactiviteit Bouw, gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-eae6eee0c290259a98aedabd (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-3df1f5fab22c1387e0182833 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 4. Definities
Voor de toepassing van het Pensioenreglement, hebben de begrippen met een hoofdletter de betekenis eraan gegeven in dit artikel.
4.1. Aangeslotene : de definitie van Aangeslotene omvat volgende drie categorieën :
- Actieve Aangeslotene : de Bediende Ondernemingsactiviteit Bouw die de aansluitingsvoorwaarden van artikel 5 van het Pensioenreglement vervult en blijft vervullen;
- Passieve Aangeslotene : de Actieve Aangeslotene die, bij zijn Uittreding, Verworven Reserves verkregen heeft en die beslist heeft om zijn Verworven Reserves in het Pensioenfonds te laten;
- Gepensioneerde Aangeslotene : de gewezen Actieve en de gewezen Passieve Aangeslotene die een trimestriële rente-uitkering ontvangen in uitvoering van het Pensioenreglement.
4.2. Aanvullend Pensioenkapitaal : het voordeel bepaald in artikel 8.1. van het Pensioenreglement.
4.3. Actuaris : de actuariële functie van het Pensioenfonds.
4.4. Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening, dat bestaat uit de activa en de verplichtingen die betrekking hebben op de pensioentoezegging van het Sectoraal Aanvullend Pensioenstelsel ingericht ten gunste van de Bedienden Ondernemingsactiviteit Bouw.
4.5. Bediende : een werknemer verbonden krachtens een arbeidsovereenkomst voor bedienden, zoals bepaald in de toepasselijke wetgeving ter zake. Voor alle duidelijkheid wordt gepreciseerd dat personen tewerkgesteld als uitzendkracht, via uitzendarbeid of terbeschikkingstelling, alsook deze tewerkgesteld krachtens een overeenkomst voor studentenarbeid, leerovereenkomst of leerverbintenis, niet beschouwd worden als Bediende.
4.6. Bedienden Ondernemingsactiviteit Bouw : de Bedienden, die vallen onder de bevoegdheid van het Aanvullend Paritair Comité voor de Bedienden (PC 200) en die werkzaam zijn in de Ondernemingsactiviteit Bouw en zich in een vergelijkbare situatie bevinden als de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw met wie zij voor doeleinden van het aanvullend pensioen "spiegelen" in de zin van artikel 14 van de WAP, en die vallen onder de CAO SAP Bedienden Ondernemingsactiviteit Bouw en die overeenkomstig de regels van de CAO SAP Bedienden Ondernemingsactiviteit Bouw worden toegewezen aan deze specifieke subcategorie.
4.7. Begunstigde : de perso(o)n(en) die overeenkomstig artikel 10.2. van het Pensioenreglement aanspraak kan/kunnen maken op een Kapitaal-Overlijden in geval van overlijden van een Actieve of Passieve Aangeslotene.
4.8. Buffer : het positief verschil tussen het vermogen van het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds enerzijds en anderzijds (i) de bedragen ingeschreven op de Individuele Rekeningen van de Aangeslotenen en (ii) de Vestigingskapitalen van de Rentegenieters.
4.9. Datum van Betaling : de datums bepaald in artikels 16 en 17 van het Pensioenreglement.
4.10. Derde Werkgever : de natuurlijke of rechtspersoon die geen Werkgever is omdat hij hetzij (i) niet ressorteert onder het Aanvullend Paritair Comité voor de bedienden (PC 200), hetzij (ii) niet actief is in de Ondernemingsactiviteit Bouw, hetzij (iii) niet valt onder het toepassingsgebied van het Sectoraal Aanvullend Pensioenstelsel.
4.11. Dotatie(s) : de patronale bijdrage(n) bepaald in artikel 6 van het Pensioenreglement, die door de RSZ geïnd wordt bij de Werkgever conform de modaliteiten bepaald in de CAO SAP Bedienden Ondernemingsactiviteit Bouw.
4.12. Effectieve Dienstperiode : de periode waarvoor een Dotatie betaald wordt op basis van het "Referteloon van een Effectieve Dienstperiode".
4.13. Gelijkgestelde Periode : de periode bepaald in het Solidariteitsreglement waarvoor een Dotatie betaald wordt op basis van het "Referteloon van een Gelijkgestelde Periode".
4.14. Individuele Rekening : de binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds geopende individuele rekeningen, voor en op naam van elke Actieve Aangeslotene, die gecrediteerd worden met de Dotatie en het Toegewezen Rendement, alsook de binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds geopende individuele rekeningen, voor en op naam van elke Passieve Aangeslotene, die gecrediteerd worden met het Toegewezen Rendement.
4.15. Inrichter : het "Fonds voor Bestaanszekerheid voor de Sectorale Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", opgericht bij CAO van 16 november 2006 (met registratienummer 81548/CO/124) en omgevormd tot en aangeduid als multi-sectorale inrichter van zowel het sociaal sectoraal pensioenstelsel van de arbeiders van het Paritair Comité voor het bouwbedrijf (PC 124), het Construo Plan genoemd, als van het Sectoraal Aanvullend Pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw van het Aanvullend Paritair Comité voor de bedienden (PC 200) door de representatieve organisaties van het Paritair Comité voor het bouwbedrijf (PC 124) enerzijds en de representatieve organisaties van het Aanvullend Paritair Comité voor de bedienden (PC 200), anderzijds via de CAO hiertoe gesloten in het Paritair Comité voor het Bouwbedrijf (PC 124), respectievelijk de collectieve arbeidsovereenkomst het Aanvullend Paritair Comité voor de bedienden (PC 200) van 8 december 2022.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-f20deb30ba712eb6ca2d55e8 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
4.16. Kind : elk wettig, geadopteerd, gewettigd, erkend of natuurlijk kind van de Aangeslotene.
4.17. Normale Pensioenleeftijd : de toepasselijke wettelijke pensioenleeftijd, dit is 65 jaar tot 31 januari 2025, 66 jaar vanaf 1 februari 2025 en 67 jaar vanaf 1 februari 2030.
4.18. Onthaalstructuur : de verzekering gesloten door de Inrichter voor het beheer van de verworven reserves van de Actieve Aangeslotenen die gekozen hebben om de reserves opgebouwd in de pensioentoezegging van een derde Werkgever of een inrichter, andere dan de Inrichter, te transfereren naar de pensioeninstelling van hun Werkgever, waarvan het (onthaalstructuur)reglement is toegevoegd als Bijlage 2 bij dit Pensioenreglement.
4.19. Kapitaal-Overlijden : het voordeel bepaald in artikel 10 van dit Pensioenreglement.
4.20. Partner : is de echtgeno(o)t(e) van de Aangeslotene die niet uit de echt gescheiden is, noch wettelijk van tafel en bed gescheiden is,
of
de persoon van het andere of van hetzelfde geslacht, niet verwant met de Aangeslotene in de eerste, tweede of derde graad met wie de Aangeslotene samenleeft onder de vorm van de wettelijke samenwoning, zoals bedoeld in het Burgerlijk Wetboek (verklaring van wettelijke samenwoning afgelegd voor de ambtenaar van de burgerlijke stand van de gemeente waar zich de gemeenschappelijke woonplaats bevindt).
De Partner van de Actieve of Passieve Aangeslotene moet voldoen aan de hiervoor vermelde voorwaarden op het ogenblik van het overlijden van de betrokken Aangeslotene. De Partner van de Gepensioneerde Aangeslotene moet voldoen aan de hierboven vermelde voorwaarden op de datum van de omzetting van het Aanvullend Pensioenkapitaal door de Aangeslotene in een overdraagbare trimestriële rente en moet nog steeds aan die voorwaarden voldoen op het ogenblik van het overlijden van de Gepensioneerde Aangeslotene.
4.21. Pensioendatum : een onderscheid wordt gemaakt tussen Normale, Vervroegde en Uitgestelde Pensioendatum.
Normale Pensioendatum : de eerste dag van de maand die volgt op de maand waarin de Aangeslotene de Normale Pensioenleeftijd heeft bereikt.
Vervroegde Pensioendatum : de eerste dag van de maand die volgt op de maand waarin de Aangeslotene de Vervroegde Pensioenleeftijd bereikt heeft.
Uitgestelde Pensioendatum : voor de Actieve Aangeslotene die bij een Werkgever tewerkgesteld is na zijn Normale Pensioendatum, de eerste dag van de maand die volgt op de aanvraag tot opname van het Aanvullend Pensioenkapitaal door de betrokken Aangeslotene die reeds de Normale Pensioenleeftijd bereikt heeft, in zoverre zijn arbeidsovereenkomst met een Werkgever beëindigd werd. Voor de Passieve Aangeslotene, de eerste dag van de maand die volgt op de aanvraag tot opname van het Aanvullend Pensioenkapitaal door de betrokken Aangeslotene die reeds de Normale Pensioenleeftijd bereikt heeft.
4.22. Pensioenfonds : de Instelling voor Bedrijfspensioenvoorziening genaamd Pensio B, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA : 50.584 en met ondernemingsnummer : 0888.025.595 dat het Sectoraal Aanvullend Pensioenstelsel beheert (pensioen- en solidariteitsinstelling) en dat opgericht werd onder de vorm van een OFP, organisme voor de financiering van de pensioenen.
4.23. Pensioenreglement : onderhavige tekst met inbegrip van eventuele bijlagen waarin de rechten en verplichtingen van de Inrichter, de Werkgevers, de Aangeslotenen, hun Begunstigden en Rechthebbenden bepaald worden, alsook de aansluitingsvoorwaarden en regels inzake de uitvoering van de Pensioentoezegging van het Sectoraal Aanvullend Pensioenstelsel opgenomen zijn.
4.24. Pensionering ("Pensioneert"/"Pensioneren") : met wettelijk pensioen gaan van de Aangeslotene in het wettelijk stelsel van werknemerspensioen.
4.25. Pensioentoezegging : de huidige pensioentoezegging van het type "cash balance" die door de Inrichter is ingevoerd bij sectorale collectieve arbeidsovereenkomst SAP Bedienden Ondernemingsactiviteit Bouw.
4.26. Prestaties : de sommen die betaald worden aan de Rechthebbenden op basis van het huidige Pensioenreglement.
4.27. Rechthebbende : een persoon die wettig aanspraak maakt en op basis van een wettelijke of gerechtelijke grondslag of oorzaak een aanspraak kan laten gelden op een voordeel krachtens het Pensioenreglement.
4.28. Referteloon : een onderscheid wordt gemaakt tussen (i) het Referentieloon voor een Effectieve Dienstperiode, dit wil zeggen het Referentieloon gerelateerd aan een Effectieve Dienstperiode, en (ii) het Referentieloon voor een Gelijkgestelde Periode, dit wil zeggen het Referentieloon gerelateerd aan een Gelijkgestelde Periode.
(i) Referteloon voor een Effectieve Dienstperiode : het loon op basis waarvan de Dotatie vermeld in artikel 6 van het Pensioenreglement wordt bepaald en dat gelijk is aan het aan socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368. Voor alle duidelijkheid wordt gepreciseerd dat alle loonelementen die volgens de gedane DmfA-aangifte van de betrokken kwartaalstaat (van het betrokken kwartaal) op dat ogenblik aangegeven werden als onderhevig aan socialezekerheidsbijdrage n met DmfA-bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, in aanmerking genomen worden als het bedoelde Referteloon. Dit betekent dat latere vrijstellingen, heffingen of invorderingen van socialezekerheidsbijdragen zonder enig gevolg blijven voor het voorheen in aanmerking genomen Referteloon, tenzij de regularisaties het gevolg zijn van laattijdige aangiftes of correcties doorgevoerd door of ten aanzien van de RSZ, voor redenen andere dan loon(her)kwalificaties, doch gerelateerd aan individuele of collectieve correcties, gerechtelijke beslissingen en dergelijke meer.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-4e4410fa8efecd357e316d32 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
(ii) Referteloon voor een Gelijkgestelde Periode : het fictief loon berekend volgens de bepalingen van het Solidariteitsreglement.
4.29. Rentegenieter : een persoon die een rente-uitkering ontvangt, overeenkomstig artikel 17 van het Pensioenreglement.
4.30. Ondernemingsactiviteit Bouw : de ondernemingsactiviteiten waarvoor het Paritair Comité voor het Bouwbedrijf (PC 124) bevoegd is, zoals vastgesteld in het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van e benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, zoals laatst gewijzigd door het koninklijk besluit van 4 augustus 2014. Ondernemingsactiviteiten moet hier begrepen worden in de zin van artikel 14/4, § 1, 1ste lid van de WAP.
4.31. Solidariteitsreglement : het reglement dat betrekking heeft op de solidariteitstoezegging van het sociaal sectoraal pensioenstelsel ingevoerd bij CAO SAP Bedienden Ondernemingsactiviteit Bouw dat is toegevoegd als Bijlage 3 bij de CAO SAP Bedienden Ondernemingsactiviteit Bouw.
4.32. Toegewezen Rendement : het rendement dat wordt toegekend aan de Individuele Rekeningen van de Actieve en Passieve Aangeslotenen. Het percentage van het Toegewezen Rendement is gelijk aan het percentage van de wettelijke minimum rendementsgarantie dat bepaald is in de wetgeving en reglementering inzake "vaste bijdragen" pensioentoezeggingen en "cash balance" pensioentoezeggingen en dat toegepast wordt op werkgeversbijdragen verschuldigd in dergelijke plannen vanaf vijf jaar aansluiting.
Het percentage van het Toegewezen Rendement zal automatisch aangepast worden wanneer de wetgeving en reglementering het percentage waarnaar hiervoor verwezen werd, zou wijzigen.
Voor de toepassing van het Toegewezen Rendement en de wettelijke minimum rendementsgarantie wordt de verticale methode toegepast.
4.33. Uitgesteld Aanvullend Pensioenkapitaal : het voordeel bepaald in en overeenkomstig artikel 8.3. van dit Pensioenreglement.
4.34. Uittreding : het begrip uittreding omvat de volgende situaties :
1) hetzij de beëindiging van de arbeidsovereenkomst van de Actieve Aangeslotene, anders dan door overlijden en Pensionering, bij een Werkgever, voor zover de betrokkene binnen de twee opeenvolgende kwartalen geen nieuwe arbeidsovereenkomst als Bediende Ondernemingsactiviteit Bouw heeft gesloten met een Werkgever, die aangesloten is bij het Sectoraal Aanvullend Pensioenstelsel;
2) hetzij het einde van de aansluiting vanwege het feit dat de Bediende niet langer voldoet aan de aansluitingsvoorwaarden van het Sectoraal Aanvullend Pensioenstelsel, zonder dat dit samenvalt met de beëindiging van de arbeidersovereenkomst, anders dan door overlijden of Pensionering;
3) hetzij het einde van de aansluiting vanwege het feit dat de werkgever, of in geval van de overgang van de arbeidsovereenkomst, de nieuwe werkgever niet (langer) valt onder het toepassingsgebied van de collectieve arbeidsovereenkomst die het Sectoraal Aanvullend Pensioenstelsel heeft ingevoerd en dus niet (langer) kwalificeert als een Werkgever in de zin van artikel 4.38. van dit Pensioenreglement.
4.35. Vervroegde Pensioenleeftijd : elke leeftijd gelegen tussen 60 en de Normale Pensioenleeftijd.
4.36. Verworven Reserves : de verworven reserves bij Uittreding berekend conform de wettelijke bepalingen ter zake.
4.37. Vestigingskapitalen : de vestigingskapitalen bepaald en berekend overeenkomstig de technische bijlage bij het Pensioenreglement.
4.38. Werkgever : een werkgever die ressorteert onder het Aanvullend Paritair Comité voor de bedienden (PC 200), die actief is in de Ondernemingsactiviteit Bouw en die valt onder het toepassingsgebied van het Sectoraal Pensioenstelsel. De Werkgever draagt één of meer van de volgende RSZ Kengetallen : 024, 026, 044 en 054.
4.39. WAP : de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake sociale zekerheid.
HOOFDSTUK II. - Aansluitingsvoorwaarden
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fb35debc8dcff33105da45b0 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 10. Uitsluiting uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing") - geen mogelijkheid tot opting-out
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fa19c87496731ddf5a20fa86 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. De Werkgevers, die voor al hun Bedienden Ondernemingsactiviteit Bouw uiterlijk op 1 januari 2023 in de betrokken Technische Bedrijfseenheid reeds voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw, worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, overeenkomstig de regels zoals vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst.
Daarnaast kunnen Werkgevers, die op of na 1 januari 2023 worden opgericht of pas vanaf of na 1 januari 2023 ten gevolge van gewijzigde omstandigheden (zoals onder meer een fusie, een splitsing, een overname of een andere transactie, een wijziging van paritair comité, een wijziging van activiteiten,...) hetzij (i) voor het eerst ressorteren onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, hetzij (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstellen, hetzij (iii) voor het eerst ressorteren onder PC 124 voor een deel van hun arbeiders, ook worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, op voorwaarde dat zij aantonen dat zij op dat moment voor al hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw.
De voorwaarden en modaliteiten om uitgesloten te worden en te blijven uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw (buiten toepassing) worden verder vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst, die integraal deel uitmaakt van deze collectieve arbeidsovereenkomst.
Deze Werkgevers en de Bedienden Ondernemingsactiviteit Bouw die zij tewerkstellen in de betrokken Technische Bedrijfseenheid nemen bijgevolg niet deel aan het SAP Bedienden Ondernemingsactiviteit Bouw, in zoverre en voor zolang de ondernemingspensioenstelsels van de betrokken Werkgevers te allen tijde gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw en de betrokken Werkgevers (blijven) voldoen aan de voorwaarden van "buiten toepassing", zoals vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-d407d2f03b77bf31ad0d399d (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De Werkgevers die op basis van artikel 10, § 1 worden vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, kunnen nadien op eender welk moment beslissen om voor de toekomst voor hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid toch deel te nemen aan het SAP Bedienden Ondernemingsactiviteit Bouw.
Zij dienen in dat geval hun wens tot deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw te melden aan de Inrichter, volgens de modaliteiten die worden vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst. De deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw zal ingaan vanaf het eerstvolgend kwartaal na de bevestiging van deelname door de Inrichter aan de betrokken Werkgever.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c65b2a08fd4d86685d7a3de6 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 4. Procedure om vrijgesteld te worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing")
```

### pc200-pension-binding-royal-decree-2025-08-29 p-53df2c7a5c3642992b1c948f (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Elke Werkgever, die overeenkomstig artikel 2, § 1 van deze Bijlage, gebruik wil blijven maken van de mogelijkheid om vanaf 1 januari 2026 verder buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd aan deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel). De datum op de poststempel geldt als bewijs van verzending.
Dit verzoek tot uitsluiting is eenmalig en verklaringen en attesten die na 15 september 2025 werden ingediend zullen niet meer in aanmerking worden genomen.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over het "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na ontvangst van de verklaring van de Werkgever en het actuarieel attest.
De Werkgevers die naar aanleiding van de invoering van het SAP Bedienden Ondernemingsactiviteit Bouw per 1 januari 2023, of nadien, officieel uitgesloten werden uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw. De betrokken Werkgevers vallen vanaf 1 januari 2026 onder het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw en hun Bedienden Ondernemingsactiviteit Bouw zullen aangesloten worden aan het SAP Bedienden Ondernemingsactiviteit Bouw vanaf het eerste kwartaal van 2026. Deze Werkgevers blijven er wel toe gehouden om tot en met 2025 te zorgen voor verdere aanvullende pensioenopbouw voor de betrokken Bedienden Ondernemingsactiviteit Bouw in het bestaande (BT) ondernemingsstelsel.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-35a283af671aea619a1675b6 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De Werkgever, die nadien overeenkomstig artikel 2, § 2 van deze Bijlage toepassing wil maken van de mogelijkheid om buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200 voor zijn Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders, per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd bij deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel).
De betrokken Werkgever moet in dit aangetekend schrijven ook toelichten en aantonen dat hij aan de voorwaarden voldoet die zijn opgenomen in artikel 2, § 2 van deze Bijlage (zoals onder meer naargelang van toepassing de details omtrent de oprichting, de betrokken juridische wijziging of gewijzigde omstandigheden,...) en de nodige stavingstukken toevoegen (zoals onder andere een kopie van de publicatie van de oprichting of de juridische wijziging in de bijlagen van het Belgisch Staatsblad).
Teneinde onmiddellijk na de oprichting of de juridische wijziging, hetzij na de eerste tewerkstelling van Bedienden Ondernemingsactiviteit Bouw die vallen onder het toepassingsgebied van CAO SAP Bedienden Ondernemingsactiviteit Bouw, vrijgesteld te kunnen worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging, hetzij 6 maanden na de datum waarop de Werkgever voor het eerst (i) voor het eerst ressorteert onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders. De datum op de poststempel geldt als bewijs van verzending.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over de ingangsdatum van "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na de ontvangst van de verklaring van de Werkgever en het actuarieel attest.
Indien de RSZ, overeenkomstig artikel 11, § 3 van de CAO SAP Bedienden Ondernemingsactiviteit Bouw in de tussentijd reeds de patronale bijdragen ter financiering van het CAO SAP Bedienden Ondernemingsactiviteit Bouw zou geïnd hebben bij deze Werkgever (die vervolgens op basis van dit artikel vrijgesteld is van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw), dan zal de Inrichter de RSZ op de hoogte brengen dat de betrokken Werkgever is vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw en zal dit rechtgezet worden via een annulatie in de DmfA op basis van de informatie die door de Inrichter aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-949f951921da063c949e0111 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. De verklaring van de Werkgever en het actuarieel attest zullen slechts geldig zijn indien deze zijn opgesteld volgens de modellen, zoals opgenomen in deze Bijlage 2. Tevens moeten alle documenten correct en volledig ingevuld, gedateerd en ondertekend zijn door de Werkgever respectievelijk de verantwoordelijke voor de actuariële functie van de pensioeninstelling(en) die de ondernemingspensioenstelsels uitvoert/uitvoeren en tijdig worden ingediend.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-a4b0dbefbd0e551024a51d3b (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. Toepassingsgebied
```

### pc200-pension-binding-royal-decree-2025-08-29 p-daa7aaef9c7e0b55ea9d9245 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Deze collectieve arbeidsovereenkomst is van toepassing op de Werkgevers die vallen onder de bevoegdheid van PC 200 en de PC 200 Bedienden die deze Werkgevers tewerkstellen, op voorwaarde dat :
- de betrokken Werkgever voor alle arbeiders of een deel van de arbeiders die hij tewerkstelt valt onder de bevoegdheid van PC 124;
- de PC 200 Bedienden volledig of deels tewerkgesteld zijn in de Ondernemingsactiviteit Bouw, en;
- de PC 200 Bedienden door de betrokken Werkgever tewerkgesteld worden in een Technische Bedrijfseenheid waarin deze Werkgever ook arbeiders tewerkstelt waarvoor hij valt onder de bevoegdheid van PC 124.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c00a7bfbe0221a223030fcbb (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De vaststelling of, en welk deel van, de PC 200 Bedienden moeten beschouwd worden als Bedienden Ondernemingsactiviteit Bouw gebeurt op basis van de regels bepaald in artikel 2, §§ 3 en 4 van deze collectieve arbeidsovereenkomst.
De Bedienden Ondernemingsactiviteit Bouw moeten door de betrokken Werkgever of zijn sociaal secretariaat onder de volgende RSZ kengetallen 024, 026, 044 en 054 worden aangegeven in de DmfA.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-7942b847ba04e8fbceff9045 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
- Werkgever : de juridische entiteit (op basis van het ondernemingsnummer), of desgevallend de Vestigingseenheden (op basis van het vestigingseenheidsnummer) indien de juridische entiteit over meerdere Vestigingseenheden beschikt.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-ae31450c948c9df8d8008ed7 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. Inwerkingtreding
Dit Pensioenreglement treedt in werking op 1 januari 2023, met dien verstande dat de verhoging van de Dotatie van 1,10 pct. naar 1,65 pct. vermeld in artikel 6.4. van het Pensioenreglement pas in werking treedt op 1 januari 2026.
HOOFDSTUK I. - Definities
```

### pc200-pension-binding-royal-decree-2025-08-29 p-e6271c54b721f154fdee079c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. Indien de Werkgever voor al zijn arbeiders ressorteert onder de bevoegdheid van het PC 124, dan worden de PC 200 Bedienden die de Werkgever tewerkstelt in de Ondernemingsactiviteit Bouw beschouwd als Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-9f402fe4a31fe3ad2e4e918a (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89; excerpt; retrieve the complete passage with source.passages)

```text
[... 2045 characters before]
zijn arbeiders), hetzij (iii) nadien op het moment dat de Werkgever voor een deel van zijn arbeiders naast PC 124 ook ressorteert onder een ander paritair (sub)comité dan PC 124 (op basis van de DmfA gegevens op het einde van het eerste kwartaal dat de Werkgever ook onder een ander paritair (sub)comité dan PC 124 ressorteert voor een deel van zijn arbeiders), en wijzigt niet meer nadien behoudens in de uitzonderlijke situatie zoals vastgelegd hierna in (c);
(b) Deze vaststelling gebeurt op basis van het Hoofdzakelijkheidscriterium, in dit kader uitgedrukt op basis van het aantal arbeiders in voltijdsequivalent of FTE, dat de Werkgever tewerkstelt in de betrokken Technische Bedrijfseenheid ("foto" vastgesteld op basis van de DmfA gegevens van het eerste kwartaal van 2022, zoals beschikbaar op 30 juni 2022, op het einde van het eerste kwartaal dat de Werkgever ook onder PC 124 ressorteert voor een deel van zijn arbeiders of op het einde van het eerste kwartaal dat de Werkgever ook onder een ander paritair (sub)comité dan PC 124 ressorteert voor een deel van zijn arbeiders) :
- indien de Werkgever arbeiders tewerkstelt die ressorteren onder sousmeerdere paritaire (sub)comités voor arbeiders, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid, die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet-occasioneel en niet-uitzonderlijk werkzaam zijn in meerdere Ondernemingsactiviteiten van de Werkgever, beschouwd als Bedienden Ondernemingsactiviteit Bouw indien het hoogste aantal arbeiders van de Werkgever ressorteert onder PC 124;
- indien de Werkgever op de in punt (a) en (b) vastgestelde datum een gelijk aantal arbeiders tewerkstelt in de verschillende paritaire (sub)comités voor arbeiders waaronder hij ressorteert en het Hoofdzakelijkheidscriterium geen antwoord biedt, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet-occasioneel en niet-uitzonderlijk werkzaam zijn in meerdere Ondernemingsactiviteiten van de Werkgever, beschouwd als Bedienden Ondernemingsactiviteit Bouw wanneer gemiddeld gedurende acht RSZ kwartalen (dit is gedurende het eerste kwartaal van 2022 en de zeven daaraan voorafgaande RSZ kwartalen) (= de referentieperiode of "film") het hoogste aantal arbeiders (uitgedrukt in voltijdsequivalent of FTE) van de Werkgever ressorteert onder PC 124. Indien er geen acht RSZ kwartalen zijn, wordt het lager aantal beschikbare RSZ kwartalen (dit is het eerste kwartaal van 2022 en het lager aantal daaraan voorafgaande RSZ kwartalen) als referentieperiode of film genomen.
Indien de Werkgever ook gedurende deze voormelde referentieperiode of film een gelijk aantal arbeiders tewerkstelt in de verschillende paritaire (sub)comités voor arbeiders waaronder hij ressorteert, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet occasionee
[... 2877 characters after]
```

### pc200-pension-binding-royal-decree-2025-08-29 p-87ca3f31ffbd37ee40c0b0e9 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. Voorwerp - invoering van het SAP Bedienden Ondernemingsactiviteit Bouw
De representatieve organisaties in het PC 200 hebben deze collectieve arbeidsovereenkomst gesloten ter uitvoering van de Harmonisatieverplichting en artikel 7, 1°, (i) van de CAO van 1 juli 2019.
Deze collectieve arbeidsovereenkomst voert met ingang van 1 januari 2026 volgende wijzigingen door :
- omvorming van het SAP van een gewoon sectoraal aanvullend pensioenstelsel naar een sociaal sectoraal aanvullend pensioenstelsel in de zin van artikel 10 van de WAP, door de invoering van een solidariteitstoezegging die verbonden is aan de pensioentoezegging, bestaande uit solidariteitsprestaties in lijn met artikel 43 van de WAP en het KB Solidariteit, waarvan de regels zijn vastgelegd in het solidariteitsreglement dat is opgenomen in Bijlage 3 bij deze collectieve arbeidsovereenkomst en integraal deel uitmaakt van deze collectieve arbeidsovereenkomst;
- optrekken van het percentage van de globale patronale bijdrage tot financiering van de pensioentoezegging en de solidariteitstoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw.
Vanaf de datum van invoering van het SAP Bedienden Ondernemingsactiviteit Bouw (dit is vanaf 1 januari 2023) is de betaling van de tijdelijke jaarpremie bepaald in artikel 5 van de CAO van 1 juli 2019 gestopt, aangezien het volledig budget van de tijdelijke jaarpremie wordt aangewend voor het SAP Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-5702cf43fd3e0c0197996237 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Alle Bedienden Ondernemingsactiviteit Bouw, die op of na 1 januari 2023 verbonden zijn via een arbeidsovereenkomst met een Werkgever, zoals bedoeld in artikel 1 en die niet uitgesloten is uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw overeenkomstig artikel 10, worden aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c5cb3ebb101484d6dbc7295e (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De hiervoor vermelde Bedienden Ondernemingsactiviteit Bouw blijven aangesloten aan het SAP Bedienden Ondernemingsactiviteit Bouw tot aan hun uittreding, pensionering of overlijden. Bedienden Ondernemingsactiviteit Bouw, die hun wettelijk (vervroegd) pensioen hebben opgenomen, maar verder of opnieuw tewerkgesteld worden met een arbeidsovereenkomst gesloten met een Werkgever, zoals bedoeld in artikel 4, § 1 in het kader van "toegelaten arbeid voor gepensioneerden", blijven of worden niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw, overeenkomstig artikel 13 van de WAP.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-bef70ba90898fa1fc32f5f6c (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. In afwijking van § 1, worden de Bedienden Ondernemingsactiviteit Bouw die :
- verbonden zijn via een arbeidsovereenkomst met een Werkgever, zoals bedoeld in artikel 1, die na een initiële uitsluiting uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw heeft geopteerd voor deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, overeenkomstig artikel 6, § 2 van de Bijlage 2 bij deze collectieve arbeidsovereenkomst;
- die gebruik hebben gemaakt van hun wettelijk weigeringsrecht overeenkomstig artikel 16, § 3 van de WAP, zoals voorzien in artikel 6, § 2 van de Bijlage 2 bij deze collectieve arbeidsovereenkomst,
niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw en dit tot zolang dit weigeringsrecht verder uitwerking heeft.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c666011bca7d3032f1b51a6d (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 5. Aansluitingsvoorwaarden
5.1. Alle Bedienden Ondernemingsactiviteit Bouw die op 1 januari 2023 verbonden zijn krachtens een arbeidsovereenkomst met één (of meerdere) Werkgever(s) op de datum van de inwerkingtreding van de Pensioentoezegging (1 januari 2023) die geen gebruik heeft (hebben) gemaakt van de mogelijkheid tot uitsluiting uit het toepassingsgebied van het Sectoraal Aanvullend Pensioenstelsel ("buiten toepassing"), worden verplicht aangesloten bij deze Pensioentoezegging vanaf 1 januari 2023 overeenkomstig de sectorale CAO SAP Bedienden Ondernemingsactiviteit Bouw.
In afwijking hiervan worden de Bedienden Ondernemingsactiviteit Bouw die gebruik hebben gemaakt van hun wettelijk weigeringsrecht overeenkomstig artikel 16, § 3 van de WAP, zoals voorzien in artikel 6, § 2 van de Bijlage 2 bij de sectorale CAO SAP Bedienden Ondernemingsactiviteit Bouw, nadat de Werkgever na een initiële buiten toepassing is overgestapt naar het SAP Bedienden Ondernemingsactiviteit Bouw, niet aangesloten bij het SAP Bedienden Ondernemingsactiviteit Bouw en dit tot zolang dit weigeringsrecht verder uitwerking heeft.
5.2. Alle Bedienden Ondernemingsactiviteit Bouw die vanaf 1 januari 2023 verbonden worden krachtens een arbeidsovereenkomst met een (of meerdere) Werkgever(s) die geen gebruik heeft (hebben) gemaakt van de mogelijkheid tot uitsluiting uit het toepassingsgebied van het Sectoraal Aanvullend Pensioenstelsel ("buiten toepassing"), zullen verplicht aangesloten worden bij deze Pensioentoezegging vanaf de dag van de aanvang van hun arbeidsovereenkomst.
5.3. De aansluiting wordt vastgesteld op basis van de DmfA-aangifte die door de Werkgever wordt ingediend onder een van volgende RSZ kengetallen : 024, 026, 044 en 054.
5.4. De aansluiting houdt op voor alle Aangeslotenen die Pensioneren, ook al zijn ze vervolgens opnieuw of blijven ze verbonden met een arbeidsovereenkomst.
HOOFDSTUK III. - De individuele rekening
```

### pc200-pension-binding-royal-decree-2025-08-29 p-aaccf3c6cf3fc76605f8bce1 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 6. Prestaties
6.1. De Prestaties toegekend in het kader van de Pensioentoezegging bij Pensionering stemmen overeen met een Aanvullend Pensioenkapitaal.
Dit Aanvullend Pensioenkapitaal bestaat uit Dotaties die op welbepaalde vervaldata gekapitaliseerd worden volgens een toegewezen rendement ("cash balance" systeem).
6.2. Dotaties worden toegekend voor alle Effectieve Dienstperiodes en Gelijkgestelde Periodes op basis van het respectievelijk van toepassing zijnde aangegeven en in aanmerking genomen Referteloon (hetzij, naargelang het geval, het Referteloon van de Effectieve Dienstperiode, hetzij het Referteloon van de Gelijkgestelde Periode, hetzij een combinatie van beide).
6.3. De Bediende Ondernemingsactiviteit Bouw die aangesloten is bij de Pensioentoezegging kan onmiddellijk aanspraak maken op verworven reserves en prestaties overeenkomstig het Pensioenreglement.
6.4. De Dotatie is op 1 januari 2023 voor elke Actieve Aangeslotene vastgesteld op 1,10 pct. van het Referteloon. Met ingang van 1 januari 2026 wordt de Dotatie voor elke Actieve Aangeslotene vastgesteld op 1,80 pct. van het Referteloon.
6.5. De Dotatie met betrekking tot elke Effectieve Dienstperiode en Gelijkgestelde Periode is verschuldigd en wordt toegevoegd op de Individuele Rekening, op de eerste dag van het kwartaal waarin de Effectieve Dienstperiode of de Gelijkgestelde Periode gesitueerd is.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fe5f3d4ea1deb35ae45971be (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 5. Aanduiding van de Inrichter
```

### pc124-training-employment-cao-2021-12-16 p-edc060ba716d6479065d7fd7 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-629c777fcf0d167ccf2d736c (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-2ec382bb78d5af87b807cd43 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-e8ecb322b4eee6b04224865a (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-d384a3d8257f36907a3ceb98 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-ba088acb410d403240c0918b (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-c7256056988e0c8c23a7b7a4 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-training-employment-cao-2021-12-16 p-e091b962b8895edd79bb0faf (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-training-employment-cao-2021-12-16 p-63614f227be4331467de9740 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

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

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE ARBEIDSBE-
TRAVAIL TREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 181689/CO/124 CAO nr. 181689/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt
comme suit: « ... een aanmoedigingspremie van verbeterd worden : " ... een aanmoedigingspre-
€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die
zijn eerste opleidingsjaar heeft voltooid op met succes zijn eerste opleidingajaar heeft
voorwaarde dat ... ». voltooid op voorwaarde dat ... ".
L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-
suit: « ... die gedurende een aaneengesloten peri- den: " ... die gedurende een aaneengesloten pe-
ode van meer dan zes weken afwezig is, ... ». riode van meer dan zes weken afwezig is, ... ".
```

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Correction du texte français : Verbetering van de Franstalige tekst:
Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd
« Chapitre-4 5. Le régime des formations ... ». worden: "Chapitre-4 5. Le régime des forma-
tions ... ".
Correction dans les deux langues : Verbetering van beide talen:
Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet "Afdeling I."
supprimée. geschrapt worden."
Décision du Beslissing van
n :.l
Neerlegging-Dépôt: 24107/2023
Regisl.-Enregistr.: 21/08/2023
W: 181689/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Organisatie van opleidings- en Organisation des régimes de
tewerkstellingsstelsels formation et d'emploi
Titel I. Algemene bepalingen Titre 1er• Dispositions générales
Hoofdstuk 1. Toepassingsgebied, Chapitre 1er• Champ d'application,
referenties en definities références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a68d5f1da3c7c6d9c6998080 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Wanneer een jongere die met succes een alternerende opleiding heeft voltooid, die voldoet aan de voorwaarden bepaald bij § 1 van dit artikel, wordt aangeworven in een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB), zoals bepaald bij hoofdstuk V van de collectieve arbeidsovereenkomst van 16 december 2021 wordt de aanmoedigingspremie bedoeld bij artikel 11 van deze overeenkomst hem door Constructiv toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald aan het einde van het eerste kwartaal dat volgt op de aanwerving in het kader van een BIB.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-9970c457d749caf1cde21394 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 13. § 1. Wanneer een door de gemeenschappen en gewesten georganiseerde alternerende opleiding die door het in artikel 23 van de statuten van Constructiv overeenkomstig artikel 2, § 3 van deze overeenkomst bedoelde beheerscomité is erkend, over een duurtijd van drie jaar wordt georganiseerd, wordt door Constructiv een aanmoedigingspremie van 400 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn tweede opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald de tweede maand van het eerste trimester dat aansluit op het einde van het tweede opleidingsjaar.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-91dfe164eb42e539457dcba7 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Wanneer de jongere met succes zijn tweede opleidingsjaar heeft voltooid, dan wordt door Constructiv een aanmoedigingspremie van 500 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde van het eerste kwartaal van zijn derde opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald eind december van het derde opleidingsjaar.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-0bf86f4b71cd13b9acd83447 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Article 1er. Sont rendues obligatoires :
a) la convention collective de travail du 16 décembre 2021, reprise en annexe 1ère, conclue au sein de la Commission paritaire de la construction, relative à l'organisation des régimes de formation et d'emploi;
b) la convention collective de travail du 12 mai 2022, reprise en annexe 2, conclue au sein de la Commission paritaire de la construction, modifiant la convention collective de travail du 16 décembre 2021 relative à l'organisation des régimes de formation et d'emploi.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-5a0fc4c9de80002889a0f837 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de l'exécution du présent arrêté.
Donné à Bruxelles, le 7 octobre 2022.
PHILIPPE
Par le Roi :
Le Ministre du Travail,
P.-Y. DERMAGNE
_______
Note
(1) Référence au Moniteur belge :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Annexe 1ère
Commission paritaire de la construction
Convention collective de travail du 16 décembre 2021
Organisation des régimes de formation et d'emploi (Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)
TITRE Ier. - Dispositions générales
CHAPITRE Ier. - Champ d'application, références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-f382171b5dd06a4d658b1a6d (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Article 1er. Cette convention est applicable aux employeurs et aux ouvriers des entreprises qui ressortissent à la Commission paritaire de la construction.
Par « ouvriers », on entend : les ouvriers et ouvrières.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-18273e6b5f913087acec935f (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Lorsqu'un jeune ayant terminé avec succès une formation en alternance répondant aux conditions prévues par le § 1er de cet article est embauché dans une entreprise visée à l'article 1er de cette convention dans le cadre d'une convention d'emploi-tremplin construction (ETC), telle que définie par le chapitre V de la convention collective de travail du 16 décembre 2021, la prime d'encouragement prévue par l'article 11 de cette convention lui est octroyée par Constructiv.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du premier trimestre suivant l'engagement dans le cadre d'un ETC.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-2179d509b7516c1465eba1d2 (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
Art. 13. § 1er. Lorsqu'une formation en alternance organisée par les communautés et les régions et reconnue par le comité de gestion prévu à l'article 23 des statuts de Constructiv conformément à l'article 2, § 3 de cette convention se déroule sur une durée de 3 ans, une prime d'encouragement de 400 EUR est octroyée par Constructiv au jeune qui a terminé avec succès sa première année pour autant qu'il soit toujours actif à la fin du premier trimestre de sa deuxième année de formation.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt le deuxième mois du premier trimestre qui suit la deuxième année de formation.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-330aec7694b59b72192fb91e (cited by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 2. Lorsque le jeune a terminé avec succès sa deuxième année de formation, une prime d'encouragement de 500 EUR est octroyée par Constructiv au jeune pour autant qu'il soit toujours actif à la fin du premier trimestre de sa troisième année de formation.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du mois de décembre de la troisième année de formation.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a7bab99b026ba7588647e0d1 (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 3. Wanneer een jongere met succes een alternerende opleiding heeft voltooid, die voldoet aan de voorwaarden bedoeld bij paragraaf 1 van dit artikel, wordt aangeworven in een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB), zoals bepaald bij hoofdstuk V van de collectieve arbeidsovereenkomst van 16 december 2021 over de duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen, dan wordt de aanmoedigingspremie bepaald bij artikel 11 van deze overeenkomst hem door Constructiv toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten vroegste betaald aan het einde van het eerste kwartaal dat volgt op de aanwerving in het kader van een BIB.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-d5f623e0e6a30c7bc4ac8aaa (context by lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc)

```text
§ 3. Lorsqu'un jeune ayant terminé avec succès une formation en alternance répondant aux conditions prévues par le paragraphe 1er de cet article est embauché dans une entreprise visée à l'article 1er de cette convention dans le cadre d'une convention d'emploi-tremplin construction (ETC), telle que définie par le chapitre V de la convention collective de travail du 16 décembre 2021 relative à l'insertion durable, la réinsertion et la formation professionnelle des groupes à risque, la prime d'encouragement prévue par l'article 11 de cette convention lui est octroyée par Constructiv.
Lorsque ces conditions sont réunies, la prime est payée au plus tôt à la fin du premier trimestre suivant l'engagement dans le cadre d'un ETC.
```

### royal-decree-1974-04-18-recopy-2026-12 p-5c7b78694fe26405fdf8de00 (context by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
Tekst
HOOFDSTUK I. _ Bepaling van de feestdagen.
```

### royal-decree-1974-04-18-recopy-2026-12 p-83a08af0e2c4231ecb111f27 (cited by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
Artikel 1. De tien feestdagen tijdens welke de werknemers krachtens de wet van 4 januari 1974 niet mogen worden tewerkgesteld, zijn :
1 januari;
Paasmaandag;
1 mei;
Hemelvaartsdag; (NOTA : vervangen door "2 mei" voor wat het jaar 2008 betreft <KB 2008-02-10/31, art. 1; Inwerkingtreding : 14-02-2008>)
Pinkstermaandag;
21 juli;
Tenhemelopneming;
Allerheiligen;
11 november;
Kerstmis.
Wanneer een of meer van die feestdagen voor bepaalde bedrijfstakken worden vervangen, mogen die vervangingen jaarlijks geen verplichting meebrengen om voor een kleiner aantal feestdagen loon uit te betalen.
Hoofdstuk Ibis. _ <KB 1981-08-12/01, art. 3, 002> Particuliere regels inzake de inhaalrust voor deeltijdse arbeid.
```

### royal-decree-1974-04-18-recopy-2026-12 p-12b2e29241b8ccc9a9cdde6d (context by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
Art. 1bis. <KB 1981-08-12, art. 3, 002> De deeltijdse werknemer die tijdens een feestdag wordt tewerkgesteld, heeft recht op inhaalrust waarvan de duur gelijk is aan de werkelijke duur van de op de feestdag verrichte arbeid.
HOOFDSTUK II. _ Betaling van het loon.
```

### fps-employment-posting-sheet-pc124-en p-13aec82843a65aa2736c1e24 (context by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
Art. 9. The pay slip shall include the amount of the mobility allowance.
The employer is required to issue a written breakdown to the worker every month.
The breakdown shall include per day the actual number of kilometres travelled according to the
method of calculation applied by the employer in accordance with Article 3 of this collective labour
agreement and the amount granted. The detail shall be issued at the same time as the pay slip.
JC 124 26
Latest modification: 13/10/2026
The manual worker individually or the trade union delegation collectively may exempt the employer
from this obligation.
No changes shall be made to the existing provisions at company level relating to the method and
procedures for calculating the distance actually travelled.
Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period.
Art.1 comes into effect on 1 January 2019.
```

### fps-employment-posting-sheet-pc124-en p-7a8c3d24f71275b4942f1c09 (cited by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
§3. By way of derogation from the first paragraph, the provisions of Articles 1 and 10 shall take effect
from January 1st, 2019 and shall be concluded for the same period of validity and subject to the same
conditions as those set out in §1.
4 Working hours
4.1 Working hours
Working hours on an annual basis: 38 hours.
* CLA of 22 December 2005 (78810) (R.D. 24/09/2006 – B.O.G. 15/12/2006)
This CLA comes into effect on 1 January 2006 for an indefinite period.
* CLA of 10 February 2022 (172954) (R.D. 08/01/2023- B.O.G. 30/03/2023), amended by CLA of 28 Oktober
2025 (196413) (he universal applicability of the CLA is requested)
This CLA comes into effect on 1 January 2023 and and ceases to be in force on 31 December 2026
* R.D. of 18 May 2022 setting the rest days granted to blue-collar workers employed by employers belonging to
the Joint Committee for Construction as a reduction in working hours (B.O.G. 13/06/2022)
4.2 Public Holidays
10 Public Holidays (R.D.18 April 1974 art.1) :
• New Year's Day (1/1)
• Easter Monday
• Labour Day (1/5)
• Ascension
• Whit Monday
```

### fps-employment-posting-sheet-pc124-en p-6c4483c7d8d619052c6b29d4 (cited by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
• National Holiday (21/7)
• Ascension (15/8)
• All Saints day (1/11)
• Armistice Day (11/11)
• Christmas (25/12)
Decision of 10/02/2022 concerning the replacement of public holidays in in period 2023-2026 (R.D.
01/04/2022- B.O.G. 02/05/2022)
Royal Decree amending Royal Decree of 1 April 2022 concerning the replacement of public holidays in in period
2023-2026 (R.D. 30/10/2025 -B.O.G. 10/11/2025)
More information on the site of the FPS ELSD:
JC 124 27
Latest modification: 13/10/2026
https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-
case-posting-belgium/public-holidays
4.3 Legal Holidays
20 Legal Holidays (in five-day system):
The legal holidays which the worker is entitled to, shall be calculated annually as a function of the sum
of the number of worked days and equivalent days in the holiday service year.
More information on the site of the FPS ELSD:
https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-
```

### fps-employment-posting-sheet-pc124-en p-f0e8a44a011b49a422cf011f (context by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
case-posting-belgium/minimum-paid
4.4 Working hours organization
CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)
amended by the CLA of 8 October 2009 (96322) (R.D.13/06/2010 - B.O.G.20/08/2010)
amended by the CLA of26 June 2023 (181723) (R.D. 25/12/2023 -B.O.G. 23/01/2024)
(Art. 54 is amended by CLA 96322 and CLA 181723)
4.4.1 General principles
```

### royal-decree-1974-04-18-recopy-2026-12 p-f7a2be83e993b376051eaa1e (context by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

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

### royal-decree-1974-04-18-recopy-2026-12 p-e6816936f0d946b8a2fbd7c0 (cited by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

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

### royal-decree-1974-04-18-recopy-2026-12 p-da6dece069ecd28a5566177a (context by lk-eb78bd1e-8b40-4410-9cc0-0a0edeff7383)

```text
Inhoudstafel
HOOFDSTUK I. _ Bepaling van de feestdagen.
```

### presence-registration-act-2013-12-08 p-a136d7fea7a45ddb4588105c (context by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### presence-registration-act-2013-12-08 p-aa38bac53d8adf9100f616be (cited by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Art. 2. In artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 29 maart 2012, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1, wordt de bepaling onder 1° vervangen als volgt :
" 1° werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;";
2° in paragraaf 7, wordt het vijfde lid vervangen als volgt :
"Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.";
3° paragraaf 9 wordt vervangen als volgt :
" § 9. De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### presence-registration-act-2013-12-08 p-8254dc035bf2edfce7a8f664 (context by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Art. 3. In hoofdstuk IIbis van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet 27 december 2004, wordt een artikel 6ter ingevoegd luidende :
"Art. 6ter. De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.".
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (cited by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (context by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (cited by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### social-security-act-1969 p-6b2cc2930a5bc682b64a5828 (context by lk-f63431b6-3151-4d97-b396-72b7e7b1a205)

```text
Art. 30ter.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° activiteiten : de werken of diensten bepaald door de Koning na eenparig advies van de bevoegde paritaire comités of subcomités. Dit advies kan echter gegeven worden door de Nationale Arbeidsraad wanneer de activiteiten behoren tot de bevoegdheid van verschillende paritaire comités. Bij ontstentenis van bevoegd of werkend paritair comité of subcomité wordt dit advies gegeven door de Nationale Arbeidsraad. Het geraadpleegde orgaan deelt zijn advies mee binnen twee maanden nadat hem het verzoek is gedaan door de bevoegde minister. Bij ontstentenis van een eenparig advies bepaalt de Koning de werken of diensten bij een besluit vastgesteld na overleg in de Ministerraad.
2° opdrachtgever : eenieder die opdracht geeft om tegen een prijs activiteiten uit te voeren of te doen uitvoeren;
[4 De Koning kan, na eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt deze aannemer alle rechten en plichten als bedoeld in dit artikel over van de opdrachtgever.]4
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever activiteiten uit te voeren of te doen uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
[4 - wanneer de Koning gebruik heeft gemaakt van de delegatie die hem werd toevertrouwd in de bepaling onder 2°, de aannemer die gelijkgesteld werd met de opdrachtgever;]4
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs de aan de aannemer toevertrouwde activiteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer, exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databanken bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor Sociale Zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 2 en 3, is aangegeven als schuldenaar in de databanken bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [3 de sommen]3 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid in zijn hoedanigheid van werkgever. [5 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid de werkgever voor wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]5 De Koning stelt hiervan een lijst op. [3 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]3
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [6 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]6 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
```

