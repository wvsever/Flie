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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at ece1a45cfb05ddfad18983ed65ba68648082f259"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at ece1a45cfb05ddfad18983ed65ba68648082f259"
 }
]
```

## lk-6151b72a-c291-41ba-99b0-febad2804ce7

- inputSha256: `c57c37235d0097f10895795a8799c87ae02b2524384af9e7026ad3bdf1058542`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (context), flemish-single-desk-premiums-decree-2022-02-04/p-6ce5dd2390983c235d4ca200 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-1a60af34109104b553abeeed (context), flemish-energy-decree-2010/p-5f2f75c60ef4b257fa83f0a1 (context), flemish-energy-decree-2010/p-00af2ccf78e3347a516ed916 (cited), flemish-energy-decree-2010/p-1a0a3b769c70f93de90eae32 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (context), flemish-energy-decree-2010/p-c1bd7ff91e1e6804818b7f0f (cited), flemish-energy-decree-2010/p-2a1acc49ff737f3dd350cc60 (cited), flemish-energy-decree-2010/p-e330c2f301946885529868c7 (context), flemish-energy-decree-2010/p-8b96a4e8fc53106f21a3956f (cited), flemish-energy-decree-2010/p-628195a9b5698b859f4e8212 (context), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6151b72a-c291-41ba-99b0-febad2804ce7","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 22 (Energy Decision art. 6.4.1/5/2, § 1): premium of at most 20,000 euro and 40% of the eligible costs for energy-efficient indoor lighting by a contractor in non-residential buildings at least 15 years old","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-00af2ccf78e3347a516ed916","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e6","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e7","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag."},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-2a1acc49ff737f3dd350cc60","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-8b96a4e8fc53106f21a3956f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-c1bd7ff91e1e6804818b7f0f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-c1bd7ff91e1e6804818b7f0f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe."}],"actor":{"text":"Investors in buildings other than dwellings, housing units or residential buildings in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"May receive from the electricity distribution system operator a premium for the energy-efficient adaptation of indoor lighting carried out by a contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building is connected to the electricity distribution grid and at least 15 years old on the application date. Its age is checked against the date of connection to that grid or the most recent data of the FPS Finance; in a dispute the older of the two dates counts.","evidenceIds":["e3","e13"]},{"text":"The minister sets the amount of the premium from the technical performance and the installed power.","evidenceIds":["e4"]},{"text":"The premium is paid only for invoices dated in the 24 months before the application was filed.","evidenceIds":["e10"]},{"text":"The premium can be applied for only after the final invoice for the works has been drawn up (art. 6.4.1/6, § 5, of the Energy Decision, version of 1 July 2025 to 31 December 2026).","evidenceIds":["e12"]},{"text":"Invoices, or parts of invoices, already used to calculate a premium of the same subsection of the Energy Decision, or an allowance of book 5, part 5, title 3, chapter 1 of the Decision Flemish Housing Code 2021 as in force before 1 July 2025, on an application filed before 1 July 2025 do not count for a similar premium (art. 6.4.1/6, § 7, of the Energy Decision, version of 1 July 2025 to 31 December 2026).","evidenceIds":["e14"]},{"text":"Buildings in the Flemish Region connected to a closed distribution grid that is linked to the operator's grid, or to a private distribution grid, can also get the premium under the same substantive conditions (art. 6.4.1/6, § 4, of the Energy Decision, version of 1 July 2025 to 31 December 2026).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"No premium goes to a customer in a target group for which the Flemish Government has definitively approved an energy policy agreement that the customer has not signed or does not respect.","evidenceIds":["e11"]}],"timing":[{"text":"In the archived Energy Decision § 1 still reads this way in the version from 1 January to 31 December 2026. It is repealed from 1 January 2027 (decree of 29 May 2026, art. 17); applications made before that date keep the earlier text (art. 66). An application before 1 January 2027 therefore also needs a final invoice drawn up before it is made.","evidenceIds":["e5","e6","e7","e8","e12"]}],"quantities":[{"text":"At most EUR 20,000, and always at most 40% of the eligible investment costs excluding VAT.","evidenceIds":["e2","e9"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","The ministerial rules on technical requirements and amounts were not read.","Split on 23 December 2026 from lk-6b97a075-4b9c-4480-98af-c3eda83964c4; this record states only the indoor lighting premium (§ 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6b97a075-4b9c-4480-98af-c3eda83964c4","evidenceIds":["e1"],"note":"Atomic successor: the indoor lighting premium (§ 1)."}]}
```

## lk-7617a483-8306-4b02-a0d1-0e82138c4c13

