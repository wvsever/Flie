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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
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

## lk-842279bd-850a-4375-a146-ceba09eb904b

- inputSha256: `4d961602ca9067cab09e3de7a79cd5180e2240b90358f9ed34a69f291406056a`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (context), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (cited), foreign-workers-act-1999-recopy-2026-12/p-49e98d93287c3eaf2b61b0dc (context), flemish-foreign-workers-government-decree-2018/p-13ebbbbe1f5eb66517b2b217 (context), flemish-foreign-workers-government-decree-2018/p-b31f4a643ff5b5be15228409 (cited), flemish-foreign-workers-government-decree-2018/p-7183f99049c5bc4a8e593de3 (cited), flemish-foreign-workers-government-decree-2018/p-6bd4a50fcc4d1aa1a226334c (cited), flemish-foreign-workers-government-decree-2018/p-9095e199873daac2cc1033a8 (context), flemish-foreign-workers-amendment-2025-11-28/p-88847a971819fdff33d935a8 (context), flemish-foreign-workers-amendment-2025-11-28/p-616c26cb9ca9badcb08aaee4 (cited), flemish-foreign-workers-amendment-2025-11-28/p-1cb06ef3ec676e4edf2e9a00 (context), flemish-foreign-workers-amendment-2025-11-28/p-5533ae5c89863ea47011bbd6 (context), flemish-foreign-workers-amendment-2025-11-28/p-47b1d0ee248eade9acd388ac (cited), flemish-foreign-workers-amendment-2025-11-28/p-1eb848b5d239b28d6db44e24 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-842279bd-850a-4375-a146-ceba09eb904b","kind":"financial","title":"Flemish fee for work authorisation applications in the combined procedure: due for every application under chapter 9 of the decree of 7 December 2018 (art. 81/1, from 1 September 2026), at most EUR 250 before indexation; the application is closed if the fee is not fully paid within 15 days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"De administratieve kosten voor de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen in het kader van de gecombineerde aanvraagprocedure kunnen het voorwerp uitmaken van een forfaitaire vergoeding die de aanvrager betaalt aan de bevoegde overheid."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"Het bedrag mag niet hoger zijn dan 250 euro per aanvraag."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar, met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"(1)<DVR 2025-12-19/56, art. 125, 023; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-4594972da054853359396096","quote":"De Vlaamse Regering legt het bedrag van de forfaitaire vergoeding, vermeld in het eerste lid, vast, de wijze waarop de forfaitaire vergoeding wordt geïnd en de gevolgen van niet-betaling of onvolledige betaling."},{"id":"e6","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-b31f4a643ff5b5be15228409","versionId":"1535543","versionStart":"2026-09-01","quote":"Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald."},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg."},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk."},{"id":"e9","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6bd4a50fcc4d1aa1a226334c","versionId":"1535543","versionStart":"2026-09-01","quote":"De minister legt het bedrag van de retributie, vermeld in paragraaf 1, vast."},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-616c26cb9ca9badcb08aaee4","versionId":"1535470","versionStart":"2026-01-01","quote":"met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt."},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2025-11-28","passageId":"p-47b1d0ee248eade9acd388ac","versionId":"1535468","versionStart":"2026-09-01","quote":"wordt een hoofdstuk 12/1, dat bestaat uit artikel 81/1, ingevoegd"},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-7183f99049c5bc4a8e593de3","versionId":"1535543","versionStart":"2026-09-01","quote":"Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018."}],"actor":{"text":"Applicant (employer or third-country national) for a work authorisation in the combined application procedure in Flanders.","evidenceIds":["e1"]},"action":{"text":"Pays a fee for every application for a work authorisation filed under chapter 9 (the combined procedure) of the Flemish Government decree of 7 December 2018. The Act allows a flat-rate fee and lets the Flemish Government set its amount, collection and the consequences of non-payment; art. 81/1 of the decree makes the fee due and has the minister set the amount.","evidenceIds":["e1","e5","e6","e9"]},"conditions":[{"text":"An application without payment or with incomplete payment can be completed under art. 19, § 2 of the cooperation agreement of 2 February 2018. If the fee is not paid, or not fully paid, within the 15-day period of that article, the application is closed without effect.","evidenceIds":["e12","e7"]},{"text":"No refund of the fee is possible.","evidenceIds":["e8"]}],"timing":[{"text":"The Flemish wording of art. 8, § 3 of the Act applies from 1 January 2026 (decree of 19 December 2025).","evidenceIds":["e4"]},{"text":"Art. 81/1 was inserted by art. 15 of the decree of 28 November 2025, which takes effect on a date set by the Flemish minister for work. The archived Codex text dates art. 81/1 from 1 September 2026.","evidenceIds":["e6","e10","e11"]},{"text":"A missing or incomplete payment must be put right within 15 days under art. 19, § 2 of the cooperation agreement of 2 February 2018.","evidenceIds":["e7"]}],"quantities":[{"text":"At most EUR 250 per application, indexed every 1 January on the average consumer price index of the previous year (base 1 January 2026), rounded up to the euro.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 8 (§1 to §3).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) of the Act is the text read; federal, Walloon and German-speaking variants differ. The federal variant's EUR 12 cap does not apply in Flanders.","The amount set by the minister is UNKNOWN here: no ministerial decree on the fee or on the start date of art. 81/1 is among the texts read. The start of the 15-day period follows from the cooperation agreement of 2 February 2018, which was not read for this record.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-a0cd5753-09ea-433c-89df-54a9c6b62233

- inputSha256: `a498697713ee7d42eab0a29e2da8b88fe09b10672b7b30fb6a2e02cbedf90bbd`
- dependencyDigests: `{"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9": "fa9f45d4ef05bcdbb0e93d3e1231cbd674e5f0337c659ca626a0ecfd76494640"}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0cd5753-09ea-433c-89df-54a9c6b62233","kind":"obligation","title":"Temporary Work Act, art. 8, § 4: the agency must be able to show the stored electronically signed contract to the designated officials immediately on request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Is able to show the stored copy of the electronically signed contract immediately.","evidenceIds":["e1"]},"conditions":[{"text":"The officials designated by the King ask for it.","evidenceIds":["e1"]},{"text":"The copy is stored with a provider of an electronic archiving service designated under art. 6, § 1, 17°, of the Act of 8 April 1965, or with the agency itself.","evidenceIds":["e1"]}],"timing":[{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e2"]}],"limitations":["Which officials are designated was not read.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only showing the stored contract to inspectors (§ 4, third paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: showing the stored contract to inspectors (§ 4, third paragraph)."},{"type":"DEPENDS_ON","target":"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9","evidenceIds":["e1"],"note":"Presupposes the storage of the electronically signed contract."}]}
```

## lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d

