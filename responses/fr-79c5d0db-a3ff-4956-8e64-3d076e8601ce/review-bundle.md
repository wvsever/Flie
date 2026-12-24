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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 597ca4b4bdedf3394b7bdbd9aac1474ab0879843"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 597ca4b4bdedf3394b7bdbd9aac1474ab0879843"
 }
]
```

## lk-5ecbc2c1-e122-4669-ac15-610ec208a24b

- inputSha256: `d3f74139ebabce64727f62692043efbfc5a7cba52ea2066d17ca30f054088d27`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (cited), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (cited), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (cited), social-security-act-1969/p-b6ff24808159ae86777dbf21 (context), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (cited), social-security-act-1969/p-6b2cc2930a5bc682b64a5828 (context), subcontracting-act-2024-05-15/p-e3ddb0a734da9870ca4be8e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5ecbc2c1-e122-4669-ac15-610ec208a24b","kind":"deadline","title":"RSZ will keep data from declarations of works for at most three years (Act of 27 June 1969, art. 30bis, § 7/1, future law that the publisher dates from 1 January 2027)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.\nDe gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-1cb965b4c927929995ec5798","quote":"Art. 30bis TOEKOMSTIG RECHT."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-2cb6eaeb3ed75a7ea7fd01ac","quote":"(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2c5f937d295b9ef02b8dfd34","quote":"Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2c5f937d295b9ef02b8dfd34","quote":"Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8."}],"actor":{"text":"The RSZ, as controller of the processing of the data referred to in art. 30bis, § 7.","evidenceIds":["e1"]},"action":{"text":"From the entry into force of § 7/1, keeps the data for at most three years after completion of the works, after the end of the court proceedings started for non-compliance with the obligations of art. 30bis, or after recovery of the sums due under § 8.","evidenceIds":["e2","e7"]},"conditions":[{"text":"The processing covers the identification data of principals, contractors and subcontractors, the nature of the works and the data on the place where they are carried out, for the purposes described in art. 30bis.","evidenceIds":["e1"]}],"timing":[{"text":"§ 7/1 was inserted by art. 203 of the Act of 15 May 2024. The archived consolidation prints it in the version of art. 30bis headed 'TOEKOMSTIG RECHT' (future law), and note (16) dates it from 1 January 2027. According to the publisher it is therefore not in force before that date.","evidenceIds":["e4","e5","e6"]},{"text":"Art. 204 of the Act of 15 May 2024 lets chapter 12 take effect on a date set by the King in a decree deliberated in the Council of Ministers, and at the latest on 1 January 2027. No decree setting an earlier date was found, which agrees with the publisher's date.","evidenceIds":["e3"]}],"limitations":["Read in the archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026) and in the archived Act of 15 May 2024. Any commencement decree or later postponement was not found; that is no proof that none exists.","The rule addresses the RSZ. It sets no retention period for the records of a principal, contractor or subcontractor.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"MERGED_FROM","target":"lk-e77c778a-4a46-495b-9a25-6b4567d86d1e","evidenceIds":["e6","e7"],"note":"The merged record stated the same rule from the inserting art. 203 of the Act of 15 May 2024; its quotation is kept here."}]}
```

## lk-7617a483-8306-4b02-a0d1-0e82138c4c13