- inputSha256: `0fb99bd3fc7e0e92e67e57a37a73e29d5263fce66336d807be42ed2f9717e970`
- dependencyDigests: `{"lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f": "3d53a16a406bc1fda85e32677b185a2c9595c356df54901255ac2b811b4f2586", "lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae": "0eb35ac49020d6c58cfecb4f80526006270559911e85f6c0ba511eab88b01394"}`
- passages: temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (context), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (cited), temporary-work-act-1987/p-ac1e616cc3feb3af6a925d08 (context), nar-cao-108-temporary-work-coordinated/p-9d414fa2ec0ba5d065f66d2d (context), nar-cao-108-temporary-work-coordinated/p-a533d12b2cc87b0e69fa385a (cited), nar-cao-108-temporary-work-coordinated/p-79067585ff06d18e2dad1ae9 (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7617a483-8306-4b02-a0d1-0e82138c4c13","kind":"exception","title":"Temporary Work Act art. 20: the user and the agency worker are deemed bound by an open-ended employment contract when the user keeps employing the worker after the agency's withdrawal notice, employs the worker in breach of arts. 21 and 23, or gives the agency wrong information on the number of agency workers for one vacancy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten"},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of"},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e13","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"}],"actor":{"text":"Users of agency workers (and the agency worker concerned).","evidenceIds":["e1"]},"action":{"text":"The user and the agency worker are deemed bound by an employment contract of indefinite duration in the cases listed.","evidenceIds":["e1"]},"conditions":[{"text":"Alternative case (art. 20 lists separate cases after \"wanneer\"; any one of 1°, 2° or 3° suffices) — 1°: the user continues to employ an agency worker after the agency has notified its decision to withdraw that worker.","evidenceIds":["e2"]},{"text":"Alternative case (art. 20 lists separate cases after \"wanneer\"; any one of 1°, 2° or 3° suffices) — 2°: the user employs an agency worker in breach of arts. 21 and 23.","evidenceIds":["e3"]},{"text":"Alternative case (art. 20 lists separate cases after \"wanneer\"; any one of 1°, 2° or 3° suffices) — 3°: the user gives the agency wrong information on the number of different agency workers made available under art. 1 § 1bis to fill the same vacancy, so that the maximum allowed under art. 1 § 5bis is exceeded.","evidenceIds":["e4"]},{"text":"Parallel case in another instrument, applying on its own (not an additional requirement of art. 20) — National Labour Council agreement no. 108, art. 41: the agency contract ends and the user and the agency worker are bound by an open-ended contract in listed cases, among them employment in breach of arts. 5, 10 and 11 § 2 for a temporary increase in work, and employment in breach of art. 21 of the Act.","evidenceIds":["e6","e7","e8"]},{"text":"Parallel case in another instrument, applying on its own (not an additional requirement of art. 20) — Construction, PC 124 agreement of 4 December 2014, art. 15: the contract between the construction agency and the agency worker ends and the worker and the user are bound by an open-ended contract in the cases of art. 41 of agreement no. 108 and when the user employs an agency worker in breach of arts. 3, 5, 7, 8, 11 and 12 of the PC 124 agreement; in those cases the user may not use agency work for 12 months.","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Case 3° inserted by the Act of 26 June 2013, art. 5, in force 1 September 2013.","evidenceIds":["e5"]}],"quantities":[{"text":"PC 124: no agency work for the user for 12 months after a case of art. 15.","evidenceIds":["e12"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-e58adcbb4e3ad1f76b2dec2d).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, Joint Committee 322 agreements and case law were not read. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Kind 'exception' follows the comparable deemed-contract record lk-0d20bd67-a5a6-449a-b193-8618cb802d34; the schema has no consequence kind.","Case 2° refers to art. 23, which since 9 April 2018 concerns the content of collective agreements (lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f); its pre-2018 wording is not archived, so how case 2° applies to art. 23 today is not answered by the saved texts. The 1987 wording of cases 1° and 2° has no amendment note.","The royal decrees making agreements no. 108, 108/2 and 108/3 generally binding are not archived. The legal effects of the deemed contract (wages, social security, notice) are not recorded here.","Split from the compound record lk-c6511ff1-f178-42db-a812-00269de912c9, which joined Temporary Work Act arts. 20, 21 and 23.","The entry into force of 30 August 1987 comes from the archived Justel title block of the Act (e13). Cases 1° to 3° are alternatives; the agreement no. 108 and PC 124 cases are parallel triggers in other instruments.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"1987-08-30","evidenceIds":["e13"],"note":"General entry into force of the Act of 24 July 1987 according to the archived Justel title block ('Inwerkingtreding : 30 augustus 1987'); applies to cases 1° and 2°, which carry no amendment note. No article-specific commencement provision was found in the archived text. Case 3° applies from 1 September 2013 (timing, e5)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c6511ff1-f178-42db-a812-00269de912c9","evidenceIds":["e1"],"note":"Atomic successor: the art. 20 deemed open-ended contract between user and agency worker, which the original recorded as a condition."},{"type":"DEPENDS_ON","target":"lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae","evidenceIds":["e3"],"note":"Case 2° applies when the user employs an agency worker 'in strijd met de bepalingen van de artikelen 21 en 23'; art. 21 is the target."},{"type":"DEPENDS_ON","target":"lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f","evidenceIds":["e3"],"note":"Case 2° applies when the user employs an agency worker 'in strijd met de bepalingen van de artikelen 21 en 23'; art. 23 is the target."}]}
```

## lk-85725166-d918-4cf5-b130-1879661daa97

- inputSha256: `c1135bf29e1b513e94462e2b3cafcf108c8d96093808987295f944c186845796`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (context), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (context), flemish-foreign-workers-government-decree-2018/p-96e6aad92c96d0198f0095d5 (cited), flemish-foreign-workers-government-decree-2018/p-fbed6e0233fbbd314169feed (cited), flemish-foreign-workers-government-decree-2018/p-737c3dedc4ea309cab12ea52 (context), flemish-foreign-workers-government-decree-2018/p-646a3be8246e447e1298a380 (cited), flemish-foreign-workers-government-decree-2018/p-10cd0a5f2d7de0cc3103f070 (context), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85725166-d918-4cf5-b130-1879661daa97","kind":"obligation","title":"Foreign Workers Act art. 4 (Flemish variant): an employer who wants to employ a foreign worker needs a prior work permit and may use the worker only within its limits","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever die een buitenlandse werknemer wenst tewerk te stellen moet vooraf een arbeidsvergunning hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De werkgever mag de diensten van deze werknemer enkel gebruiken binnen de perken van deze vergunning."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De arbeidsvergunning wordt niet toegekend wanneer de buitenlandse onderdaan België is binnengekomen om er te worden tewerkgesteld vooraleer de werkgever de arbeidsvergunning heeft bekomen."},{"id":"e4","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het voorgaande lid."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"De Koning kan, in de gevallen door Hem bepaald, afwijken van het eerste lid."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"De werkgevers van de buitenlandse werknemers bedoeld in het voorgaande lid worden vrijgesteld van de verplichting een arbeidsvergunning te verkrijgen."},{"id":"e7","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"(1)<DVR 2024-03-22/15, art. 3, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e9","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-fbed6e0233fbbd314169feed","versionId":"1359061","versionStart":"2019-01-01","quote":"De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid."},{"id":"e11","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-96e6aad92c96d0198f0095d5","versionId":"1359060","versionStart":"2019-01-01","quote":"Als de onderdaan van een derde land een toelating tot arbeid verkregen heeft voor onbepaalde duur, is geen arbeidsvergunning vereist voor de werkgever."},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-646a3be8246e447e1298a380","versionId":"1359058","versionStart":"2019-01-01","quote":"zitten de arbeidsvergunning en de arbeidskaart vervat in de gecombineerde vergunning of in een andere verblijfstitel met het oog op werk voor een periode van meer dan negentig dagen, als de onderdaan van het derde land zijn hoofdverblijfplaats vestigt op het Belgische grondgebied."},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"(NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018)"}],"actor":{"text":"An employer who wants to employ a foreign worker in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Obtains a work permit beforehand from the staff designated by the competent authority, and uses the worker only within the limits of that permit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The permit is not granted if the foreign national entered Belgium to work before the employer obtained it. Implementing rules can derogate from this.","evidenceIds":["e3","e4"]},{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e8","e9"]},{"text":"For work of more than ninety days by a third-country national who takes up main residence in Belgium, the work permit and the work card are contained in the combined permit or in another residence title for work (art. 3 of the decree of 7 December 2018).","evidenceIds":["e12"]}],"exceptions":[{"text":"Implementing rules can derogate, in the cases they set, from the duty to have a prior work permit (art. 4, § 1, third paragraph).","evidenceIds":["e5"]},{"text":"According to art. 7, employers of workers in the categories exempted from the work card are exempt from the work permit. Art. 7 is not among the articles that the repeal note keeps for au pairs, so whether it still applies in Flanders is UNKNOWN.","evidenceIds":["e6","e13"]},{"text":"A person authorised to work by operation of law under art. 16 of the decree of 7 December 2018 does not have to apply for an authorisation to work (art. 6 of that decree).","evidenceIds":["e10"]},{"text":"The employer needs no work permit for a third-country national who has an authorisation to work of indefinite duration (art. 5, second paragraph, of the decree of 7 December 2018).","evidenceIds":["e11"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e7"]},{"text":"Justel notes a repeal of the Act from 24 December 2018 except for au pairs, while it still prints the Flemish variant quoted here; how the two relate is UNKNOWN.","evidenceIds":["e7","e13"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","The permit and card cases of the decree of 7 December 2018 concern third-country nationals. The Act calls every worker without Belgian nationality a foreign worker (art. 2, 1°), but a third-country national is only someone who is neither a Union citizen nor covered by the Union rules on free movement (art. 2, 4°; passage p-1764289d15457280d71c2d61). This record does not say whether and how Union citizens and others with free movement are exempt; the definitions are in lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb.","The combined procedure for longer employment, and the authorisation to work ('toelating tot arbeid') it uses, are not recorded here.","The title block of the archived consolidation notes that the Act of 9 May 2018, art. 11, repealed this Act from 24 December 2018, except for au pairs. The same consolidation still prints the Flemish variant of art. 4, with an amendment in force from 1 October 2025. The repealing Act was not read, so the effect of the federal repeal on the Flemish variant is UNKNOWN.","The worker's own duty to have a work card, and the joint and provisional work permits (art. 4, §§ 3 and 4), are recorded in lk-bee6f095-281a-404c-abcb-fe60eac26c79.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the employer's prior work permit.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the employer's prior work permit."}]}
```

## lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37

- inputSha256: `91ed23e798e1712f8dc0cc8dbdb6abb8d0379640e7aef4b33e77c6264b2e63c9`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37","kind":"financial","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 5 in its 2022 wording): application only after the final invoice, invoices of the last 24 months, at least 1000 euro excluding VAT per category, neither one premium nor the sum of the premiums paid above the invoice amount excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21"}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e1"]},"action":{"text":"Applies for the premiums of arts. 6.4.1/1 to 6.4.1/5/2, § 1 only after the final invoice for the works has been drawn up.","evidenceIds":["e1"]},"timing":[{"text":"Premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 are paid only for invoices dated in the 24 months before the application date.","evidenceIds":["e2"]},{"text":"A ventilation system under art. 6.4.1/1/3, first paragraph, can be notified only for invoices dated in the 24 months before the date of the notification.","evidenceIds":["e5"]},{"text":"This wording applies from 1 July 2022: art. 23 of the decree, which replaces art. 6.4.1/6, is not among the articles that art. 50 excepts from that date.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Neither one premium nor the sum of the premiums paid under arts. 6.4.1/1, 6.4.1/1/1 to 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 and 6.4.1/9 can be higher than the total invoice amount excluding VAT for the eligible investment costs.","evidenceIds":["e3"]},{"text":"The eligible investment is at least EUR 1,000 excluding VAT per category of works of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1.","evidenceIds":["e4"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the wording of art. 6.4.1/6 of the Energy Decision as replaced in 2022, not necessarily the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","The archived Energy Decision has the same rules in § 5 in its version from 1 July 2025 to 31 December 2026 (passage p-2a1acc49ff737f3dd350cc60) and in its version from 1 January 2027 (p-340f1787b5a6bce02506ad24), where the rule on the final invoice covers arts. 6.4.1/1 to 6.4.1/5/1. Both versions add § 5/1, which lets the premium of art. 6.4.1/1/6 be requested on an invoice for material the investor bought and placed. They also add § 7: invoices, or parts of them, already used for a premium of the same subsection or a housing code allowance on an application filed before 1 July 2025 do not count for a similar premium (passages p-8b96a4e8fc53106f21a3956f and p-db54228601a030646c1d5822). Those two rules are not recorded here.","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the rules on invoices and amounts.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the rules on invoices and amounts."}]}
```

## lk-bee6f095-281a-404c-abcb-fe60eac26c79

- inputSha256: `cec0df8b7363deb92ed7c483af9863d34db2bc669bcd13e97088c161f9ff706d`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999-recopy-2026-12/p-60c5f4f0b756908dd8f273fd (context), foreign-workers-act-1999-recopy-2026-12/p-e4fd9011c2bfd869e0941e3f (cited), foreign-workers-act-1999-recopy-2026-12/p-71ad866bf10517fd958372bf (cited), foreign-workers-act-1999-recopy-2026-12/p-dec522fca0e66c93a5707fad (cited), flemish-foreign-workers-government-decree-2018/p-91d486a8f2424b81759715ab (cited), flemish-foreign-workers-government-decree-2018/p-f0677303d073b8693cb1a5ef (cited), flemish-foreign-workers-government-decree-2018/p-9f25dc26c8931c50cd3bbd39 (context), foreign-workers-act-1999-recopy-2026-12/p-4594972da054853359396096 (context), flemish-foreign-workers-government-decree-2018/p-72f712f823b504f7509df339 (context), flemish-foreign-workers-government-decree-2018/p-ee3570c683f925fa933305e7 (cited), foreign-workers-act-1999-recopy-2026-12/p-be80bf939ec0633bff4ee6ac (context), foreign-workers-act-1999-recopy-2026-12/p-3a08cf6df33510f06aa11d66 (cited), foreign-workers-act-1999-recopy-2026-12/p-2fddd9f5fc0dcdf94d5123ef (context), flemish-foreign-workers-government-decree-2018/p-eb471b099b31d1099b1dc27a (context), flemish-foreign-workers-government-decree-2018/p-6b3554452f87b1d10e6c4af1 (cited), flemish-foreign-workers-government-decree-2018/p-0d6a1fc1c0f9fb65ea2150b6 (context), flemish-foreign-workers-government-decree-2018/p-10cd0a5f2d7de0cc3103f070 (context), flemish-foreign-workers-government-decree-2018/p-646a3be8246e447e1298a380 (cited), flemish-foreign-workers-government-decree-2018/p-96e6aad92c96d0198f0095d5 (context), flemish-foreign-workers-government-decree-2018/p-fbed6e0233fbbd314169feed (cited), flemish-foreign-workers-government-decree-2018/p-737c3dedc4ea309cab12ea52 (context), foreign-workers-act-1999-recopy-2026-12/p-b73cf61f936f7c85e56da364 (context), foreign-workers-act-1999-recopy-2026-12/p-6046419608ca4a7175ee8239 (cited), foreign-workers-act-1999-recopy-2026-12/p-43e9714899f677a406998571 (context), flemish-foreign-workers-government-decree-2018/p-ce90b67ab5c108acbd724089 (context), flemish-foreign-workers-government-decree-2018/p-d66ec4e2bf1ca56eb9c04510 (cited), flemish-foreign-workers-government-decree-2018/p-73c58d9ca0e957402def161f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bee6f095-281a-404c-abcb-fe60eac26c79","kind":"obligation","title":"Foreign Workers Act art. 5 (Flemish variant): a foreign worker needs a prior work card and may work only within its limits; art. 6 lifts this with a joint or provisional work permit, but whether arts. 6 and 7 still apply in Flanders is UNKNOWN","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Om arbeid te verrichten, moet de buitenlandse werknemer vooraf een arbeidskaart hebben verkregen van [1 de personeelsleden die de bevoegde overheid daartoe aanwijst]1."},{"id":"e2","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"Hij mag deze arbeid enkel verrichten binnen de perken van deze arbeidskaart."},{"id":"e3","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-71ad866bf10517fd958372bf","quote":"Art. 6. De in artikel 5 bedoelde arbeidskaart is niet vereist wanneer de werkgever één der volgende documenten heeft bekomen :\n1° een gemeenschappelijke arbeidsvergunning zoals bepaald in artikel 4, § 3;\n2° een voorlopige arbeidsvergunning zoals bepaald in artikel 4, § 4."},{"id":"e4","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-f0677303d073b8693cb1a5ef","versionId":"1532207","versionStart":"2025-10-01","quote":"kan voor aanvragen op basis van artikel 18 een gemeenschappelijke arbeidsvergunning uitgereikt worden voor een contingent van minstens vijftien werknemers."},{"id":"e5","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-dec522fca0e66c93a5707fad","quote":"Art. 7. De Koning kan, bij een in Ministerraad overlegd besluit de categorieën van buitenlandse werknemers die Hij bepaalt, vrijstellen van de verplichting een arbeidskaart te verkrijgen."},{"id":"e6","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-e4fd9011c2bfd869e0941e3f","quote":"(1)<DVR 2024-03-22/15, art. 4, 022; Inwerkingtreding : 01-10-2025>"},{"id":"e7","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-ee3570c683f925fa933305e7","versionId":"1532207","versionStart":"2025-10-01","quote":"Een arbeidsvergunning en een arbeidskaart worden uitgereikt voor de tewerkstelling van de onderdaan van een derde land die aan een van de volgende voorwaarden voldoet:"},{"id":"e8","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-91d486a8f2424b81759715ab","versionId":"1532207","versionStart":"2025-10-01","quote":"De arbeidsvergunning en de arbeidskaart verliezen hun geldigheid als de toelating tot arbeid niet langer geldig is, of ingetrokken is."},{"id":"e9","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-3a08cf6df33510f06aa11d66","quote":"(NOTA : opgeheven behalve wat de jonge au pairs betreft, voor wie het artikel 4, § 1 en § 2, alsook de artikelen 5, 8, 9, 10, 11 en 13 van toepassing blijven, bij W 2018-05-09/09, art. 11, 012; Inwerkingtreding : 24-12-2018)"},{"id":"e10","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"In toepassing van het tweede lid, 3° levert de bevoegde overheid een voorlopige arbeidsvergunning af aan de werkgever."},{"id":"e11","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-646a3be8246e447e1298a380","versionId":"1359058","versionStart":"2019-01-01","quote":"zitten de arbeidsvergunning en de arbeidskaart vervat in de gecombineerde vergunning of in een andere verblijfstitel met het oog op werk voor een periode van meer dan negentig dagen, als de onderdaan van het derde land zijn hoofdverblijfplaats vestigt op het Belgische grondgebied."},{"id":"e12","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-fbed6e0233fbbd314169feed","versionId":"1359061","versionStart":"2019-01-01","quote":"De persoon die conform artikel 16 van rechtswege toegelaten is tot arbeid, is vrijgesteld van aanvraag van toelating tot arbeid."},{"id":"e13","sourceId":"foreign-workers-act-1999-recopy-2026-12","passageId":"p-6046419608ca4a7175ee8239","quote":"Deze gemeenschappelijke arbeidsvergunning mag de drie maanden niet overschrijden."},{"id":"e14","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"die van toepassing blijven tot de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018:"},{"id":"e15","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-6b3554452f87b1d10e6c4af1","versionId":"1359195","versionStart":"2019-01-01","quote":"met uitzondering van hoofdstuk 8 en artikel 82, die in werking treden op de dag van de inwerkingtreding van het uitvoerend samenwerkingsakkoord van 6 december 2018."},{"id":"e16","sourceId":"flemish-foreign-workers-government-decree-2018","passageId":"p-d66ec4e2bf1ca56eb9c04510","versionId":"1359192","versionStart":"2019-09-01","quote":"wordt titel III, die bestaat uit artikel 9 tot en met 11, opgeheven."}],"actor":{"text":"A foreign worker who wants to work in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Obtains a work card beforehand from the staff designated by the competent authority, and works only within the limits of that card.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Flemish Government decree of 7 December 2018, art. 2, says for which third-country nationals a work permit and work card are issued: listed cases of work of at most ninety days, frontier workers and au pairs. Both lose their validity when the authorisation to work is withdrawn or no longer valid.","evidenceIds":["e7","e8"]},{"text":"For work of more than ninety days by a third-country national who takes up main residence in Belgium, the work card is contained in the combined permit or in another residence title for work (art. 3 of the decree of 7 December 2018).","evidenceIds":["e11"]},{"text":"The Act of 9 May 2018, art. 11, repealed the Act from 24 December 2018 except for young au pairs, for whom arts. 4, §§ 1 and 2, 5, 8, 9, 10, 11 and 13 stay applicable (publisher's note). Art. 5 is on that list and has a Flemish variant amended with effect from 1 October 2025. Art. 4, §§ 3 and 4, and arts. 6 and 7, on which the exceptions below rest, are not on it, and the archived consolidation shows no Flemish variant of arts. 6 and 7. How far the federal repeal reaches in Flanders is UNKNOWN from these texts.","evidenceIds":["e6","e9"]}],"exceptions":[{"text":"According to art. 6, no work card is needed where the employer has obtained a joint work permit (art. 4, § 3), which may not exceed three months, or a provisional work permit (art. 4, § 4). Whether art. 6 still applies in Flanders is UNKNOWN (see conditions).","evidenceIds":["e3","e9","e13"]},{"text":"In Flanders a joint work permit can be issued, for applications based on art. 18 of the decree of 7 December 2018, for a group of at least fifteen workers.","evidenceIds":["e4"]},{"text":"According to art. 7, implementing rules can exempt categories of foreign workers from the work card. Whether art. 7 still applies in Flanders is UNKNOWN (see conditions).","evidenceIds":["e5","e9"]},{"text":"A person authorised to work by operation of law under art. 16 of the decree of 7 December 2018 does not have to apply for an authorisation to work (art. 6 of that decree).","evidenceIds":["e12"]}],"timing":[{"text":"The Flemish wording on the designated staff applies from 1 October 2025.","evidenceIds":["e6"]},{"text":"Provisional work permits: art. 85 of the decree of 7 December 2018 let the competent authority issue them to the employer under a transitional rule, for federal provisions that stayed applicable until the implementing cooperation agreement of 6 December 2018 entered into force.","evidenceIds":["e10","e14"]},{"text":"Art. 82 of the decree enters into force on the day the implementing cooperation agreement of 6 December 2018 does (art. 85). The archived Codex dates its version of art. 82 from 1 September 2019. This publisher date indicates that the agreement, and with it the end of the transitional rule for provisional work permits, started that day.","evidenceIds":["e15","e16"]}],"limitations":["Read in the archived Justel consolidation of the Act of 30 April 1999 (text updated to 9 July 2026; Flemish variants where they exist) and in the archived Codex text of the Flemish Government decree of 7 December 2018. The Official Gazette texts were not read. Federal, Walloon and German-speaking variants differ.","The permit and card cases of the decree of 7 December 2018 concern third-country nationals. The Act calls every worker without Belgian nationality a foreign worker (art. 2, 1°), but a third-country national is only someone who is neither a Union citizen nor covered by the Union rules on free movement (art. 2, 4°; passage p-1764289d15457280d71c2d61). This record does not say whether and how Union citizens and others with free movement are exempt; the definitions are in lk-f83b6408-acd2-46d5-8d23-a0a96c390bdb.","The combined procedure for longer employment and the authorisation to work ('toelating tot arbeid') it uses, and the categories of art. 16 of the decree, are not recorded here. The repealing Act of 9 May 2018 was not read.","The commencement text of the implementing cooperation agreement of 6 December 2018 is not archived. The date of 1 September 2019 rests only on the version dates of the publisher (Codex), so whether provisional work permits are still issued in Flanders stays UNKNOWN.","The employer's duty to have a work permit is recorded in lk-85725166-d918-4cf5-b130-1879661daa97.","Split on 24 December 2026 from lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3; this record states only the foreign worker's prior work card.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c92d2df9-666f-4952-84e5-181f4fa8ddb3","evidenceIds":["e1"],"note":"Atomic successor: the foreign worker's prior work card."}]}
```

## lk-c22859ae-a81d-499a-98d7-278a0f046960

- inputSha256: `64b2ebe626329b51ebd335658854a14652ac49991e375067471b9b4da82ac434`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-3c0b92def43f006596ace872 (cited), unemployment-royal-decree-1991/p-091f2ff427eb51c8ffb3598b (cited), unemployment-royal-decree-1991/p-89d8ac88c232e05d48a5d32e (cited), unemployment-royal-decree-1991/p-95b2a045c1ace91ab0ac2159 (context), unemployment-royal-decree-1991/p-e6700de650fb39b7273ac7e5 (cited), unemployment-royal-decree-1991/p-a647ea1a1e91a46448a73b9c (context), unemployment-royal-decree-1991/p-d13d23dfb8956ebdd57e2157 (cited), unemployment-royal-decree-1991/p-cd5f4f8f8fbce15c7439fc8c (context), unemployment-royal-decree-1991/p-0cec444a09157796a2c4b234 (cited), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context), special-act-institutional-reform-1980-08-08/p-e02b7174e90fe374a8ba8bc9 (context), special-act-institutional-reform-1980-08-08/p-10523f7b748b47e05a62ce8e (cited), special-act-institutional-reform-1980-08-08/p-a50af655735d41e6da80f3f0 (context), unemployment-royal-decree-1991/p-b601f9541df3cbfb722e0b31 (cited), unemployment-royal-decree-1991/p-088208e625982219994a010b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c22859ae-a81d-499a-98d7-278a0f046960","kind":"definition","title":"Unemployment royal decree art. 79bis § 3: local employment agency (PWA) work is limited to listed users and activities (households, local authorities, schools and non-profits, horticulture and agriculture); commercial undertakings such as construction companies are not in the list (Walloon Region version quoted; Flemish Region version repealed from 2018)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"ten behoeve van natuurlijke personen"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"hulp voor klein tuinonderhoud;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-e6700de650fb39b7273ac7e5","quote":"De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR)"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-d13d23dfb8956ebdd57e2157","quote":"De aanschafprijs van een PWA-cheque bedraagt 7,00 euro."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-89d8ac88c232e05d48a5d32e","quote":"<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>"},{"id":"e11","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"11° de plaatselijke werkgelegenheidsagentschappen (PWA)."},{"id":"e12","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort."},{"id":"e13","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"},{"id":"e14","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-10523f7b748b47e05a62ce8e","quote":"blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"2° ten behoeve van de lokale overheden, de activiteiten van \" stadswacht \""},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits."},{"id":"e19","sourceId":"unemployment-royal-decree-1991","passageId":"p-e6700de650fb39b7273ac7e5","quote":"Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité."},{"id":"e20","sourceId":"unemployment-royal-decree-1991","passageId":"p-3c0b92def43f006596ace872","quote":"De activiteiten bedoeld in het eerste lid 1, 3° en 4° kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits."},{"id":"e21","sourceId":"unemployment-royal-decree-1991","passageId":"p-0cec444a09157796a2c4b234","quote":"[5 e) kleine onderhouds- en reparatiewerken op de woonplaats van de gebruiker die op grond van hun geringe omvang niet door vaklui worden uitgevoerd;\nf) het toezicht op en de verzorging van huisdieren in afwezigheid van hun eigenaar, als er geen dierenpension in de nabije omgeving is;]5\n2° [5 ...]5"},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-0cec444a09157796a2c4b234","quote":"volgens de modaliteiten en formaliteiten vastgesteld door [5 de Gemeenschapsminister]5.\n[5 ...]5\n§ 4."},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-b601f9541df3cbfb722e0b31","quote":"(5)<BDG 2017-06-08/21, art. 3, 272; Inwerkingtreding : 01-01-2018>"},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-3c0b92def43f006596ace872","quote":"De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR)"},{"id":"e25","sourceId":"unemployment-royal-decree-1991","passageId":"p-3c0b92def43f006596ace872","quote":"Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité."}],"actor":{"text":"Users of local employment agency (PWA) workers and the agencies.","evidenceIds":["e1"]},"action":{"text":"PWA activities are limited to: help for natural persons (supervising the sick or children, administrative formalities, small garden maintenance, and household help only for legacy cases); city-watch and unmet-needs activities for local authorities; volunteer-type activities for schools, non-profits and non-commercial associations; in horticulture, the activities within the Joint Committee for horticulture, except mushroom growing and the planting and upkeep of parks and gardens; and in agriculture, seasonal activities at planting and harvest peaks and other temporary activities. This is the list of the Walloon Region version, which adds a pilot-project category (6°), and of the federal base text, where items 1° to 5° read the same; the condition on the regular labour circuits differs between the two. The version for the German-speaking Community has another list: it adds small maintenance and repair work at the user's home that professionals do not carry out because of its small size, and the care of pets in their owner's absence, and it no longer has the city-watch item (2°).","evidenceIds":["e1","e2","e3","e4","e17","e16","e15","e20","e21"]},"conditions":[{"text":"Walloon Region: the activities of items 3° (unmet needs, for local authorities), 4° (schools, non-profits and non-commercial associations) and 6° (pilot project) may be performed only where the agency has not found them in the regular labour circuits in the municipality. The activities of items 1° (natural persons), 2° (city watch) and 5° (horticulture and agriculture) are not subject to this condition.","evidenceIds":["e18"]},{"text":"Federal base text: the same condition covers items 1 (natural persons), 3° and 4°. Items 2° and 5° are not subject to it.","evidenceIds":["e20"]},{"text":"German-speaking Community: the paragraph with this condition no longer appears; the archived text shows a deletion mark in its place after item 5°.","evidenceIds":["e22"]},{"text":"Local employment agencies (PWA) are a regional matter of employment policy (Special Act of 8 August 1980, art. 6 § 1, IX, 11°, as inserted with effect from 1 July 2014). As long as the regions keep a PWA system, the federal authority continues the existing payment of unemployment benefits of the workers employed through an agency. Under art. 94 § 1 of the Special Act the authorities charged under existing rules keep exercising those competences under those rules as long as the regional parliament and government have not amended or repealed them. Read together, each regional version of art. 79bis is that region's own rule and the federal base text counts only where a region has not replaced it; this is a reading, see limitations.","evidenceIds":["e11","e12","e13","e14"]}],"exceptions":[{"text":"Planting and maintaining parks and gardens for the horticultural sector is expressly excluded, as is mushroom growing; small garden maintenance for natural persons is a separate, allowed activity (item 1°, d).","evidenceIds":["e15","e3"]}],"timing":[{"text":"The Flemish Region version of art. 79bis was repealed by the Flemish decree of 7 July 2017 with effect from 1 January 2018.","evidenceIds":["e10"]},{"text":"The changes to the list for the German-speaking Community with note mark 5 apply from 1 January 2018.","evidenceIds":["e21","e23"]}],"quantities":[{"text":"Purchase price of a PWA cheque under art. 79bis § 2, with the same amounts in the federal base text and in the Walloon Region version: between EUR 5.95 and 7.45, but for activities for agriculture and horticulture between EUR 5.95 and 6.20, an amount the Minister of Employment and Labour may set after advice of the competent joint committee; the German-speaking Community version of art. 79 states a price of EUR 7.00 per PWA cheque. All are recorded; which one a user pays follows from the regional allocation described in the limitations, which is a reading and not a quoted rule.","evidenceIds":["e8","e9","e19","e24","e25"]}],"limitations":["Research package rq-32c892b1b7b95e539427218f8745aac9 (p-091f2ff427eb51c8ffb3598b, p-e6700de650fb39b7273ac7e5, p-d13d23dfb8956ebdd57e2157). Context passage: p-89d8ac88c232e05d48a5d32e (repeal of the Flemish Region version).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026, archived texts: the Special Act of 8 August 1980 is archived (source special-act-institutional-reform-1980-08-08) and its art. 6 § 1, IX, 11° and art. 94 § 1 are recorded: PWA is a regional matter from 1 July 2014 and existing rules stay until the region changes them. The archived royal decree holds a federal base text of art. 79bis, a Walloon Region version (quoted here, last amended with effect from 1 January 2026), a repealed Flemish Region version and a German-speaking Community version; art. 79 also has Walloon, Brussels, German-speaking Community and Flemish versions. On that basis the Walloon version applies in the Walloon Region, the rule no longer applies in the Flemish Region, and the German-speaking Community version (with the EUR 7.00 cheque) is that Community's own; no Brussels-Capital Region version of art. 79bis is in the archived text, so there the federal base text would still be the rule. This allocation is a reading of the Special Act and the version labels, not a quoted rule: that the German-speaking Community exercises this regional competence rests on a transfer that is not archived, and the Special Act as read holds no rule in art. 6 § 1, IX on which region is competent for a given undertaking or person (place of residence, establishment or work). The listed user categories do not include commercial construction undertakings, so PWA workers do not appear usable for a construction company's site work; this is a reading of the list, not a verified exclusion.","The version for the German-speaking Community is only compared here on the points named. Its item 1°, b) (care of children, the sick, the elderly and persons in need of support) and the list of public bodies in its item 3° also differ from the base text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from special-act-institutional-reform-1980-08-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION"}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-single-desk-premiums-decree-2022-02-04 p-8486f8462bd69beb9967c27f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
";
2° in het vierde lid wordt de zinsnede "of een lucht-waterwarmtepomp" vervangen door de zinsnede ", een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 21, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6ce5dd2390983c235d4ca200 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 22. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/2 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/2. § 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data.
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar. In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht. De elektriciteitsdistributienetbeheerder voert een administratieve controle uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. Het VEKA voert steekproefsgewijs inhoudelijke en technische controles uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. De elektriciteitsdistributienetbeheerder houdt bij het verdere beheer van de premieaanvraag, tot zes maanden na de indiening ervan, rekening met de opmerkingen die het VEKA gemaakt heeft naar aanleiding van een controle. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie verkeerd is berekend in de 
[... 5534 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1a60af34109104b553abeeed (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
§ 4. De beheerder van het plaatselijk vervoernet van elektriciteit verleent aan investeerders in andere gebouwen dan woningen, wooneenheden, woongebouwen of collectieve woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit of die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn plaatselijk vervoernet van elektriciteit, investeringssteun voor energiebesparende werkzaamheden in de gebouwen in kwestie, als die gebouwen in het Vlaamse Gewest liggen.
De investeringssteun kan alleen worden toegekend als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie, als de investering een terugverdientermijn heeft die langer is dan twee jaar en als de investering ook daadwerkelijk is uitgevoerd.
```

### flemish-energy-decree-2010 p-5f2f75c60ef4b257fa83f0a1 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
...
```

### flemish-energy-decree-2010 p-00af2ccf78e3347a516ed916 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste
van de twee data.
```

### flemish-energy-decree-2010 p-1a0a3b769c70f93de90eae32 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premie-activatie als vermeld in het tweede lid, minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie, vermeld in het eerste lid, wordt geactiveerd zodra de investeerder de aanvraag indient en voordat de investering, vermeld in het eerste lid, is uitgevoerd. Om in aanmerking te komen voor de premie, moet de investeerder bij de activatie van de premie een uitgevoerde energiestudie of energieaudit voorleggen. De elektriciteitsdistributienetbeheerder kan een administratieve controle uitvoeren op de energiestudies of de energieaudits die bij een premie-activatie zijn gevoegd. Het VEKA voert na de premie-activatie inhoudelijke en technische controles uit op de premievoorwaarden en op de energiestudies of de energieaudits die bij de premie-activatie zijn gevoegd. Het VEKA beslist, na ontvangst van het ontvankelijke aanvraagdossier, of de investeerder in aanmerking kan komen voor de premie en brengt de aanvrager hiervan op de hoogte.
De aanvraag tot uitbetaling van de premie wordt ingediend nadat de investering is uitgevoerd. Bij de aanvraag tot uitbetaling van de premie worden facturen als bewijs van uitvoering van de investering door de aanvrager ingediend. Enkel investeringen die volledig worden uitgevoerd na de datum van de goedkeuring van de premie-activatie door het VEKA komen in aanmerking voor een definitieve toekenning van de premie. Investeringen in warmte-krachtkoppeling komen niet in aanmerking.
De premie, vermeld in het eerste lid, wordt berekend als een percentage van de meerkosten van de investering ten opzichte van de standaardinvestering. Bij een vervangingsinvestering wordt het louter vervangen van de bestaande situatie gezien als de standaardinvestering, en bedragen de meerkosten de extra kosten die gemaakt worden om meer energiebesparing te realiseren of energie-efficiëntie te verhogen ten opzichte van een standaard vervanging. Bij een nieuwe installatie wordt de volledige investering beschouwd als meerkosten. De premie, vermeld in het eerste lid, is afhankelijk van de berekende interne rentevoet van de maatregel in de energiestudie of energieaudit. Het steunpercentage bedraagt (13 - IRR) * 20 % van de meerkost van de investering, waar 0% steun wordt gegeven bij een investering met een IRR van 13% of hoger en maximaal 60% steun wordt gegeven bij een IRR van 10% of lager. De premie, vermeld in het eerste lid, bedraagt maximaal 100.000 euro per investering met een maximaal cumulatief plafond van 100.000 euro voor drie opeenvolgende belastingjaren per eindafnemer. Als na controle blijkt dat de IRR of de meerkosten verkeerd zijn berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde IRR of de meerkosten. Als na controle blijkt dat de interne rentevoet groter is dan of gelijk is aan 13%, wordt de premie tot 0 euro teruggebracht. De tijd tussen de goedkeuring van de premie-activatie door het VEKA en de aanvraag tot uitbetaling van de premie mag maximaal twee jaar bedragen. Bij een langere tijd tussen de goedkeuring van de premie-activatie door het VEKAen de aanvraag tot uitbetaling van de premie wordt de premie tot nul euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de interne rentevoet en de finale energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 23. Artikel 6.4.1/6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/6. § 1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
§ 2. De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
§ 3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
§ 4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, of aan investeerders in gebouwen in eilandwerking, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.".
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-2a1acc49ff737f3dd350cc60 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e330c2f301946885529868c7 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-8b96a4e8fc53106f21a3956f (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§7. Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een premie als vermeld in deze onderafdeling, of een tegemoetkoming als vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht vóór 1 juli 2025, te berekenen, en waarbij de aanvraag vóór 1 juli 2025 is ingediend, komen niet in aanmerking voor een gelijkaardige premie volgens deze onderafdeling.
```

### flemish-energy-decree-2010 p-628195a9b5698b859f4e8212 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3° en 4°, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In afwijking van het tweede lid worden de verhogingen, vermeld in artikel 6.4.1/1, derde, vierde en zesde lid, alleen toegekend voor premieaanvragen die vóór 1 juli 2025 zijn ingediend
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### temporary-work-act-1987 p-fc06f506f0299ed63b7d6473 (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

```text
Art. 19.Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk.
[1 Voor de toepassing van het eerste lid, worden de bepalingen die betrekking hebben op de bestrijding van discriminatie, de gelijke behandeling van mannen en vrouwen, de arbeidsduur, de feestdagen, de zondagsrust, de vrouwenarbeid, de moederschapsbescherming, de bescherming van zogende moeders, de arbeid van jeugdige personen, de nachtarbeid, de arbeidsreglementen, de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989, [2 de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het Paritair Comit� voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor een tewerkstelling van student die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze student te allen tijde ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden]2 de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen, beschouwd als bepalingen die gelden op de plaats van het werk.]1
De Koning kan, na advies van het Paritair Comit� voor de uitzendarbeid en voor wat de bepalingen betreft inzake de gezondheid en de veiligheid van de werknemers, evenals inzake de salubriteit van het werk en van de werkplaatsen na advies van de Hoge Raad voor veiligheid, gezondheid en verfraaiing van de werkplaatsen :
1� de in het tweede lid vermelde opsomming wijzigen of aanvullen;
2� bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten.
----------
(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>
(2)<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>
```

### temporary-work-act-1987 p-e58adcbb4e3ad1f76b2dec2d (cited by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

```text
Art. 20.De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :
1� de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;
2� de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23.
[1 3� de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten dat met toepassing van artikel 1, � 1bis te zijner beschikking werd gesteld voor de invulling van eenzelfde vacante betrekking, waardoor het maximaal aantal verschillende uitzendkrachten wordt overschreden dat krachtens artikel 1, � 5bis mag worden ter beschikking gesteld voor deze vacante betrekking.]1
----------
(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987 p-ac1e616cc3feb3af6a925d08 (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

```text
Art. 20bis. [1 De gebruiker licht de uitzendkracht die hem ter beschikking wordt gesteld in over de vacante dienstbetrekkingen in zijn onderneming. Aan deze verplichting kan worden voldaan door middel van een algemene aankondiging op een geschikte plaats in de onderneming.]1
----------
(1)<Ingevoegd bij W 2012-07-09/04, art. 5, 016; Inwerkingtreding : 05-08-2012>
```

### nar-cao-108-temporary-work-coordinated p-9d414fa2ec0ba5d065f66d2d (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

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

### nar-cao-108-temporary-work-coordinated p-a533d12b2cc87b0e69fa385a (cited by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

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

### nar-cao-108-temporary-work-coordinated p-79067585ff06d18e2dad1ae9 (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

```text
Artikel 42
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (cited by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### temporary-work-act-1987 p-83b6f4c0b6525891177bdedb (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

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

### temporary-work-act-1987 p-39a3c8128c903413f00bfe78 (cited by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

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

### temporary-work-act-1987 p-e68014e152d7be0b110948e8 (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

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

### flemish-single-desk-premiums-decree-2022-02-04 p-6478303d359629789875e008 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 24. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt een artikel 6.4.1/6/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/6/1. In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
In afwijking van het eerste lid komen de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, wel in aanmerking voor de premie, vermeld in artikel 6.4.1/1, eerste lid, 6°, als niet voldaan is aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor zover de plaatsing van de nieuwe oppervlaktebeglazing niet vergunningsplichtig is of niet onderworpen aan de meldingsplicht, conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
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

### unemployment-royal-decree-1991 p-3c0b92def43f006596ace872 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
De activiteiten bedoeld in het eerste lid 1, 3° en 4° kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per kalendermaand niet overschrijden.
In afwijking van het vorige lid mag de PWA-werknemer per kalendermaand evenwel slechts ten hoogste 45 activiteitsuren verrichten die betrekking hebben op de activiteiten ten behoeve van natuurlijke personen, bedoeld in § 3, eerste lid, 1°, a) en/of c) en/of ten behoeve van de lokale overheden, bedoeld in § 3, eerste lid, 3°, en/of ten behoeve van verenigingen zonder winstoogmerk, andere dan onderwijsinstellingen, en andere niet-commerciële verenigingen bedoeld in § 3, eerste lid, 4°.
In afwijking van het eerste lid mag de PWA-werknemer die seizoens- en gelegenheidsgebonden activiteiten verricht in de land- en tuinbouwsector, bedoeld in § 3, eerste lid, 5°, ten hoogste 150 activiteitsuren per kalendermaand verrichten, waarvan ten hoogste 70 activiteitsuren die geen seizoens- en gelegenheidsgebonden activiteiten in de land- en tuinbouwsector zijn, waarvan ten hoogste 45 activiteitsuren die betrekking hebben op de activiteiten bedoeld in het vorige lid.
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld in de vorige leden.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
Art. 79bis_WAALS_GEWEST.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
```

### unemployment-royal-decree-1991 p-091f2ff427eb51c8ffb3598b (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
[7 6° ten behoeve van de personen bedoeld in 1° tot 4°, de activiteiten die een structuur, actief op het grondgebied van het betrokken PWA en geselecteerd in het kader van de door FOREm gelanceerde oproep tot het indienen van projecten in het kader van het proefproject "Territoire zéro chômeur de longue durée", voornemens is uit te voeren in het kader van het proefproject.]7
De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
```

### unemployment-royal-decree-1991 p-89d8ac88c232e05d48a5d32e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar [8 ...]8 niet overschrijden.
[8 ...]8
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld [8 in het vorige lid]8.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2021-12-22/21, art. 244, 304; Inwerkingtreding : 01-01-2022>
(6)<DWG 2022-12-21/67, art. 237, 314; Inwerkingtreding : 01-01-2023>
(7)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
(8)<BWG 2026-01-22/04, art. 2, 331; Inwerkingtreding : 01-01-2026>
Art. 79bis_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>
Art. 79bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 )
§ 1. [6 ...]6
§ 2. [6 ...]6
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
```

### unemployment-royal-decree-1991 p-95b2a045c1ace91ab0ac2159 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<DVR 2016-12-09/06, art. 25, 260; Inwerkingtreding : 18-01-2017>
(5)<DVR 2017-07-07/30, art. 57, 273; Inwerkingtreding : 01-01-2018>
```

