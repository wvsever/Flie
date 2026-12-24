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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at 25b18636b17fd0faf6ea5077a192d45f03f72695"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 25b18636b17fd0faf6ea5077a192d45f03f72695"
 }
]
```

## lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a

- inputSha256: `9c793956c5a5f61bc7fa5b7a25ed84c9dbe9a14588c12da9b31c5d7145345662`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (cited), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (context), temporary-work-act-1987-recopy-2026-12/p-d3bf8d3e6aeba27b4bbdac5e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a","kind":"definition","title":"Temporary Work Act, art. 8, § 1: an agency contract is irrebuttably presumed to be an employment contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2°, een arbeidsovereenkomst is."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-526a541b0af27172ebb57bf7","quote":"2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;"},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The agency worker and the temporary work agency that conclude a contract for temporary agency work.","evidenceIds":["e1"]},"action":{"text":"Their contract is presumed to be an employment contract. No proof against this presumption is admitted.","evidenceIds":["e1"]},"conditions":[{"text":"The contract is a contract for temporary agency work as defined in art. 7, 2°: the worker undertakes towards an agency to perform permitted temporary work for a user in return for pay.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e3"]}],"limitations":["Arts. 2, 3 and 5 of the Act also apply to the contract (art. 8, § 1, second paragraph); they are not restated.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the presumption of § 1.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the presumption of § 1."}]}
```

## lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2