- inputSha256: `896509e2d814866519601df57c0dc1fedb75346a5caa533a813dd0d6682243dd`
- dependencyDigests: `{"lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f": "3d53a16a406bc1fda85e32677b185a2c9595c356df54901255ac2b811b4f2586", "lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae": "0eb35ac49020d6c58cfecb4f80526006270559911e85f6c0ba511eab88b01394"}`
- passages: temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (context), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (cited), temporary-work-act-1987/p-ac1e616cc3feb3af6a925d08 (context), nar-cao-108-temporary-work-coordinated/p-9d414fa2ec0ba5d065f66d2d (context), nar-cao-108-temporary-work-coordinated/p-a533d12b2cc87b0e69fa385a (cited), nar-cao-108-temporary-work-coordinated/p-79067585ff06d18e2dad1ae9 (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7617a483-8306-4b02-a0d1-0e82138c4c13","kind":"exception","title":"Temporary Work Act art. 20: the user and the agency worker are deemed bound by an open-ended employment contract when the user keeps employing the worker after the agency's withdrawal notice, employs the worker in breach of arts. 21 and 23, or gives the agency wrong information on the number of agency workers for one vacancy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten"},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-e58adcbb4e3ad1f76b2dec2d","quote":"(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of"},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e13","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"}],"actor":{"text":"Users of agency workers (and the agency worker concerned).","evidenceIds":["e1"]},"action":{"text":"The user and the agency worker are deemed bound by an employment contract of indefinite duration in the cases listed.","evidenceIds":["e1"]},"conditions":[{"text":"Alternative case (art. 20 lists separate cases after \"wanneer\"; any one of 1°, 2° or 3° suffices) — 1°: the user continues to employ an agency worker after the agency has notified its decision to withdraw that worker.","evidenceIds":["e2"]},{"text":"Alternative case (art. 20 lists separate cases after \"wanneer\"; any one of 1°, 2° or 3° suffices) — 2°: the user employs an agency worker in breach of arts. 21 and 23.","evidenceIds":["e3"]},{"text":"Alternative case (art. 20 lists separate cases after \"wanneer\"; any one of 1°, 2° or 3° suffices) — 3°: the user gives the agency wrong information on the number of different agency workers made available under art. 1 § 1bis to fill the same vacancy, so that the maximum allowed under art. 1 § 5bis is exceeded.","evidenceIds":["e4"]},{"text":"Parallel case in another instrument, applying on its own (not an additional requirement of art. 20) — National Labour Council agreement no. 108, art. 41: the agency contract ends and the user and the agency worker are bound by an open-ended contract in listed cases, among them employment in breach of arts. 5, 10 and 11 § 2 for a temporary increase in work, and employment in breach of art. 21 of the Act.","evidenceIds":["e6","e7","e8"]},{"text":"Parallel case in another instrument, applying on its own (not an additional requirement of art. 20) — Construction, PC 124 agreement of 4 December 2014, art. 15: the contract between the construction agency and the agency worker ends and the worker and the user are bound by an open-ended contract in the cases of art. 41 of agreement no. 108 and when the user employs an agency worker in breach of arts. 3, 5, 7, 8, 11 and 12 of the PC 124 agreement; in those cases the user may not use agency work for 12 months.","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Case 3° inserted by the Act of 26 June 2013, art. 5, in force 1 September 2013.","evidenceIds":["e5"]}],"quantities":[{"text":"PC 124: no agency work for the user for 12 months after a case of art. 15.","evidenceIds":["e12"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-e58adcbb4e3ad1f76b2dec2d).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, Joint Committee 322 agreements and case law were not read. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Kind 'exception' follows the comparable deemed-contract record lk-0d20bd67-a5a6-449a-b193-8618cb802d34; the schema has no consequence kind.","Case 2° refers to art. 23, which since 9 April 2018 concerns the content of collective agreements (lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f); its pre-2018 wording is not archived, so how case 2° applies to art. 23 today is not answered by the saved texts. The 1987 wording of cases 1° and 2° has no amendment note.","The royal decrees making agreements no. 108, 108/2 and 108/3 generally binding are not archived. The legal effects of the deemed contract (wages, social security, notice) are not recorded here.","LR5 improvement 2026-12-11: split from the compound record lk-c6511ff1-f178-42db-a812-00269de912c9, which two independent reviews (package lp-299a4c063661aa0f8ff9b136) found joined Temporary Work Act arts. 20, 21 and 23, rules with different actors, triggers and dates. Quotations re-checked against the archived consolidated text (Justel, updated to 1 June 2026).","LR5 improvement 2026-12-11: after review of package lp-19b7dccc9c897863765de502, entry into force set to 30 August 1987 from the archived Justel title block of the Act (e13), and the conditions now state that cases 1°-3° are alternatives and that the agreement no. 108 and PC 124 cases are parallel triggers in other instruments.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"1987-08-30","evidenceIds":["e13"],"note":"General entry into force of the Act of 24 July 1987 according to the archived Justel title block ('Inwerkingtreding : 30 augustus 1987'); applies to cases 1° and 2°, which carry no amendment note. No article-specific commencement provision was found in the archived text. Case 3° applies from 1 September 2013 (timing, e5)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c6511ff1-f178-42db-a812-00269de912c9","evidenceIds":["e1"],"note":"Atomic successor: the art. 20 deemed open-ended contract between user and agency worker, which the original recorded as a condition."},{"type":"DEPENDS_ON","target":"lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae","evidenceIds":["e3"],"note":"Case 2° applies when the user employs an agency worker 'in strijd met de bepalingen van de artikelen 21 en 23'; art. 21 is the target."},{"type":"DEPENDS_ON","target":"lk-f1f5c3b3-13e6-4f5e-943a-8c1eb9e6750f","evidenceIds":["e3"],"note":"Case 2° applies when the user employs an agency worker 'in strijd met de bepalingen van de artikelen 21 en 23'; art. 23 is the target."}]}
```

## lk-764001e2-cfd2-473a-a933-8f079270ef98

- inputSha256: `21c7a4ef10968e013e65214d918f69f6504e1e5917d18b7c113c04c13b73c631`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-4a0d41b744b731813a52d157 (context), dimona-royal-decree-2002-recopy-2026-12/p-e74d69280d4e4abef0f43563 (cited), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-aa67cabb87bb556af21aff77 (context), dimona-royal-decree-2002-recopy-2026-12/p-4d9dd2329f1d5d5dfc0d6ebe (cited), dimona-royal-decree-2002-recopy-2026-12/p-f96bb6e19d102acafe9002eb (cited), dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (cited), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (cited), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (cited), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-764001e2-cfd2-473a-a933-8f079270ef98","kind":"definition","title":"Dimona royal decree of 5 November 2002, scope (arts. 1 to 3, as archived): employers declare the employment of their employees and of the persons art. 2 treats as employees, except the persons listed in art. 3, § 1, 2°","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4d9dd2329f1d5d5dfc0d6ebe","quote":"Dit besluit is van toepassing op de werkgevers en op de werknemers."},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"Evenwel worden uit het toepassingsgebied uitgesloten :"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"ophouden uitwerking te hebben op (1 januari 2005)."},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-65ade6229837ffa353b2111d","quote":"deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee"},{"id":"e13","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :"},{"id":"e14","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969"},{"id":"e15","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"5° [1 [4 ...]4;]1\n[1 6° [4 ...]4.]1"},{"id":"e16","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"1° [3 ...]3"},{"id":"e17","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e18","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;\nb) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheid van de werknemers;"},{"id":"e19","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"de leerlingen zoals bepaald in uitvoering van artikel 1, § 1, derde lid, van de wet van 27 juni 1969"},{"id":"e20","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"de personen bedoeld in artikel 1/1 van de arbeidsongevallenwet van 10 april 1971;"},{"id":"e21","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"de personen bedoeld in artikel 1ter van de wet van 3 juli 1967"},{"id":"e22","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-f96bb6e19d102acafe9002eb","quote":"2° werkgevers : de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de socialezekerheidswetgeving."}],"actor":{"text":"The employer, including those who employ the persons art. 2 treats as employees and those treated as employers under social security legislation (art. 2, 2°). Employees are the persons whose employment is declared; the decree covers them but does not give them the duty to declare.","evidenceIds":["e7","e13","e22"]},"action":{"text":"Communicates the data of the declaration to the institution that collects the social security contributions. In principle this covers all employers and all employees, in the private and the public sector.","evidenceIds":["e13","e1","e7"]},"conditions":[{"text":"Treated as employees (art. 2, 1°): persons who work under the authority of another person without an employment contract; persons who do not work under such authority but are wholly or partly subject to the social security of employees; apprentices as defined under art. 1, § 1, third paragraph, of the Act of 27 June 1969; the persons of art. 1/1 of the Industrial Accidents Act of 10 April 1971; and the persons of art. 1ter of the Act of 3 July 1967.","evidenceIds":["e18","e19","e20","e21"]},{"text":"For the persons referred to in art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, the employer also communicates the data of art. 7/2.","evidenceIds":["e12"]}],"exceptions":[{"text":"Excluded are the persons referred to in arts. 16, 16bis, 17ter, § 1, 17quinquies, 17sexies and 18 of the royal decree of 28 November 1969 (art. 3, § 1, 2°). Points 1° and 3° to 6° of art. 3, § 1 no longer contain an exclusion in the archived text.","evidenceIds":["e8","e14","e16","e10","e17","e15"]}],"timing":[{"text":"A temporary exclusion of occasional workers in horticulture and in hotels and catering has ended. Art. 13 says that it ceased to have effect on 1 January 2005; the notes in art. 3 date the removal of points 3° and 4° from 1 July 2006. The exact end date is not settled here.","evidenceIds":["e5","e11","e10","e17"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","The statement that the declaration covers all employers and employees in both sectors, and the description of the temporary exclusion, come from the 2002 Report to the King: explanatory text, not operative law.","History only: the 2002 Report to the King lists more exclusions (among them miners, merchant seamen, occasional work, volunteers and trainees within their traineeship). That list no longer matches art. 3, § 1 and must not be used for current exclusions.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","The royal decree of 28 November 1969, art. 1/1 of the Act of 10 April 1971 and art. 1ter of the Act of 3 July 1967 were not read for this record, so who the persons named there are is not described here.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"LEGISLATION"}
```

## lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae

- inputSha256: `0eb35ac49020d6c58cfecb4f80526006270559911e85f6c0ba511eab88b01394`
- dependencyDigests: `{"lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc": "5a5417654e7de9e37bff5566a1fc2edfa20c23e26d00c389cf6bb9f392072264"}`
- passages: temporary-work-act-1987/p-ad47de17d0ff53445db92f54 (context), temporary-work-act-1987/p-a31bbc9bbc5890e622724305 (cited), temporary-work-act-1987/p-b100980d1bb68465bf25387c (context), social-penal-code-2010/p-28e737ed3e0a86e01120dae5 (cited), social-penal-code-2010/p-f83570e48e24519b97fc0c0e (cited), social-penal-code-2010/p-7cefab9a225d3191cdfe4826 (context), social-penal-code-2010/p-5e4000be00b14e4365d41b9f (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), nar-cao-108-temporary-work-coordinated/p-eddb797ce9a752b9b496feeb (context), nar-cao-108-temporary-work-coordinated/p-381bc7d030a8c47e3746ed9c (cited), nar-cao-108-temporary-work-coordinated/p-a28af2f0aa0f02a143b2ef44 (context), nar-cao-108-temporary-work-coordinated/p-0bb63667885595a02d36714a (context), nar-cao-108-temporary-work-coordinated/p-0f47bc3fc09a20bb78d27ca8 (cited), nar-cao-108-temporary-work-coordinated/p-9c4d9f2f7bbaeb911a91c4a6 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (context), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (cited), nar-cao-108-temporary-work-coordinated/p-b0b869de6fdacfd6e283e798 (cited), nar-cao-108-temporary-work-coordinated/p-32372adc565cf99577b97e49 (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae","kind":"prohibition","title":"Temporary Work Act art. 21: agencies may make agency workers available to users, and users may employ them, only for temporary work meant in or permitted under art. 1","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-a31bbc9bbc5890e622724305","quote":"De uitzendbureaus mogen alleen dan uitzendkrachten ter beschikking van gebruikers stellen en deze mogen alleen dan uitzendkrachten tewerkstellen wanneer het gaat om de uitvoering van een in artikel 1 bedoelde of toegelaten tijdelijke arbeid."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-f83570e48e24519b97fc0c0e","quote":"Met een sanctie van niveau 2 wordt bestraft, de gebruiker, zijn aangestelde of zijn lasthebber, die in\novertreding met voormelde wet van 24 juli 1987 :\n1° een uitzendkracht heeft tewerkgesteld buiten de wettelijk toegelaten gevallen of zonder naleving van de\nprocedure voorzien in de wet of in en door de Koning algemeen verbindend verklaarde collectieve\narbeidsovereenkomst van de Nationale Arbeidsraad;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-28e737ed3e0a86e01120dae5","quote":"Met een sanctie van niveau 2 wordt bestraft, het uitzendbureau, zijn aangestelde of zijn lasthebber die, in\nstrijd met de voormelde wet van 24 juli 1987 :\n1° een uitzendkracht ter beschikking stelt van een gebruiker buiten de wettelijk toegestane gevallen of zonder\nnaleving van de procedure bepaald in de wet of in een door de Koning algemeen verbindend verklaarde\ncollectieve arbeidsovereenkomst van de Nationale Arbeidsraad;"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-28e737ed3e0a86e01120dae5","quote":"Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken\nwerknemers."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-f83570e48e24519b97fc0c0e","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken"},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-381bc7d030a8c47e3746ed9c","quote":"§ 1. Bij tijdelijke vermeerdering van werk is uitzendarbeid toegelaten met de voorafgaande instemming van de"},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0f47bc3fc09a20bb78d27ca8","quote":"Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van"},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3f42e6502d22a659f9a8bdda","quote":"§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden"},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-b0b869de6fdacfd6e283e798","quote":"§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht"},{"id":"e12","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-b0b869de6fdacfd6e283e798","quote":"in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden."},{"id":"e13","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-"},{"id":"e14","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"}],"actor":{"text":"Temporary work agencies (making agency workers available to users) and users (employing agency workers).","evidenceIds":["e1"]},"action":{"text":"Agencies may make agency workers available, and users may employ them, only for the performance of temporary work meant in or permitted under art. 1 of the Act.","evidenceIds":["e1"]},"conditions":[{"text":"Criminal side, user: employing an agency worker outside the legally permitted cases, or without the procedure laid down in the Act or in a generally binding National Labour Council agreement, is a level 2 offence (Social Penal Code art. 176 § 3, 1°); the fine is multiplied by the number of workers concerned.","evidenceIds":["e2","e5"]},{"text":"Criminal side, agency: making an agency worker available to a user outside the legally permitted cases, or without that procedure, is a level 2 offence (Social Penal Code art. 176 § 2, 1°); the fine is multiplied by the number of workers concerned.","evidenceIds":["e3","e4"]},{"text":"Construction: the generally binding PC 124 agreement of 4 December 2014 (in force from 1 October 2014, indefinite duration) allows agency work in construction in three cases only.","evidenceIds":["e6","e7"]},{"text":"Procedure under National Labour Council agreement no. 108 (coordinated with no. 108/2): agency work for a temporary increase in work needs the prior consent of the user's union delegation (art. 10 § 1); an agency may not employ or keep agency workers at a user during a strike or lock-out (art. 19).","evidenceIds":["e8","e9"]},{"text":"Construction under agreement no. 108: art. 11 sets special conditions for agency work at undertakings of Joint Committee 124: no daily agency contract (§ 1) and, for a temporary increase in work, at most six months in the same construction undertaking (§ 2). Art. 7 § 4 says the section on agency replacement of a worker whose contract ended cannot be applied to agency work for those undertakings.","evidenceIds":["e10","e11","e12","e13"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-a31bbc9bbc5890e622724305).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, Joint Committee 322 agreements and case law were not read. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Civil consequence: a user who employs an agency worker in breach of art. 21 is deemed bound to that worker by an open-ended contract (art. 20, 2°; lk-7617a483-8306-4b02-a0d1-0e82138c4c13). The permitted reasons themselves are in art. 1 (lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc); the PC 124 three cases are recorded in lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5.","The procedure for users without a union delegation under agreement no. 108 (arts. 8 and 10 § 2, through the Fund for Existence Security of agency workers) is not recorded. The royal decrees making agreements no. 108, 108/2 and 108/3 generally binding are not archived; no. 108/3 (29 November 2022) changes only art. 34 § 1, 2° and does not affect the articles recorded here.","The archived consolidation shows no amendment note for art. 21, so it appears to keep its 1987 wording; the Act's general entry into force (30 August 1987) is taken from the archived Justel title block (e14).","Split from the compound record lk-c6511ff1-f178-42db-a812-00269de912c9, which joined Temporary Work Act arts. 20, 21 and 23. The entry into force of 30 August 1987 comes from the archived Justel title block of the Act (e14).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"1987-08-30","evidenceIds":["e14"],"note":"General entry into force of the Act of 24 July 1987 according to the archived Justel title block ('Inwerkingtreding : 30 augustus 1987'); art. 21 carries no amendment note in the archived consolidation. No article-specific commencement provision was found in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c6511ff1-f178-42db-a812-00269de912c9","evidenceIds":["e1"],"note":"Atomic successor: the art. 21 restriction on agencies and users, with its criminal sanctions and the sector procedure conditions the original recorded."},{"type":"DEPENDS_ON","target":"lk-c13ab6a3-eac4-4942-99e8-43e50b82dcfc","evidenceIds":["e1"],"note":"Art. 21 allows agency work only for 'een in artikel 1 bedoelde of toegelaten tijdelijke arbeid', the temporary work defined in art. 1 (target)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b; excerpt; retrieve the complete passage with source.passages)

```text
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de
[... 556 more characters]
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (cited by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
[16 § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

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

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (cited by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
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
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (cited by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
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
```

### social-security-act-1969 p-b6ff24808159ae86777dbf21 (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
17) teelt van andere meerjarige gewassen;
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
```

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (cited by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### social-security-act-1969 p-6b2cc2930a5bc682b64a5828 (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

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

### subcontracting-act-2024-05-15 p-e3ddb0a734da9870ca4be8e1 (context by lk-5ecbc2c1-e122-4669-ac15-610ec208a24b)

```text
Art. 202. In artikel 12 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden ", waarvan hij de verwerkingsverantwoordelijke is," ingevoegd tussen de woorden "gegevensbanken" en de woorden "ter beschikking";
2° het wordt aangevuld met een paragraaf 4, luidende:
" § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.".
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

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13, lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### temporary-work-act-1987 p-83b6f4c0b6525891177bdedb (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13, lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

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

### temporary-work-act-1987 p-39a3c8128c903413f00bfe78 (cited by lk-7617a483-8306-4b02-a0d1-0e82138c4c13, lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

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

### temporary-work-act-1987 p-e68014e152d7be0b110948e8 (context by lk-7617a483-8306-4b02-a0d1-0e82138c4c13, lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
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

### dimona-royal-decree-2002-recopy-2026-12 p-f96bb6e19d102acafe9002eb (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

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

### temporary-work-act-1987 p-ad47de17d0ff53445db92f54 (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Art. 20quater.[1 Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan Belgi�, door een uitzendkracht die ter beschikking gesteld wordt door een in Belgi� gevestigde gebruiker, dan moet de gebruiker het uitzendbureau, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze meedelen in welke andere staat of staten dan Belgi� deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<Ingevoegd bij W 2020-06-12/05, art. 14, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 25, 031; Inwerkingtreding : 11-07-2022>
Afdeling 4. - Reglementering van de tewerkstelling van uitzendkrachten.
```

### temporary-work-act-1987 p-a31bbc9bbc5890e622724305 (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Art. 21. De uitzendbureaus mogen alleen dan uitzendkrachten ter beschikking van gebruikers stellen en deze mogen alleen dan uitzendkrachten tewerkstellen wanneer het gaat om de uitvoering van een in artikel 1 bedoelde of toegelaten tijdelijke arbeid.
```

### temporary-work-act-1987 p-b100980d1bb68465bf25387c (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Art. 22.De Koning kan, op voorstel van het paritair comit� waaronder de gebruikende ondernemingen ressorteren of van de Nationale Arbeidsraad indien geen paritair comit� werd opgericht, indien het paritair comit� niet werkt of indien het gaat om verschillende bedrijfstakken, bepalen dat de prestaties van de door een gebruiker tewerkgestelde uitzendkrachten vergeleken met de prestaties van het vast personeel van die gebruiker, niet hoger mogen liggen dan een bepaald aantal, uitgedrukt in absolute cijfers, in een percentage of een combinatie van die twee formules.
```

### social-penal-code-2010 p-28e737ed3e0a86e01120dae5 (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 2. Met een sanctie van niveau 2 wordt bestraft, het uitzendbureau, zijn aangestelde of zijn lasthebber die, in
strijd met de voormelde wet van 24 juli 1987 :
1° een uitzendkracht ter beschikking stelt van een gebruiker buiten de wettelijk toegestane gevallen of zonder
naleving van de procedure bepaald in de wet of in een door de Koning algemeen verbindend verklaarde
collectieve arbeidsovereenkomst van de Nationale Arbeidsraad;
2° een uitzendkracht ter beschikking stelt van een gebruiker in de beroepscategorieën of bedrijfstakken
waarvoor uitzendarbeid door de Koning niet is toegestaan.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
```

### social-penal-code-2010 p-f83570e48e24519b97fc0c0e (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 3. Met een sanctie van niveau 2 wordt bestraft, de gebruiker, zijn aangestelde of zijn lasthebber, die in
overtreding met voormelde wet van 24 juli 1987 :
1° een uitzendkracht heeft tewerkgesteld buiten de wettelijk toegelaten gevallen of zonder naleving van de
procedure voorzien in de wet of in en door de Koning algemeen verbindend verklaarde collectieve
arbeidsovereenkomst van de Nationale Arbeidsraad;
2° een uitzendkracht heeft tewerkgesteld in de beroepscategorieën of bedrijfstakken waarvoor uitzendarbeid
niet door de Koning is toegestaan
[1 3° aan het uitzendbureau onjuiste inlichtingen verstrekt betreffende het paritair comité waaronder hij
ressorteert of betreffende de lonen van de vaste werknemers.]1
[2 4° het uitzendkantoor niet, schriftelijk of op elektronische wijze, de informatie, bedoeld in artikel 18 van de
voormelde wet van 24 juli 1987, meegedeeld heeft;
5° het uitzendkantoor niet, vóór de aanvang van de uitvoering van de arbeidsprestaties bedoeld in artikel
20quater van de voormelde wet van 24 juli 1987, schriftelijk of op elektronische wijze de informatie bedoeld in
hetzelfde artikel 20quater meegedeeld heeft.]2
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
Pagina 96 van 130 Copyright Belgisch S taatsblad 10-09-2026
werknemers.
----------
(1)<W 2016-02-29/09, art. 27, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2020-06-12/05, art. 20, 046; Inwerkingtreding : 30-07-2020>
```

### social-penal-code-2010 p-7cefab9a225d3191cdfe4826 (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
(3)<W 2024-05-15/19, art. 91, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-5e4000be00b14e4365d41b9f (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 1. [3 ...]3
[3 § 1/1. Met een sanctie van niveau 3 wordt bestraft, het uitzendbureau, zijn aangestelde of zijn lasthebber die,
in strijd met de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking
stellen van werknemers ten behoeve van gebruikers:
1° voor de periodes zonder uitzendopdracht aan de uitzendkracht, die op grond van een
arbeidsovereenkomst voor onbepaalde tijd wordt tewerkgesteld, niet het minimum gewaarborgd uurloon betaald
heeft voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een
gebruiker;
2° aan een uitzendkracht een loon betaald heeft dat lager is dan dat waarop hij recht zou gehad hebben als hij
onder dezelfde voorwaarden als vaste werknemer aangeworven was door de gebruiker, buiten de gevallen die
toegelaten zijn door een binnen het Paritair Comité voor de uitzendarbeid afgesloten en door de Koning algemeen
verbindend verklaarde collectieve arbeidsovereenkomst.
Wat de in het eerste lid bedoelde inbreuken betreft, wordt de geldboete vermenigvuldigd met het aantal
betrokken werknemers.]3
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### nar-cao-108-temporary-work-coordinated p-eddb797ce9a752b9b496feeb (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Artikel 10
```

### nar-cao-108-temporary-work-coordinated p-381bc7d030a8c47e3746ed9c (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 1. Bij tijdelijke vermeerdering van werk is uitzendarbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de gebruiker de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De gebruiker moet in zijn aanvraag het aantal betrokken uitzendkrachten vermelden evenals de periode ge-
durende welke de uitzendarbeid zal worden uitgeoefend.
De aanvraag mag een periode van meer dan één kalendermaand bestrijken; ze is telkens hernieuwbaar.
cao 108/8. 24.07.2018
De instemming van de vakbondsafvaardiging heeft zowel betrekking op het aantal betrokken uitzendkrach-
ten als op de periode gedurende welke de uitzendarbeid uitgeoefend zal worden.
```

### nar-cao-108-temporary-work-coordinated p-a28af2f0aa0f02a143b2ef44 (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging zal alleen een beroep kunnen worden gedaan op
uitzendarbeid om te beantwoorden aan een tijdelijke vermeerdering van werk voor een periode van ten
hoogste zes maanden, verlengbaar met een duur van zes maanden, voor zover dezelfde procedure wordt
nageleefd als deze bepaald in artikel 8, §§ 3 tot 7 van deze overeenkomst.
Het uitzendbureau dat de terbeschikkingstelling van een uitzendkracht wegens tijdelijke vermeerdering
van werk na twaalf maanden met een maximum van zes maanden wenst te verlengen, moet daartoe een
aanvraag indienen bij de Commissie van goede diensten uiterlijk de 20e van de kalendermaand waarin de
uitzendkracht tien maanden is tewerkgesteld.
Naast de naam en het adres van de gebruiker alsook het nummer van het paritair comité waaronder deze
laatste ressorteert, vermeldt de aanvraag de reden van de verlenging van de terbeschikkingstelling.
Vanaf het ogenblik dat de representatieve werknemersorganisaties die vertegenwoordigd zijn in de
Commissie van goede diensten, op de hoogte zijn van de aanvraag beschikken zij over een termijn van
drie weken om hun instemming te verlenen of zich tegen de verlenging te verzetten. Bij ontstentenis van
een antwoord binnen de vastgestelde termijn wordt de aanvraag geacht te zijn toegestaan.
```

### nar-cao-108-temporary-work-coordinated p-0bb63667885595a02d36714a (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Artikel 18
De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten
van de Europese Commissie ter uitvoering van werkzaamheden in de administratieve en sociale diensten, alsme-
de in de restaurantsector, onder de volgende voorwaarden :
- de uitzendkracht kan zonder onderbreking niet langer dan zes maanden ter beschikking gesteld worden van
de Europese Commissie; een nieuwe tewerkstelling als uitzendkracht kan slechts gebeuren na een onderbre-
king van ten minste een maand;
- van deze beperking kan worden afgeweken wanneer de uitzendkracht deelneemt aan een vergelijkend exa-
men georganiseerd door de Europese Commissie;
- de beperking bedoeld in het eerste streepje is niet van toepassing wanneer uitzendkrachten in dienst genomen
zijn voor bijzondere arbeidsprestaties waartoe wordt besloten door de communautaire overheden, in het kader
van een arbeidsovereenkomst voor een duidelijk omschreven werk;
- in geval van toelating tot het in het tweede streepje bedoeld vergelijkend examen zal de tewerkstelling van de
uitzendkracht een einde nemen uiterlijk drie maanden nadat de uitslagen zijn meegedeeld.
cao 108/11. 24.07.2018
Afdeling IV - Staking of lock-out
```

### nar-cao-108-temporary-work-coordinated p-0f47bc3fc09a20bb78d27ca8 (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Artikel 19
Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van
staking of lock-out.
Evenmin mogen uitzendkrachten tewerkgesteld of aan het werk gehouden worden bij weigering of bij gebrek aan
een akkoord, zoals bedoeld bij de artikelen 4, 5, 8, § 2 en 10, § 1 van deze overeenkomst, of bij niet-naleving van de
procedures bedoeld bij artikel 8, §§ 3 en 4 en artikel 10, §§ 2 en 3 van deze overeenkomst.
Afdeling V - Bijzondere bepaling
```

### nar-cao-108-temporary-work-coordinated p-9c4d9f2f7bbaeb911a91c4a6 (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Artikel 20
Voor de toepassing van de cao-bepalingen met betrekking tot de vakbondsafvaardigingen komen de ter beschikking
van een gebruikende onderneming gestelde uitzendkrachten eveneens in aanmerking voor de berekening van de
personeelssterkte van die onderneming.
Het eerste lid geldt niet voor de uitzendkrachten die vaste werknemers vervangen, als bedoeld bij artikel 1, § 2, 1°
van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van
werknemers ten behoeve van gebruikers.
HOOFDSTUK IV - INFORMATIEVERSTREKKING EN CONTROLE
```

### nar-cao-108-temporary-work-coordinated p-250f2dee20ae3823a1c11069 (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Artikel 11
Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124
voor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen
wat de duur en de procedure van die tijdelijke arbeid betreft.
```

### nar-cao-108-temporary-work-coordinated p-3f42e6502d22a659f9a8bdda (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden
gesloten.
```

### nar-cao-108-temporary-work-coordinated p-b0b869de6fdacfd6e283e798 (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht
in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden.
cao 108/9. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-32372adc565cf99577b97e49 (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 3. In afwijking van artikel 10, § 1, dat van toepassing is op ondernemingen met een vakbondsafvaardiging,
is de gebruiker die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf vrijgesteld van de
verplichting om de ambtenaar bedoeld in artikel 4, § 2 van de voorafgaande instemming van de
vakbondsafvaardiging op de hoogte te brengen, indien het uitzendbureau actief in het bouwbedrijf aan
de RSZ werd medegedeeld als onderaannemer, overeenkomstig de bepalingen van artikel 30 bis, §§ 7 tot
9 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de
maatschappelijke zekerheid der arbeiders.
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-ffc468d7-19bc-465f-b79a-4efaba0fa3ae)

```text
Artikel 8
```