### unemployment-royal-decree-1991 p-e6700de650fb39b7273ac7e5 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 79bis.<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
```

### unemployment-royal-decree-1991 p-a647ea1a1e91a46448a73b9c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
De in deze paragraaf voorziene beslissingen worden genomen door een College van directeurs of hun plaatsvervangers, samengesteld uit drie leden die aangewezen worden door de Rijksdienst onder zijn ambtenaren die titularis zijn van de graad van directeur van het werkloosheidsbureau of titularis zijn van een graad van minstens rang 13, en worden met een aangetekend schrijven aan het agentschap ter kennis gebracht.
Het agentschap kan binnen een termijn van 30 kalenderdagen volgend op de ontvangst van de beslissing bij het beheerscomité beroep aantekenen. De termijn van 30 kalenderdagen is een vervaltermijn. Het beheerscomité beslist binnen een termijn van (zestig kalenderdagen) te rekenen vanaf de ontvangst van het beroepschrift.) <KB 2002-06-05/32, art. 1, 114; Inwerkingtreding : 28-06-2002, maar zie ook artikel 2 van KB 2002-06-05/32> <KB 2007-01-10/31, art. 2, 3°, 159; Inwerkingtreding : 22-01-2007; zie ook art. 3>
(§ 13. De Minister kan, op voorstel van het beheerscomité, de bedragen vermeld in § 8, eerste en derde lid, § 9, eerste lid en § 10, vierde lid, 3° elk jaar met ingang van 1 maart aanpassen, rekening houdende met de evolutie van het netto-inkomen uit laagbetaalde arbeid als loontrekkende tijdens het voorgaande kalenderjaar.
De PWA-werknemer is gerechtigd op het bedrag dat in toepassing van het vorig lid geldt op het tijdstip van de uitbetaling van de PWA-cheque door de uitbetalingsinstelling of dat geldt voor de maand waarvoor de verzekeringmaatschappij de toeslag bedoeld in § 10, vierde lid, 3°, betaalt.) <KB 2003-02-28/33, art. 1, 123; Inwerkingtreding : 01-03-2003>
----------
(1)<KB 2010-08-26/03, art. 1, 194; Inwerkingtreding : 01-09-2010; zie ook art. 2>
(2)<KB 2011-12-28/29, art. 10, 203; Inwerkingtreding : 01-01-2012>
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<BESL 2026-02-21/01, art. 1, 330; Inwerkingtreding : 01-03-2026>
(5)<BESL 2026-10-01/03, art. 1, 335; Inwerkingtreding : 01-09-2026>
Art. 79_DUITSTALIGE_GEMEENSCHAP.
<KB 1996-11-28/36, art. 1, 055; Inwerkingtreding : 01-06-1994> § 1. [4 ...]4
§ 2. [4 Op een gebruikersformulier dat ter beschikking wordt gesteld door het plaatselijk werkgelegenheidsagentschap bedoeld in artikel 8, § 1, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, omschrijft de kandidaat-gebruiker de door de PWA-werknemer te verrichten activiteit die men niet aantreft in de reguliere arbeidscircuits en die in het Duitse taalgebied verricht wordt.
De kandidaat-gebruiker biedt het ingevulde gebruikersformulier ter validering aan bij het plaatselijk werkgelegenheidsagentschap bedoeld in het eerste lid [9 ...]9.
Het plaatselijk werkgelegenheidsagentschap valideert het gebruikersformulier [9 ...]9 indien de aangegeven activiteit overeenkomstig 79bis, § 3, verricht mag worden en bezorgt één exemplaar aan de gebruiker. Het plaatselijk werkgelegenheidsagentschap behoudt het tweede exemplaar. [9 ...]9
[9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, krijgt toegang tot een persoonlijke zone van een elektronisch portaal dat ter beschikking wordt gesteld door de Dienst voor arbeidsbemiddeling.]9
De kandidaat-gebruiker mag de activiteit slechts laten verrichten indien hij in het bezit is van een gevalideerd gebruikersformulier.
De [6 Gemeenschapsminister]6 bepaalt de inhoud en het model van het gebruikersformulier.]4
§ 3. [9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, kan PWA-cheques kopen als hij:
1° die PWA-cheques bestelt via zijn persoonlijke zone op het elektronische portaal. Hij maakt aan het plaatselijk werkgelegenheidsagentschap een bedrag over dat overeenstemt met het gewenste aantal PWA-cheques vermenigvuldigd met de aanschafprijs van een PWA-cheque;
```