- inputSha256: `b3e180f8362dc0c2c601516e2db2d56fe4e4cb49aba38340198960b77a3dad65`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (cited), temporary-work-act-1987-recopy-2026-12/p-1aeb5583bec4e4a40371c13e (context), temporary-work-act-1987-recopy-2026-12/p-5375cf025f5b74b0a17111d1 (cited), temporary-work-act-1987-recopy-2026-12/p-3a607250f2490c6e0d10905e (context), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (cited), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a18cd34f3949bfd235a7ad80 (context), nar-cao-108-temporary-work-coordinated/p-6bb8afec6307f1b31b379a9b (cited), nar-cao-108-temporary-work-coordinated/p-054acb0e74e41511bdc10c13 (context), nar-cao-108-temporary-work-coordinated/p-9b42a833cb8b312d7942f7e3 (context), nar-cao-108-temporary-work-coordinated/p-681903adfa6167632bf3be74 (cited), nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-e777438428110c081d684b6d (cited), nar-cao-108-temporary-work-coordinated/p-fe61edf3c28bb0671d044d90 (context), nar-cao-108-temporary-work-coordinated/p-53600d6e6dfbd82210da08f9 (context), nar-cao-108-temporary-work-coordinated/p-bad5a13b0c4fa487853a39fe (cited), nar-cao-108-temporary-work-coordinated/p-9ce80c73366a236fcae2029c (context), nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (context), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (cited), nar-cao-108-temporary-work-coordinated/p-b0b869de6fdacfd6e283e798 (cited), nar-cao-108-temporary-work-coordinated/p-32372adc565cf99577b97e49 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987-recopy-2026-12/p-ca8de52067cd476553ffed1e (context), temporary-work-act-1987-recopy-2026-12/p-5de8614079e51e679288c0b0 (context), temporary-work-act-1987-recopy-2026-12/p-5ec1a1609dfd6d21edcfb5c3 (cited), temporary-work-act-1987-recopy-2026-12/p-71af273be8985f2f39b9e53a (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), nar-cao-108-temporary-work-coordinated/p-9d414fa2ec0ba5d065f66d2d (context), nar-cao-108-temporary-work-coordinated/p-a533d12b2cc87b0e69fa385a (cited), nar-cao-108-temporary-work-coordinated/p-79067585ff06d18e2dad1ae9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","kind":"definition","title":"Temporary Work Act art. 1: temporary work means replacing a permanent worker, a temporary increase in work, exceptional work or (via an agency) filling a vacancy for permanent hire; replacing workers suspended for economic reasons or bad weather is excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"Inwerkingtreding : 30 augustus 1987"},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5375cf025f5b74b0a17111d1","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e14","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e15","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-6bb8afec6307f1b31b379a9b","quote":"§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende"},{"id":"e16","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-681903adfa6167632bf3be74","quote":"schorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandig-"},{"id":"e17","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-e777438428110c081d684b6d","quote":"een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij"},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de"},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever"},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e21","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3f42e6502d22a659f9a8bdda","quote":"§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden"},{"id":"e22","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-b0b869de6fdacfd6e283e798","quote":"§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht"},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-b0b869de6fdacfd6e283e798","quote":"in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden."},{"id":"e24","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e25","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker"},{"id":"e26","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken."},{"id":"e27","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd"},{"id":"e28","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-724010f7078cfeb44b4529a0","quote":"De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning."},{"id":"e29","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5ec1a1609dfd6d21edcfb5c3","quote":"Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen."},{"id":"e30","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-5ec1a1609dfd6d21edcfb5c3","quote":"<W 2018-03-26/01, art. 5, 028; Inwerkingtreding : 09-04-2018>"},{"id":"e31","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8f31fbdc11c6f97d4e641d8a","quote":"Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen."},{"id":"e32","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :"},{"id":"e33","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of\nblijft tewerkstellen bij tijdelijke vermeerdering van werk;"}],"actor":{"text":"Employers hiring temporary workers directly and users of temporary agency workers.","evidenceIds":["e1","e2"]},"action":{"text":"Temporary work is work under an employment contract to replace a permanent worker, meet a temporary increase in work or perform exceptional work; agency work also qualifies when it aims at filling a vacancy with the intention that the user hires the agency worker permanently for that post. Art. 1 also lets artistic performances or works paid by wage for an occasional employer or user be temporary work (§ 6), and employment in a regionally recognised employment trajectory under an agency contract, after prior notice, for six months renewable by six (§ 7); § 5bis leaves the procedure, duration and numbers for the vacancy-filling reason to a generally binding National Labour Council agreement.","evidenceIds":["e1","e2","e25","e26","e27","e28"]},"conditions":[{"text":"Replacing a permanent worker covers the temporary replacement of a worker whose contract is suspended, but not a suspension for lack of work for economic reasons or for bad weather; of a worker whose contract has ended; of a person with public-law status who does not or only partly exercises the function; and of a worker who reduced working time under art. 102 of the Recovery Act of 22 January 1985, where the change was not agreed for an indefinite time.","evidenceIds":["e3","e9","e10","e11"]},{"text":"A replacement temporary worker must belong to the same occupational category (only blue-collar or white-collar).","evidenceIds":["e4","e5"]},{"text":"Procedure and duration for replacing a dismissed worker, a temporary increase in work and strike or lock-out cases are set by a generally binding National Labour Council collective agreement. The Council's own table names it: agreement no. 108 of 16 July 2013 on temporary work and temporary agency work, registered 25 July 2013 and made generally binding (the table gives the royal decree of 26 January 2014, Gazette 10 February 2014).","evidenceIds":["e6","e14"]},{"text":"Construction (PC 124 agreement of 4 December 2014, art. 12, generally binding): during temporary unemployment in the undertaking no agency workers may be used for the work normally done by the temporarily unemployed workers, and after a collective dismissal none for six months. Art. 12 refers to National Labour Council agreement no. 53 and covers any temporary unemployment, which is wider than the exclusion in art. 1 § 2, 1° of the Act (suspension for lack of work for economic reasons or for bad weather). Art. 13 of the same agreement bars a construction undertaking from employing as an agency worker a worker it dismissed in the 12 months before the request. The same agreement allows agency work at a PC 124 user in three cases only (see lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5); art. 23 of the Act, in force 9 April 2018, forbids collective-agreement provisions that impose a general ban on agency work in a sector, and how it bears on that restriction is analysed in lk-c6511ff1-f178-42db-a812-00269de912c9, not here.","evidenceIds":["e12","e13","e31","e29","e30"]},{"text":"National Labour Council agreement no. 108 (coordinated text with no. 108/2 of 24 July 2018, concluded for an indefinite period) sets the procedure and duration the Act refers to. Its art. 2 § 2, 1° repeats the exclusion of replacing a worker suspended for lack of work for economic reasons or for bad weather. For temporary work without an agency: replacing a worker dismissed with notice is limited to three months from the end of the contract (art. 3 § 1); a temporary increase in work needs the prior consent of the union delegation (art. 5 § 1); exceptional work is a list of works outside the employer's ordinary activities (art. 6 § 1) and may not exceed three months (art. 6 § 2). The further durations, the procedure without a union delegation and the agency-work rules of arts. 7 to 18 are not recorded here.","evidenceIds":["e15","e16","e17","e18","e19","e20","e24"]},{"text":"Construction under agreement no. 108, art. 11 (agency work at undertakings of Joint Committee 124): no daily agency contract can be concluded between the agency and the agency worker (§ 1), and for a temporary increase in work an agency worker may not be employed longer than six months in the same construction undertaking (§ 2). A user that employs or keeps employing an agency worker for a temporary increase in work contrary to arts. 5, 10 and 11, § 2 is bound to that worker by an open-ended employment contract, and the agency contract ends (art. 41).","evidenceIds":["e21","e22","e23","e32","e33"]}],"timing":[{"text":"The Act entered into force on 30 August 1987; the archived consolidated text is updated to 1 June 2026.","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-808c90888fb96b2b1e5b75f3, p-39a3c8128c903413f00bfe78).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation.","National Labour Council agreement no. 108 of 16 July 2013, coordinated with no. 108/2 of 24 July 2018, is archived (source nar-cao-108-temporary-work-coordinated) and was read; its arts. 1 to 6, 11 and 43 are recorded in two conditions. The saved file is the Council's coordinated text, not the Gazette publication of the binding royal decree, and it carries the Council's own commentary, which is not part of the binding text. For construction, the PC 124 collective agreement of 4 December 2014 on agency work is archived (sources pc124-agency-work-cao-2014-12-04 and pc124-agency-work-binding-2015-10-26) and allows agency work in three cases only; see proposition lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5. Art. 7 § 4 of agreement no. 108 says its section on agency replacement of a worker whose contract ended cannot be applied to agency work for Joint Committee 124 undertakings; what that means next to the three cases of the PC 124 agreement was not analysed. For Flie, a temporary or agency worker cannot be planned as replacement for crew members on economic or bad-weather temporary unemployment.","National Labour Council agreement no. 108/3 of 29 November 2022 is archived (source nar-cao-108-3-temporary-agency-work-2022) and was read in full. It changes only art. 34 § 1, 2° of agreement no. 108 (information on successive daily contracts) from 1 January 2023, so the provisions recorded here from the coordinated text up to no. 108/2 (arts. 1 to 6, 11 and 43) are not affected by it. The royal decree making no. 108/3 generally binding is not archived.","Still unknown: the Joint Committee 322 agreement of 10 December 2001 is archived only as a scan without a text layer and cannot be quoted, so its bearing on these rules is not recorded; the royal decrees making agreements no. 108 and 108/2 generally binding and the royal decrees implementing §§ 6 and 7 are not archived.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: the quotations from temporary-work-act-1987 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3