- inputSha256: `cca08146a88641930f4357f074dc7c07bb7e509ac451abdfec24f9b3df3f9160`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-8a7ad77b2c8fef9476fa4968 (cited), temporary-work-act-1987-recopy-2026-12/p-c64fa06d70d52f8315407d0a (cited), temporary-work-act-1987-recopy-2026-12/p-97300eded36644456ea2cf6c (cited), temporary-work-act-1987-recopy-2026-12/p-e37e1298db86f69481106bb8 (context), temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (context), temporary-work-act-1987-recopy-2026-12/p-f31e0476c3561a4cfde205b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2","kind":"obligation","title":"Temporary Work Act, art. 9: what the agency contract must state, including the user, the reason, the qualification, the workplace, the working-time schedule, the pay and the trial period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-c64fa06d70d52f8315407d0a","quote":"De arbeidsovereenkomst voor uitzendarbeid moet melding maken van de naam van de gebruiker, de reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging, de beroepskwalificatie van de uitzendkracht, de plaats van tewerkstelling en de arbeidstijdregeling, het bedongen loon en de vergoedingen waarop de uitzendkracht recht heeft."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-c64fa06d70d52f8315407d0a","quote":"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-97300eded36644456ea2cf6c","quote":"Indien de arbeidsovereenkomst voor uitzendarbeid wordt aangegaan voor de reden bedoeld in artikel 1, § 1bis, deelt de gebruiker aan het uitzendbureau het aantal uitzendkrachten mee, berekend overeenkomstig een in de Nationale Arbeidsraad afgesloten en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, die voorheen reeds te zijner beschikking werden gesteld met het oog op de invulling van de betrokken vacante betrekking."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-97300eded36644456ea2cf6c","quote":"Deze informatie wordt door het uitzendbureau opgenomen in de arbeidsovereenkomst voor uitzendarbeid."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"§ 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-8a7ad77b2c8fef9476fa4968","quote":"Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-8a7ad77b2c8fef9476fa4968","quote":"2° door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-8a7ad77b2c8fef9476fa4968","quote":"met dien verstande dat in artikel 9 en 9bis de woorden \"arbeidsovereenkomst voor uitzendarbeid\" worden begrepen als \"zendingsbrief\"."},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-c64fa06d70d52f8315407d0a","quote":"(1)<W 2022-10-07/09, art. 12, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-97300eded36644456ea2cf6c","quote":"(1)<Ingevoegd bij W 2013-06-26/04, art. 4, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-8a7ad77b2c8fef9476fa4968","quote":"(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"The temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Has the contract for temporary agency work state the name of the user, the reason, where applicable the duration and the reason for the replacement, the professional qualification of the worker, the place of work, the working-time schedule, the agreed pay and the allowances to which the worker is entitled, and the duration and detailed rules of the trial period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If the contract is concluded to fill a vacancy with a view to permanent employment by the user (art. 1, § 1bis), the agency also includes the number of agency workers previously made available to that user for the vacancy. The user gives the agency this number, calculated under a generally binding collective agreement of the National Labour Council.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Under an open-ended agency contract (art. 8ter) these statements go into an assignment letter for each assignment. The agency gives it to the worker at the latest when the assignment begins, and \"contract for temporary agency work\" in arts. 9 and 9bis is read as \"assignment letter\".","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"The statement on the trial period applies from 10 November 2022.","evidenceIds":["e9"]},{"text":"Art. 9bis applies from 1 September 2013.","evidenceIds":["e10"]},{"text":"Art. 8ter applies from 1 February 2017.","evidenceIds":["e11"]}],"limitations":["Art. 9 does not name who bears the duty. Naming the agency is a reading of arts. 8ter and 9bis, which place the assignment letter and the entry of the number with the agency.","Art. 8ter can be applied only if generally binding collective agreements under its §§ 2 and 3 exist (art. 8ter, § 5). Whether they exist was not checked, so whether the route with the assignment letter is open is UNKNOWN here.","The collective agreement on counting earlier agency workers was not read for this record.","The information that the user gives the agency under art. 17 is not covered.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-49b60ea9-4978-46ac-987a-26d07ca4079d

- inputSha256: `55bd3b528efb3413b0ea1be259f155ffb4d6064194ca6af79cbde390f81c03ab`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49b60ea9-4978-46ac-987a-26d07ca4079d","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 1: additional compensation from the Asbestos Fund when the victim regularly needs help from another person","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Si la personne atteinte de la maladie visée à l'article 118 requiert absolument et normalement, de par son état, l'assistance d'une autre personne, elle peut prétendre, à partir du jour où la demande est introduite, à une intervention complémentaire, fixée en fonction du degré de nécessité de cette assistance, sur la base du revenu minimum mensuel moyen garanti tel que fixé pour un travailleur à temps plein par convention collective de travail conclue au sein du Conseil national du travail et applicable à la date d'octroi de l'intervention complémentaire pour autant que cette personne ne bénéficie pas d'une indemnisation pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(1)<L 2014-02-26/08, art. 2, 019; En vigueur : 01-04-2014>"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays an additional compensation set according to how far the help is needed.","evidenceIds":["e1"]},"conditions":[{"text":"The condition of the person with a disease of art. 118 makes the regular help of another person absolutely necessary.","evidenceIds":["e1"]}],"exceptions":[{"text":"There is no additional compensation if the person receives compensation for the same condition under the coordinated occupational diseases laws of 3 June 1970 or the Act of 3 July 1967 for the public sector.","evidenceIds":["e1"]}],"timing":[{"text":"Can be claimed from the day of the application.","evidenceIds":["e1"]},{"text":"Applies from 1 April 2014 (Act of 26 February 2014).","evidenceIds":["e2"]}],"quantities":[{"text":"Calculated on the guaranteed average minimum monthly income for a full-time worker, set by collective agreement in the National Labour Council and applicable on the date of award.","evidenceIds":["e1"]}],"limitations":["The amount of the minimum income and the method for measuring the need for help were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the compensation for help by another person (art. 120, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the compensation for help by another person (art. 120, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The compensation presupposes a disease of art. 118."}]}
```

## lk-7fe76d2f-03fd-4d29-8414-08f922582825

- inputSha256: `e6c7e33c615b507e9b6b3a51d88dd87909c28ae2c9f0d6d0f2077fa0e8231d5b`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fe76d2f-03fd-4d29-8414-08f922582825","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 3: the Asbestos Fund compensates funeral costs up to EUR 1,000, before indexation","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante verse une indemnité pour frais funéraires équivalente aux frais réellement supportés, plafonnés à 1000,00 euros, à la personne qui a pris en charge ces frais, pour autant qu'aucune indemnité n'ait été accordée à ce titre en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays compensation for funeral costs to the person who bore them.","evidenceIds":["e1"]},"conditions":[{"text":"The victim died as a result of a disease of art. 118.","evidenceIds":["e1"]},{"text":"No compensation for funeral costs was granted under the coordinated occupational diseases laws of 3 June 1970 or the Act of 3 July 1967 for the public sector.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 1 June 2019 (Act of 5 May 2019).","evidenceIds":["e2"]}],"quantities":[{"text":"The actual costs, up to EUR 1,000 as stated in the Act, before indexation.","evidenceIds":["e1","e3"]}],"limitations":["The amounts are those stated in the Act or the royal decree. Art. 120, § 4, indexes the benefits; the amounts payable today are UNKNOWN because no official indexed amounts are archived.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the funeral costs (art. 120, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the funeral costs (art. 120, § 3)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The compensation presupposes death from a disease of art. 118."}]}
```

## lk-be427032-f549-424d-9f6b-2188cb090e02