### unemployment-royal-decree-1991 p-d13d23dfb8956ebdd57e2157 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
2° zich de PWA-cheques ter plaatse aanschaft bij het plaatselijk werkgelegenheidsagentschap.
De aanschafprijs van een PWA-cheque bedraagt 7,00 euro. Na advies van het beheerscomité van de Dienst voor arbeidsbemiddeling kan de Gemeenschapsminister dat bedrag aanpassen.
Met een PWA-cheque wordt één activiteitsuur betaald overeenkomstig § § 5 tot 6.
Een PWA-cheque staat op naam van de gebruiker die hem heeft gekocht en kan niet aan andere gebruikers worden overgedragen.]9
(§ 4. [9 Onverminderd de voorwaarden bepaald in de wet van 14 juli 1994 betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen en de uitvoeringsbesluiten ervan, worden de volgende personen beschouwd als werkzoekenden die activiteiten kunnen uitoefenen in het kader van het plaatselijk werkgelegenheidsagentschap overeenkomstig artikel 8, § 3, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor zover zij hun hoofdverblijfplaats in België hebben, niet langer onderworpen zijn aan de deeltijdse leerplicht en de wettelijke pensioenleeftijd niet hebben bereikt:
1° de werkzoekende die de leeftijd van 45 jaar nog niet heeft bereikt en al minstens één jaar als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven;
2° de werkzoekende die de leeftijd van 45 jaar heeft bereikt en al minstens zes maanden als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven.
In afwijking van het eerste lid kunnen werkzoekenden vanaf de eerste dag dat ze als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling zijn ingeschreven, activiteiten verrichten in het kader van het plaatselijk werkgelegenheidsagentschap, voor zover zij niet direct aan het werk kunnen op de primaire arbeidsmarkt en PWA-activiteiten zinvol kunnen zijn voor hun integratie op de arbeidsmarkt. Die werkzoekenden hebben een grote achterstand op de arbeidsmarkt door sociale of gezondheidsgerelateerde problemen of door een gebrek aan kwalificaties of taalkennis. In geval van sociale of gezondheidsgerelateerde problemen zijn ze bovendien niet in staat minstens halftijds te werken.
In afwijking van het eerste en het tweede lid mogen werklozen die als deeltijdse werknemers tewerkgesteld zijn en werklozen die het stelsel van werkloosheid met bedrijfstoeslag genieten of een aanvullende vergoeding voor ontslagen oudere grensarbeiders ontvangen, geen activiteit verrichten overeenkomstig dit artikel.
De Gemeenschapsminister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien van de voorwaarden inzake de duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
De periodes bepaald in artikel 3, 1°, 2°, 3°, 6° en 9°, van het besluit van 28 september 2018 tot uitvoering van het decreet van 28 mei 2018 betreffende de AktiF- en AktiF PLUS-maatregel ter bevordering van de werkgelegenheid, worden gelijkgesteld met de in het eerste, tweede en vijfde lid vermelde duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
Het plaatselijk werkgelegenheidsagentschap bezorgt de PWA-arbeidsovereenkomst vermeld in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst, vóór de aanvang van de prestaties, aan de werkzoekende die prestaties verricht in het kader van een plaatselijk werkgelegenheidsagentschap.
Het plaatselijk werkgelegenheidsagentschap bezorgt aan de PWA-werknemer maandelijks een prestatieformulier waaruit blijkt dat de PWA-werknemer aan de vereisten voldoet om activiteiten te verrichten met toepassing van dit artikel. Die activiteiten mogen alleen verricht worden door PWA-werknemers die in het bezit zijn van een geldig prestatieformulier. Een PWA-werknemer kan voor verschillende gebruikers werken.
Voor elk aangevangen activiteitsuur noteert de PWA-werknemer, vóór de aanvang van de prestaties, de datum, het uur en de naam of benaming van de gebruiker op zijn prestatieformulier.]9
(§ 4bis. [4 ...]4
§ 5. [9 Op het einde van elke maand vullen de gebruiker en de PWA-werknemer samen een attest in waaruit blijkt hoeveel aangevangen activiteitsuren de PWA-werknemer bij de gebruiker heeft verricht. Dat prestatieattest wordt opgemaakt in twee exemplaren en wordt ondertekend door beide partijen.
De gebruiker bewaart zijn exemplaar gedurende één jaar.
De PWA-werknemer dient zijn prestatieattesten samen met zijn prestatieformulier maandelijks in bij de Dienst voor arbeidsbemiddeling.
De Dienst voor arbeidsbemiddeling verklaart de door de PWA-werknemer ingediende activiteitsuren ongeldig, als betrokkene niet voldoet aan de voorwaarden vermeld in paragraaf 4 of als het aantal activiteitsuren hoger is dan de grenzen vermeld in artikel 79bis, § 4.
De Dienst voor arbeidsbemiddeling betaalt aan de PWA-werknemer maandelijks een bedrag van 6,00 euro per niet ongeldig verklaard activiteitsuur dat betrokkene heeft ingediend.]9
```

### unemployment-royal-decree-1991 p-cd5f4f8f8fbce15c7439fc8c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 6. [9 De gebruiker heeft een PWA-tegoed dat gelijk is aan de som van de overeenkomstig § 3 aangekochte PWA-cheques, verminderd met de som van de overeenkomstig § 5 ingediende activiteitsuren die PWA-werknemers bij de gebruiker hebben verricht. De Dienst voor arbeidsbemiddeling trekt deze activiteitsuren maandelijks af van het PWA-tegoed van de gebruiker, waarbij de activiteitsuren eerst in mindering worden gebracht van de PWA-cheques die het langst geleden zijn aangekocht.
De gebruiker mag alleen activiteiten laten verrichten, als hij een positief saldo op zijn PWA-tegoed heeft. Als in een maand de door PWA-werknemers overeenkomstig § 5 ingediende, bij de gebruiker verrichte activiteitsuren het PWA-tegoed overschrijden, vordert de Dienst voor arbeidsbemiddeling het verschil, vermenigvuldigd met de in § 3, tweede lid, bepaalde aanschafprijs, terug van de gebruiker.
De gebruiker kan zijn resterende PWA-tegoed te allen tijde op verzoek en zonder opgave van redenen door de Dienst voor arbeidsbemiddeling laten terugbetalen. Het terug te betalen bedrag wordt berekend door het in het eerste lid omschreven PWA-tegoed te vermenigvuldigen met de betaalde aanschafprijs van de overeenkomstig § 3 aangekochte PWA-cheques.
In afwijking van het derde lid wordt het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt voor de PWA-cheques die aanleiding geven tot een fiscaal attest en waarvoor de terugbetaling na het kalenderjaar van de aankoop wordt gevraagd, berekend door de aanschafprijs te vermenigvuldigen met het verschil tussen 100% en het percentage bepaald in artikel 145/21, tweede lid, van het Wetboek van de Inkomstenbelastingen 1992. Het verschil tussen de aanschafprijs en het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt, wordt in dit geval aan het Waals Gewest betaald.]9
§ 7. [4 De Dienst voor arbeidsbemiddeling verklaart het gebruikersformulier van de gebruiker ongeldig als de gebruiker :
1° een activiteit laat verrichten die niet beantwoordt aan de activiteit vermeld op zijn overeenkomstig § 2 gevalideerd gebruikersformulier;
2° zijn verplichtingen niet nakomt die vastgelegd zijn in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst;
3° [9 het in paragraaf 5 vermelde maandelijkse prestatieattest niet binnen de gestelde termijn invult en ondertekent;]9
4° de in § 9, tweede lid, bedoelde tegemoetkoming in de verplaatsingskosten van de PWA-werknemer niet binnen de gestelde termijn uitbetaalt;
5° de tegemoetkoming in de verplaatsingskosten van de PWA-werknemer, vermeld in artikel 5 [9 ...]9 van het koninklijk besluit van 17 december 1999 betreffende de PWA-werknemers van wie het loon betaald wordt door de openbare centra voor maatschappelijk welzijn, niet binnen de gestelde termijn uitbetaalt;
[9 6° een negatief saldo op zijn PWA-tegoed heeft en geen gevolg geeft aan de in § 6, tweede lid, vermelde terugvordering door de Dienst voor arbeidsbemiddeling binnen een maand nadat hij daarvan schriftelijk in kennis is gesteld door de Dienst voor arbeidsbemiddeling.]9
In de gevallen vermeld in het eerste lid kan de gebruiker gedurende een periode van twaalf maanden geen activiteiten laten verrichten met toepassing van dit artikel. Tijdens die periode kan de gebruiker geen PWA-cheques aankopen en kan het plaatselijk werkgelegenheidsagentschap geen gebruikersformulier valideren dat door die gebruiker ingediend wordt.
De Dienst voor arbeidsbemiddeling bezorgt die beslissing binnen een termijn van dertig kalenderdagen aan de betrokken gebruikers.
Binnen een termijn van dertig kalenderdagen die ingaat vanaf de kennisneming van de beslissing, kan de betrokken gebruiker bij de Gemeenschapsminister beroep instellen tegen de beslissing van de Dienst voor arbeidsbemiddeling.
De Gemeenschapsminister neemt een beslissing en brengt die beslissing binnen twee maanden na ontvangst van het beroep ter kennis van de indiener van het beroep en van de Dienst voor arbeidsbemiddeling.
Indien de Gemeenschapsminister geen beslissing neemt binnen de termijn vermeld in het vijfde lid worden de straffen bepaald in het eerste en het tweede lid toegepast.
De activiteiten worden, wat de werkloze betreft, niet beschouwd als verricht in het kader van een plaatselijk werkgelegenheidsagentschap indien de werkloze te kwader trouw heeft gehandeld, inzonderheid als hij niet toegelaten activiteiten uitoefent.]4
§ 8. [9 De Dienst voor arbeidsbemiddeling bezorgt de gebruiker die een natuurlijke persoon is, elk jaar vóór 1 april een fiscaal attest waarin de bedragen worden vermeld die de gebruiker in het voorgaande kalenderjaar heeft gebruikt voor de aankoop van PWA-cheques overeenkomstig § 3.
[10 Van die bedragen worden de bedragen afgetrokken die de Dienst voor arbeidsbemiddeling aan de gebruikers heeft terugbetaald en die betrekking hebben op de PWA-cheques die in het vorige kalenderjaar overeenkomstig paragraaf 3 zijn aangekocht en waarvoor de terugbetaling overeenkomstig § 6, derde lid, ook in het vorige kalenderjaar heeft plaatsgevonden]10.
De Dienst voor arbeidsbemiddeling geeft de gegevens vermeld in de fiscale attesten elk jaar vóór 1 maart door aan de Federale Overheidsdienst Financiën.]9
```

### unemployment-royal-decree-1991 p-0cec444a09157796a2c4b234 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) [6 hulp bij toezicht op, opvang, begeleiding of ondersteuning van kinderen, zieken, ouderen of personen met ondersteuningsbehoefte;]6
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
[5 e) kleine onderhouds- en reparatiewerken op de woonplaats van de gebruiker die op grond van hun geringe omvang niet door vaklui worden uitgevoerd;
f) het toezicht op en de verzorging van huisdieren in afwezigheid van hun eigenaar, als er geen dierenpension in de nabije omgeving is;]5
2° [5 ...]5
3° [6 ten behoeve van het Ministerie, de instellingen van openbaar nut, het Parlement en de Sociaal-Economische Raad van de Duitstalige Gemeenschap, alsook ten behoeve van de lokale besturen van het Duitse taalgebied]6, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door [5 de Gemeenschapsminister]5.
[5 ...]5
§ 4. [5 De activiteiten vermeld in het kader van het plaatselijk werkgelegenheidsagentschap mogen, voor de PWA-werknemer met [6 hoofdverblijfplaats]6 in het Duitse taalgebied, 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per maand niet overschrijden.
```

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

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

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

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

### special-act-institutional-reform-1980-08-08 p-ea40487da96632fac0ac0c86 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
4° de zeewering;
5° de dijken;
6° de veerdiensten;
7° de uitrusting en de uitbating van de luchthavens en de openbare vliegvelden, met uitzondering van de luchthaven Brussel-Nationaal;
8° het gemeenschappelijk stads- en streekvervoer, met inbegrip van de bijzondere vormen van geregeld vervoer(, het taxivervoer en het verhuren van auto's met chauffeur;) <W 1993-07-16/30, art. 2, § 10, 006; Inwerkingtreding : 1993-07-30>
9° de loodsdiensten en de bebakeningsdiensten van en naar de havens, evenals de reddings- en sleepdiensten op zee.
[13 10° de regels van politie over het verkeer op waterwegen, met uitsluiting van de regelgeving inzake het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking, het vervoer van radioactieve stoffen en het vervoer van ontplofbare stoffen;
11° de regels met betrekking tot de bemanningsvoorschriften inzake de binnenvaart en de regels inzake de veiligheid van binnenschepen en binnenschepen die ook voor niet-internationale reizen op zee worden gebruikt;
12° de minimale technische veiligheidsnormen inzake het bouwen en onderhouden van wegen en hun aanhorigheden, en van waterwegen en hun aanhorigheden;
13° de reglementering inzake het vervoer van gevaarlijke goederen en uitzonderlijk vervoer over de weg, met uitsluiting van de regelgeving inzake nucleair vervoer, het vervoer van explosieven en het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking;
14° onder de voorwaarde van het afsluiten van een samenwerkingsakkoord overeenkomstig artikel 92bis, § 4nonies, en voor een periode die beperkt is tot de duur ervan, de bijkomende financiering voor investeringen in de aanleg, aanpassing of modernisering van de spoorlijnen, alsook van de bijkomende uitrusting op de onbewaakte stopplaatsen, om hun zichtbaarheid en intermodaliteit met openbaar vervoer, actieve vervoerswijzen, taxi's en autodelen te verbeteren voor zover deze verder gaan dan de investeringen die voorzien zijn in een meerjareninvesteringsplan dat effectief in voldoende financiering door de federale overheid voorziet teneinde een aantrekkelijk en performant aanbod voor het spoorvervoer dat goed aansluit op de andere vervoermiddelen te verzekeren op het gehele grondgebied, en in een door het bovengenoemde samenwerkingsakkoord vastgelegde evenredigheid ten opzichte van de federale financiering.]13
De bevoegdheden bedoeld in 2°, 3°, 4° en 9°, houden het recht in om in de territoriale wateren en op het continentaal plat de werken en aktiviteiten uit te voeren, met inbegrip van het baggeren, die noodzakelijk zijn voor de uitoefening van deze bevoegdheden.) <W 1988-08-08/30, art. 4, § 11, 002; Inwerkingtreding : 1989-01-01>
[14 XI. Het dierenwelzijn.]14
[15 XII. Wat het verkeersveiligheidsbeleid betreft :
1° het bepalen van de snelheidsbeperkingen op de openbare wegen, met uitzondering van de autosnelwegen zoals gedefinieerd in artikel 1, j), van het verdrag inzake het wegverkeer, gedaan te Wenen op 8 november 1968;
2° de regelgeving inzake het plaatsen en de technische eisen, evenals de controle op de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen;
3° de regelgeving inzake maximaal toegelaten massa en massa's over de assen van de voertuigen die gebruik maken van de openbare wegen, evenals de ladingzekering en de afmetingen en de signalisatie van de lading;
4° het toezicht op de naleving van de technische federale voorschriften voor voertuigen met het oog op hun inverkeerstelling en de technische keuring van voertuigen die op de weg rijden in toepassing van de federale normen, met dien verstande dat de natuurlijke en rechtspersonen gevestigd in een gewest vrij zijn om hun voertuig te laten controleren in een centrum voor technische keuring dat in een ander gewest is gelegen;
5° de homologatie van radars en andere instrumenten die gelinkt zijn met de gewestelijke bevoegdheden;
6° de reglementering inzake de scholing en examens betreffende de kennis en de vaardigheid die nodig zijn voor het besturen van voertuigen van elke categorie, met inbegrip van de organisatie en erkenningsvoorwaarden van rijscholen en examencentra en met inbegrip van het toezicht op de rijgeschiktheid van de bestuurders en de kandidaat-bestuurders die lijden aan een vermindering van hun functionele vaardigheden, met uitzondering van de federale bevoegdheid inzake het bepalen van de kennis en de vaardigheden die nodig zijn voor het besturen van voertuigen, met dien verstande dat de inwoners van een gewest vrij zijn om een rijschool te kiezen die, of examen af te leggen in een centrum dat in een ander gewest is gelegen en met dien verstande dat een in een bepaald gewest erkende rijschool eveneens in de andere gewesten werkzaam mag zijn;
```

### special-act-institutional-reform-1980-08-08 p-b3248eb598da08206257e4ba (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
3° de samenwerking tussen de spoorwegen, enerzijds, en de maatschappijen voor stads- en streekvervoer, anderzijds, met het oog op de coördinatie en de bevordering van het openbaar vervoer;) <W 1988-08-08/30, art. 4, § 15, 002; Inwerkingtreding : 1989-01-01
4° [18 de wijziging van de opdrachten bedoeld in artikel 5, § 1, III, tweede lid;]18
(5° de maatregelen die een weerslag hebben op het landbouwbeleid.) <W 1993-07-16/30, art. 2, § 12, 006; Inwerkingtreding : 1993-07-30>
[18 6° het vaststellen van de regels van politie over het verkeer op waterwegen.]18
§ 4. (De (Regeringen) worden betrokken bij : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° (het ontwerpen van de federale regelingen inzake produktnormen [19 ...]19 , bedoeld in § 1, II, tweede lid, 1° [19 ...]19 .) <W 1993-07-16/30, art. 2, § 13, 006; Inwerkingtreding : 1994-05-07>
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
3° het ontwerpen van de regels van de algemene politie [19 met uitzondering van de regels van politie over het verkeer op waterwegen bedoeld in § 1, X, 10°,]19 en de reglementering op het verkeer en vervoer, alsook van de technische voorschriften inzake verkeers- en vervoermiddelen;
[19 Indien, wat de opstelling van de politieregels voor het wegverkeer betreft, in het kader van deze betrokkenheid een ongunstig advies wordt uitgebracht door een van de betrokken regeringen, organiseert de bevoegde federale overheid een interministeriële conferentie alvorens een beslissing te nemen. Bij gebrek aan een akkoord, neemt de federale Ministerraad de uiteindelijke beslissing.
Elke gewestregering kan wijzigingen aan de politieregels voor het wegverkeer voorstellen. De bevoegde federale overheid legt die ter overleg voor aan de regeringen van de drie gewesten. In geval van een consensus over die wijzigingen, neemt de Koning ze aan of dient Hij ze in de Kamer van volksvertegenwoordigers.]19
4° het ontwerpen van de regels betreffende de organisatie en de uitwerking van de veiligheid van het luchtverkeer op de regionale luchthavens en de openbare vliegvelden;
5° de uitwerking van [19 de studies over de perspectieven van energiebevoorrading]19 bedoeld in artikel 6, § 1, VII, tweede lid.) <W 1988-08-08/30, art. 4, § 16, 002; Inwerkingtreding : 1989-01-01>
(6° het ontwerpen van de federale algemene bepalingen bedoeld in artikel 9, § 1, tweede lid, van de wet van 31 december 1963 betreffende de civiele bescherming;
7° het ontwerpen van federale algemene bepalingen bedoeld in artikel 189 van de nieuwe gemeentewet.) <W 1993-07-16/30, art. 2, § 13, b), 006; Inwerkingtreding : 1993-07-30>
[19 8° het ontwerpen van de regels betreffende de organisatie en de werking van het nationaal crisiscentrum.]19
[20 § 4bis. De federale overheid wordt betrokken bij het sluiten van het samenwerkingsakkoord bedoeld in artikel 92bis, § 2, i).]20
§ 5. (De federale overheid en de betrokken Gewestregeringen bepalen in overleg de wijze waarop het beleid inzake in-, uit-, en doorvoer van afvalstoffen kan worden gecoördineerd.) <W 1993-07-16/30, art. 2, § 14, 006; Inwerkingtreding : 1993-07-30>
[21 § 5bis. Alvorens de toestemming kan worden gegeven voor een handelsvestiging, bedoeld in artikel 6, § 1, VI, eerste lid, 6°, met een netto-handelsoppervlakte van meer dan 20 000 m2 gelegen op een afstand van minder dan twintig kilometer van een ander gewest of van verschillende andere gewesten, geeft de regering van het gewest op het grondgebied waar de handelsvestiging gelegen is, kennis van het ontwerp van handelsvestiging aan de regering van elk betrokken gewest.
Indien de regering van een betrokken gewest hierom verzoekt, wordt er tussen de betrokken regeringen overleg gepleegd.]21
§ 6. De (Regeringen) geven inlichtingen : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
```

### special-act-institutional-reform-1980-08-08 p-9ed12691025f1ef4842e925e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
1° Aan de Minister tot wiens bevoegdheid de energie behoort, over het beheer van de verenigingen van gemeenten voor gas- en electriciteitsvoorziening;
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
[22 § 6bis. In de aangelegenheden die tot de bevoegdheid van de federale overheid behoren, vereisen de individuele erkenning of de erkenning van rechtswege van één of meer plaatsen als toeristisch of gelijkaardig centrum, en de wijziging van de desbetreffende normering, het eensluidend advies van het betrokken gewest of de betrokken gewesten.]22
§ 7. De (Regeringen) bedoeld in de § 2 tot 6 zijn de (Regeringen) bepaald in deze wet alsmede de overheid die bevoegd is voor het andere grondgebied dan dat van het Vlaamse Gewest of het Waalse Gewest.
§ 8. (Indien een voorstel van wet, decreet of ordonnantie een materie betreft, bedoeld in de §§ 2, 2bis, 3, 3bis, 4, 5, en in artikel 11, tweede lid, vindt het overleg, de betrokkenheid of de adviesverlening van de federale overheid en de betrokken Gemeenschaps- of Gewestregeringen plaats volgens de regelen bepaald in het reglement van de Wetgevende Kamer of (het Parlement) waarbij het voorstel van wet, decreet of ordonnantie wordt ingediend.) <W 1993-07-16/30, art. 2, § 15, 006; Inwerkingtreding : 1993-07-30> <W 2006-03-27/33, art. 2, B, 032; Inwerkingtreding : 21-04-2006>
----------
(1)<W 2010-02-21/01, art. 2, 037; Inwerkingtreding : 08-03-2010>
(2)<W 2012-07-19/27, art. 5, 042; Inwerkingtreding : 14-10-2012>
(3)<W 2012-07-19/27, art. 6, 042; Inwerkingtreding : 14-10-2012>
(4)<W 2014-01-06/54, art. 14, 046; Inwerkingtreding : 01-07-2014>
(5)<W 2014-01-06/54, art. 15, 046; Inwerkingtreding : 01-07-2014>
(6)<W 2014-01-06/54, art. 16, 046; Inwerkingtreding : 01-07-2014>
(7)<W 2014-01-06/54, art. 17, 046; Inwerkingtreding : 01-07-2014>
(8)<W 2014-01-06/54, art. 18, 046; Inwerkingtreding : 01-07-2014>
(9)<W 2014-01-06/54, art. 19, 046; Inwerkingtreding : 01-07-2014>
(10)<W 2014-01-06/54, art. 20, 046; Inwerkingtreding : 01-07-2014>
(11)<W 2014-01-06/54, art. 21, 046; Inwerkingtreding : 01-07-2014>
(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>
(13)<W 2014-01-06/54, art. 23, 046; Inwerkingtreding : 01-07-2014>
(14)<W 2014-01-06/54, art. 24, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-b3f1fe098bf4bb0cefced2dc (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(15)<W 2014-01-06/54, art. 25, 046; Inwerkingtreding : 01-07-2014>
(16)<W 2014-01-06/54, art. 26, 046; Inwerkingtreding : 01-07-2014>
(17)<W 2014-01-06/54, art. 27, 046; Inwerkingtreding : 01-07-2014>
(18)<W 2014-01-06/54, art. 28, 046; Inwerkingtreding : 01-07-2014>
(19)<W 2014-01-06/54, art. 29, 046; Inwerkingtreding : 01-07-2014>
(20)<W 2014-01-06/54, art. 30, 046; Inwerkingtreding : 01-07-2014>
(21)<W 2014-01-06/54, art. 31, 046; Inwerkingtreding : 01-07-2014>
(22)<W 2014-01-06/54, art. 32, 046; Inwerkingtreding : 01-07-2014>
(23)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
(24)<W 2018-07-30/32, art. 2, 050; Inwerkingtreding : 06-09-2018>
```