- inputSha256: `e127ed4cf4e8708117cac4e81adc9d10a4dd070e0e6a364480898da14a2b3be6`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), foreign-workers-act-1999-recopy-2026-12/p-60c5f4f0b756908dd8f273fd (context), foreign-workers-act-1999-recopy-2026-12/p-e4fd9011c2bfd869e0941e3f (cited), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (cited), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (cited), flemish-foreign-workers-government-decree-2018/p-9f25dc26c8931c50cd3bbd39 (context), flemish-foreign-workers-government-decree-2018/p-96e6aad92c96d0198f0095d5 (context), flemish-foreign-workers-government-decree-2018/p-fbed6e0233fbbd314169feed (cited), flemish-foreign-workers-government-decree-2018/p-737c3dedc4ea309cab12ea52 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","kind":"obligation","title":"Foreign Workers Act (Flemish variant): employer needs a prior work permit and the worker a prior work card, used only within their limits; no card with a joint or provisional permit (art. 6); further exemptions set by implementing rules","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen."},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"vrijstellen van de verplichting een arbeidskaart te verkrijgen."},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-71ad866bf10517fd958372bf","quote":"Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :\n1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;\n2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4."},{"id":"e10","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid."},{"id":"e11","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."},{"id":"e13","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-f0677303d073b8693cb1a5ef","versionId":"1532207","versionStart":"2025-10-01","quote":"kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers."},{"id":"e14","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-fbed6e0233fbbd314169feed","versionId":"1359061","versionStart":"2019-01-01","quote":"De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid."},{"id":"e15","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid."},{"id":"e16","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De geldigheidsduur van de arbeidsvergunning en de arbeidskaart stemmen overeen met de geldigheidsduur van de toelating tot arbeid."}],"actor":{"text":"Employer wishing to employ a foreign worker in the Flemish Region, and the foreign worker.","evidenceIds":["e1","e3"]},"action":{"text":"The employer must first obtain a work permit from the staff designated by the competent authority and use the worker only within its limits; the worker must first obtain a work card and work only within its limits.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The permit is not granted if the foreign national entered Belgium to work before the employer obtained it. Implementing rules can derogate from this.","evidenceIds":["e6","e15"]},{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both have the same duration as the authorisation to work and lose their validity with it.","evidenceIds":["e11","e16","e12"]}],"exceptions":[{"text":"No work card is needed where the employer has obtained a joint work permit (art. 4, § 3) or a provisional work permit (art. 4, § 4).","evidenceIds":["e9"]},{"text":"Joint work permits still exist in Flanders: for applications based on art. 18 of the decree of 7 December 2018 one can be issued for a group of at least fifteen workers.","evidenceIds":["e13"]},{"text":"Implementing rules can derogate, in the cases they set, from the duty to have a prior work permit (art. 4, § 1, third paragraph).","evidenceIds":["e10"]},{"text":"Categories exempted from the work card under art. 7 also exempt their employers from the work permit.","evidenceIds":["e5","e8"]},{"text":"A person who is authorised to work by operation of law under art. 16 of the decree of 7 December 2018 is exempt from applying for an authorisation to work (art. 6 of that decree).","evidenceIds":["e14"]}],"timing":[{"text":"Designated-staff wording in force from 1 October 2025 (decree of 22 March 2024).","evidenceIds":["e7"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variants of arts. 4 and 5, and arts. 6 and 7 (federal text, no Flemish variant shown).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read for arts. 4 and 5; federal, Walloon and German-speaking variants differ. The German-speaking art. 4 variant is not used. For longer employment the Flemish decree works with a 'toelating tot arbeid' in the combined procedure, which this record does not cover.","No provision on provisional work permits (art. 4, § 4) was found in the archived Flemish Government decree of 7 December 2018; whether they are still issued in Flanders is UNKNOWN.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-c9d1660e-b82c-4df5-8607-a93484c6fab9

- inputSha256: `6a2b245b4521b646091be98e6a315f5f7b3953a79fbefc6f04a657d24da713e4`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-b0ec70c77ebd700de12cfd8d (cited), foreign-workers-act-1999-recopy-2026-12/p-2ac97c80e3da8df41e7829e8 (cited), foreign-workers-act-1999-recopy-2026-12/p-0edc0b7bbdbb39abde47daa2 (context), foreign-workers-act-1999-recopy-2026-12/p-49e98d93287c3eaf2b61b0dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c9d1660e-b82c-4df5-8607-a93484c6fab9","kind":"deadline","title":"Appeal against refusal or withdrawal of a Flemish work authorisation: by the worker for an authorisation of indefinite duration, by the employer for one of fixed duration; within one month, by registered letter or electronic platform, reasoned, on pain of nullity","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"[1 Het beroep wordt ingesteld bij ter post aangetekende brief of via het elektronisch platform binnen een maand na kennisgeving van de aangetekende brief of na kennisgeving via het elektronisch platform waarbij de beslissing tot weigering of intrekking wordt betekend]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"(1)<DVR 2023-10-27/17, art. 3, 017; Inwerkingtreding : 10-12-2023>"},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-2ac97c80e3da8df41e7829e8","quote":"Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"Tegen een beslissing tot weigering of intrekking van de toelating tot arbeid kunnen, op straffe van onontvankelijkheid, de volgende personen beroep aantekenen bij de bevoegde overheid:"},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"1° de buitenlandse werknemer of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van onbepaalde duur;"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"2° de werkgever of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van bepaalde duur."},{"id":"e8","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b0ec70c77ebd700de12cfd8d","quote":"(1)<DVR 2023-10-27/17, art. 2, 017; Inwerkingtreding : 10-12-2023>"}],"actor":{"text":"In the Flemish Region: the foreign worker or an authorised agent where the refusal or withdrawal concerns a work authorisation of indefinite duration; the employer or an authorised agent where it concerns a work authorisation of fixed duration.","evidenceIds":["e5","e6","e7"]},"action":{"text":"May appeal by registered post or via the electronic platform of the cooperation agreement of 2 February 2018; the appeal must be reasoned and drafted in one of the three national languages.","evidenceIds":["e1","e4"]},"conditions":[{"text":"An appeal by anyone else is inadmissible (Flemish art. 9). The worker therefore cannot appeal against a decision on an authorisation of fixed duration, nor the employer against one on an authorisation of indefinite duration.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Form and time requirements are on pain of nullity.","evidenceIds":["e2"]}],"timing":[{"text":"Within one month of notification of the registered letter or of notification via the electronic platform.","evidenceIds":["e1"]},{"text":"The Flemish wording of arts. 9 and 10 applies from 10 December 2023.","evidenceIds":["e3","e8"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variants of arts. 9 and 10.","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The Flemish Region variants (Art. X_VLAAMS_GEWEST) of arts. 9 and 10 are the texts read; federal, Walloon and German-speaking variants differ. Art. 9 names the competent authority as the body to appeal to. How the month is counted was not read.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0

- inputSha256: `abc917eac8a0a98fcceff823835c1fd89b4d210b0fc1dc20c1a34fbce6aac07d`
- dependencyDigests: `{"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9": "fa9f45d4ef05bcdbb0e93d3e1231cbd674e5f0337c659ca626a0ecfd76494640"}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0","kind":"deadline","title":"Temporary Work Act, art. 8, § 4: three months before the storage period ends, the agency worker is asked by registered letter what should happen to the stored contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The provider of the electronic archiving service or the temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Asks the agency worker by registered dispatch what should be done with the stored copy of the electronically signed contract.","evidenceIds":["e1"]},"conditions":[{"text":"If the agency worker wishes it, the provider or the agency transfers the document in a readable and usable form to the non-profit association SIGeDIS, which takes over the archiving.","evidenceIds":["e2"]}],"timing":[{"text":"Three months before the end of the storage period, which lasts at least until five years after the end of the contract.","evidenceIds":["e1","e3"]},{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e4"]}],"limitations":["What happens if the agency worker does not answer is not stated in § 4.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the question to the worker before the storage period ends (§ 4, first and second paragraphs).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the question to the worker before the storage period ends (§ 4, first and second paragraphs)."},{"type":"DEPENDS_ON","target":"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9","evidenceIds":["e1"],"note":"Presupposes the storage of the electronically signed contract."}]}
```

## lk-d4ccb251-f110-495b-a5d5-2fd0277f6009

- inputSha256: `1626480c7420ce3952e5bc4643025bda7c4b9ef31d92433931573463239df75f`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (cited), temporary-work-act-1987-recopy-2026-12/p-f31e0476c3561a4cfde205b0 (context), labour-act-2026-05-18/p-ba1bc6233da001780d4fc2d0 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (cited), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4ccb251-f110-495b-a5d5-2fd0277f6009","kind":"obligation","title":"Temporary Work Act, art. 8, §§ 2 and 3: the agency contract is in writing by the start of employment, and otherwise only the rules for open-ended contracts apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :"},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;"},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-f4404edfb00680ee60e748e6","quote":"(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>"},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-ddac4ba095c1cfb9a5c6b7ed","quote":"c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Has the contract for temporary agency work recorded in writing at the latest when the agency worker enters employment.","evidenceIds":["e1"]},"conditions":[{"text":"An electronically signed contract counts as written if it is signed with a qualified electronic signature or a qualified electronic seal within Regulation (EU) No 910/2014.","evidenceIds":["e2","e3"]},{"text":"It also counts as written if another electronic signature ensures the identity of the parties, their consent to the content and the integrity of the contract. In a dispute the agency proves that the signature does this.","evidenceIds":["e2","e4"]},{"text":"Without a writing that meets § 2, only the rules for open-ended employment contracts apply. The agency worker may then end the contract within seven days after entering employment, without notice or compensation.","evidenceIds":["e5"]}],"exceptions":[{"text":"The consequence of a missing writing does not apply if all three remaining conditions are met. First, before the start the agency sent the worker a draft electronic contract for signature, which the worker had not signed by the start. Second, the worker began work for the user at the time stated in the draft. Third, the agency declared the employment (Dimona) at the latest when the work for the user began.","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"Since 11 June 2026 the first paragraph of § 2 and condition 1° of § 3 are repealed (Act of 18 May 2026, art. 26).","evidenceIds":["e10","e11"]},{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e12"]}],"limitations":["The text states the writing duty without naming who bears it. Naming the agency is a reading of §§ 2 to 4, which place the proof, the draft and the storage with the agency.","What the repealed first paragraph of § 2 and condition 1° of § 3 said before 11 June 2026 was not read.","For an open-ended agency contract, art. 8ter, § 2, has its own writing rule.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the writing duty and the consequence of its absence (§§ 2 and 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the writing duty and the consequence of its absence (§§ 2 and 3)."}]}
```

## lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb

- inputSha256: `5971ee6b0b7fc6a7052da151e39fd3e0fb38fee96e28ed194eab4ebbfbb2f91f`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-bbf3ecfa50fbea22b71ef998 (context), foreign-workers-act-1999-recopy-2026-12/p-1764289d15457280d71c2d61 (cited), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (cited), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb","kind":"definition","title":"Foreign Workers Act of 30 April 1999 arts. 2 and 3, for the regional variants still in force (not the Brussels-Capital Region since 1 October 2024): foreign national, third-country national, and assimilation of non-contract work under another's authority","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-1764289d15457280d71c2d61","quote":"4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;"},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-b73cf61f936f7c85e56da364","quote":"met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"Opgeheven voor Brussels Hoofdstedelijk Gewest door <ORD 2024-02-01/18, art. 25, 018; Inwerkingtreding : 01-10-2024>"},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018"}],"actor":{"text":"Employers and foreign workers within the Act's scope, where the Act still applies.","evidenceIds":["e3"]},"action":{"text":"\"Foreign nationals and workers\" are those without Belgian nationality; a \"third-country national\" is anyone who is not an EU citizen and does not enjoy EU free-movement rights; persons working under another's authority without an employment contract count as foreign workers and those employing them as employers.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The Act is repealed for the Brussels-Capital Region from 1 October 2024 (ordinance of 1 February 2024, art. 25), so these definitions do not apply there from that date.","evidenceIds":["e6"]},{"text":"The Act of 9 May 2018, art. 11, repealed the Act from 24 December 2018 except for young au pairs, for whom only arts. 4, §§ 1 and 2, 5, 8, 9, 10, 11 and 13 stay applicable. Arts. 2 and 3 are not on that list. The archived consolidation nevertheless still shows Flemish and German-speaking variants that were amended after that date. How far the federal repeal reaches is UNKNOWN from this text.","evidenceIds":["e7"]}],"timing":[{"text":"Repeal dates given by the publisher: 24 December 2018 (Act of 9 May 2018, with the exception for young au pairs) and 1 October 2024 (Brussels-Capital Region).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, arts. 2 and 3 (no Flemish variant shown for these articles).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","The jurisdiction field stays BE because it cannot name several regions together. It does not mean that arts. 2 and 3 apply in the whole of Belgium: read it with the conditions. Whether arts. 2 and 3 apply in the Walloon Region, the Flemish Region and the German-speaking Community today was not confirmed in regional legislation, and neither the Act of 9 May 2018 nor the ordinance of 1 February 2024 was read for this record.","The German-speaking variant of art. 2 was not used.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9

- inputSha256: `fa9f45d4ef05bcdbb0e93d3e1231cbd674e5f0337c659ca626a0ecfd76494640`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9","kind":"obligation","title":"Temporary Work Act, art. 8, § 4: an electronically signed agency contract is stored for at least five years after it ends, free for the agency worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The provider of an electronic archiving service, or the temporary work agency that runs such a service for its own account.","evidenceIds":["e1"]},"action":{"text":"Stores a copy of the contract for temporary agency work that was concluded with an electronic signature.","evidenceIds":["e1"]},"conditions":[{"text":"Storage is free for the agency worker.","evidenceIds":["e2"]},{"text":"The agency worker has access to the stored copy at any time.","evidenceIds":["e3"]},{"text":"The archiving service meets the conditions for qualified electronic archiving of book XII, title 2, of the Code of Economic Law.","evidenceIds":["e4"]}],"timing":[{"text":"Storage is guaranteed at least until five years after the end of the contract.","evidenceIds":["e2"]},{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e5"]}],"limitations":["The text is in the passive voice and does not say who must arrange the storage.","The archiving rules of book XII, title 2, of the Code of Economic Law and the definitions in its art. I.18, 17° and 18°, were not read for this record.","§ 4 concerns contracts signed electronically. It sets no storage rule for contracts signed on paper.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the electronic storage of the contract (§ 4, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the electronic storage of the contract (§ 4, first paragraph)."}]}
```