- inputSha256: `b29501a82c1655475d8899ea32768e09ef19c44d8ec5c5604c6b9356e86fc708`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), programme-act-2006-12-27-fr/p-ef9a74e9026a155273a6102d (context), programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (cited), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be427032-f549-424d-9f6b-2188cb090e02","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 1: one-off capital of EUR 10,000, before indexation, for victims of mesothelioma","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Lorsqu'il s'agit d'une maladie visée à l'article 118, 1°, il est versé, le mois suivant la décision positive, un capital de 10 000 euros."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"1° de mesothéliome;"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays a capital sum.","evidenceIds":["e1"]},"conditions":[{"text":"The disease is mesothelioma (art. 118, 1°).","evidenceIds":["e1","e2"]},{"text":"Fedris has taken a positive decision.","evidenceIds":["e1"]}],"timing":[{"text":"Paid in the month after the positive decision.","evidenceIds":["e1"]},{"text":"The capital was introduced from 1 June 2019 (Act of 5 May 2019).","evidenceIds":["e3"]}],"quantities":[{"text":"EUR 10,000 as stated in the Act, before indexation.","evidenceIds":["e1","e4"]}],"limitations":["The amounts are those stated in the Act or the royal decree. Art. 120, § 4, indexes the benefits; the amounts payable today are UNKNOWN because no official indexed amounts are archived.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the capital for mesothelioma (art. 120, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the capital for mesothelioma (art. 120, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The capital presupposes mesothelioma within art. 118."}]}
```

## lk-d104bdad-d179-4729-b61e-09ba3063f39e

- inputSha256: `1b4415e3de3e439c3fa3f463783f2870c907eeef9ac697cd84bc207a0e812d8f`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-415a1cf2629da087cd49aab7 (context), programme-act-2006-12-27-fr/p-7799fb00585e1f50f43c0fec (cited), programme-act-2006-12-27-fr/p-1b28dc6df286a6ef844dc4b1 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d104bdad-d179-4729-b61e-09ba3063f39e","kind":"deadline","title":"Programme Act (I) of 27 December 2006, art. 124: appeal to the labour court against Asbestos Fund decisions within three months","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7799fb00585e1f50f43c0fec","quote":"Les décisions relatives à l'application du présent chapitre peuvent faire l'objet d'un recours devant le tribunal du travail."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7799fb00585e1f50f43c0fec","quote":"A peine de déchéance, il doit être introduit dans les trois mois de la notification de la décision contestée."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"}],"actor":{"text":"The person who contests a decision on the application of the chapter.","evidenceIds":["e1"]},"action":{"text":"May appeal to the labour court.","evidenceIds":["e1"]},"conditions":[{"text":"The decision concerns the application of the chapter on the Asbestos Fund.","evidenceIds":["e1"]}],"timing":[{"text":"The appeal is brought within three months after notification of the contested decision, on pain of forfeiture.","evidenceIds":["e2"]},{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e3"]}],"limitations":["Art. 124 does not name who may appeal; naming the person concerned by the decision is a reading.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the appeal (art. 124).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the appeal (art. 124)."}]}
```

## lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1