### special-act-institutional-reform-1980-08-08 p-e02b7174e90fe374a8ba8bc9 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 93.De wet van 21 juli 1971 betreffende de bevoegdheid en de werking van de Cultuurraden voor de Nederlandse Cultuurgemeenschap en voor de Franse Cultuurgemeenschap, met uitzondering van de artikelen 4 en 5, en de wet van 20 januari 1978 houdende organisatie van de vormen van internationale culturele samenwerking, in toepassing van artikel [1 127, § 1]1 , van de Grondwet, worden opgeheven.
----------
(1)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-10523f7b748b47e05a62ce8e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 94.(§ 1.) Onverminderd het bepaalde in artikel 83, § 2 en 3, blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang (hun Parlementen) en hun ((Regeringen)) die regels niet hebben gewijzigd of opgeheven. <W 1989-01-16/30, art. 67, § 2, 004; Inwerkingtreding : 1989-01-01> <<W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>> <W 2006-03-27/33, art. 2, C, 034; Inwerkingtreding : 21-04-2006>
[1 § 1bis. In afwijking van paragraaf 1 en uiterlijk tot 31 december 2019, blijven de instellingen die belast zijn met het administratief beheer en de uitbetaling van de gezinsbijslagen, tegen volledige vergoeding, belast met hun taken.
Zolang deze instellingen belast blijven met hun taken, kan noch een gemeenschap noch de Gemeenschappelijke Gemeenschapscommissie wijzigingen aan de essentiële elementen van dit administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de uitbetaling, in werking laten treden.
Tussen de inwerkingtreding van onderhavige paragraaf en het ogenblik dat alle gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie overeenkomstig het vierde lid instaan voor het administratief beheer en de uitbetalingen van de gezinsbijslagen, kunnen wijzigingen aangebracht worden aan de essentiële elementen van de modaliteiten van het administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de betaling van de gezinsbijslagen, gezamenlijk door de gemeenschappen en de gemeenschappelijke gemeenschapscommissie via een samenwerkingsakkoord na overleg met de in het eerste lid bedoelde instellingen. Deze wijzigingen zijn toepasselijk ten aanzien van de gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie die nog niet zelf instaan voor het administratief beheer en de uitbetaling.
Elke gemeenschap en de Gemeenschappelijke Gemeenschapscommissie staan vanaf 1 januari 2020, zelf of door middel van instellingen die zij oprichten of erkennen, volledig in voor het administratief beheer en de uitbetaling van de gezinsbijslagen. Een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie kan evenwel, elk wat haar betreft, beslissen om het administratief beheer en de uitbetaling van de gezinsbijslagen eerder te verzekeren door haarzelf of door instellingen die zij opricht of erkent. In dit geval notificeert de gemeenschap of de Gemeenschappelijke Gemeenschapscommissie deze beslissing aan de Federale Staat ten minste negen maanden vóór de overname. De overname gebeurt per 1 januari en ten vroegste op 1 januari 2016.
De gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie sluiten een samenwerkingsakkoord over de uitwisseling van gegevens of de centralisering ervan. In zoverre het samenwerkingsakkoord betrekking heeft op de periode vóór 1 januari 2020 is de federale overheid eveneens partij. Zolang dit samenwerkingsakkoord, niet afgesloten is, blijven de openbare instellingen bedoeld in het eerst lid instaan voor het administratief beheer van de uitwisseling en de centralisering van de gegevens.
In geval van toepassing van de derde zin van het vijfde lid, kan een koninklijk besluit, vastgesteld na overleg in de Ministerraad, bepalen welke overheidsinstelling het administratief beheer van de uitwisseling en de centralisering van de gegevens verderzet.]1
[2 § 1ter. In afwijking van § 1 en uiterlijk tot 31 december 2019, blijft de federale overheid belast, om tegen vergoeding, de persoonlijke aandelen van de rechthebbenden voor de prestaties die betrekking hebben op de bevoegdheden van de gemeenschappen op een geplafonneerde wijze te integreren in zijn maximumfactuur, behoudens wanneer één of meerdere gemeenschappen of de Gemeenschappelijke Gemeenschapscommissie het anders beslissen.
Wanneer een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie beslist om niet langer een beroep te doen op deze dienst, notificeert zij deze beslissing aan de federale overheid uiterlijk tien maanden op voorhand. Deze stopzetting gebeurt op 1 januari.
In 2014 zal deze beslissing echter genotificeerd kunnen worden aan de federale overheid tot 1 oktober.]2
(§ 2. Onverminderd het bepaalde in artikel 83, §§ 2 en 3, blijven de procedures, regelingen en feitelijke toestanden die bestaan op 1 januari 1989 voor iedere aangelegenheid bedoeld in artikel 92bis, §§ 2, 3 en 4, van kracht totdat een samenwerkingsakkoord voor die aangelegenheid is gesloten.
§ 3. De procedures bedoeld in artikel 32, §§ 1 tot 4, van de gewone wet van 9 augustus 1980 tot hervorming der instellingen, zijn van toepassing wanneer er een geschil ontstaat tengevolge van de uitlegging of de toepassing van § 2 van dit artikel. Bij gebreke van consensus in het Overlegcomité bedoeld in artikel 31 van dezelfde wet, worden de partijen geacht akkoord te gaan om hun geschil te laten beslechten door het rechtscollege bedoeld bij artikel 92bis, § 5.) <W 1989-01-16/30, art. 67, § 1, 004; Inwerkingtreding : 1989-01-01>
----------
(1)<W 2014-01-06/54, art. 44, 046; Inwerkingtreding : 01-07-2014>
(2)<W 2014-01-06/54, art. 45, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-a50af655735d41e6da80f3f0 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 95. Deze wet treedt in werking op 1 oktober 1980.
(TITEL VI. - OVERGANGSBEPALING.) <W 1988-08-08/30, art. 17, 002; Inwerkingtreding : 1988-08-23>
```

### unemployment-royal-decree-1991 p-b601f9541df3cbfb722e0b31 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
[6 ...]6
De Gemeenschapsminister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien van de grenzen bepaald in [6 het eerste lid]6.]5
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<BDG 2017-06-08/21, art. 3, 272; Inwerkingtreding : 01-01-2018>
(6)<BDG 2022-12-22/32, art. 2, 324; Inwerkingtreding : 01-01-2023>
```