## lk-fe943985-511c-4fdb-a958-933ecbef7313

- inputSha256: `003abd90ca572742e09897ed73f5ee8d8da699c8884c90f1035b7fc5049b21bf`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-aa6658824a85dd3ab06c5467 (cited), foreign-workers-act-1999-recopy-2026-12/p-ba817bd23ce901aabde72907 (cited), foreign-workers-act-1999-recopy-2026-12/p-4013ee0ce472ff1674aa093f (context), foreign-workers-act-1999-recopy-2026-12/p-641e02ebc1b9fee0abafb6a3 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (context), flemish-chain-liability-page/p-78fbcd76e7e7ca52d4a9e20e (context), flemish-chain-liability-page/p-f96f22644bdd902bb6d1be4d (cited), flemish-chain-liability-page/p-8048b88b1fe9b1be568ec636 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe943985-511c-4fdb-a958-933ecbef7313","kind":"obligation","title":"Chain-liability data under Flemish art. 12/4: each party is a GDPR controller; personal data kept no longer than needed and at most ten years after the appointment ends","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679"},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3"},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-aa6658824a85dd3ab06c5467","quote":"2° [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e10","sourceId":"flemish-chain-liability-page","passageId":"p-f96f22644bdd902bb6d1be4d","quote":"U houdt de documenten bij voor inzage door de inspectiediensten, en dit tot vijf jaar na de samenwerking."},{"id":"e11","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-ba817bd23ce901aabde72907","quote":"De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op"}],"actor":{"text":"The principal, the contractor, the intermediate contractor and the direct contractor or subcontractor, each for the due-diligence data. A natural person who uses a contractor for exclusively private purposes is not covered.","evidenceIds":["e11","e1","e5"]},"action":{"text":"Each acts as controller under GDPR art. 4(7) for the personal data supplied (personal, residence and employment data of the subcontractor's foreign workers and self-employed).","evidenceIds":["e1","e11","e4"]},"conditions":[{"text":"The due-diligence duty for which the data are collected applies where the direct contractor or subcontractor belongs to the risk sectors or risk activities.","evidenceIds":["e9"]}],"exceptions":[{"text":"Art. 12/4, § 1, including the controller and retention rules, does not apply to a principal who is a natural person and uses a contractor for exclusively private purposes.","evidenceIds":["e5"]}],"timing":[{"text":"Keep the data only as long as necessary for the due-diligence purposes, with a maximum of ten years after the appointment of the contractor or subcontractor ends.","evidenceIds":["e2"]},{"text":"This wording applies from 1 January 2026: the decree of 27 June 2025 took effect on that date, and art. 6 of the decree of 27 October 2023, which introduced the retention rule, was postponed from 1 January 2025 to 1 January 2026.","evidenceIds":["e6","e7","e8","e3"]},{"text":"Guidance, not law: the Flemish chain-liability page says that the documents are kept for inspection until five years after the cooperation ends. The Act itself sets only the ten-year maximum.","evidenceIds":["e10","e2"]}],"quantities":[{"text":"Maximum retention: 10 years after the end of the appointment.","evidenceIds":["e2"]}],"limitations":["Research package rq-a10f6cc08d0d2c3bf99a7bd81385e6f3; Act of 30 April 1999 on the employment of foreign workers, Justel consolidated text (updated to 9 July 2026) with regional variants, Flemish variant of art. 12/4, §1, ninth and tenth paragraphs (the version that applies from 1 January 2026).","Current applicability and effective period are unverified beyond the publisher's version metadata cited here; the authentic publication (Belgisch Staatsblad) was not read.","Justel still prints this version of art. 12/4 under the heading 'TOEKOMSTIG RECHT' (e3), although its notes date it from 1 January 2026. A later amendment, by the decree of 19 June 2026 (from 19 July 2026), concerns the risk sectors and activities; which ones the Flemish Government lists is not recorded here.","The Flemish Region variant (Art. X_VLAAMS_GEWEST) is the text read; federal, Walloon and German-speaking variants differ. Directly relevant to Flie's retention design: a ten-year maximum, not a minimum. The legal basis for processing (art. 6 GDPR) and data-subject information duties were not read.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: the quotations from foreign-workers-act-1999 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### temporary-work-act-1987-recopy-2026-12 p-526a541b0af27172ebb57bf7 (cited by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a, lk-a0cd5753-09ea-433c-89df-54a9c6b62233, lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0, lk-d4ccb251-f110-495b-a5d5-2fd0277f6009, lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1° uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3° uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van één of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987-recopy-2026-12 p-e2c6661cf82ab083d844f97b (cited by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a, lk-a0cd5753-09ea-433c-89df-54a9c6b62233, lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0, lk-d4ccb251-f110-495b-a5d5-2fd0277f6009, lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9)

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

### temporary-work-act-1987-recopy-2026-12 p-f4404edfb00680ee60e748e6 (cited by lk-1a6ce338-ac0a-4e80-8d59-e6f71f002c7a, lk-a0cd5753-09ea-433c-89df-54a9c6b62233, lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0, lk-d4ccb251-f110-495b-a5d5-2fd0277f6009, lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9)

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

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2, lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2, lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (cited by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2, lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### temporary-work-act-1987-recopy-2026-12 p-f31e0476c3561a4cfde205b0 (context by lk-44560b8a-0818-4bf2-a6ea-3587c5fb2eb2, lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### foreign-workers-act-1999-recopy-2026-12 p-dec522fca0e66c93a5707fad (cited by lk-842279bd-850a-4375-a146-ceba09eb904b, lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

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

### foreign-workers-act-1999-recopy-2026-12 p-4594972da054853359396096 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b, lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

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

### foreign-workers-act-1999-recopy-2026-12 p-49e98d93287c3eaf2b61b0dc (context by lk-842279bd-850a-4375-a146-ceba09eb904b, lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
§ 2. [3 De Regering]3 stelt de nadere regelen vast voor de indiening van de aanvragen om de arbeidsvergunningen en de arbeidskaarten en voor de verlenging of de vernieuwing ervan.
[3 Zij]3 stelt eveneens de nadere regelen vast tot toekenning, weigering en intrekking de arbeidsvergunningen en van de arbeidskaarten.
§ 3. Het bedrag van de kosten met betrekking tot de behandeling van de aanvragen van de arbeidskaarten en de arbeidsvergunningen alsmede het bedrag van de kosten met betrekking tot hun aflevering kunnen het voorwerp uitmaken van forfaitaire vergoedingen te betalen door de aanvrager aan de overheden die respectievelijk belast zijn met de verrichtingen van behandeling en aflevering.
De bedragen van deze forfaitaire vergoedingen worden bepaald door [3 de Regering]3 zonder dat elk van deze bedragen meer mag bedragen dan maximum [1 200 euro]1.
----------
(1)<DDG 2016-04-25/10, art. 52,1°,7°, 006; Inwerkingtreding : 01-01-2016>
(3)<DDG 2016-04-25/10, art. 41, 006; Inwerkingtreding : 01-01-2016>
HOOFDSTUK V. - Beroep.
```

### flemish-foreign-workers-government-decree-2018 p-13ebbbbe1f5eb66517b2b217 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§ 3. De bezoldiging van de buitenlandse werknemer die met toepassing van artikel 8, § 1, tweede lid, toegelaten wordt tot arbeid voor een periode langer dan een jaar, wordt jaarlijks aangepast conform paragraaf 1, eerste lid, of artikel 17, eerste lid, 1° en 2°, artikel 21, 2°, of artikel 26, 4°.
```

### flemish-foreign-workers-government-decree-2018 p-b31f4a643ff5b5be15228409 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§1. Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald.
```

### flemish-foreign-workers-government-decree-2018 p-7183f99049c5bc4a8e593de3 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§2. Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018.
Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg.
Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk.
```

### flemish-foreign-workers-government-decree-2018 p-6bd4a50fcc4d1aa1a226334c (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§3. De minister legt het bedrag van de retributie, vermeld in paragraaf 1, vast. Dat bedrag wordt jaarlijks op 1 januari aangepast, op basis van het gemiddelde indexcijfer van de consumptieprijsindex van het voorafgaande jaar met als basisindex de index die van toepassing is op 1 januari 2026. Het resultaat van de aanpassing wordt naar boven op de euro afgerond.
De minister deelt het bedrag van de retributie mee aan de Vlaamse Regering.
```

### flemish-foreign-workers-government-decree-2018 p-9095e199873daac2cc1033a8 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
In dit besluit wordt verstaan onder:
1/1° aangetekend schrijven: een schrijven dat door de bevoegde overheid of de minister ter beschikking wordt gesteld via analoge dragers of via het gemeenschappelijk elektronisch platform als bedoeld in artikel 40 van het samenwerkingsakkoord van 2 februari 2018;
1° arbeidsmarkt: de arbeidsmarkt van het Vlaamse Gewest, het Waalse Gewest en het Brusselse Hoofdstedelijke Gewest, alsook de markt van de lidstaten van de Europese Economische Ruimte;
2° beroepssporters: de sportlui die aangeworven zijn met een arbeidsovereenkomst voor betaalde sportbeoefenaars conform de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars;
3° bevoegde overheid: de dienst economische migratie van het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie, vermeld in artikel 29/1 van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie;
4° detacheren: het tijdelijk uitzenden van de werknemer voor het verrichten van arbeidsprestaties in opdracht van de buitenlandse werkgever voor een gebruiker gevestigd in het Vlaamse Gewest, overeenkomstig artikel 2 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan;
5° diploma van het hoger onderwijs: alle diploma's, getuigschriften of andere opleidingstitels die uitgereikt zijn door een bevoegde overheid, waarbij het succesvol beëindigen van een postsecundair programma voor hogere studies wordt aangetoond. Het postsecundair programma omvat een geheel van lessen, verstrekt door een onderwijsinstituut dat erkend is als hoger onderwijsinstelling door de staat waarin het instituut is gevestigd, op voorwaarde dat de studies die nodig zijn om het diploma van hoger onderwijs te behalen minstens geleid hebben tot kwalificatie niveau 5;
5° /1 internationaal docent: een persoon met ten minste kwalificatieniveau 7 die onderwijsactiviteiten uitvoert in een erkende hoger onderwijsinstelling;
6° erkende onderzoeksinstelling: de onderzoeksinstelling die erkend is conform titel II van het koninklijk besluit van 8 juni 2007 houdende de voorwaarden voor erkenning van de onderzoeksinstellingen die in het kader van onderzoeksprojecten gastovereenkomsten met onderzoekers uit niet-EU-landen willen afsluiten en tot vaststelling van de voorwaarden waaronder dergelijke gastovereenkomsten kunnen worden afgesloten;
7° gastovereenkomst: een overeenkomst die wordt afgesloten tussen een in België erkende onderzoeksinstelling en een onderzoeker, waarin de onderzoeker zich ertoe verbindt een onderzoeksproject uit te voeren en de onderzoeksinstelling zich ertoe verplicht de onderzoeker als gast te ontvangen;
8° gemiddeld bruto jaarloon: het twaalfvoud van het gemiddeld maandloon van een voltijds tewerkgestelde bediende in België, jaarlijks berekend op basis van gegevens van de Algemene Directie Statistiek van de FOD Economie, en bekendgemaakt door de bevoegde overheid;
9° groep van ondernemingen: het geheel van verbonden en/of geassocieerde vennootschappen als vermeld in artikel 11 en 12 van het Wetboek van vennootschappen;
10° kwalificatie: onderwijskwalificatie en/of beroepskwalificatie zoals bedoeld in hoofdstuk III, afdeling II van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, ingeschaald van niveau 1 tot en met 8 volgens het kwalificatieraamwerk overeenkomstig hoofdstuk IV, afdeling II, II/1 en III van dit decreet, of een kwalificatie uitgereikt na het succesvol beëindigen van een programma ingeschaald in de niveaus van de International Standard Classification of Education 2011;
11° leidinggevend personeel: een lid van het hogere personeel dat belast is met het dagelijks bestuur van de onderneming en gemachtigd is om de werkgever te vertegenwoordigen en te verbinden, en dat tevens leiding geeft aan de onderneming en toezicht houdt op de werkzaamheden van ondergeschikte werknemers;
12° minister: de Vlaamse minister, bevoegd voor het tewerkstellingsbeleid;
13° ...
14° opleiding: het onderricht waardoor kennis en vaardigheden worden verkregen met de bedoeling de brede inzetbaarheid van de werknemer op de arbeidsmarkt rechtstreeks of onrechtstreeks te verbeteren;
15° organisatie: de organisatie vermeld in artikel 3, eerste lid, 3° van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers;
16° samenwerkingsakkoord van 2 februari 2018: het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waals Gewest, het Vlaams Gewest, het Brussels-Hoofdstedelijk Gewest en de Duitstalige Gemeenschap met betrekking tot de coördinatie tussen het beleid inzake de toelatingen tot arbeid en het beleid inzake de verblijfsvergunningen en inzake de normen betreffende de tewerkstelling en het verblijf van buitenlandse arbeidskrachten;
17° schouwspelartiest: de persoon die het beroep, vermeld in artikel 1bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, uitoefent;
```

### flemish-foreign-workers-amendment-2025-11-28 p-88847a971819fdff33d935a8 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
De aanvragen voor een toelating tot arbeid die zijn ingediend uiterlijk op 31 december 2025, worden beoordeeld conform de bepalingen van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, zoals van kracht vóór 1 januari 2026.
De toelatingen tot arbeid die toegekend zijn met toepassing van artikel 18, §1, van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers vóór 1 januari 2026, blijven geldig totdat ze verstrijken. Aanvragen tot hernieuwing van die toelating die zijn ingediend door dezelfde werkgever voor dezelfde functie, worden beoordeeld op basis van de bepalingen zoals van kracht vóór 1 januari 2026.
```

### flemish-foreign-workers-amendment-2025-11-28 p-616c26cb9ca9badcb08aaee4 (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Dit besluit treedt in werking op 1 januari 2026, met uitzondering van de artikelen 9, 13 en 15, die in werking treden op een datum die de Vlaamse minister, bevoegd voor werk, bepaalt.
```

### flemish-foreign-workers-amendment-2025-11-28 p-1cb06ef3ec676e4edf2e9a00 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-foreign-workers-amendment-2025-11-28 p-5533ae5c89863ea47011bbd6 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
Aan artikel 76, §2, van hetzelfde besluit wordt een tweede lid toegevoegd, dat luidt als volgt:
“Met toepassing van het eerste lid wordt een toelating tot arbeid voor een middengeschoolde functie uitgereikt op basis van artikel 18, als de werknemer niet ingeschaald wordt als ongeschoolde arbeidskracht.”.
```

### flemish-foreign-workers-amendment-2025-11-28 p-47b1d0ee248eade9acd388ac (cited by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 26 april 2024, wordt een hoofdstuk 12/1, dat bestaat uit artikel 81/1, ingevoegd, dat luidt als volgt:
“Hoofdstuk 12/1. Retributie
Art. 81/1. §1. Voor elke aanvraag voor een toelating tot arbeid die is ingediend conform hoofdstuk 9, wordt een retributie betaald.
```

### flemish-foreign-workers-amendment-2025-11-28 p-1eb848b5d239b28d6db44e24 (context by lk-842279bd-850a-4375-a146-ceba09eb904b)

```text
§2. Een aanvraag zonder of met onvolledige betaling van de retributie, vermeld in paragraaf 1, kan aangevuld worden conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018.
Als de betaling van de retributie, vermeld in paragraaf 1, niet of onvolledig is uitgevoerd binnen de termijn van 15 dagen conform artikel 19, §2, van het samenwerkingsakkoord van 2 februari 2018, wordt de aanvraag afgesloten zonder gevolg.
Geen enkele terugbetaling van de retributie, vermeld in paragraaf 1, is mogelijk.
```

### temporary-work-act-1987-recopy-2026-12 p-1aeb5583bec4e4a40371c13e (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### temporary-work-act-1987-recopy-2026-12 p-5375cf025f5b74b0a17111d1 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### temporary-work-act-1987-recopy-2026-12 p-3a607250f2490c6e0d10905e (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### pc124-agency-work-binding-2015-10-26 p-f22077f6985fe543f1326528 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 11, § 2 van dezelfde collectieve arbeidsovereenkomst voorziet dat de duur van de tewerkstelling van de uitzendkracht in de bouwsector in hetzelfde bouwbedrijf geen 6 maanden mag overschrijden.
```

### pc124-agency-work-binding-2015-10-26 p-8948372cbdd1714f4734e43e (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 12. Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993 kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn.
Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-108-temporary-work-coordinated p-a18cd34f3949bfd235a7ad80 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 1
```

### nar-cao-108-temporary-work-coordinated p-6bb8afec6307f1b31b379a9b (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende
gevallen:
- vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd;
- tijdelijke vermeerdering van werk;
- uitvoering van een uitzonderlijk werk;
- staking of lock-out bij de gebruiker, bedoeld door de bepalingen van de hoofdstukken II en III van de
wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen
van werknemers ten behoeve van gebruikers.
```

### nar-cao-108-temporary-work-coordinated p-054acb0e74e41511bdc10c13 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Deze overeenkomst regelt de na te leven informatieverstrekking en controle wanneer de activiteit wordt
uitgeoefend in het kader van een overeenkomst voor uitzendarbeid voor de vervanging van een vaste
werknemer, bij tijdelijke vermeerdering van werk, voor de uitvoering van een uitzonderlijk werk of in ge-
val van instroom.
```

### nar-cao-108-temporary-work-coordinated p-9b42a833cb8b312d7942f7e3 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Tijdelijke arbeid in de zin van deze overeenkomst is de activiteit die op grond van een arbeidsovereen-
komst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te be-
antwoorden aan een tijdelijke vermeerdering van werk of te zorgen voor de uitvoering van een uitzonder-
lijk werk.
```

### nar-cao-108-temporary-work-coordinated p-681903adfa6167632bf3be74 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Onder vervanging van een vaste werknemer wordt verstaan:
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is ge-
schorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandig-
heden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd:
- door ontslag met een opzeggingstermijn;
- door ontslag om dringende reden;
3° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan
door ontslag met een opzeggingstermijn of door ontslag om dringende reden.
cao 108/2. 24.07.2018
Afdeling II - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-e777438428110c081d684b6d (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met
een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij
de beëindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-fe61edf3c28bb0671d044d90 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-
eindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-53600d6e6dfbd82210da08f9 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 5
```

### nar-cao-108-temporary-work-coordinated p-bad5a13b0c4fa487853a39fe (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-
rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-
ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar.
```

### nar-cao-108-temporary-work-coordinated p-9ce80c73366a236fcae2029c (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-
derneming ressorteert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair co-
mité niet werkt, moet de werkgever vooraf de instemming vragen van de representatieve werknemersor-
ganisaties die vertegenwoordigd zijn in de Nationale Arbeidsraad.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-
lijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-
nen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-
loop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op de aanvraag, verwittigt de werkgever binnen een termijn van drie
werkdagen de in artikel 4, § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/4. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 6
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-108-temporary-work-coordinated p-250f2dee20ae3823a1c11069 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 11
Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124
voor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen
wat de duur en de procedure van die tijdelijke arbeid betreft.
```

### nar-cao-108-temporary-work-coordinated p-3f42e6502d22a659f9a8bdda (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden
gesloten.
```

### nar-cao-108-temporary-work-coordinated p-b0b869de6fdacfd6e283e798 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht
in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden.
cao 108/9. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-32372adc565cf99577b97e49 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
§ 3. In afwijking van artikel 10, § 1, dat van toepassing is op ondernemingen met een vakbondsafvaardiging,
is de gebruiker die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf vrijgesteld van de
verplichting om de ambtenaar bedoeld in artikel 4, § 2 van de voorafgaande instemming van de
vakbondsafvaardiging op de hoogte te brengen, indien het uitzendbureau actief in het bouwbedrijf aan
de RSZ werd medegedeeld als onderaannemer, overeenkomstig de bepalingen van artikel 30 bis, §§ 7 tot
9 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de
maatschappelijke zekerheid der arbeiders.
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### temporary-work-act-1987-recopy-2026-12 p-ca8de52067cd476553ffed1e (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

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

### temporary-work-act-1987-recopy-2026-12 p-5de8614079e51e679288c0b0 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 22.De Koning kan, op voorstel van het paritair comité waaronder de gebruikende ondernemingen ressorteren of van de Nationale Arbeidsraad indien geen paritair comité werd opgericht, indien het paritair comité niet werkt of indien het gaat om verschillende bedrijfstakken, bepalen dat de prestaties van de door een gebruiker tewerkgestelde uitzendkrachten vergeleken met de prestaties van het vast personeel van die gebruiker, niet hoger mogen liggen dan een bepaald aantal, uitgedrukt in absolute cijfers, in een percentage of een combinatie van die twee formules.
```

### temporary-work-act-1987-recopy-2026-12 p-5ec1a1609dfd6d21edcfb5c3 (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 23.[1 Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen.]1
----------
(1)<W 2018-03-26/01, art. 5, 028; Inwerkingtreding : 09-04-2018>
```

### temporary-work-act-1987-recopy-2026-12 p-71af273be8985f2f39b9e53a (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 24. De Koning kan, na advies van het Paritair Comité voor de uitzendarbeid of van de Nationale Arbeidsraad indien het paritair comité niet werkt, het maximum bepalen van het tarief van de commissielonen of van enige andere vergoeding die het uitzendbureau van de gebruiker mag vorderen.
In geen geval mag van de uitzendkracht direct of indirect een financiële bijdrage worden gevorderd.
Afdeling 5. - Bijzondere modaliteiten van de arbeidswetgeving.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### nar-cao-108-temporary-work-coordinated p-9d414fa2ec0ba5d065f66d2d (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 40
De ondertekenende organisaties verbinden er zich toe het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid om de twee jaar te evalueren.
3
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
4
Opgeheven door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
5
Tekst van § 3 is § 2 geworden door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
cao 108/19. 24.07.2018
[Deze evaluatie gebeurt op basis van onder meer de trimestriële schriftelijke rapportering van de RSZ-gegevens
aan de Nationale Arbeidsraad.]6
HOOFDSTUK VII - ARBEIDSOVEREENKOMST VOOR ONBEPAALDE TIJD
```

### nar-cao-108-temporary-work-coordinated p-a533d12b2cc87b0e69fa385a (cited by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 41
De arbeidsovereenkomst tussen het uitzendbureau en de uitzendkracht is beëindigd en die werknemer en de ge-
bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :
- indien de gebruiker in strijd met de bepalingen van de artikelen 4 en 8 een uitzendkracht tewerkstelt of blijft
tewerkstellen om een werknemer wiens arbeidsovereenkomst werd beëindigd te vervangen;
- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of
blijft tewerkstellen bij tijdelijke vermeerdering van werk;
- indien de gebruiker een uitzendkracht blijft tewerkstellen nadat het uitzendbureau kennis heeft gegeven van zijn
beslissing die werknemer, met toepassing van artikel 19, terug te trekken bij staking of lock-out;
- indien de gebruiker in strijd met de artikelen 26 en 27 een uitzendkracht tewerkstelt of blijft tewerkstellen in
het kader van het motief instroom;
- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-
lijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers een
uitzendkracht die hem ter beschikking is gesteld door een uitzendbureau tewerkstelt zonder dat er een arbeids-
overeenkomst is gesloten en/of met het oog op het verrichten van een andere dan de bij artikel 1 van de ge-
noemde wet en deze collectieve arbeidsovereenkomst bedoelde of toegelaten tijdelijke arbeid;
- indien de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van artikel 23 van de wet van 24
juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten
behoeve van gebruikers.
HOOFDSTUK VIII - OPHEFFINGSBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-79067585ff06d18e2dad1ae9 (context by lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d)

```text
Artikel 42
```

### foreign-workers-act-1999-recopy-2026-12 p-b73cf61f936f7c85e56da364 (cited by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3, lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 3. Deze wet is van toepassing op de buitenlandse werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld :
1° met buitenlandse werknemers : de buitenlandse onderdanen die anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers : de personen die de onder 1° genoemde personen tewerkstellen.
Voor de toepassing van deze wet worden de schouwspelartiesten vermoed te zijn aangeworven met een arbeidsovereenkomst voor bedienden, tenzij het tegendeel wordt bewezen.
HOOFDSTUK III. - Arbeidsvergunning en arbeidskaart.
```

### foreign-workers-act-1999-recopy-2026-12 p-6046419608ca4a7175ee8239 (cited by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3, lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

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

### foreign-workers-act-1999-recopy-2026-12 p-43e9714899f677a406998571 (context by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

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

### foreign-workers-act-1999-recopy-2026-12 p-60c5f4f0b756908dd8f273fd (context by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
Art. 4/1. [1 De werkgever die een onderdaan van een derde land wenst tewerk te stellen moet :
1° vooraf nagaan of deze beschikt over een geldige verblijfsvergunning of een andere machtiging tot verblijf;
2° ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van de verblijfsvergunning of een andere machtiging tot verblijf beschikbaar houden voor de bevoegde inspectiediensten;
3° aangifte doen van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de wettelijke en reglementaire bepalingen.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 13, 004; Inwerkingtreding : 04-03-2013>
```

### foreign-workers-act-1999-recopy-2026-12 p-e4fd9011c2bfd869e0941e3f (cited by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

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

### foreign-workers-act-1999-recopy-2026-12 p-71ad866bf10517fd958372bf (cited by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :
1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;
2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4.
```

### flemish-foreign-workers-government-decree-2018 p-72f712f823b504f7509df339 (context by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
De opdrachtgever, de aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, op bij hun rechtstreekse aannemer of onderaannemer en gaan na of die gegevens aanwezig zijn. Ze houden de gegevens, vermeld in artikel 79/1, ter beschikking van de sociale inspectiediensten.
Als de gegevens, vermeld in het eerste lid, niet aanwezig zijn na het verzoek om deze aan te brengen, meldt de opdrachtgever, de aannemer of de intermediaire aannemer dat aan de Vlaamse Sociale Inspectie, via het elektronische meldloket dat de Vlaamse Sociale Inspectie daarvoor ter beschikking stelt.
In het tweede lid wordt verstaan onder Vlaamse Sociale Inspectie: de sociaalrechtelijke inspecteurs, vermeld in artikel 2, §1, van het decreet houdende sociaalrechtelijk toezicht van 30 april 2004.
De opdrachtgever, de aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat als vermeld in artikel 31ter, §2, 1° en 2°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
```

### flemish-foreign-workers-government-decree-2018 p-ee3570c683f925fa933305e7 (cited by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
§1. Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:
1° hij wordt toegelaten tot arbeid voor een aaneengesloten periode van maximaal negentig dagen, of voor een periode van maximaal negentig dagen binnen een periode van honderdtachtig dagen, berekend conform artikel 6, tweede en derde lid, van de wet van 15 december 1980 betreffende de toegang tot het grondgebied, het verblijf, de vestiging en de verwijdering van vreemdelingen;
2° hij wordt toegelaten tot arbeid voor een bepaalde duur als grensarbeider;
3° hij wordt toegelaten als au pair op grond van hoofdstuk VI, afdeling 2, van het koninklijk besluit van 9 juni 1999 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers.
In het eerste lid, 2°, wordt verstaan onder grensarbeider: de werknemer die op het grondgebied van het Vlaamse Gewest werkt, maar die zijn verblijfplaats heeft op het grondgebied van een aangrenzend land en daarheen in principe dagelijks of ten minste een keer per week terugkeert.
De bepalingen van hoofdstuk 10 zijn van toepassing op de aanvragen van toelating tot arbeid als vermeld in het eerste lid.
```

### flemish-foreign-workers-government-decree-2018 p-91d486a8f2424b81759715ab (cited by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
§2. De geldigheidsduur van de arbeidsvergunning en de arbeidskaart stemmen overeen met de geldigheidsduur van de toelating tot arbeid.
De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is.
```

### flemish-foreign-workers-government-decree-2018 p-f0677303d073b8693cb1a5ef (cited by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
§3. In toepassing van de eerste paragraaf, 1°, kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers.
Het personeelslid van de bevoegde overheid dat conform paragraaf 4 is aangewezen wint, bij de beoordeling van de aanvraag vermeld in het eerste lid, het advies in van het bevoegde paritaire comité.
```

### flemish-foreign-workers-government-decree-2018 p-9f25dc26c8931c50cd3bbd39 (context by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
§4. Het hoofd van het Departement Werk, Economie, Wetenschap, Innovatie en Sociale Economie van het Vlaams Ministerie van Werk, Economie, Wetenschap, Innovatie, Land-bouw en Sociale Economie, vermeld in artikel 29/1, eerste lid van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse ad-ministratie wijst bij de bevoegde overheid de personeelsleden aan die op basis van de wet van 30 april 1999 en conform dit besluit bevoegd zijn om te beslissen over al de volgende elementen:
1° de toelatingen tot arbeid;
2° de hernieuwing van de toelatingen tot arbeid;
3° de weigering en intrekking van de toelatingen tot arbeid.
```

### flemish-foreign-workers-government-decree-2018 p-96e6aad92c96d0198f0095d5 (context by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
De toelating tot arbeid voor onbepaalde duur geldt voor alle beroepen die in loondienst worden uitgeoefend.
Als de onderdaan van een derde land een toelating tot arbeid verkregen heeft voor onbepaalde duur, is geen arbeidsvergunning vereist voor de werkgever.
```

### flemish-foreign-workers-government-decree-2018 p-fbed6e0233fbbd314169feed (cited by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid.
```

### flemish-foreign-workers-government-decree-2018 p-737c3dedc4ea309cab12ea52 (context by lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3)

```text
De toelating tot arbeid kan aan bijzondere voorwaarden worden verbonden. Die voorwaarden worden in de beslissing tot toekenning van de toelating tot arbeid vermeld.
```

### foreign-workers-act-1999-recopy-2026-12 p-b0ec70c77ebd700de12cfd8d (cited by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
Art. 9. De buitenlandse werknemer die wettig in België verblijft en wiens arbeidskaart wordt geweigerd of ingetrokken, alsmede de werkgever wiens arbeidsvergunning wordt geweigerd of ingetrokken, kunnen in beroep gaan bij de bevoegde overheid.
Art. 9_VLAAMS_GEWEST. [1 Tegen een beslissing tot weigering of intrekking van de toelating tot arbeid kunnen, op straffe van onontvankelijkheid, de volgende personen beroep aantekenen bij de bevoegde overheid:
1° de buitenlandse werknemer of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van onbepaalde duur;
2° de werkgever of diens mandataris als de beslissing tot weigering of intrekking betrekking heeft op een toelating tot arbeid van bepaalde duur.]1
----------
(1)<DVR 2023-10-27/17, art. 2, 017; Inwerkingtreding : 10-12-2023>
```

### foreign-workers-act-1999-recopy-2026-12 p-2ac97c80e3da8df41e7829e8 (cited by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
Art. 10. Het beroep wordt ingesteld bij ter post aangetekende brief binnen een maand na kennisgeving van de aangetekende brief waarbij de beslissing tot weigering of intrekking wordt betekend.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
De Koning kan de andere nadere regelen van de beroepsprocedure bepalen.
Art. 10_VLAAMS_GEWEST.
[1 Het beroep wordt ingesteld bij ter post aangetekende brief of via het elektronisch platform binnen een maand na kennisgeving van de aangetekende brief of na kennisgeving via het elektronisch platform waarbij de beslissing tot weigering of intrekking wordt betekend]1.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
De [1 Vlaamse Regering]1 kan de andere nadere regelen van de beroepsprocedure bepalen.
[1 In het eerste lid wordt verstaan onder elektronisch platform: het elektronisch platform, vermeld in artikel 40 van het samenwerkingsakkoord van 2 februari 2018 tussen de Federale Staat, het Waalse Gewest, het Vlaamse Gewest, het Brusselse Hoofdstedelijke Gewest en de Duitstalige Gemeenschap over de coördinatie van het beleid voor de toekenning van arbeidsvergunningen en voor de toekenning van de verblijfsvergunning, alsook de normen betreffende de tewerkstelling en het verblijf van buitenlandse werknemers en de samenwerkingsakkoorden in uitvoering van voormeld artikel 40.]1
----------
(1)<DVR 2023-10-27/17, art. 3, 017; Inwerkingtreding : 10-12-2023>
Art. 10_DUITSTALIGE_GEMEENSCHAP.
Het beroep wordt ingesteld [2 per aangetekend schrijven of tegen afgifte van een gedagtekend ontvangstbewijs binnen een maand te rekenen vanaf de kennisgeving van het aangetekend schrijven]2 waarbij de beslissing tot weigering of intrekking wordt betekend.
Het moet gemotiveerd zijn en opgesteld in één van de drie landstalen.
De voorschriften uit de voorgaande leden zijn voorzien op straffe van nietigheid.
[1 De Regering]1 kan de andere nadere regelen van de beroepsprocedure bepalen.
----------
(1)<DDG 2016-04-25/10, art. 40, 006; Inwerkingtreding : 01-01-2016>
(2)<DDG 2023-03-27/17, art. 98, 015; Inwerkingtreding : 01-07-2023>
```

### foreign-workers-act-1999-recopy-2026-12 p-0edc0b7bbdbb39abde47daa2 (context by lk-c9d1660e-b82c-4df5-8607-a93484c6fab9)

```text
HOOFDSTUK VI. - Toezicht.
```

### labour-act-2026-05-18 p-ba1bc6233da001780d4fc2d0 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 25. Deze afdeling treedt in werking op 1 juni 2026.
Afdeling 6. - Uitzendarbeid
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (cited by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### foreign-workers-act-1999-recopy-2026-12 p-bbf3ecfa50fbea22b71ef998 (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
HOOFDSTUK II. - Definities en toepassingsgebied.
```

### foreign-workers-act-1999-recopy-2026-12 p-1764289d15457280d71c2d61 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Art. 2.Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° de minister : de minister van Tewerkstelling en Arbeid;
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van artikel 17, § 1, van het Verdrag tot oprichting van Europese Gemeenschap, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
Art. 2_DUITSTALIGE_GEMEENSCHAP.
Voor de toepassing van deze wet, dient te worden verstaan onder :
1° buitenlandse onderdanen en werknemers : de onderdanen en werknemers die niet de Belgische nationaliteit bezitten;
2° [2 ...]2
3° de bevoegde overheid : de overheid bevoegd krachtens artikel 6, § 1, IX, 3°, van de bijzondere wet van 8 augustus 1980 tot hervorming van de instellingen.
[1 4° onderdaan van een derde land : eenieder die geen burger van de Unie is in de zin van [2 artikel 20, lid 1, van het Verdrag betreffende de werking van de Europese Unie]2, en die geen persoon is die onder het Gemeenschapsrecht inzake vrij verkeer valt, als bepaald in artikel 2, punt 5, van de Schengengrenscode.]1
----------
(1)<W 2013-02-11/13, art. 12, 004; Inwerkingtreding : 04-03-2013>
(2)<DDG 2016-04-25/10, art. 42,1°,2°, 006; Inwerkingtreding : 01-01-2016>
```

### foreign-workers-act-1999-recopy-2026-12 p-be80bf939ec0633bff4ee6ac (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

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

### foreign-workers-act-1999-recopy-2026-12 p-3a08cf6df33510f06aa11d66 (cited by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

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

### foreign-workers-act-1999-recopy-2026-12 p-2fddd9f5fc0dcdf94d5123ef (context by lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepaling.
```

### foreign-workers-act-1999-recopy-2026-12 p-aa6658824a85dd3ab06c5467 (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313; excerpt; retrieve the complete passage with source.passages)

```text
[... 1575 characters before]
 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2° de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1° [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorieën van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
```

### foreign-workers-act-1999-recopy-2026-12 p-ba817bd23ce901aabde72907 (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse [4 aannemer of]4 onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte [4 op de wijze die de Vlaamse Regering bepaalt]4.
[4 De opdrachtgever, de aannemer en de intermediaire aannemer]4 die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden.]4
§ 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
§ 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend privédoeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, § 1, en artikel 12/2 van deze wet, en in artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-4013ee0ce472ff1674aa093f (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 12/5_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van één maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 § 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van één maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van één maand tot drie jaar.
§ 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
§ 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
§ 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999-recopy-2026-12 p-641e02ebc1b9fee0abafb6a3 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 § 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, § 1, en artikel 12/2 van deze wet en artikel 22, 1°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1° de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België;
2° de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, laten de aannemer en de intermediaire aannemer de volgende categorieën van gegevens aanbrengen door de rechtstreekse onderaannemer:
1° de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2° de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3°, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8°, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2°, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1° en 2°, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in België. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, § 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de beëindiging van de aanstelling van de onderaannemer.]3
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-chain-liability-page p-78fbcd76e7e7ca52d4a9e20e (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Controleer of het niet om duidelijk vervalste documenten gaat en kijk de geldigheidsdatum na
U hoeft de authenticiteit van de documenten niet te beoordelen. Wel maakt u de inschatting of het om echte documenten gaat (en geen duidelijke vervalsingen) en kijkt u de geldigheidsdatum na. Overduidelijke vervalsingen of ongeldige documenten worden gelijkgesteld met het ontbreken van die documenten.
Stap 6
```

### flemish-chain-liability-page p-f96f22644bdd902bb6d1be4d (cited by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Bewaar de documenten tot vijf jaar na samenwerking
U houdt de documenten bij voor inzage door de inspectiediensten, en dit tot vijf jaar na de samenwerking.
Stap 7
```

### flemish-chain-liability-page p-8048b88b1fe9b1be568ec636 (context by lk-fe943985-511c-4fdb-a958-933ecbef7313)

```text
Meld ontbrekende, duidelijk vervalste of ongeldige documenten
Ontbreken bepaalde documenten of gaat het om duidelijk vervalste of ongeldige documenten? Neem dan contact op met uw (onder)aannemer om de correcte documenten te bezorgen.
Reageert uw (onder)aannemer niet op uw vraag? Meld dit dan bij de Vlaamse Sociale Inspectie via het meldloket. Enkel zo hebt u voldaan aan de zorgvuldigheidsplicht en kunt u niet langer aansprakelijk worden gesteld.
Voldoen aan de zorgvuldigheidsplicht is niet verplicht, maar wordt sterk aangeraden. Wanneer u erop vertrouwt dat uw (onder)aannemer geen inbreuken zal plegen, kunt u ervoor kiezen om niets op te vragen. U bent dan wel aansprakelijk als uw rechtstreekse (onder)aannemer wordt betrapt op het tewerkstellen van illegaal verblijvende derdelanders. In dat geval riskeert u een strafrechtelijke vervolging of een administratieve geldboete.
Voldoen aan de zorgvuldigheidsplicht heeft als voordeel dat u uw aansprakelijkheid vermijdt, de eerlijke concurrentie wordt bevorderd en u uw steentje bijdraagt in de strijd tegen illegale tewerkstelling.
```