- inputSha256: `61f67d380f7796ec00060fbcf9b0f78856d88b1cfd7ed12823b0d6f11a999ea0`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "c9b0963bc7c70a69d7cd42accb3baf2fb213506693356f2f0c94b6f0c9f8f8c3"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 1: the Asbestos Fund refunds the patient's share of health care costs related to the disease","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Le Fonds amiante rembourse la quote-part du coût des soins de santé qui sont en rapport avec la maladie visée à l'article 118 et qui, conformément à la loi relative à l'assurance obligatoire soins de santé et indemnités coordonnée le 14 juillet 1994 et après l'intervention accordée sur la base de cette dernière, est à charge de la personne atteinte de cette maladie, pour autant que la personne ne bénéficie pas du remboursement des soins de santé pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(1)<L 2014-02-26/08, art. 2, 019; En vigueur : 01-04-2014>"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Refunds the share of the costs of health care related to the disease that remains payable by the patient after the compulsory health insurance has paid.","evidenceIds":["e1"]},"conditions":[{"text":"The health care is related to a disease of art. 118.","evidenceIds":["e1"]}],"exceptions":[{"text":"There is no refund if the person is refunded for health care for the same condition under the coordinated occupational diseases laws of 3 June 1970 or the Act of 3 July 1967 for the public sector.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 1 April 2014 (Act of 26 February 2014).","evidenceIds":["e2"]}],"limitations":["Art. 120, § 4, indexes the benefits of § 1. How this applies to a refund of actual costs is not stated.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the medical costs (art. 120, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the medical costs (art. 120, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The refund presupposes a disease of art. 118."}]}
```

## lk-ef18e885-c99e-4bad-906d-94cae327b590

- inputSha256: `55e55d69df569b848a3ebbbd007a17ba829b7d1b0f5811aa37afbf5131742f00`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context), programme-act-2006-12-27-fr/p-3cfb19c555473f239bd16bd4 (cited), programme-act-2006-12-27-fr/p-415a1cf2629da087cd49aab7 (context), programme-act-2006-12-27/p-67449a80ee99bd5ed5fc619f (context), programme-act-2006-12-27/p-f75d55c62e8e2b079e2777b1 (cited), programme-act-2006-12-27/p-dbbbe3624ac733f12718dfd1 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef18e885-c99e-4bad-906d-94cae327b590","kind":"exception","title":"Programme Act (I) of 27 December 2006, art. 122: compensation from the Asbestos Fund does not count as income for means-tested social benefits","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"L'intervention du Fonds amiante n'est pas prise en considération pour la détermination des ressources dont il est tenu compte pour l'octroi de prestations sociales liées aux ressources d'un bénéficiaire, de son conjoint, cohabitant, ménage ou personne à charge."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-f75d55c62e8e2b079e2777b1","quote":"afhankelijk van het inkomen van een begunstigde, zijn partner, samenwonende, huishouden of persoon ten laste."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"Ce principe s'applique notamment :"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"1° aux indemnités d'incapacité de travail primaire ou d'invalidité, octroyées dans le cadre de l'assurance obligatoire soins de santé et indemnités;"},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"2° aux allocations pour handicapés;"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"3° au revenu d'intégration;"},{"id":"e7","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"4° à l'aide sociale;"},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"5° la garantie de revenus aux personnes âgées."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"}],"actor":{"text":"An institution that grants a social benefit dependent on income.","evidenceIds":["e1"]},"action":{"text":"Leaves the compensation from the Asbestos Fund out of account when determining income.","evidenceIds":["e1"]},"conditions":[{"text":"The social benefit depends on the income of a beneficiary or of the beneficiary's spouse or partner, cohabitant, household or dependant.","evidenceIds":["e1","e2"]},{"text":"This applies in particular to benefits for primary incapacity or invalidity, allowances for persons with a disability, the integration income, social assistance and the income guarantee for older persons.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"timing":[{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e9"]}],"limitations":["The list in art. 122 is not exhaustive (\"notamment\").","Art. 122 does not name the institutions; naming those that grant means-tested benefits is a reading.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-c76a76de-f1ba-43c6-a357-aa779370d306; this record states only the disregard as income (art. 122).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","evidenceIds":["e1"],"note":"Atomic successor: the disregard as income (art. 122)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### temporary-work-act-1987-recopy-2026-12 p-526a541b0af27172ebb57bf7 (cited by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1° uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3° uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van één of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987-recopy-2026-12 p-e2c6661cf82ab083d844f97b (cited by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a)

```text
Art. 8.[1 § 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2°, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
§ 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
§ 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1° [2 ...]2
2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;
4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
§ 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17° en 18°, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987-recopy-2026-12 p-f4404edfb00680ee60e748e6 (context by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987-recopy-2026-12 p-d3bf8d3e6aeba27b4bbdac5e (context by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-8a7ad77b2c8fef9476fa4968 (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 8ter. [1 § 1. Een uitzendbureau kan met een uitzendkracht een arbeidsovereenkomst voor onbepaalde tijd afsluiten met het oog op het uitvoeren van opeenvolgende uitzendopdrachten bij een of meer gebruikers. Onder "uitzendopdrachten" verstaat men de periodes gedurende dewelke de uitzendkracht door het uitzendbureau ter beschikking wordt gesteld van een gebruiker met het oog op het uitvoeren van een bij of krachtens hoofdstuk I toegelaten tijdelijke arbeid.
De uitzendarbeidsovereenkomst voor onbepaalde tijd moet melding maken van de algemene voorwaarden met betrekking tot de uitvoering van de uitzendopdrachten en de arbeidsduur van de uitzendkracht, alsook een beschrijving bevatten van de betrekkingen waarvoor de uitzendkracht kan worden ingezet en die in overeenstemming zijn met zijn beroepskwalificatie.
Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :
1° de bij artikel 17 bedoelde overeenkomst worden afgesloten tussen het uitzendbureau en de gebruiker;
2° door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd.
§ 2. De in paragraaf 1 bedoelde arbeidsovereenkomst is onderworpen aan de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten, ingesteld door de algemene wetgeving betreffende de arbeidsovereenkomsten, onder voorbehoud van hetgeen waarin door dit artikel is voorzien.
Deze arbeidsovereenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt van het uitzendbureau, volgens het model dat door het Paritair Comité voor de uitzendarbeid wordt bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Voor de toepassing van het tweede lid wordt de elektronisch ondertekende arbeidsovereenkomst beschouwd als een schriftelijke overeenkomst, onder dezelfde voorwaarden als bepaald bij artikel 8.
Een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst kan voor de uitzendkrachten afwijkingen bepalen van de algemene regels inzake opzegging van arbeidsovereenkomsten voor onbepaalde tijd.
§ 3. De in paragraaf 1 bedoelde arbeidsovereenkomst kan voorzien in periodes van onderbreking tussen twee uitzendopdrachten, die "periodes zonder uitzendopdracht" worden genoemd. Deze periodes worden gelijkgesteld met periodes van activiteit voor de vaststelling van de rechten inzake jaarlijkse vakantie, de berekening van de ancienniteit en de toepassing van de bepalingen van de wetten en overeenkomsten die rekening houden met de anciënniteit van de werknemer in de onderneming.
Tijdens periodes zonder uitzendopdracht heeft de uitzendkracht recht op een minimum gewaarborgd uurloon voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een gebruiker. Het bedrag van dit uurloon, alsook de voltijdse dagelijkse en wekelijkse arbeidsduur die als referentie dient voor de berekening van het gewaarborgd loon, wordt door het Paritair Comité voor de uitzendarbeid vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Tijdens periodes zonder uitzendopdracht kan de uitvoering van de arbeidsovereenkomst niet worden geschorst omwille van gebrek aan werk wegens economische oorzaken.
Het Paritair Comité voor de uitzendarbeid legt in een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst de nadere regels vast met betrekking tot de wijze waarop de uitzendkracht wordt verwittigd van iedere nieuwe uitzendopdracht die zich aandient op het einde van een periode zonder uitzendopdracht.
§ 4. Tijdens periodes waarin de uitzendkracht, die met het uitzendbureau is verbonden door een arbeidsovereenkomst voor onbepaalde tijd, wordt ter beschikking gesteld van een gebruiker gelden de bepalingen van dit hoofdstuk, met dien verstande dat in artikel 9 en 9bis de woorden "arbeidsovereenkomst voor uitzendarbeid" worden begrepen als "zendingsbrief".
§ 5. De mogelijkheid om een arbeidsovereenkomst voor onbepaalde tijd te sluiten, zoals bepaald bij dit artikel, kan slechts worden toegepast voor zover de in de paragrafen 2 en 3 bedoelde en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomsten zijn vastgesteld.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>
```

### temporary-work-act-1987-recopy-2026-12 p-c64fa06d70d52f8315407d0a (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 9.De arbeidsovereenkomst voor uitzendarbeid moet melding maken van de naam van de gebruiker, de reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging, de beroepskwalificatie van de uitzendkracht, de plaats van tewerkstelling en de arbeidstijdregeling, het bedongen loon en de vergoedingen waarop de uitzendkracht recht heeft. [1 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]1
----------
(1)<W 2022-10-07/09, art. 12, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-97300eded36644456ea2cf6c (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 9bis. [1 Indien de arbeidsovereenkomst voor uitzendarbeid wordt aangegaan voor de reden bedoeld in artikel 1, § 1bis, deelt de gebruiker aan het uitzendbureau het aantal uitzendkrachten mee, berekend overeenkomstig een in de Nationale Arbeidsraad afgesloten en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, die voorheen reeds te zijner beschikking werden gesteld met het oog op de invulling van de betrokken vacante betrekking. Deze informatie wordt door het uitzendbureau opgenomen in de arbeidsovereenkomst voor uitzendarbeid.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 4, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987-recopy-2026-12 p-e37e1298db86f69481106bb8 (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 10. Het loon van de uitzendkracht mag niet lager zijn dan datgene waarop hij recht zou hebben gehad, indien hij onder dezelfde voorwaarden als vast werknemer door de gebruiker was in dienst genomen.
Van het eerste lid kan worden afgeweken, indien gelijkwaardige voordelen worden toegekend door een collectieve arbeidsovereenkomst gesloten in het paritair comité voor de uitzendarbeid en algemeen verbindend verklaard door de Koning.
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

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

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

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

### temporary-work-act-1987-recopy-2026-12 p-f31e0476c3561a4cfde205b0 (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### programme-act-2006-12-27-fr p-7eb190e7f6197759aa74b6eb (context by lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-7fe76d2f-03fd-4d29-8414-08f922582825, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1)

```text
Art. 119.§ 1er. [1 Fedris]1 statue en application des dispositions de la présente loi, sur toute demande d'indemnisation [2 ainsi que sur toute demande de révision des indemnités acquises introduites]2 par les personnes visées à l'article 118. Ces demandes lui sont adressées par écrit ou au moyen d'un procédé électronique.
[2 Le Roi fixe les modalités selon lesquelles les demandes d'indemnisation ou de révision sont introduites et instruites, ainsi que les modalités selon lesquelles Fedris peut procéder à la révision d'office.]2
§ 2. Les demandeurs doivent apporter la preuve de l'exposition au risque de l'amiante en Belgique. Sauf dans le cas où le demandeur est atteint du mésothéliome, la preuve doit être apportée au regard des critères d'exposition au risque de l'amiante ou des critères de diagnostic tels que déterminés par [1 Fedris]1.
Le Roi, par arrêté délibéré en Conseil des ministres, et après avis du Comité de gestion, peut, pour l'application du présent chapitre, fixer les critères visés à l'alinéa précédent. Les critères d'exposition peuvent différer suivant le type d'exposition au risque.
----------
(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>
(2)<L 2022-02-28/04, art. 30, 041; En vigueur : 19-03-2022>
Section 4. - De l'intervention du Fonds amiante.
```

### programme-act-2006-12-27-fr p-1ab5f0f7007b6d3d68729500 (cited by lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-7fe76d2f-03fd-4d29-8414-08f922582825, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1)

```text
Art. 120.§ 1er. Le Fonds amiante intervient en faveur de chaque personne atteinte d'une maladie liée à l'amiante dont la demande fait l'objet d'une décision positive.
[2 L'intervention consiste en une rente mensuelle forfaitaire due à partir du 1er jour du mois au cours duquel l'existence de la maladie reconnue a été objectivée. Toutefois, l'indemnisation ne peut débuter, au plus tôt, que le 1er jour du 4ème mois précédent celui au cours duquel la demande a été introduite.]2
[2 Dans les conditions et suivant les critères déterminés par le Roi, par arrêté délibéré en Conseil des ministres, la rente mensuelle forfaitaire pour les maladies visées à l'article 118, 2°, 3°, [3 4°, 5° et 6°]3, est réduite de manière inversement proportionnelle au dommage subi.]2
Par arrêté délibéré en Conseil des ministres, le Roi fixe les montants, les conditions et les modalités d'octroi et de paiement de cette rente.
[1 Le Fonds amiante rembourse la quote-part du coût des soins de santé qui sont en rapport avec la maladie visée à l'article 118 et qui, conformément à la loi relative à l'assurance obligatoire soins de santé et indemnités coordonnée le 14 juillet 1994 et après l'intervention accordée sur la base de cette dernière, est à charge de la personne atteinte de cette maladie, pour autant que la personne ne bénéficie pas du remboursement des soins de santé pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.
Si la personne atteinte de la maladie visée à l'article 118 requiert absolument et normalement, de par son état, l'assistance d'une autre personne, elle peut prétendre, à partir du jour où la demande est introduite, à une intervention complémentaire, fixée en fonction du degré de nécessité de cette assistance, sur la base du revenu minimum mensuel moyen garanti tel que fixé pour un travailleur à temps plein par convention collective de travail conclue au sein du Conseil national du travail et applicable à la date d'octroi de l'intervention complémentaire pour autant que cette personne ne bénéficie pas d'une indemnisation pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.]1
[2 Lorsqu'il s'agit d'une maladie visée à l'article 118, 1°, il est versé, le mois suivant la décision positive, un capital de 10 000 euros.]2
§ 2. (Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante intervient en faveur des ayants droit de la victime à charge de celle-ci au moment de son décès. Par ayant droit à charge de la victime, il y à lieu d'entendre :
1° le conjoint ni divorcé ni séparé de corps au moment du décès ou le partenaire qui cohabitait légalement avec la victime au moment du décès de celui-ci et qui avait établi avec lui, conformément à l'article 1478 du Code civil, un contrat obligeant les parties à un devoir de secours qui, même après une rupture éventuelle, peut avoir des conséquences financières, et à condition que :
a) le mariage ait été contracté ou la cohabitation légale ait débuté à un moment où la victime n'était pas encore admise au bénéfice de la réparation organisée par la présente loi, ou
b) le mariage ait été contracté ou la cohabitation légale ait débuté après le moment où la victime a été admise au bénéfice de la réparation organisée par la présente loi, pour autant que ce mariage ait été contracté ou cette cohabitation légale ait débuté au moins 365 jours avant le décès de la victime, ou
c) un enfant soit issu du mariage ou de la cohabitation légale, ou
d) au moment du décès, un enfant soit à charge des conjoints ou des cohabitants légaux pour lequel l'un d'eux bénéficiait des allocations familiales;
2° le survivant, divorcé ou séparé de corps, qui bénéficiait d'une pension alimentaire légale ou fixée par convention à charge de la victime ainsi que le survivant d'une cohabitation légale dissoute qui bénéficiait d'une pension alimentaire fixée par convention à charge de la victime;
3° les enfants tant qu'ils ont droit à des allocations familiales et en tout cas jusqu'à l'âge de 18 ans.
L'intervention consiste en un capital. Par arrêté délibéré en Conseil des ministres, le Roi fixe les modalités de paiement et le montant de ce capital qui peut varier selon la maladie dont la victime était atteinte ainsi qu'en fonction de la catégorie à laquelle appartient l'ayant droit bénéficiaire.
Si la victime n'a pas introduit de demande en application de la présente loi, les ayants droit disposent d'un délai de six mois à compter du décès de la victime pour introduire une demande, pour autant que la date du décès soit postérieure au 31 mars 2007.) <L 2007-05-11/53, art. 18, 003; En vigueur : 01-04-2007>
[2 § 3. Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante verse une indemnité pour frais funéraires équivalente aux frais réellement supportés, plafonnés à 1000,00 euros, à la personne qui a pris en charge ces frais, pour autant qu'aucune indemnité n'ait été accordée à ce titre en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.]2
[2 § 4. (avant § 3]2 Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971 organisant un régime de liaison à l'indice des prix à la consommation des traitements, salaires, pensions, allocations et subventions à charge du Trésor public, de certaines prestations sociales, des limites de rémunération à prendre en considération pour le calcul de certaines cotisations de sécurité sociale des travailleurs, ainsi que des obligations imposées en matière sociale aux travailleurs indépendants.
----------
```

### programme-act-2006-12-27-fr p-270644a46b7c5996a2bad960 (cited by lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-7fe76d2f-03fd-4d29-8414-08f922582825, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1)

```text
(1)<L 2014-02-26/08, art. 2, 019; En vigueur : 01-04-2014>
(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>
(3)<L 2022-06-14/14, art. 3, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-0c5e6089e2a9b7d9eb7f2000 (context by lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-7fe76d2f-03fd-4d29-8414-08f922582825, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 121.L'intervention du Fonds amiante en faveur des victimes du mésothéliome est intégralement cumulable avec toute prestation sociale, accordée en vertu d'une législation belge ou étrangère.
L'intervention du Fonds amiante en faveur des victimes d'une maladie visée par ou en vertu [1 de l'article 118, 2°, 3°, [2 4°, 5° et 6°]2]1, fait l'objet d'une réduction forfaitaire exprimée en pourcentage de l'intervention du Fonds Amiante lorsque la victime de cette maladie bénéficie d'une réparation, à l'exclusion de celles qui ont trait au remboursement des soins de santé, pour la même affection en vertu :
- soit des lois relatives à la réparation des dommages résultant des maladies professionnelles et à la répartition des dommages résultant de celle-ci, coordonnées le 3 juin 1970 ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public ou d'une législation étrangère équivalente;
- soit des indemnités d'incapacité primaire ou d'invalidité accordées dans le cadre de l'assurance obligatoire soins de santé et indemnités ou d'une législation étrangère équivalente;
- soit de toute législation ou réglementation relative aux absences pour maladie ou invalidité en vigueur dans le secteur public;
- soit d'un dédommagement versé par l'entreprise responsable du dommage dans le cadre d'une procédure judiciaire ou d'une transaction.
Le Roi fixe les modalités de calcul de la réduction forfaitaire visée à l'alinéa 2.
----------
(1)<L 2019-05-05/07, art. 5, 035; En vigueur : 01-06-2019>
(2)<L 2022-06-14/14, art. 4, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-ef9a74e9026a155273a6102d (context by lk-be427032-f549-424d-9f6b-2188cb090e02)

```text
Art. 117. Ce fonds est créé hors ONSS-gestion globale tel que visé à l'article 5, alinéa 1er, 2°, de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs.
Section 3. - Champ d'application et procédure.
```

### programme-act-2006-12-27-fr p-658f675f0604877cbfd5d809 (cited by lk-be427032-f549-424d-9f6b-2188cb090e02)

```text
Art. 118.Peuvent prétendre à l'intervention du Fonds amiante, dans les conditions prévues par ou en vertu de la présente loi, les personnes - et les ayants droit de ces personnes - atteintes :
1° de mesothéliome;
2° d'asbestose;
3° d'autres maladies déterminées par le Roi, par arrêté délibéré en Conseil des ministres, et dont il est démontré qu'elles sont causées de façon déterminante par une exposition à l'amiante.
[1 4° de cancer du larynx provoqué par l'amiante;]1
[1 5° de cancer du poumon provoqué par l'amiante;]1
[2 6° de cancer de l'ovaire provoqué par l'amiante.]2
[1 En ce qui concerne les maladies visées aux points [2 4° à 6°]2, l'intervention du Fonds amiante suppose une exposition à l'amiante équivalente à celle qui est exigée pour la reconnaissance de ces affections en tant que maladies professionnelles.]1
----------
(1)<L 2019-05-05/07, art. 3, 035; En vigueur : 01-06-2019>
(2)<L 2022-06-14/14, art. 2, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-415a1cf2629da087cd49aab7 (context by lk-d104bdad-d179-4729-b61e-09ba3063f39e, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 123. En cas de décès du bénéficiaire d'une prestation prévue par le présent chapitre, les arrérages échus et non payés sont versés conformément à l'article 64bis des lois relatives à la prévention des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970.
Section 5. - Contentieux et prescription.
```

### programme-act-2006-12-27-fr p-7799fb00585e1f50f43c0fec (cited by lk-d104bdad-d179-4729-b61e-09ba3063f39e)

```text
Art. 124. Les décisions relatives à l'application du présent chapitre peuvent faire l'objet d'un recours devant le tribunal du travail. A peine de déchéance, il doit être introduit dans les trois mois de la notification de la décision contestée.
```

### programme-act-2006-12-27-fr p-1b28dc6df286a6ef844dc4b1 (context by lk-d104bdad-d179-4729-b61e-09ba3063f39e)

```text
Art. 125.§ 1er. La victime et ses ayants droit qui ont été indemnisés en application du présent chapitre ou d'une législation étrangère équivalente pour une des maladies visées [3 à l'article 118]3, ne peuvent exercer un recours contre le tiers responsable du dommage, en ce compris ses éventuels préposés ou mandataires, aux fins d'obtenir une réparation intégrale de celui-ci que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116, 2° et 3°.
§ 2. Par dérogation au § 1er, l'action en responsabilité civile reste ouverte au profit de la victime ou de ses ayants droit contre le tiers responsable lorsque ce dernier a provoqué intentionnellement la maladie.
Est considéré comme ayant intentionnellement provoqué la maladie, tout tiers responsable qui a continué d'exposer la victime au risque d'une exposition à l'amiante, alors qu'une autorité publique lui a donné une injonction relative à l'amiante ou ayant une incidence sur l'exposition à l'amiante, à laquelle il n'a pas obtempéré ou à laquelle il ne s'est pas strictement conformé et ce dans les délais imposés.
§ 3. [1 Fedris]1 est subrogé dans les droits de la victime ou de ses ayants droit vis-à-vis du tiers responsable du dommage à concurrence du montant des interventions du Fonds amiante.
§ 4. La victime et ses ayants droit sont tenus de fournir [2 à Fedris]2 toutes les informations nécessaires à l'exercice de ce droit. Le Roi peut régler les modalités de cette obligation. La victime est tenue de soumettre préalablement au Fonds, pour accord, toute convention entre elle et le débiteur de la réparation.
[3 § 5. Dans les hypothèses où une action en responsabilité civile est ouverte à la victime en vertu des paragraphes 1er et 2, l'action en réparation du préjudice résultant des lésions corporelles ou du décès se prescrit par cinq ans à compter du jour suivant celui où la victime a eu connaissance du préjudice et de la personne qui en est responsable.]3
----------
(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>
(2)<AR 2017-11-23/22, art. 227, 032; En vigueur : 01-01-2017>
(3)<L 2019-05-05/07, art. 6, 035; En vigueur : 01-06-2019>
Section 6. - Dispositions diverses.
```

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context by lk-d104bdad-d179-4729-b61e-09ba3063f39e, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited by lk-d104bdad-d179-4729-b61e-09ba3063f39e, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context by lk-d104bdad-d179-4729-b61e-09ba3063f39e, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

### programme-act-2006-12-27-fr p-3cfb19c555473f239bd16bd4 (cited by lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 122. L'intervention du Fonds amiante n'est pas prise en considération pour la détermination des ressources dont il est tenu compte pour l'octroi de prestations sociales liées aux ressources d'un bénéficiaire, de son conjoint, cohabitant, ménage ou personne à charge.
Ce principe s'applique notamment :
1° aux indemnités d'incapacité de travail primaire ou d'invalidité, octroyées dans le cadre de l'assurance obligatoire soins de santé et indemnités;
2° aux allocations pour handicapés;
3° au revenu d'intégration;
4° à l'aide sociale;
5° la garantie de revenus aux personnes âgées.
```

### programme-act-2006-12-27 p-67449a80ee99bd5ed5fc619f (context by lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 121.De tegemoetkoming van het Asbestfonds ten gunste van de slachtoffers van mestohelioom is volledig cumuleerbaar met elke andere uitkering die krachtens een Belgische of buitenlandse wetgeving wordt toegekend.
De tussenkomst van het Asbestfonds ten gunste van de slachtoffers van een ziekte bedoeld in of krachtens [1 artikel 118, 2�, 3�, [2 4�, 5� en 6�]2]1 maakt het voorwerp van een forfaitaire vermindering uitgedrukt in percentage van de tussenkomst van het Asbestfonds uit wanneer de slachtoffer van deze ziekte geniet van een schadeloosstelling, uitgezonderd deze die op de terugbetaling van gezondheidszorgen betrekking hebben, voor dezelfde aandoening krachtens :
- hetzij de wetten betreffende de schadeloosstelling voor beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970 of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector of van een gelijkaardige buitenlandse wetgeving;
- hetzij de vergoedingen wegens primaire arbeidsongeschiktheid of invaliditeit toegekend in het kader van de verplichte verzekering gezondheidszorgen en invaliditeit of in een gelijkaardige buitenlandse wetgeving;
- hetzij elke wetgeving of reglementering met betrekking tot afwezigheden wegens ziekte of invaliditeit van toepassing in de overheidssector;
- hetzij een schadevergoeding gestort in het kader van een gerechtelijke procedure of een dading door de onderneming verantwoordelijk voor de schade.
De Koning bepaalt de berekeningswijze van de in het tweede lid bedoelde forfaitaire vermindering.
----------
(1)<W 2019-05-05/07, art. 5, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 4, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-f75d55c62e8e2b079e2777b1 (cited by lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 122. De tegemoetkoming van het Asbestfonds wordt niet in aanmerking genomen voor de bepaling van de inkomsten waarmee rekening wordt gehouden voor de toekenning van sociale prestaties afhankelijk van het inkomen van een begunstigde, zijn partner, samenwonende, huishouden of persoon ten laste.
Dat beginsel geldt inzonderheid voor :
1� de vergoeding voor primaire arbeidsongeschiktheid of voor invaliditeit, toegekend in het kader van de verplichte verzekering voor geneeskundige verzorging en uitkeringen;
2� de tegemoetkomingen voor personen met een handicap;
3� het leefloon;
4� de sociale bijstand;
5� de inkomensgarantie voor ouderen.
```

### programme-act-2006-12-27 p-dbbbe3624ac733f12718dfd1 (context by lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 123. Ingeval van overlijden van een gerechtigde op een in dit hoofdstuk voorziene uitkering, worden de vervallen en niet uitgekeerde termijnen uitbetaald overeenkomstig artikel 64bis van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970.
Afdeling 5. - Geschillen en verjaring.
```