### unemployment-royal-decree-1991 p-088208e625982219994a010b (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 79ter.<ingevoegd bij KB 1995-11-22/31, art. 16, 051; Inwerkingtreding : 01-01-1996> § 1. De lokale overheden die met de Minister van Binnenlandse Zaken een overeenkomst afsluiten zoals bedoeld in artikel 69, eerste lid, 1°, van de wet van 30 maart 1994 houdende sociale bepalingen, kunnen ter ondersteuning van het veiligheidsbeleid voor de uitoefening van activiteiten die men niet aantreft in de reguliere arbeidscircuits, een beroep doen op bij het plaatselijk werkgelegenheidsagentschap ingeschreven werklozen. De lokale overheid moet daartoe in zijn overeenkomst met de Minister van Binnenlandse Zaken een apart hoofdstuk voorzien onder de titel "stadswacht". De werkloze die in dit kader wordt tewerkgesteld wordt "stadswachter" genoemd.
De toepassing van dit artikel kan op voordracht van de Minister van Binnenlandse Zaken uitgebreid worden tot de lokale overheden die met de bevoegde gewestregering een overeenkomst afsluiten met betrekking tot het stedelijk beleid.
De Minister van Binnenlandse Zaken bepaalt voor elke lokale overheid, bedoeld in de vorige leden, het maximaal aantal stadswachters.
Behoudens de in de volgende paragrafen voorziene afwijkingen zijn de artikelen 79 en 79bis van toepassing op de activiteiten als stadswachter.
§ 2. De lokale overheid omschrijft op het gebruikersformulier bedoeld in artikel 79, § 2 de te verrichten activiteiten, alsook het gevraagd aantal stadswachters.
§ 3. (In afwijking van de bepalingen van artikel 79, § 4, eerste lid, worden de werklozen bedoeld in voormeld artikel 79, § 4, niet ambtshalve ingeschreven voor de activiteit als stadswachter. De inschrijving voor deze activiteit gebeurt op vrijwillige basis. De bepalingen van artikel 79, § 5, zijn niet van toepassing op deze activiteit.
Het agentschap verleent voor de toewijzing van de activiteit van stadswachter voorrang aan de kandidaat stadswachters die minstens 40 jaar oud zijn.
Vóór de aanvang van de activiteit als stadswachter sluit de lokale overheid met het plaatselijk werkgelegenheidsagentschap een overeenkomst, waarin tevens bepalingen worden opgenomen aangaande de inhoud van de taak van de stadswachter, de plaats en tijdstippen van activiteit, waarbij, in afwijking van artikel 79bis, § 4, [1 eerste lid]1, de activiteit per maand gemiddeld 53 activiteitsuren omvat. De lokale overheid kan deze overeenkomst slechts beëindigen om redenen die vooraf door de gemeenteraad als voldoende erkend zijn.) <KB 1999-06-13/49, art. 2, A), 086; Inwerkingtreding : 01-01-2000> <KB 2002-09-18/32, art. 1, 118; Inwerkingtreding : 01-09-2002>
§ 4. (In afwijking van artikel 79bis, § 2, eerste lid, wordt het maandloon voor de activiteiten als stadswachter forfaitair vastgesteld op (374,18 EUR). In afwijking van artikel 79, § 3, overhandigt de lokale overheid voor het einde van de kalendermaand aan de stadswachter een PWA-chequeboekje, bevattende 53 PWA-uurcheques, elk met een aanschafprijs van (5,95 EUR). Voor de maanden waarin de stadswachter omwille van arbeidsongeschiktheid geen enkele prestatie verrichtte, wordt geen PWA-chequeboekje toegekend. Wanneer het aantal activiteitsuren in de beschouwde maand ingevolge de arbeidsongeschiktheid van de stadswachter minder dan 53 bedraagt, dienen de ontbrekende uren in de daaropvolgende maanden gepresteerd te worden. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2003-02-28/33, art. 2, 123; Inwerkingtreding : 01-03-2003> <KB 2008-12-23/31, art. 2, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
De stadswachter heeft per PWA-cheque recht op (7,06 EUR) en hij kan, overeenkomstig artikel 79, § 8, aanspraak maken op de PWA-inkomensgarantie-uitkering.) <KB 1999-06-13/49, art. 2, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2003-02-28/33, art. 2, 123; Inwerkingtreding : 01-03-2003>
§ 5. De werkloze wordt tijdens de maanden, waarin hij de activiteit van stadswachter uitoefent, vrijgesteld van de toepassing van de artikelen 51, § 1, tweede lid, 3° tot 6°, 56 en 58.
(§ 6. Na afloop van de overeenkomst bedoeld in § 1, eerste of tweede lid, van dit artikel, mag hetzelfde aantal PWA-werknemers gedurende maximum één jaar activiteiten blijven uitoefenen die voorheen door stadswachters werden verricht onder de voorwaarden bepaald in §§ 2, 3, 4 en 5 van dit artikel.) <KB 2002-01-28/30, art. 1, 107; Inwerkingtreding : 01-01-2002>
(§ 7. Het bedrag van euro 374,18 bedoeld in § 4, eerste lid en het bedrag van euro 7,06 bedoeld in § 4, tweede lid, kunnen jaarlijks aangepast worden overeenkomstig de regels bepaald in artikel 79, § 13.) <KB 2003-02-28/33, art. 2, 123; Inwerkingtreding : 01-03-2003>
----------
(1)<KB 2010-02-21/05, art. 2, 189; Inwerkingtreding : 01-07-2009>
Art. 79ter_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 59, 273; Inwerkingtreding : 01-01-2018>
Art. 79ter_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij BDG 2017-06-08/21, art. 4, 272; Inwerkingtreding : 01-01-2018>
Afdeling 8. - Langdurige werkloosheid.
```

