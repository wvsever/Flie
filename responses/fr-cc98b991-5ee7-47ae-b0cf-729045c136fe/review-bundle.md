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
  "seconds": 12.2,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846

- inputSha256: `42ce13b4afdf13b126a70670586db848925e8cbdfa20dfcaf8900041f07c2f03`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-gazette/p-f22e114e9d0406cf288d5889 (cited), programme-act-2006-12-27-gazette/p-eb69082d36445aea0e4ce2b4 (cited), programme-act-2006-12-27-gazette/p-b258444eaa049fab798981bd (context), limosa-trainees-act-2013-11-11/p-738736a51977e17e449658c2 (context), limosa-trainees-act-2013-11-11/p-d5daa6f2190e0069043f05e0 (cited), limosa-trainees-act-2013-11-11/p-025989938e4a0764f37a5a4b (context), limosa-trainees-act-2013-11-11/p-0c2949054e5580e3964ee3b8 (context), limosa-trainees-act-2013-11-11/p-bbd8cffdf2a533225d752d53 (cited), limosa-trainees-act-2013-11-11/p-feadb1c9ce4a0198e7e06eca (context), programme-act-2006-12-27-gazette/p-b2a0d728185997bdc4c7849b (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), programme-act-2006-12-27-gazette/p-91cecdf207e737558c13908b (context), programme-act-2006-12-27-gazette/p-e4ead5edf3c99c17471ce635 (cited), programme-act-2006-12-27-gazette/p-94b6434a273b23af757c5857 (context), programme-act-2006-12-27-gazette/p-ad2369c3f0a4dabdb5fa3780 (context), programme-act-2006-12-27-gazette/p-077993a5c057b8f6ea7d10a9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846","kind":"exception","title":"Programme Act (I) 2006 art. 139, third paragraph (original text, chapter in force from 1 April 2007): when the employer, its appointee or agent cannot make the Limosa declaration for a posted worker electronically, it may be sent to RSZ by fax or letter following RSZ's arrangements","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-eb69082d36445aea0e4ce2b4","quote":"Wanneer de werkgever of een aangestelde of zijn lasthebber of de gedetacheerde stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt, in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst."},{"id":"e2","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-d5daa6f2190e0069043f05e0","quote":"in het derde lid worden de woorden \"of de gedetacheerde stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt,\" opgeheven."},{"id":"e3","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-bbd8cffdf2a533225d752d53","quote":"Art. 13. Deze wet heeft uitwerking met ingang van 1 juli 2013."},{"id":"e4","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-f22e114e9d0406cf288d5889","quote":"De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd"},{"id":"e6","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"die door hun werkgever geleverd werden"},{"id":"e7","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e4ead5edf3c99c17471ce635","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e8","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-077993a5c057b8f6ea7d10a9","quote":"verstrijkt de termijn voor het doen van de verplichte melding 6 maanden na de inwerkingtreding van dit hoofdstuk."},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"The employer of a posted worker, its appointee (aangestelde) or its agent (lasthebber); until 30 June 2013 also the posted trainee or the trainee's institution.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May send the declaration to the National Social Security Office (RSZ) by fax or by letter, following the arrangements set by RSZ, instead of electronically.","evidenceIds":["e1"]},"conditions":[{"text":"Only when the declarant is unable to make the declaration electronically.","evidenceIds":["e1"]}],"exceptions":[{"text":"Chapter VIII does not apply to the categories of posted workers and their employers excluded by the King under art. 138, second paragraph: Limosa royal decree of 20 March 2007, art. 1 (current wording read), for example specialised technicians doing urgent maintenance or repair of machines or equipment their employer supplied, for at most 5 days a calendar month; the exclusion for initial assembly or first installation of supplied goods (at most eight days) does not apply to construction activities.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Chapter VIII of Title IV (arts. 137-167) entered into force on 1 April 2007 (art. 167). For work in Belgium already started before the entry into force, the deadline for the compulsory declaration expired six months after the chapter entered into force (art. 165, spent transitional rule).","evidenceIds":["e7","e8"]},{"text":"The trainee words of the third paragraph were repealed by art. 4, 2°, of the Act of 11 November 2013, with effect from 1 July 2013 (art. 13).","evidenceIds":["e2","e3"]}],"limitations":["Split in LR5 from lk-ad11ec94-8c45-427a-b96a-bfea4de21a26; passages: p-eb69082d36445aea0e4ce2b4, p-f22e114e9d0406cf288d5889, p-077993a5c057b8f6ea7d10a9, p-e4ead5edf3c99c17471ce635, p-d5daa6f2190e0069043f05e0, p-bbd8cffdf2a533225d752d53, p-d4495f87122afadeb081cf88.","Original Gazette text of 28 December 2006 (programme-act-2006-12-27-gazette, Dutch; French text programme-act-2006-12-27-gazette-fr), read with the Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) and the Limosa royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20, Justel consolidation; only its current wording is archived, so earlier wordings of its exclusions, among them art. 2, 5° to 7°, repealed from 1 January 2019, stay unknown). Historical reading of the 2006 text; force on 16 December 2026 not verified against the Belgian Official Gazette.","Current rule: lk-a322e43e-741e-4047-87ae-9f13d4d84f86 (art. 139 as consolidated); the prior declaration itself (art. 139, first paragraph) is lk-13331255-48a8-434a-a8c1-879138db2b42.","The acknowledgment RSZ issues for a fax or letter declaration is in lk-8dc72301-da21-4c3f-bb3e-54f54e587566.","LR5 improvement 2026-12-16: split from the compound record lk-ad11ec94-8c45-427a-b96a-bfea4de21a26, which a blind Opus initial review (run-lr5-opus-w13-c192-b, package lp-c1922cd020fb0fb05d8887fd) found bundled independently amendable rules; this record states the fax or letter fallback of art. 139, third paragraph. Scope (art. 138 and the Limosa royal decree exclusions), entry into force (art. 167) and the spent transition (art. 165) added; quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ad11ec94-8c45-427a-b96a-bfea4de21a26","evidenceIds":["e1"],"note":"Atomic successor: art. 139, third paragraph (fax or letter fallback when electronic declaration is impossible)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e9","e3","e2","e7"],"note":"Start of the current list of excluded workers in art. 1 of the Limosa royal decree of 20 March 2007, to which the exception in this record refers. Only point 1° on international transport changed then; the two exclusions quoted here are older. The words on trainees were removed with effect from 1 July 2013, and art. 139 of the Programme Act (I) of 27 December 2006 applies since 1 April 2007 (art. 167)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8dc72301-da21-4c3f-bb3e-54f54e587566

- inputSha256: `8f1e89c0de6ad4e770bed274b4957a2aefd3273f957efcb32aa2ed8513fd4ca3`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-gazette/p-f22e114e9d0406cf288d5889 (cited), programme-act-2006-12-27-gazette/p-eb69082d36445aea0e4ce2b4 (cited), programme-act-2006-12-27-gazette/p-b258444eaa049fab798981bd (context), programme-act-2006-12-27-gazette/p-b2a0d728185997bdc4c7849b (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), programme-act-2006-12-27-gazette/p-91cecdf207e737558c13908b (context), programme-act-2006-12-27-gazette/p-e4ead5edf3c99c17471ce635 (cited), programme-act-2006-12-27-gazette/p-94b6434a273b23af757c5857 (context), programme-act-2006-12-27-gazette/p-ad2369c3f0a4dabdb5fa3780 (context), programme-act-2006-12-27-gazette/p-077993a5c057b8f6ea7d10a9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8dc72301-da21-4c3f-bb3e-54f54e587566","kind":"obligation","title":"Programme Act (I) 2006 art. 139, fourth paragraph (original text, chapter in force from 1 April 2007): the declarant of a Limosa declaration for a posted worker receives a receipt under art. 3 of the Act of 24 February 2003; for a fax or letter declaration RSZ issues an acknowledgment by fax or letter on a model it sets","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-eb69082d36445aea0e4ce2b4","quote":"Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003"},{"id":"e2","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-eb69082d36445aea0e4ce2b4","quote":"Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt."},{"id":"e3","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-f22e114e9d0406cf288d5889","quote":"De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt"},{"id":"e4","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"die door hun werkgever geleverd werden"},{"id":"e6","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e4ead5edf3c99c17471ce635","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e7","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-077993a5c057b8f6ea7d10a9","quote":"verstrijkt de termijn voor het doen van de verplichte melding 6 maanden na de inwerkingtreding van dit hoofdstuk."},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"The National Social Security Office (RSZ), towards the declarant of the art. 139 declaration.","evidenceIds":["e1","e2"]},"action":{"text":"Once the declaration is made, the declarant receives a receipt (ontvangstbewijs) in accordance with art. 3 of the Act of 24 February 2003; where the declaration was made by fax or letter, RSZ issues an acknowledgment of receipt by fax or letter on a model it sets.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Chapter VIII does not apply to the categories of posted workers and their employers excluded by the King under art. 138, second paragraph: Limosa royal decree of 20 March 2007, art. 1 (current wording read), for example specialised technicians doing urgent maintenance or repair of machines or equipment their employer supplied, for at most 5 days a calendar month; the exclusion for initial assembly or first installation of supplied goods (at most eight days) does not apply to construction activities.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Chapter VIII of Title IV (arts. 137-167) entered into force on 1 April 2007 (art. 167). For work in Belgium already started before the entry into force, the deadline for the compulsory declaration expired six months after the chapter entered into force (art. 165, spent transitional rule).","evidenceIds":["e6","e7"]}],"limitations":["Split in LR5 from lk-ad11ec94-8c45-427a-b96a-bfea4de21a26; passages: p-eb69082d36445aea0e4ce2b4, p-f22e114e9d0406cf288d5889, p-077993a5c057b8f6ea7d10a9, p-e4ead5edf3c99c17471ce635, p-d4495f87122afadeb081cf88.","Original Gazette text of 28 December 2006 (programme-act-2006-12-27-gazette, Dutch; French text programme-act-2006-12-27-gazette-fr), read with the Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) and the Limosa royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20, Justel consolidation; only its current wording is archived, so earlier wordings of its exclusions, among them art. 2, 5° to 7°, repealed from 1 January 2019, stay unknown). Historical reading of the 2006 text; force on 16 December 2026 not verified against the Belgian Official Gazette.","Current rule: lk-a322e43e-741e-4047-87ae-9f13d4d84f86 (art. 139 as consolidated); the prior declaration itself (art. 139, first paragraph) is lk-13331255-48a8-434a-a8c1-879138db2b42.","Art. 3 of the Act of 24 February 2003 (content of the electronic receipt) was not read here.","The posted trainee paragraph of art. 139 (second paragraph) and the trainee words of the third paragraph were repealed by art. 4 of the Act of 11 November 2013 with effect from 1 July 2013 (art. 13); trainee parts are history only.","LR5 improvement 2026-12-16: split from the compound record lk-ad11ec94-8c45-427a-b96a-bfea4de21a26, which a blind Opus initial review (run-lr5-opus-w13-c192-b, package lp-c1922cd020fb0fb05d8887fd) found bundled independently amendable rules; this record states the receipt and acknowledgment of art. 139, fourth paragraph. Scope (art. 138 and the Limosa royal decree exclusions), entry into force (art. 167) and the spent transition (art. 165) added; quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ad11ec94-8c45-427a-b96a-bfea4de21a26","evidenceIds":["e1"],"note":"Atomic successor: art. 139, fourth paragraph (receipt and fax or letter acknowledgment)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e8","e6"],"note":"Start of the current list of excluded workers in art. 1 of the Limosa royal decree of 20 March 2007, to which the exception in this record refers. Only point 1° on international transport changed then; the two exclusions quoted here are older. The quoted paragraph of art. 139 of the Programme Act (I) of 27 December 2006 itself applies since 1 April 2007 (art. 167)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0

- inputSha256: `8576fd9909dc6167ef9a2471b5b33670f824c4867667efae65f2b98e6a983ab5`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-gazette/p-f22e114e9d0406cf288d5889 (cited), programme-act-2006-12-27-gazette/p-eb69082d36445aea0e4ce2b4 (cited), programme-act-2006-12-27-gazette/p-b258444eaa049fab798981bd (context), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (cited), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context), programme-act-2006-12-27-gazette/p-b2a0d728185997bdc4c7849b (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), programme-act-2006-12-27-gazette/p-91cecdf207e737558c13908b (context), programme-act-2006-12-27-gazette/p-e4ead5edf3c99c17471ce635 (cited), programme-act-2006-12-27-gazette/p-94b6434a273b23af757c5857 (context), programme-act-2006-12-27-gazette/p-ad2369c3f0a4dabdb5fa3780 (context), programme-act-2006-12-27-gazette/p-077993a5c057b8f6ea7d10a9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0","kind":"obligation","title":"Programme Act (I) 2006 art. 139, sixth paragraph (original text, chapter in force from 1 April 2007): if the posting of a worker lasts longer than the initially declared duration, the declarant makes a new Limosa declaration before the end of the declared duration","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-eb69082d36445aea0e4ce2b4","quote":"Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen."},{"id":"e3","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-f22e114e9d0406cf288d5889","quote":"De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt"},{"id":"e4","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"die door hun werkgever geleverd werden"},{"id":"e6","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e4ead5edf3c99c17471ce635","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e7","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-077993a5c057b8f6ea7d10a9","quote":"verstrijkt de termijn voor het doen van de verplichte melding 6 maanden na de inwerkingtreding van dit hoofdstuk."},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"The declarant of the art. 139 declaration (the employer, its appointee or its agent; until 30 June 2013 also the posted trainee or the trainee's institution).","evidenceIds":["e1"]},"action":{"text":"Makes a new declaration.","evidenceIds":["e1"]},"conditions":[{"text":"The posting lasts longer than the duration initially declared.","evidenceIds":["e1"]}],"exceptions":[{"text":"Chapter VIII does not apply to the categories of posted workers and their employers excluded by the King under art. 138, second paragraph: Limosa royal decree of 20 March 2007, art. 1 (current wording read), for example specialised technicians doing urgent maintenance or repair of machines or equipment their employer supplied, for at most 5 days a calendar month; the exclusion for initial assembly or first installation of supplied goods (at most eight days) does not apply to construction activities.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Before the end of the declared duration.","evidenceIds":["e1","e2"]},{"text":"Chapter VIII of Title IV (arts. 137-167) entered into force on 1 April 2007 (art. 167). For work in Belgium already started before the entry into force, the deadline for the compulsory declaration expired six months after the chapter entered into force (art. 165, spent transitional rule).","evidenceIds":["e6","e7"]}],"limitations":["Split in LR5 from lk-ad11ec94-8c45-427a-b96a-bfea4de21a26; passages: p-eb69082d36445aea0e4ce2b4, p-aeeef0ced697c0a0d1007aa8, p-f22e114e9d0406cf288d5889, p-077993a5c057b8f6ea7d10a9, p-e4ead5edf3c99c17471ce635, p-d4495f87122afadeb081cf88.","Original Gazette text of 28 December 2006 (programme-act-2006-12-27-gazette, Dutch; French text programme-act-2006-12-27-gazette-fr), read with the Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) and the Limosa royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20, Justel consolidation; only its current wording is archived, so earlier wordings of its exclusions, among them art. 2, 5° to 7°, repealed from 1 January 2019, stay unknown). Historical reading of the 2006 text; force on 16 December 2026 not verified against the Belgian Official Gazette.","Current rule: lk-a322e43e-741e-4047-87ae-9f13d4d84f86 (art. 139 as consolidated); the prior declaration itself (art. 139, first paragraph) is lk-13331255-48a8-434a-a8c1-879138db2b42.","The paragraph reads the same in the consolidation to 4 June 2024.","A missing new declaration on extension is a level 4 offence from 1 July 2024 (Social Penal Code art. 182, § 1, 4°), recorded in lk-39faef93-3381-4c7b-913d-b8d620f0baeb; not restated here.","The posted trainee paragraph of art. 139 (second paragraph) and the trainee words of the third paragraph were repealed by art. 4 of the Act of 11 November 2013 with effect from 1 July 2013 (art. 13); trainee parts are history only.","LR5 improvement 2026-12-16: split from the compound record lk-ad11ec94-8c45-427a-b96a-bfea4de21a26, which a blind Opus initial review (run-lr5-opus-w13-c192-b, package lp-c1922cd020fb0fb05d8887fd) found bundled independently amendable rules; this record states the new declaration on extension of art. 139, sixth paragraph. Scope (art. 138 and the Limosa royal decree exclusions), entry into force (art. 167) and the spent transition (art. 165) added; quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ad11ec94-8c45-427a-b96a-bfea4de21a26","evidenceIds":["e1"],"note":"Atomic successor: art. 139, sixth paragraph (new declaration before the end of the declared duration)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e8","e6"],"note":"Start of the current list of excluded workers in art. 1 of the Limosa royal decree of 20 March 2007, to which the exception in this record refers. Only point 1° on international transport changed then; the two exclusions quoted here are older. The quoted paragraph of art. 139 of the Programme Act (I) of 27 December 2006 itself applies since 1 April 2007 (art. 167)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-13331255-48a8-434a-a8c1-879138db2b42

- inputSha256: `0b175220e301252057abb7a2996890a6f2d562af00f4ec4def363ed7b96b8001`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-3fa4273b5a697cefbb33a51f (context), programme-act-2006-limosa/p-13348c4dcb72b2d88eddd8dc (cited), programme-act-2006-limosa/p-cc5b7f2bbc1587a0ff64fce2 (cited), programme-act-2006-limosa/p-156fcbfeca561e666804f27b (context), programme-act-2006-limosa/p-e439c469e63e73eed64fcab6 (context), programme-act-2006-limosa/p-18ee5fdb1ae08ed61a43e514 (cited), programme-act-2006-limosa/p-0612905ad5d04cf5c2cc4e82 (context), programme-act-2006-12-27-gazette/p-f22e114e9d0406cf288d5889 (context), programme-act-2006-12-27-gazette/p-eb69082d36445aea0e4ce2b4 (cited), programme-act-2006-12-27-gazette/p-b258444eaa049fab798981bd (context), programme-act-2006-12-27-gazette-fr/p-af6445d8deb6fc22157f3b4b (context), programme-act-2006-12-27-gazette-fr/p-34b6cf0775de0c84a0b6e7ef (cited), programme-act-2006-12-27-gazette-fr/p-f8f5022b4089a462b804ed28 (context), limosa-trainees-act-2013-11-11/p-738736a51977e17e449658c2 (context), limosa-trainees-act-2013-11-11/p-d5daa6f2190e0069043f05e0 (cited), limosa-trainees-act-2013-11-11/p-025989938e4a0764f37a5a4b (context), limosa-trainees-act-2013-11-11/p-0c2949054e5580e3964ee3b8 (context), limosa-trainees-act-2013-11-11/p-bbd8cffdf2a533225d752d53 (cited), limosa-trainees-act-2013-11-11/p-feadb1c9ce4a0198e7e06eca (context), chamber-doc-51-2773-001/p-b8e2753a24b3fd6db740567b (context), chamber-doc-51-2773-001/p-f6b18f74776d1497e6da064d (cited), chamber-doc-51-2773-001/p-46094611b353c5f394e50525 (context), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), programme-act-2006-12-27-gazette/p-91cecdf207e737558c13908b (context), programme-act-2006-12-27-gazette/p-e4ead5edf3c99c17471ce635 (cited), programme-act-2006-12-27-gazette/p-94b6434a273b23af757c5857 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13331255-48a8-434a-a8c1-879138db2b42","kind":"obligation","title":"Programme Act (I) 2006 art. 139 (2006 text; wording unchanged in the consolidation to 4 June 2024): employer of a posted employee makes an electronic Limosa prior declaration to RSZ before the employment starts","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-13348c4dcb72b2d88eddd8dc","quote":"Art. 139. Voorafgaandelijk aan de tewerkstelling van een werkne"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-13348c4dcb72b2d88eddd8dc","quote":"mer gedetacheerd op het Belgische grondgebied moet zijn werkgever of"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-13348c4dcb72b2d88eddd8dc","quote":"een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-13348c4dcb72b2d88eddd8dc","quote":"Zekerheid een elektronische melding doen, opgemaakt overeenkomstig"},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-cc5b7f2bbc1587a0ff64fce2","quote":"artikel 140, volgens de modaliteiten bepaald door de Koning."},{"id":"e6","sourceId":"programme-act-2006-limosa","passageId":"p-18ee5fdb1ae08ed61a43e514","quote":"2° gedetacheerde werknemers : de personen bedoeld in punt 1° die in"},{"id":"e7","sourceId":"programme-act-2006-limosa","passageId":"p-18ee5fdb1ae08ed61a43e514","quote":"België tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,"},{"id":"e8","sourceId":"programme-act-2006-limosa","passageId":"p-18ee5fdb1ae08ed61a43e514","quote":"a) gewoonlijk werken op het grondgebied van een of meer andere"},{"id":"e9","sourceId":"programme-act-2006-limosa","passageId":"p-18ee5fdb1ae08ed61a43e514","quote":"b) zijn aangeworven in een ander land dan België;"},{"id":"e10","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-eb69082d36445aea0e4ce2b4","quote":"Art. 139. Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning."},{"id":"e11","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-34b6cf0775de0c84a0b6e7ef","quote":"l'article 140, selon les modalit"},{"id":"e12","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-d5daa6f2190e0069043f05e0","quote":"Art. 4. In artikel 139 van dezelfde wet worden de volgende wijzigingen aangebracht :"},{"id":"e13","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-d5daa6f2190e0069043f05e0","quote":"het tweede lid wordt opgeheven;"},{"id":"e14","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-bbd8cffdf2a533225d752d53","quote":"Art. 13. Deze wet heeft uitwerking met ingang van 1 juli 2013."},{"id":"e15","sourceId":"chamber-doc-51-2773-001","passageId":"p-f6b18f74776d1497e6da064d","quote":"den op het Belgische grondgebied effectief aangevan-"},{"id":"e16","sourceId":"chamber-doc-51-2773-001","passageId":"p-f6b18f74776d1497e6da064d","quote":"kunnen de melding rechtsgeldig doen. Dit verhoogt de"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e18","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e4ead5edf3c99c17471ce635","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."}],"actor":{"text":"The employer of an employee posted to Belgian territory, or the employer's appointee (aangestelde) or agent (lasthebber).","evidenceIds":["e2","e3","e10","e11"]},"action":{"text":"Must make an electronic declaration (melding) to the National Social Security Office (RSZ), drawn up in accordance with art. 140, under the arrangements set by the King.","evidenceIds":["e3","e4","e5","e10"]},"conditions":[{"text":"The worker is a posted employee: a person working for pay under another's authority who performs work in Belgium temporarily or partially and who either habitually works in one or more countries other than Belgium or was recruited in a country other than Belgium (art. 137, 2°, cited as context).","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"Before the start of the posted employee's employment on Belgian territory.","evidenceIds":["e1","e2","e10"]},{"text":"The first paragraph has not been amended: the Act of 11 November 2013 (art. 4, effect from 1 July 2013 under art. 13) repealed only the second paragraph (trainees) and the trainee words in the third paragraph of art. 139.","evidenceIds":["e12","e13","e14"]},{"text":"Explanatory memorandum of the bill (Chamber document 51 2773/001, p. 96, not law): the declaration must be made before the work in Belgium effectively starts, to avoid 'first-day declarations', and the foreign employer, its appointee or, for example, a Belgian agent can validly make it.","evidenceIds":["e15","e16"]}],"limitations":["Checked 8 December 2026 against programme-act-2006-12-27 (Justel consolidation, text to 4 June 2024) and on 10 December 2026 against the Gazette page of 28 December 2006 in Dutch and French (programme-act-2006-12-27-gazette, -gazette-fr) and the Act of 11 November 2013: the first paragraph of art. 139 reads the same in the Gazette, in the workinginbelgium copy (programme-act-2006-limosa, registry status SUPERSEDED) and in the consolidation. The consolidated reading is lk-a322e43e-741e-4047-87ae-9f13d4d84f86; a reviewer may reject one of the two as a duplicate.","Exemptions under art. 138, second paragraph, were not read for this proposition; the implementing royal decree of 20 March 2007 is archived as limosa-royal-decree-2007-03-20 and was read on 9 December 2026 (see the follow-up below); empty exception arrays do not mean that no exemptions exist.","Art. 137, 2° is cited only as supporting context (its passage belongs to another research package). Applicability to a given worker depends on facts not assessed here (applicable social security, exemptions, nature and duration of work).","Research proposition only, reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Historical reading of the 2006 text. Current rule (Justel consolidation to 4 June 2024): lk-a322e43e-741e-4047-87ae-9f13d4d84f86 (arts. 139-140, without trainees since 1 July 2013); sanction for a missing declaration: Social Penal Code art. 182, lk-39faef93-3381-4c7b-913d-b8d620f0baeb.","Follow-up 2026-12-10: the 'wording unchanged' claim is confirmed from the Gazette text itself (Dutch and French; the two versions are equally authentic) and from the amending Act of 11 November 2013 (limosa-trainees-act-2013-11-11, legislation), which touches only the second and third paragraphs; the memorandum of bill 51-2773/001 (parliamentary document, not law) was read for the purpose of the prior declaration. No later amendment of the first paragraph appears in the texts read. Review reset to null because the proposition changed.","Follow-up 2026-12-09: the royal decree of 20 March 2007 is archived as `limosa-royal-decree-2007-03-20` (Justel consolidated) and was read now. Art. 1 excludes eleven categories of posted employees from chapter 8, among them international transport workers (unless doing cabotage in a sector other than road transport), workers doing initial assembly or first installation of delivered goods for up to eight days (not for activities in the construction sector), specialised technicians doing urgent maintenance or repairs on machines their employer delivered (at most five days a calendar month) and participants in meetings in a limited circle (at most 60 days a calendar year); art. 10 defines activities in the construction sector. Art. 4 lists the data of the declaration and art. 5 allows a declaration for up to 12 months for workers regularly active in Belgium and other countries. Consistent with the claims, which record no exception; claims unchanged.","Fable review 2026-12-10: the limitation that said 'review is pending' was brought up to date; claims and evidence unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e17","e18"],"note":"Programme Act (I) of 27 December 2006, art. 167: the chapter enters into force on 1 April 2007. Art. 139 shows no amendment marker. Art. 165 gave a transitional period for work already under way."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3c848726-9eb3-4028-9c32-4d22393f8743

- inputSha256: `5cd60d8f25edaec347074916eb97f62af563d66190c3fad55c18cd92939d6b70`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-e28b4e257da6bc17dd532954 (context), programme-act-2006-limosa/p-dab26c10d933d847aef774f3 (cited), programme-act-2006-limosa/p-ad7a9d641bac43e544f01636 (context), programme-act-2006-limosa/p-e439c469e63e73eed64fcab6 (context), programme-act-2006-limosa/p-18ee5fdb1ae08ed61a43e514 (cited), programme-act-2006-limosa/p-0612905ad5d04cf5c2cc4e82 (context), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context), programme-act-2006-12-27/p-53f4d577d01610752fb647a8 (cited), programme-act-2006-12-27/p-e7119f362778e61cd9ccc021 (context), programme-act-2006-12-27-gazette/p-b258444eaa049fab798981bd (context), programme-act-2006-12-27-gazette/p-96f7a87826124114a3283a88 (cited), programme-act-2006-12-27-gazette/p-88d8bb584ea1229e07310d06 (context), programme-act-2006-12-27-gazette-fr/p-f8f5022b4089a462b804ed28 (context), programme-act-2006-12-27-gazette-fr/p-8b19d889881f918a8754d454 (cited), programme-act-2006-12-27-gazette-fr/p-c933e5eac4520741c13d293a (context), limosa-trainees-act-2013-11-11/p-d5daa6f2190e0069043f05e0 (context), limosa-trainees-act-2013-11-11/p-025989938e4a0764f37a5a4b (cited), limosa-trainees-act-2013-11-11/p-7d96b95e131c1c6af25666c8 (context), limosa-trainees-act-2013-11-11/p-0c2949054e5580e3964ee3b8 (context), limosa-trainees-act-2013-11-11/p-bbd8cffdf2a533225d752d53 (cited), limosa-trainees-act-2013-11-11/p-feadb1c9ce4a0198e7e06eca (context), programme-act-2006-12-27-gazette/p-f85c0de38f11cc3d92ae44fc (context), programme-act-2006-12-27-gazette/p-51d68d6da8bb27531cc90ade (cited), programme-act-2006-12-27-gazette/p-068eb0a675d19d80505adb24 (context), programme-act-2006-errata-2007-02-23/p-ae1fa2e3880cc7a01efff1a3 (context), programme-act-2006-errata-2007-02-23/p-d71b81a2ff823b8119252b89 (cited), programme-act-2006-errata-2007-02-23/p-40432dd12f3580946e6182c2 (context), programme-act-2006-12-27/p-5cd2c7ed933a83293abf43f9 (context), programme-act-2006-12-27/p-ca518fe6d3fe75bc20083a8f (cited), programme-act-2006-12-27/p-1d6f824867549719ff8a485a (context), chamber-doc-51-2773-001/p-48147218d083d2c332f87888 (context), chamber-doc-51-2773-001/p-581bacce5eaf7cb83d9ea5e5 (cited), chamber-doc-51-2773-001/p-a239b82375368e9ce917ab52 (context), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (context), limosa-royal-decree-2007-03-20/p-13461db86d1b0f1c0c8a5cf2 (cited), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c848726-9eb3-4028-9c32-4d22393f8743","kind":"obligation","title":"Programme Act (I) 2006 art. 141 (original text): the Belgian user or client reports posted employees (and, until 30 June 2013, posted trainees) who cannot show the Limosa receipt to RSZ before they start","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"Art. 141. Iedere persoon bij wie of voor wie door personen bedoeld"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"in artikel 137, 2° en 5°, rechtstreeks of via onderaanneming werkzaam"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"heden verricht worden, moet via elektronische weg, voorafgaand aan"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"het begin van de tewerkstelling van deze personen, de identiteitsgege"},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"vens van deze personen die niet in de mogelijkheid zijn het ontvangst"},{"id":"e6","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"bewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit"},{"id":"e7","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale"},{"id":"e8","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"de aangever een ontvangstbewijs overeenkomstig artikel 3 van de"},{"id":"e9","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"De Koning bepaalt de modaliteiten en de groepen gegevens die"},{"id":"e10","sourceId":"programme-act-2006-limosa","passageId":"p-dab26c10d933d847aef774f3","quote":"De Koning kan de personen aanduiden die vrijgesteld zijn van deze"},{"id":"e11","sourceId":"programme-act-2006-limosa","passageId":"p-18ee5fdb1ae08ed61a43e514","quote":"5° gedetacheerde stagiairs : de personen geviseerd in punt 4° die in"},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e13","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-96f7a87826124114a3283a88","quote":"rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid"},{"id":"e14","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-96f7a87826124114a3283a88","quote":"De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting."},{"id":"e15","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-8b19d889881f918a8754d454","quote":"directement ou en sous-traitance"},{"id":"e16","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-025989938e4a0764f37a5a4b","quote":"Art. 5. In artikel 141, eerste lid, van dezelfde wet worden de woorden \"en 5"},{"id":"e17","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-bbd8cffdf2a533225d752d53","quote":"Art. 13. Deze wet heeft uitwerking met ingang van 1 juli 2013."},{"id":"e18","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-51d68d6da8bb27531cc90ade","quote":"b) van 125 tot 1.250 euro, al wie die zich niet schikt naar de bepalingen van artikel 138 van de programmawet (I) van 27 december 2007"},{"id":"e19","sourceId":"programme-act-2006-errata-2007-02-23","passageId":"p-d71b81a2ff823b8119252b89","quote":"bladzijde 75204 : in de tekst van artikel 150"},{"id":"e20","sourceId":"programme-act-2006-errata-2007-02-23","passageId":"p-d71b81a2ff823b8119252b89","quote":"artikel 141 van de programmawet (1) 27 december 2006"},{"id":"e21","sourceId":"programme-act-2006-12-27","passageId":"p-ca518fe6d3fe75bc20083a8f","quote":"b) van 125 tot 1.250 euro, al wie die zich niet schikt naar de bepalingen van (artikel 141 van de programmawet (I) van 27 december 2006)"},{"id":"e22","sourceId":"chamber-doc-51-2773-001","passageId":"p-581bacce5eaf7cb83d9ea5e5","quote":"De aangever ontvangt een ontvangstbewijs dat dienst"},{"id":"e23","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt."},{"id":"e24","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"Art. 8. Zijn vrijgesteld van de verplichting opgelegd door artikelen 141 en 155"}],"actor":{"text":"Every person at whose premises or for whom posted employees (art. 137, 2°; until 30 June 2013 also posted trainees, 5°) perform work, directly or through subcontracting (the end user or client). The words on posted trainees ('en 5°') were removed by art. 5 of the Act of 11 November 2013 with effect from 1 July 2013 (art. 13).","evidenceIds":["e1","e2","e3","e11","e12","e13","e15","e16","e17"]},"action":{"text":"Must report electronically to RSZ the identification data of those posted persons who cannot present the receipt issued under art. 139, fourth paragraph; the reporting person then receives a receipt under art. 3 of the Act of 24 February 2003. The explanatory memorandum of the bill (Chamber document 51 2773/001, not law) says the declarant's receipt serves as proof in case of inspection.","evidenceIds":["e3","e4","e5","e6","e7","e8","e13","e22"]},"conditions":[{"text":"Applies only to posted persons who are unable to present the Limosa receipt of art. 139, fourth paragraph.","evidenceIds":["e5","e6"]},{"text":"Covers work performed directly or through subcontracting for or at the person.","evidenceIds":["e2"]},{"text":"The King sets the arrangements and data groups of this report; RSZ defines their content.","evidenceIds":["e9"]},{"text":"Historical sanction: art. 150 of the 2006 Act added to the Act of 30 June 1971 an administrative fine of EUR 125 to 1,250 for whoever does not comply with the client's duty. The published text referred to 'artikel 138 van de programmawet (I) van 27 december 2007'; the erratum in the Gazette of 23 February 2007 corrects it to art. 141 of the Programme Act (I) of 27 December 2006, and Justel's consolidation reads art. 141 with a reference to that erratum. Today the sanction is Social Penal Code art. 183 (lk-538b2bc3-781a-4a02-b451-c88c7e40ad35).","evidenceIds":["e18","e19","e20","e21"]}],"exceptions":[{"text":"The King may designate persons exempted from this obligation.","evidenceIds":["e10","e14"]},{"text":"Exempted by the King (Limosa royal decree of 20 March 2007, art. 8): any natural person for whom the posted workers or self-employed persons work for strictly private purposes.","evidenceIds":["e23","e24"]}],"timing":[{"text":"Before the start of the employment of those persons.","evidenceIds":["e3","e4"]}],"limitations":["Original Gazette text of 28 December 2006, read in the workinginbelgium copy (programme-act-2006-limosa, registry status SUPERSEDED) and in the Gazette page itself (programme-act-2006-12-27-gazette, Dutch; programme-act-2006-12-27-gazette-fr, French); the consolidation to 4 June 2024 was checked (see the second-reader check below). The data groups of the report are in art. 7 of the Limosa royal decree of 20 March 2007, not read for this proposition.","RSZ guidance that making this report discharges the client's liability is not in this text and is not claimed here.","Exemptions: art. 8 of the Limosa royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20, Justel consolidated) was read and is recorded as an exception (natural persons, strictly private purposes; see also lk-9e090a82-f863-4b13-b302-12c5aa2e9160). Art. 137, 5° is cited as supporting context from another research package.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule.","Second-reader check 2026-12-08: In the archived Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) art. 141 refers only to art. 137, 2°: the words \"en 5°\" (posted trainees) were removed by the Act of 11 November 2013 from 1 July 2013. The rest of the article reads as in the 2006 text. The trainee part of the title and actor is history only.","Follow-up 2026-12-10: read now: the Gazette text of art. 141 (Dutch and French), art. 150 and the erratum of 23 February 2007 (programme-act-2006-errata-2007-02-23, legislation: art. 150 is to read 'artikel 141 van de programmawet (1) 27 december 2006' instead of 'artikel 138 ... 2007'), the Act of 11 November 2013 (limosa-trainees-act-2013-11-11, art. 5 and art. 13: trainees removed from 1 July 2013) and the bill's explanatory memorandum (chamber-doc-51-2773-001, p. 98, not law). The memorandum also says, for the employer's declaration (p. 97), that the receipt 'ontlast de betrokkenen van hun aansprakelijkheid in de context van dit hoofdstuk'; it does not say the same for the client's own report, so RSZ guidance that the client's report discharges the client is still not supported by the Act. The 1971 fine is history: the Act of 30 June 1971 regime for this chapter was replaced by the Social Penal Code; that replacement was not re-read here. Review reset to null because the proposition changed.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Historical reading of the 2006 text. Current rule (Justel consolidation to 4 June 2024): lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667 (art. 141, without trainees since 1 July 2013); sanction for the client who does not report: Social Penal Code art. 183, lk-538b2bc3-781a-4a02-b451-c88c7e40ad35."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e12"],"note":"Art. 141 of the Programme Act (I) of 27 December 2006 has its present wording from 1 July 2013 (Act of 11 November 2013, art. 5). The original wording, which also covered trainees, applied from 1 April 2007."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0

- inputSha256: `dfa3a7b34a6e0679c901fa3efd3178fb2084746ee6ec4d2fbcde8f3466022351`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-f9b218d85d3bef356956d4aa (context), programme-act-2006-limosa/p-b29e4661e4f48b2036c5797f (cited), programme-act-2006-limosa/p-3dedd2dc6e7fe9a660c743ff (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), programme-act-2006-12-27/p-e2aa1f2b9222527f22a4189e (context), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (cited), programme-act-2006-12-27/p-65b7ad063f5d0db8646f82b7 (context), programme-act-2006-12-27-gazette/p-def3153e633d38b2c8109f1b (context), programme-act-2006-12-27-gazette/p-efa66e8ced311b1489cb337c (cited), programme-act-2006-12-27-gazette/p-87642e232cc4d8d32b1e749e (context), limosa-trainees-act-2013-11-11/p-7d96b95e131c1c6af25666c8 (context), limosa-trainees-act-2013-11-11/p-c7cc56ddf76646c3f7a3abfa (cited), limosa-trainees-act-2013-11-11/p-8fae44a66259036b2bb20f37 (context), limosa-trainees-act-2013-11-11/p-0c2949054e5580e3964ee3b8 (context), limosa-trainees-act-2013-11-11/p-bbd8cffdf2a533225d752d53 (cited), limosa-trainees-act-2013-11-11/p-feadb1c9ce4a0198e7e06eca (context), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (context), limosa-royal-decree-2007-03-20/p-13461db86d1b0f1c0c8a5cf2 (cited), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context), chamber-doc-51-2773-001/p-da8fc1386359cf54c53eed10 (context), chamber-doc-51-2773-001/p-07183d57a4276d483acdbac3 (cited), chamber-doc-51-2773-001/p-7bb6c8a4dc351a4307dd05b7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0","kind":"obligation","title":"Programme Act (I) 2006 art. 155 (original text): the user or client reports posted self-employed persons in risk sectors (from 1 January 2019; trainees until 30 June 2013) who cannot show the Limosa receipt to RSVZ before they start","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-b29e4661e4f48b2036c5797f","quote":"Art. 155. Iedere persoon bij wie of voor wie door personen bedoeld"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-b29e4661e4f48b2036c5797f","quote":"in artikel 137, 8° en 10°, rechtstreeks of via onderaanneming werkzaam"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-b29e4661e4f48b2036c5797f","quote":"heden verricht worden, moet via elektronische weg, voorafgaand aan"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-b29e4661e4f48b2036c5797f","quote":"bewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit"},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-b29e4661e4f48b2036c5797f","quote":"hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale"},{"id":"e6","sourceId":"programme-act-2006-limosa","passageId":"p-b29e4661e4f48b2036c5797f","quote":"De Koning kan de personen aanduiden die vrijgesteld zijn van deze"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"behorende tot de in punt 6"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-2609d9a6aa28741b18f1bf4b","quote":"(1)<W 2013-11-11/03, art. 7, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e10","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-efa66e8ced311b1489cb337c","quote":"rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e11","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-efa66e8ced311b1489cb337c","quote":"De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting."},{"id":"e12","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-c7cc56ddf76646c3f7a3abfa","quote":"Art. 7. In artikel 155, eerste lid, van dezelfde wet, worden de woorden \"en 10"},{"id":"e13","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-bbd8cffdf2a533225d752d53","quote":"Art. 13. Deze wet heeft uitwerking met ingang van 1 juli 2013."},{"id":"e14","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"Art. 8. Zijn vrijgesteld van de verplichting opgelegd door artikelen 141 en 155"},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt."},{"id":"e16","sourceId":"chamber-doc-51-2773-001","passageId":"p-07183d57a4276d483acdbac3","quote":"Dit artikel is geïnspireerd op artikel 69 van de wet op"}],"actor":{"text":"Every person at whose premises or for whom posted self-employed persons (art. 137, 8°, limited to risk sectors from 1 January 2019; until 30 June 2013 also posted self-employed trainees, 10°) perform work, directly or through subcontracting.","evidenceIds":["e1","e2","e3","e7","e8","e9","e10","e12","e13"]},"action":{"text":"Must report electronically to RSVZ the identification data of those persons who cannot present the receipt issued under art. 153, fourth paragraph. The bill's memorandum (Chamber document 51 2773/001, p. 105, not law) says the article is modelled on art. 69 of the Economic Reorientation Act of 4 August 1978.","evidenceIds":["e3","e4","e5","e10","e16"]},"conditions":[{"text":"Applies only to persons who cannot present the art. 153 receipt; covers work performed directly or through subcontracting.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"The King may designate persons exempted from this obligation.","evidenceIds":["e6","e11"]},{"text":"Exempted by the King (Limosa royal decree of 20 March 2007, art. 8): any natural person for whom the posted persons work for strictly private purposes.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Before the start of the occupation of those persons.","evidenceIds":["e3"]}],"limitations":["Original Gazette text of 28 December 2006 (registry status SUPERSEDED). The risk-sector limit was verified in the consolidation; see the second-reader check below.","Exemptions designated by the King: art. 8 of the Limosa royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20) was read and is recorded as an exception (see also lk-9e090a82-f863-4b13-b302-12c5aa2e9160). The posting royal decrees of 29 March 2002, 1 April 2007 and 15 July 2020 designate no exemption from art. 155: they concern social documents, the posting periods and the 12-to-18-month notification.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule.","Second-reader check 2026-12-08: In the archived Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) art. 155 refers only to art. 137, 8°: \"en 10°\" (posted self-employed trainees) was removed from 1 July 2013, and art. 137, 8° as in force from 1 January 2019 limits posted self-employed persons to the risk sectors of art. 137, 6° (construction, meat and cleaning under art. 3 of the royal decree of 20 March 2007). The risk-sector limit the earlier limitation left to be verified is therefore confirmed in the archive; the trainee part is history only.","Follow-up 2026-12-10: read now: the Gazette text of art. 155 (programme-act-2006-12-27-gazette; French -gazette-fr), the Act of 11 November 2013 (limosa-trainees-act-2013-11-11, art. 7 and art. 13, legislation: 'en 10°' removed from 1 July 2013), art. 8 of the Limosa royal decree and the bill's memorandum (not law). The earlier limitation that exemptions were not read is resolved. Review reset to null because the proposition changed.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Historical reading of the 2006 text. Current rule (Justel consolidation to 4 June 2024): lk-d00e697b-397c-4417-9bb9-dd1ab133ff68 (art. 155: posted self-employed persons in risk sectors since 1 January 2019, no trainees since 1 July 2013); sanction for the client who does not report: Social Penal Code art. 183, 2°, lk-538b2bc3-781a-4a02-b451-c88c7e40ad35."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e8"],"note":"Latest start of the parts: the limitation to risk sectors in art. 137, 8°, of the Programme Act (I) of 27 December 2006 carries a marker of 1 January 2019 (Act of 16 November 2015, art. 47). An earlier version of the reporting duty applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95e303d4-7fe2-488e-a09b-9ff48893daf9

- inputSha256: `b702de25dd52f9477604ffe2189026be3d54f664d5a8c299f2ddb02378a35654`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-431d71dd042ff7ce3779af7a (context), programme-act-2006-limosa/p-c894f4b171742de75ac24436 (cited), programme-act-2006-limosa/p-03a7a2584610bd58bc13535f (cited), programme-act-2006-limosa/p-2621d42df72c6626c78b57f5 (context), social-documents-royal-decree-5-1978/p-c99ccdd889dd94338146e3a0 (cited), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (cited), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (context), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (context), programme-act-2006-12-27-gazette/p-642110724da37b91d03daa6a (context), programme-act-2006-12-27-gazette/p-7c8ddc8908379382c1423fb0 (cited), programme-act-2006-12-27-gazette/p-e2780def9f4c9b12a9faee91 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-146228e2e93f307060340114 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-27844b92e1ec7025e027307e (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-6a07fc673846f06971e52fbb (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-0e5ab9ab4c83210ad97f190e (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-c01867aeff8952b82293a4e6 (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-2d452b6b8beec60bdfc290ad (context), chamber-doc-51-2773-001/p-7e4deb2a480a6e097166d45e (context), chamber-doc-51-2773-001/p-f3608dcaf5d179732daf6823 (cited), chamber-doc-51-2773-001/p-fe7beacf249b3764c6c8a7be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95e303d4-7fe2-488e-a09b-9ff48893daf9","kind":"obligation","title":"Royal decree No. 5 art. 6sexies: posting employers provide their home-country pay documents on request for one year after the posting (two years in the original text of Programme Act (I) 2006 art. 146), or else keep the Belgian individual account","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-c894f4b171742de75ac24436","quote":"bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-c894f4b171742de75ac24436","quote":"twee jaren, ertoe gehouden de afschriften van de in artikel 6quinquies"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-c894f4b171742de75ac24436","quote":"bedoelde vergelijkbare documenten over te zenden aan de door de"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-c894f4b171742de75ac24436","quote":"Koning aangewezen ambtenaren, op hun verzoek."},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-03a7a2584610bd58bc13535f","quote":"§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde"},{"id":"e6","sourceId":"programme-act-2006-limosa","passageId":"p-03a7a2584610bd58bc13535f","quote":"vergelijkbare documenten niet ter beschikking stellen of verzenden"},{"id":"e7","sourceId":"programme-act-2006-limosa","passageId":"p-03a7a2584610bd58bc13535f","quote":"wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in arti"},{"id":"e8","sourceId":"programme-act-2006-limosa","passageId":"p-03a7a2584610bd58bc13535f","quote":"kel 4, § 1, bedoelde individuele rekening op te stellen en bij te"},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van"},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"n jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek."},{"id":"e12","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel"},{"id":"e13","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"bedoelde individuele rekening op te stellen en bij te houden."},{"id":"e14","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer"},{"id":"e16","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"n of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002."},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-d7a296d10f012ecd0391c386","quote":"W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022"},{"id":"e18","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is"},{"id":"e19","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-c99ccdd889dd94338146e3a0","quote":"landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1"},{"id":"e20","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-7c8ddc8908379382c1423fb0","quote":"gedurende een periode van twee jaren"},{"id":"e21","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-27844b92e1ec7025e027307e","quote":"tekstbijwerking tot 11-07-2022"},{"id":"e22","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-c01867aeff8952b82293a4e6","quote":"op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek."},{"id":"e23","sourceId":"chamber-doc-51-2773-001","passageId":"p-f3608dcaf5d179732daf6823","quote":"riode van twee jaar."}],"actor":{"text":"Employers within the meaning of royal decree No. 5 art. 6ter (posting employers).","evidenceIds":["e1","e9"]},"action":{"text":"Must provide the documents referred to in art. 6quinquies, first paragraph, 1° and 2° (a copy of the home-country pay documents and/or a translation into a national language or English), on paper or electronically, to the officials designated by the King, at their request. The original 2006 text spoke of sending copies of the equivalent documents.","evidenceIds":["e10","e11","e18","e19","e2","e3","e4"]},"conditions":[{"text":"The obligation arises on a request of the designated officials.","evidenceIds":["e4","e11"]},{"text":"If the art. 6quinquies documents are not provided as required after a request, the employers must draw up and keep the individual account of art. 4, § 1 of royal decree No. 5 (same rule in the original and the current text).","evidenceIds":["e5","e6","e7","e8","e12","e13"]}],"exceptions":[{"text":"Art. 6sexies does not apply to employers that, in road-transport activities as defined in art. 2, 5° of the Act of 5 March 2002, employ one or more drivers within the meaning of that Act (§ 3, added by the Act of 19 June 2022, in force 11 July 2022 according to the Justel footnote).","evidenceIds":["e15","e16","e17"]}],"timing":[{"text":"Current text: during one year after the end of the employment period referred to in art. 6ter, in the wording of the Act of 11 December 2016, in force 30 December 2016 according to the Justel footnote. Justel's page retrieved on 9 December 2026 is identical (same SHA-256, text update still to 11 July 2022).","evidenceIds":["e9","e10","e14","e21","e22"]},{"text":"Original text of Programme Act (I) 2006 art. 146: during two years after the end of that employment period. That wording was replaced by the Act of 11 December 2016. The two years are confirmed in the Gazette text and in the bill's memorandum (Chamber document 51 2773/001, p. 102, not law).","evidenceIds":["e1","e2","e14","e20","e23"]}],"limitations":["Evidence e1 to e8 is the original Gazette text of 28 December 2006 (registry status SUPERSEDED); e9 to e19 are from the Justel consolidated text of royal decree No. 5 (text update to 11 July 2022). Later amendments were not read; the Act of 5 March 2002 is archived as posting-act-2002 and was read on 9 December 2026 (see the follow-up below). Dates come from the Justel amendment footnotes, not from the Gazette.","The word before \"jaar\" is extracted as two replacement characters followed by \"n\", so quote e10 starts at \"n jaar\". The archived HTML file declares charset iso-8859-1 and holds the bytes E9 E9 6E at that place, which is \"één\" in that charset; the same bytes occur in \"één of meerdere bestuurders\" in the same article. The one-year reading therefore rests on the archived bytes and on the footnote of the 2016 Act, not on the extracted text alone.","When the two-year wording entered into force for art. 146 itself was not read; the royal decree No. 5 footnotes date arts. 144 and 147 of the Programme Act from 1 April 2007, and the consolidated text no longer shows the replaced wording. The royal decrees of 1 April 2007 and 15 July 2020 do not concern this period: the 2007 decree sets the twelve-month exemption of arts. 6quater and 6quinquies, and the 2020 decree only inserts art. 4ter.","Overlaps with the newer proposition lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d (arts. 6quinquies and 6sexies from the consolidated text), which also covers the exemption of art. 6quinquies.","Applies to employers posting workers to Belgium; Flie relevance is limited to companies that receive foreign posted workers.","Second-reader check 2026-12-09: the proposition stated only the two-year period of the 2006 text. The current one-year period, the translation option, the electronic form and the road-transport exclusion were added from the consolidated text.","Research proposition only, not legal advice and not an executable rule.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). The Programme Act art. 146 evidence is the historical 2006 text; the current rule is the consolidated royal decree No. 5 art. 6sexies cited in this proposition (see also lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b).","Follow-up 2026-12-10: royal decree No. 5 as retrieved again on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09) has the same SHA-256 as the cited copy, so no later amendment of art. 6sexies is shown. The 2006 two-year wording is confirmed in the Gazette page (programme-act-2006-12-27-gazette) and in the bill's memorandum (chamber-doc-51-2773-001, not law). Still open: the exact start of the two-year wording for art. 146 and how the change of 30 December 2016 applies to postings running across that date. Review reset to null because the proposition changed.","Follow-up 2026-12-09: the Act of 5 March 2002 is archived as `posting-act-2002` (Justel consolidated) and art. 2 was read now. Art. 2, 5° (inserted with effect from 30 July 2020 and replaced with effect from 11 July 2022) defines activities in the road-transport sector as road transport for third parties within the remit of the joint committees for the petroleum industry and trade, for construction, for the fuel trade, for transport and logistics, and for security services; the Act uses 'bestuurder' (driver) without defining it in art. 2. This confirms the reference in the exception. Note for a reviewer: the construction joint committee is in that list, so the road-transport exclusion can concern construction employers that carry out road transport for third parties. Claims unchanged.","Fable review 2026-12-10: the words 'review is pending' were removed from a limitation because the review record now states the decision. The two points left open on 10 December 2026 (the exact start of the two-year wording of 2006 and postings running across 30 December 2016) concern past periods only. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e17"],"note":"Latest marker on art. 6sexies of royal decree No. 5 of 23 October 1978: the exclusion of road-transport employers, added by the Act of 19 June 2022. The rest of the rule is older (inserted from 1 April 2007 by the Programme Act (I) of 27 December 2006) and its one-year period from 30 December 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea

- inputSha256: `5bd97a349defa478415d96f20b36170b5be18a9b40c78a07ea85d24612bf8835`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-695ddfc6d721a155eae0ea4c (context), programme-act-2006-limosa/p-e28b4e257da6bc17dd532954 (cited), programme-act-2006-limosa/p-dab26c10d933d847aef774f3 (context), programme-act-2006-12-27-gazette/p-eb69082d36445aea0e4ce2b4 (context), programme-act-2006-12-27-gazette/p-b258444eaa049fab798981bd (cited), programme-act-2006-12-27-gazette/p-96f7a87826124114a3283a88 (context), programme-act-2006-12-27-gazette-fr/p-34b6cf0775de0c84a0b6e7ef (context), programme-act-2006-12-27-gazette-fr/p-f8f5022b4089a462b804ed28 (cited), programme-act-2006-12-27-gazette-fr/p-8b19d889881f918a8754d454 (context), chamber-doc-51-2773-001/p-cff8bb091cca03287fc9c0ee (context), chamber-doc-51-2773-001/p-3bb432292e89a6445dd72356 (cited), chamber-doc-51-2773-001/p-8671b8bdd2faceb90442485b (context), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), programme-act-2006-12-27-gazette/p-91cecdf207e737558c13908b (context), programme-act-2006-12-27-gazette/p-e4ead5edf3c99c17471ce635 (cited), programme-act-2006-12-27-gazette/p-94b6434a273b23af757c5857 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea","kind":"reference","title":"Programme Act (I) 2006 art. 140 (2006 text, unchanged to 4 June 2024): the King sets the data groups of the Limosa prior declaration for posted employees; RSZ defines their content","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-e28b4e257da6bc17dd532954","quote":"Art. 140. De Koning bepaalt de groepen gegevens die in de vooraf"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-e28b4e257da6bc17dd532954","quote":"gaande melding zoals bedoeld in artikel 139 moeten worden opgeno"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-e28b4e257da6bc17dd532954","quote":"De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze"},{"id":"e4","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-b258444eaa049fab798981bd","quote":"Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen."},{"id":"e5","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-b258444eaa049fab798981bd","quote":"De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens."},{"id":"e6","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-f8f5022b4089a462b804ed28","quote":"Art. 140."},{"id":"e7","sourceId":"chamber-doc-51-2773-001","passageId":"p-3bb432292e89a6445dd72356","quote":"kening houdend met de evolutie van de Europese recht-"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e9","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e4ead5edf3c99c17471ce635","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."}],"actor":{"text":"The King (data groups) and RSZ (content of those groups).","evidenceIds":["e1","e3","e4","e5","e6"]},"action":{"text":"The King determines which groups of data the art. 139 prior declaration must contain; RSZ defines the content of those groups.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Explanatory memorandum of the bill (Chamber document 51 2773/001, p. 97, not law): the delegation is meant to let the administration adapt the content of the data groups quickly to developments in European case law.","evidenceIds":["e7"]}],"limitations":["Delegation only: the actual data groups are in the implementing royal decree of 20 March 2007 (archived as limosa-royal-decree-2007-03-20, read on 9 December 2026; see the follow-up below) and in RSZ instructions, which were not read.","Original Gazette text of 28 December 2006 (registry status SUPERSEDED). Checked 8 December 2026: art. 140 reads identically in programme-act-2006-12-27 (Justel consolidation, text to 4 June 2024; passage p-551e07b5f5dfff13ca796013).","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). Historical reading of the 2006 text. Current rule (Justel consolidation to 4 June 2024): lk-a322e43e-741e-4047-87ae-9f13d4d84f86 (art. 140 unchanged).","Follow-up 2026-12-10: the Gazette text of art. 140 (programme-act-2006-12-27-gazette, Dutch; -gazette-fr, French) reads as the workinginbelgium copy and the consolidation, and the Act of 11 November 2013 (limosa-trainees-act-2013-11-11) does not amend art. 140. The memorandum of bill 51-2773/001 (parliamentary document, not law) gives the purpose of the delegation. RSZ's instructions on the content of the groups were still not read. Review reset to null because the proposition changed.","Follow-up 2026-12-09: art. 4, § 1, of the royal decree of 20 March 2007 (`limosa-royal-decree-2007-03-20`, as replaced with effect from 1 October 2017) was read now. It lists ten categories for posted employees: identification of the worker (home-country number, or the Belgian national register or Crossroads Bank number), of the employer and its agent, and of the Belgian user; planned start and end dates; nature of the services; the approval number of a foreign temporary-work agency; for work under the construction joint committee, whether the worker enjoys benefits comparable to those of the collective agreements referred to there; the place of work in Belgium; the work schedule; and the identification and contact data of the liaison person of art. 7/2 of the Posting Act. This confirms that the King set the data groups as art. 140 provides. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e8","e9"],"note":"Programme Act (I) of 27 December 2006, art. 167: the chapter enters into force on 1 April 2007. Art. 140 shows no amendment marker. The start of the implementing royal decree is not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1d6b229-c603-43d4-9e7a-64babc6a332c

- inputSha256: `65a295db94f337e75ade70ccfe57493181cc40681fd79d3817c08ed838c8b7c6`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-2159f3f146b0c28f2c04c647 (context), programme-act-2006-limosa/p-f9b218d85d3bef356956d4aa (cited), programme-act-2006-limosa/p-b29e4661e4f48b2036c5797f (context), chamber-doc-51-2773-031/p-00b745dbc5849859972bcd88 (context), chamber-doc-51-2773-031/p-fa638ff53bf450cf03c10c1a (cited), chamber-doc-51-2773-031/p-0b8418d82daa905ef8687b7c (context), chamber-doc-51-2773-001/p-48dd3434da539d5818f83ad1 (context), chamber-doc-51-2773-001/p-3a4f9dcadc0db56e3383d5cd (cited), chamber-doc-51-2773-001/p-80ca61235d00936aebe71486 (context), programme-act-2006-12-27/p-5cd2c7ed933a83293abf43f9 (context), programme-act-2006-12-27/p-ca518fe6d3fe75bc20083a8f (cited), programme-act-2006-12-27/p-1d6f824867549719ff8a485a (context), programme-act-2006-12-27/p-2abb0c90b0716c1e7bff40cc (context), programme-act-2006-12-27/p-e2aa1f2b9222527f22a4189e (cited), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (context), programme-act-2006-12-27-fr/p-66040b870d2528b9e7f3a96c (cited), programme-act-2006-12-27-fr/p-1eba9e25b0d7492a5e48327f (cited), programme-act-2006-12-27-fr/p-30f0acd0e796f2dc578587f8 (context), programme-act-2006-12-27-fr/p-27086c3e6593362fe491d485 (context), programme-act-2006-errata-2007-01-24/p-bdc375151c6f638f92b8fbf7 (cited), programme-act-2006-errata-2007-01-24/p-575126d7f544f5e1a28e9512 (cited), programme-act-2006-errata-2007-01-24/p-300fda9a03ec02fdad424af4 (context), programme-act-2006-errata-2007-02-23/p-ae1fa2e3880cc7a01efff1a3 (cited), programme-act-2006-errata-2007-02-23/p-d71b81a2ff823b8119252b89 (cited), programme-act-2006-errata-2007-02-23/p-40432dd12f3580946e6182c2 (context), programme-act-2006-12-27-gazette/p-30f0cbaf29de39f2755181a6 (cited), programme-act-2006-12-27-gazette/p-def3153e633d38b2c8109f1b (cited), programme-act-2006-12-27-gazette/p-efa66e8ced311b1489cb337c (context), programme-act-2006-12-27-gazette-fr/p-b2be164e692999709275516a (context), programme-act-2006-12-27-gazette-fr/p-494875a935f9e4ee1752cd9a (cited), programme-act-2006-12-27-gazette-fr/p-4f2a55aa76faedee84cf11b2 (context), programme-act-2006-12-27-gazette/p-53f05e9de7ef6ee19d55861d (context), programme-act-2006-12-27-gazette/p-f85c0de38f11cc3d92ae44fc (context), programme-act-2006-12-27-gazette/p-51d68d6da8bb27531cc90ade (cited), programme-act-2006-12-27-gazette/p-068eb0a675d19d80505adb24 (context), programme-act-2006-12-27-gazette/p-3ee6d05e88ee4137e0b069e9 (cited), programme-act-2006-12-27-gazette/p-89253eb9b608b809d754831f (context), programme-act-2006-12-27-gazette-fr/p-bdf22525f564b1ff1b4f9cd7 (cited), programme-act-2006-12-27-gazette-fr/p-feb0c3a6c1ff0aae8c980371 (context), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), programme-act-2006-12-27-gazette/p-91cecdf207e737558c13908b (context), programme-act-2006-12-27-gazette/p-e4ead5edf3c99c17471ce635 (cited), programme-act-2006-12-27-gazette/p-94b6434a273b23af757c5857 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1d6b229-c603-43d4-9e7a-64babc6a332c","kind":"reference","title":"Programme Act (I) 2006 art. 154 (original text): the King sets the data groups of the self-employed Limosa declaration; RSVZ defines their content (Dutch text cross-refers to art. 150, French to art. 153)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-f9b218d85d3bef356956d4aa","quote":"Art. 154. De Koning bepaalt de groepen gegevens die in de vooraf"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-f9b218d85d3bef356956d4aa","quote":"gaande melding zoals bedoeld in artikel 150 moeten worden opgeno"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-f9b218d85d3bef356956d4aa","quote":"la déclaration préalable visée à l’article 153."},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-f9b218d85d3bef356956d4aa","quote":"bepaalt de inhoud van deze groepen gegevens."},{"id":"e5","sourceId":"chamber-doc-51-2773-031","passageId":"p-fa638ff53bf450cf03c10c1a","quote":"figurer dans la déclaration préalable visée à l’article 153. voorafgaande melding zoals bedoeld in artikel 150 moe-"},{"id":"e6","sourceId":"chamber-doc-51-2773-001","passageId":"p-3a4f9dcadc0db56e3383d5cd","quote":"rer dans la déclaration préalable visée à l’article 152. gaande melding zoals bedoeld in artikel 152 moeten worden"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-ca518fe6d3fe75bc20083a8f","quote":"van de wet van 30 juni 1971 betreffende de administratieve geldboeten"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e2aa1f2b9222527f22a4189e","quote":"De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen."},{"id":"e9","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1eba9e25b0d7492a5e48327f","quote":"Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153."},{"id":"e10","sourceId":"programme-act-2006-12-27-fr","passageId":"p-66040b870d2528b9e7f3a96c","quote":"celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154"},{"id":"e11","sourceId":"programme-act-2006-errata-2007-01-24","passageId":"p-bdc375151c6f638f92b8fbf7","quote":"Inhoudstafel van 24 januari 2007"},{"id":"e12","sourceId":"programme-act-2006-errata-2007-01-24","passageId":"p-575126d7f544f5e1a28e9512","quote":"bladzijde 75180 : in de tekst van artikel 13"},{"id":"e13","sourceId":"programme-act-2006-errata-2007-01-24","passageId":"p-575126d7f544f5e1a28e9512","quote":"bladzijde 75183 : in de tekst van artikel 29"},{"id":"e14","sourceId":"programme-act-2006-errata-2007-01-24","passageId":"p-575126d7f544f5e1a28e9512","quote":"bladzijde 75184 : in de Nederlandse tekst van artikel 38"},{"id":"e15","sourceId":"programme-act-2006-errata-2007-02-23","passageId":"p-ae1fa2e3880cc7a01efff1a3","quote":"Inhoudstafel van 23 februari 2007"},{"id":"e16","sourceId":"programme-act-2006-errata-2007-02-23","passageId":"p-d71b81a2ff823b8119252b89","quote":"bladzijde 75204 : in de tekst van artikel 150"},{"id":"e17","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-def3153e633d38b2c8109f1b","quote":"Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen."},{"id":"e18","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-494875a935f9e4ee1752cd9a","quote":"Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153."},{"id":"e19","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-30f0cbaf29de39f2755181a6","quote":"een elektronische melding doen, opgemaakt overeenkomstig artikel 154"},{"id":"e20","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-51d68d6da8bb27531cc90ade","quote":"van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten"},{"id":"e21","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-3ee6d05e88ee4137e0b069e9","quote":"Inhoudstafel van 28 december 2006"},{"id":"e22","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-bdf22525f564b1ff1b4f9cd7","quote":"Sommaire du 28 décembre 2006"},{"id":"e23","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e24","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e4ead5edf3c99c17471ce635","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."}],"actor":{"text":"The King (data groups) and RSVZ (content of the groups).","evidenceIds":["e1","e4"]},"action":{"text":"The King determines the data groups of the prior declaration of posted self-employed persons; RSVZ defines their content.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The Dutch text refers to the prior declaration 'referred to in article 150' while the French text refers to article 153, which contains that declaration. The Dutch reference is a renumbering slip: it already appears in the text adopted by the Chamber, the bill read article 152 in both languages, and art. 150 of the Act amends the Act of 30 June 1971 on administrative fines.","evidenceIds":["e2","e3","e5","e6","e7","e8","e9","e10"]},{"text":"Never corrected: the errata to the Act of 24 January 2007 (arts. 13, 29, 30 and 38, a place name and the list of Senate documents) and 23 February 2007 (art. 150 only) do not touch art. 154, and the Justel consolidations still read 'artikel 150' in Dutch and 'l'article 153' in French.","evidenceIds":["e8","e9","e11","e12","e13","e14","e15","e16"]},{"text":"Original Gazette text (28 December 2006, numac 2006021362), checked in both full language versions: the Dutch art. 154 already reads 'zoals bedoeld in artikel 150' and the French 'visée à l'article 153'. In the same Dutch text, art. 153 is the article that creates the declaration 'opgemaakt overeenkomstig artikel 154', and art. 150 amends the Act of 30 June 1971 on administrative fines, so the slip was published as adopted.","evidenceIds":["e17","e18","e19","e20","e21","e22"]}],"limitations":["The Dutch text refers to art. 150 and the French to art. 153. The slip is in the original Gazette text of 28 December 2006 in both full language versions (programme-act-2006-12-27-gazette, p-def3153e633d38b2c8109f1b: 'artikel 150'; programme-act-2006-12-27-gazette-fr, p-494875a935f9e4ee1752cd9a: 'l'article 153'; checked 9 December 2026) and already in the text the Chamber adopted (Chamber doc 51 2773/031, archived as chamber-doc-51-2773-031). The bill (Chamber doc 51 2773/001, where the provision is art. 153) read art. 152 in both languages, so it is a Dutch renumbering slip. Art. 150 of the Act amends the Act of 30 June 1971 on administrative fines and is unrelated. The two language versions are equally authentic; both point at the same delegation to the King and no Flie behaviour depends on the discrepancy (documentation only). It was never corrected: the Justel Dutch consolidation (programme-act-2006-12-27, text to 4 June 2024) still reads 'artikel 150', the French consolidation (programme-act-2006-12-27-fr) reads 'l'article 153', and neither erratum (Gazette 24 January 2007: arts. 13, 29, 30, 38, a place name and the Senate documents list; Gazette 23 February 2007: art. 150, 'artikel 141' for 'artikel 138') concerns art. 154. The Justel title block lists only the January erratum; the February one is annotated at art. 150.","Delegation only: the data groups are in the implementing royal decree and RSVZ instructions, not read here.","Research proposition only, not legal advice and not an executable rule; review is pending.","Follow-up 2026-12-09: The suspected Gazette error is settled: the Dutch text published on 28 December 2006 reads art. 150 and the French text art. 153, exactly as the two consolidations do, so the slip is in the original publication and was never corrected; art. 153 is meant, and no Flie behaviour depends on it (documentation only). Current rule (Justel consolidation to 4 June 2024): lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc (arts. 153-154, risk sectors since 1 January 2019).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2006-12-27-fr, programme-act-2006-12-27-gazette-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e23","e24"],"note":"Programme Act (I) of 27 December 2006, art. 167: the chapter enters into force on 1 April 2007. Art. 154 shows no amendment marker. The start of the implementing royal decree is not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c4b16ab1-699a-455c-933d-455f0c233db2

- inputSha256: `bb4a14f7c2bd3c68673ee6b79b2f0ed9e648035d0c9bea9550541a20f5d10dee`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-c3216ec264190bf4d2fa87a8 (context), programme-act-2006-limosa/p-55a09af070f1f9dd784464ee (cited), programme-act-2006-limosa/p-45a8cddfde7c3661467573a8 (context), programme-act-2006-limosa/p-03a7a2584610bd58bc13535f (context), programme-act-2006-limosa/p-2621d42df72c6626c78b57f5 (cited), programme-act-2006-limosa/p-d4bff84210ad80f7db3d9f86 (context), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (context), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (cited), social-documents-royal-decree-5-1978/p-c99ccdd889dd94338146e3a0 (context), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (cited), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (cited), social-documents-royal-decree-5-1978/p-509c0bca5ea367f578f531a9 (context), programme-act-2006-12-27-gazette/p-9d78888a8b4c552bbcdb925c (context), programme-act-2006-12-27-gazette/p-461311850c2e2b8b9715cfa5 (cited), programme-act-2006-12-27-gazette/p-642110724da37b91d03daa6a (context), programme-act-2006-12-27-gazette/p-e2780def9f4c9b12a9faee91 (context), programme-act-2006-12-27-gazette/p-5d54898bf2e8bfaddfc15bfd (cited), programme-act-2006-12-27-gazette/p-7537bf8d9e90aed0c6b7bb02 (context), posting-act-royal-decree-2007-04-01/p-c7e51e78cd15db92dabe4ac7 (context), posting-act-royal-decree-2007-04-01/p-c0aab8adae346513a98dcd85 (cited), posting-act-royal-decree-2007-04-01/p-eec3902923ef946b7f38556f (context), posting-act-royal-decree-2007-04-01/p-4ecc345f54d2e01a2c5b2ae6 (context), posting-act-royal-decree-2007-04-01/p-b83011f7a531b781f1a895e8 (cited), posting-act-royal-decree-2007-04-01/p-fcd9c5f373c3c2d67d13a501 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-146228e2e93f307060340114 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-27844b92e1ec7025e027307e (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-6a07fc673846f06971e52fbb (context), chamber-doc-51-2773-001/p-78e285c1db7b0c8df61d858e (context), chamber-doc-51-2773-001/p-a38baebea4e81fb95ea06d22 (cited), chamber-doc-51-2773-001/p-288a7f55b2805dda6d379c0b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4b16ab1-699a-455c-933d-455f0c233db2","kind":"exception","title":"Royal decree No. 5 arts. 6quater and 6septies (Programme Act (I) 2006 arts. 144 and 147): employers who made the Limosa declaration are temporarily exempted from Belgian social documents except the individual account; not for road-transport employers of drivers since 11 July 2022","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-55a09af070f1f9dd784464ee","quote":"« Art. 6quater. — De werkgevers die de voorafgaande aangifte,"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-55a09af070f1f9dd784464ee","quote":"bedoeld bij het artikel 139 van de programmawet (I) van 27 decem"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-55a09af070f1f9dd784464ee","quote":"ber 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn"},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-55a09af070f1f9dd784464ee","quote":"krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een"},{"id":"e5","sourceId":"programme-act-2006-limosa","passageId":"p-55a09af070f1f9dd784464ee","quote":"door de Koning vastgestelde periode vrijgesteld van het opstellen en"},{"id":"e6","sourceId":"programme-act-2006-limosa","passageId":"p-55a09af070f1f9dd784464ee","quote":"het bijhouden van de sociale documenten bepaald bij of krachtens"},{"id":"e7","sourceId":"programme-act-2006-limosa","passageId":"p-55a09af070f1f9dd784464ee","quote":"hoofdstuk II van dit besluit, met uitzondering van de individuele"},{"id":"e8","sourceId":"programme-act-2006-limosa","passageId":"p-55a09af070f1f9dd784464ee","quote":"rekening bedoeld bij artikel 4, § 1, 2, van dit besluit. »."},{"id":"e9","sourceId":"programme-act-2006-limosa","passageId":"p-2621d42df72c6626c78b57f5","quote":"artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers"},{"id":"e10","sourceId":"programme-act-2006-limosa","passageId":"p-2621d42df72c6626c78b57f5","quote":"verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer"},{"id":"e12","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"n of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002."},{"id":"e13","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e14","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e16","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"n of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit."},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e18","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007>"},{"id":"e19","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007>"},{"id":"e20","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening"},{"id":"e21","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden."},{"id":"e22","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-461311850c2e2b8b9715cfa5","quote":"zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening"},{"id":"e23","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-5d54898bf2e8bfaddfc15bfd","quote":"Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden."},{"id":"e24","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden."},{"id":"e25","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>"},{"id":"e26","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-b83011f7a531b781f1a895e8","quote":"Inwerkingtreding : 1 april 2007"},{"id":"e27","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-27844b92e1ec7025e027307e","quote":"tekstbijwerking tot 11-07-2022"},{"id":"e28","sourceId":"chamber-doc-51-2773-001","passageId":"p-a38baebea4e81fb95ea06d22","quote":"gen bevat inzake de loonvoorwaarden van de gedeta-"}],"actor":{"text":"Employers who made the art. 139 Limosa prior declaration, and employers exempted from it under art. 138, second paragraph.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Are exempted from drawing up and keeping the social documents required by or under chapter II of royal decree No. 5 of 23 October 1978, for a period set by the King. The first paragraph of art. 6quater still reads this way in the consolidated text.","evidenceIds":["e5","e6","e7","e20","e22","e27"]},"exceptions":[{"text":"The exemption does not cover the individual account (individuele rekening) of art. 4, § 1, 2 of royal decree No. 5. The bill's memorandum (Chamber document 51 2773/001, p. 101, not law) explains that the declaration has no effect on the individual account because it contains no information on pay.","evidenceIds":["e7","e8","e20","e22","e28"]},{"text":"Arts. 6quater and 6septies do not apply to employers that, in road-transport activities as defined in art. 2, 5° of the Act of 5 March 2002, employ one or more drivers within the meaning of that Act (paragraphs added by the Act of 19 June 2022). Art. 6octies exempts those employers from drawing up and keeping the chapter II social documents, without stating a period or an exception for the individual account.","evidenceIds":["e11","e12","e14","e16"]}],"timing":[{"text":"The exemption lasts for a period set by the King; after the period set under arts. 6quater and 6quinquies, the employers must draw up and keep the chapter II social documents (art. 6septies inserted by art. 147).","evidenceIds":["e5","e9","e10","e21","e23"]},{"text":"Arts. 144 and 147 of the Programme Act (I) 2006 are in force from 1 April 2007 according to the Justel footnotes of the consolidated text.","evidenceIds":["e18","e19"]},{"text":"The road-transport exclusion in arts. 6quater and 6septies and art. 6octies come from the Act of 19 June 2022, in force 11 July 2022 according to the Justel footnotes.","evidenceIds":["e13","e15","e17"]}],"quantities":[{"text":"The period set by the King is twelve months (royal decree of 1 April 2007, art. 1, wording in force from 1 February 2018; the decree itself in force from 1 April 2007). The earlier wording was not read.","evidenceIds":["e24","e25","e26"]}],"limitations":["Evidence e1 to e10 is the original Gazette text of 28 December 2006 in the workinginbelgium copy (registry status SUPERSEDED), now confirmed in the Gazette page (programme-act-2006-12-27-gazette); e11 to e21 are from the Justel consolidated text of royal decree No. 5 (text update to 11 July 2022). Dates come from the Justel amendment footnotes, not from the Gazette. The Act of 5 March 2002 is archived as posting-act-2002 and was read on 9 December 2026 (see the follow-up below).","Applies to employers posting workers to Belgium (RD No. 5 art. 6ter, not cited); not to Belgian employers using Flie for their own staff.","Overlaps with the newer proposition lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b (arts. 6quater, 6septies and 6octies from the consolidated text).","Second-reader check 2026-12-09: the proposition lacked the road-transport exclusion of 11 July 2022 and the entry-into-force date of 1 April 2007; both were added from the consolidated text (e11 to e21).","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule.","Follow-up 2026-12-09: The official Gazette text of 28 December 2006 is now archived as programme-act-2006-12-27-gazette (Dutch) and programme-act-2006-12-27-gazette-fr (French). The Programme Act arts. 144 and 147 evidence is the historical 2006 text; the current rule is the consolidated royal decree No. 5 cited in this proposition (see also lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b) and the twelve-month period in lk-68807b89-6824-4d1a-b598-95191d8e276a.","Follow-up 2026-12-10: royal decree No. 5 was retrieved again from Justel on 9 December 2026 (social-documents-royal-decree-5-1978-justel-2026-12-09); the file has the same SHA-256 as the cited copy and still says 'tekstbijwerking tot 11-07-2022', so Justel shows no amendment after 11 July 2022. The King's period is now quoted: twelve months under art. 1 of the royal decree of 1 April 2007 (posting-act-royal-decree-2007-04-01, legislation; see lk-68807b89-6824-4d1a-b598-95191d8e276a); its wording before 1 February 2018 is not archived. The royal decree of 15 July 2020 does not touch this period. Arts. 144 and 147 are confirmed in the Gazette text. Review reset to null because the proposition changed.","Follow-up 2026-12-09: the Act of 5 March 2002 is archived as `posting-act-2002` (Justel consolidated) and art. 2 was read now. Art. 2, 5° (inserted with effect from 30 July 2020 and replaced with effect from 11 July 2022) defines activities in the road-transport sector as road transport for third parties within the remit of the joint committees for the petroleum industry and trade, for construction, for the fuel trade, for transport and logistics, and for security services; the Act uses 'bestuurder' (driver) without defining it in art. 2. This confirms the reference in the exception. Note for a reviewer: the construction joint committee is in that list, so the road-transport exclusion can concern construction employers that carry out road transport for third parties. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e13","e15"],"note":"Latest marker on arts. 6quater and 6septies of royal decree No. 5 of 23 October 1978: the exclusion of road-transport employers, added by the Act of 19 June 2022. The rest of the rule is older (inserted from 1 April 2007 by the Programme Act (I) of 27 December 2006)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-32889860-54a3-4ce6-9144-7fe8bef704bc

- inputSha256: `b9282842a0aa2f0e5af14705f79b310acdf7810cad4eb61c2be45b40a8a56ac2`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-8f6c836319f6e8f6c5f0ddba (context), programme-act-2023-12-22/p-9c7e2fe3480e3f5880bc0977 (cited), programme-act-2023-12-22/p-32de81438d077ea09ae78c5d (context), programme-act-2023-12-22/p-05ed469a1c177d64c9678e04 (cited), programme-act-2023-12-22/p-251a10bf29056645443db409 (context), royal-decree-38-1967/p-79e03f34c9e05ef215393aee (context), royal-decree-38-1967/p-b0609055748760742e101aa4 (cited), royal-decree-38-1967/p-d4fc40376c422faa2f6e736c (context), economic-law-code-2013/p-2782542af267046fd61f838d (context), economic-law-code-2013/p-18689bb15bad5ab56a05b439 (cited), economic-law-code-2013/p-d8f53c647e1c999a1d226d1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32889860-54a3-4ce6-9144-7fe8bef704bc","kind":"obligation","title":"Self-employed persons performing article 30bis construction works must register their helpers in the KBO before the helper starts and within 15 days after the end","actor":{"text":"Self-employed persons who perform works within article 30bis, paragraph 1, 1°, a), of the Law of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Register and keep up to date in the KBO exact information on their helpers: name, first name, national register or bis number, and start and end date of the activity as helper, communicated electronically.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A helper means the persons referred to in article 6 of Royal Decree no. 38, except those referred to in its articles 7 and 7bis; the Code of Economic Law (article I.4, 7°) adopts the same definition.","evidenceIds":["e2","e4"]}],"timing":[{"text":"Before the helper starts activities as helper; on termination, at the latest within fifteen days after the end date.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 6 (passage p-d1dd8331fca1d31deafa32fc) defines a helper as anyone who assists or replaces a self-employed person in Belgium without an employment contract; art. 7 (p-a2dd28321d838d88b5291d86) excludes spouses (unless art. 7bis applies), helpers before 1 January of the year they turn 20 (unless married) and occasional helpers; art. 7bis (p-574b9c9507fa1373db5b07ea, p-80a8d1ff04b09e8ef079bef9) covers the assisting spouse ('meewerkende echtgenoot'). Art. 23bis/2 (p-b0609055748760742e101aa4) excludes persons under arts. 7 and 7bis from the helper register, so assisting spouses are excluded as the register records. Current force not certified.","Article 70 also allows extension to other sectors after advice (same wording as article 69).","Flie must not claim a KBO registration succeeded without positive confirmation from the authoritative service; national register numbers require the privacy and retention register.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-9c7e2fe3480e3f5880bc0977","quote":"\"Art. 23bis/2. De zelfstandigen die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun helpers in te schrijven en bij te werken in de Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de helper, namelijk de naam, de voornaam, het rijksregisternummer of bis-nummer van de helper, alsook de begin- en einddatum van zijn activiteit als helper."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-9c7e2fe3480e3f5880bc0977","quote":"Voor de toepassing van dit artikel dient beschouwd te worden als helper, de personen bedoeld in artikel 6, met uitzondering van de personen bedoeld in de artikelen 7 en 7bis."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-9c7e2fe3480e3f5880bc0977","quote":"Vóór het ogenblik waarop de helper zijn activiteiten begint als helper en, in geval van het einde van deze activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde, delen de zelfstandigen via elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de Kruispuntbank van Ondernemingen.\"."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-05ed469a1c177d64c9678e04","quote":"\"7° helper: de persoon zoals gedefinieerd in artikel 6 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, met uitzondering van de personen bedoeld in de artikelen 7 en 7bis van voornoemd besluit.\"."},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-b0609055748760742e101aa4","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 70, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-18689bb15bad5ab56a05b439","quote":"(3)<W 2023-12-22/06, art. 72, 126; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e5","e6"],"note":"The article was inserted in royal decree no. 38 of 27 July 1967 by art. 70 of the Act of 22 December 2023, in force on 1 July 2024. The matching change in the Code of Economic Law (art. 72 of the same Act) starts on the same day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-55b655d1-a9f9-4c56-9c17-617d93224ba7

- inputSha256: `3088ce0192f38a0ed06d08cc73748570733ad3f7f4f41700f9cfa1b85de97f28`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-8e9d9e45ea7351d0d4b4997a (context), programme-act-2023-12-22/p-8f6c836319f6e8f6c5f0ddba (cited), programme-act-2023-12-22/p-9c7e2fe3480e3f5880bc0977 (context), royal-decree-38-1967/p-ab88a441f6e72d3673616af4 (context), royal-decree-38-1967/p-79e03f34c9e05ef215393aee (cited), royal-decree-38-1967/p-b0609055748760742e101aa4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55b655d1-a9f9-4c56-9c17-617d93224ba7","kind":"obligation","title":"Companies performing article 30bis construction works must register their working partners in the KBO before the partner starts and within 15 days after the end","actor":{"text":"Companies subject to Belgian corporate income tax or non-resident tax that perform works within article 30bis, paragraph 1, 1°, a), of the Law of 27 June 1969.","evidenceIds":["e1"]},"action":{"text":"Register and keep up to date in the Crossroads Bank for Enterprises (KBO/BCE) exact information on their working partners: name, first name, national register or bis number, and start and end date of the activity as working partner, communicated electronically.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A working partner is any holder of at least one share in such a company who personally carries out a real activity in Belgium within the company without being declared, for that activity, in the employees' scheme at the time.","evidenceIds":["e4"]},{"text":"Scope may be extended to other sectors after advice of the High Council for the Self-Employed and SMEs.","evidenceIds":["e2"]}],"timing":[{"text":"Before the moment the working partner starts activities as working partner; on termination, at the latest within fifteen days after the end date.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Cross-check 2026-12-08: economic-law-code-2013 art. III.21 (passage p-5d01162faee9e1c58b1d5b94) lets the King fix the modalities of electronic communications that 'may or must' be made to the KBO; no implementing royal decree or official channel specification was found in the archive. royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 23bis/1 (p-79e03f34c9e05ef215393aee) keeps the electronic route and deadlines; art. 23bis/3 (p-d4fc40376c422faa2f6e736c) lets the RSVZ register missing data itself since 11 June 2026. Obtain the official FPS Economy contract before any integration. Current force not certified.","Flie's role is at most to remind the office or hold a synthetic checklist; it must not claim a KBO registration succeeded without positive confirmation from the authoritative service.","Personal data (national register numbers) are involved; apply the privacy and retention register before storing any of it.","Cross-check 2026-12-08: economic-law-code-2013 art. III.29, § 1, 8°/1 and 8°/2 (passage p-6721d40cf481df6f8967fce5; inserted by the Programme Act of 22 December 2023 art. 76, in force 1 July 2024) lists the name and first name of working partners and helpers among the KBO data that may be made accessible, and art. III.31 (p-97609d1010da82d8d3cdbae6) gives everyone internet access to art. III.29, § 1 data on a freely accessible website, with the King determining which data and the conditions. National register numbers are not in the III.29, § 1 list. The implementing royal decree under art. III.31 was not found in the archive, so actual public display is not confirmed by a law text. Current force not certified.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-96ac678f-1845-4ae9-9916-89baa3ad985f","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-8f6c836319f6e8f6c5f0ddba","quote":"\"Art. 23bis/1. De vennootschappen die onderworpen zijn aan de Belgische vennootschapsbelasting of de Belgische belasting der niet-inwoners die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun werkende vennoten in te schrijven en bij te werken in de Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de werkend vennoot, namelijk de naam, de voornaam, het rijksregisternummer of bis-nummer van de werkend vennoot, alsook de begin- en einddatum van zijn activiteit als werkend vennoot in de vennootschap."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-8f6c836319f6e8f6c5f0ddba","quote":"Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-8f6c836319f6e8f6c5f0ddba","quote":"Vóór het ogenblik waarop de werkend vennoot zijn activiteiten in de vennootschap begint als werkend vennoot en, in geval van het einde van deze activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde, delen de vennootschappen via elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de Kruispuntbank van Ondernemingen."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-8f6c836319f6e8f6c5f0ddba","quote":"Voor de toepassing van dit artikel dient beschouwd te worden als werkend vennoot, iedere houder van minstens één aandeel in een vennootschap bedoeld in het eerste lid, die in België persoonlijk een reële activiteit uitoefent binnen die vennootschap zonder dat hij, voor deze activiteit, aangegeven wordt in het stelsel van de loontrekkenden op het ogenblik waarop deze activiteit wordt uitgeoefend.\"."},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-79e03f34c9e05ef215393aee","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 69, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e5"],"note":"The article was inserted in royal decree no. 38 of 27 July 1967 by art. 69 of the Act of 22 December 2023, in force on 1 July 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca

- inputSha256: `9facd900b18a36be5c51c0a03fc46025208a8fec337786d8af2bfa27eaf74951`
- dependencyDigests: `{}`
- passages: public-procurement-act-2016/p-27304a211036f3b04282f2a8 (context), public-procurement-act-2016/p-441b4e320a1d1bff9c69b458 (cited), public-procurement-act-2016/p-300279e8c714ad479250feb2 (context), regulation-1182-71-time-limits/p-9badd6e431967999933d43fe (cited), regulation-1182-71-time-limits/p-545846aacd04215405806a05 (cited), regulation-1182-71-time-limits/p-4a93f4114df5903ae9830256 (context), regulation-1182-71-time-limits/p-eef5fcad10fb922e2a3434fd (context), procurement-execution-rules-2013/p-9728f7c33e98572df6beb095 (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (cited), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (context), public-procurement-award-royal-decree-2017-04-18/p-9ebc52a36c1a8b08d9ddf42f (context), public-procurement-award-royal-decree-2017-04-18/p-75ea3212956a9ed9aa0a7e9b (cited), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca","kind":"reference","title":"Public procurement, computation of time limits (Public Procurement Act of 17 June 2016, art. 167, and Council Regulation (EEC, Euratom) No 1182/71, arts. 2-3): unless otherwise provided, time limits set under the Act are computed according to Regulation 1182/71: the day of the triggering event is not counted, a period in days runs from the start of its first day to the end of its last day, Saturdays, Sundays and public holidays count unless excluded or the period is in working days, a period (other than in hours) whose last day is a Saturday, Sunday or public holiday ends at the end of the next working day, and a period of two days or more includes at least two working days; the execution rules of 14 January 2013 (art. 4) read their periods in days as calendar days unless set in working days","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-441b4e320a1d1bff9c69b458","quote":"Behoudens indien anders is bepaald gebeurt de berekening van de krachtens deze wet bepaalde termijnen overeenkomstig de verordening 1182/71 van de Raad van 3 juni 1971 houdende vaststelling van de regels die van toepassing zijn op termijnen, data en aanvangs- en vervaltijden."},{"id":"e2","sourceId":"regulation-1182-71-time-limits","passageId":"p-545846aacd04215405806a05","quote":"Wanneer een in dagen , weken , maanden of jaren omschreven termijn ingaat op het ogenblik waarop een gebeurtenis of handeling plaatsvindt , wordt de dag waarop deze gebeurtenis of handeling plaatsvindt , niet bij de termijn inbegrepen ."},{"id":"e3","sourceId":"regulation-1182-71-time-limits","passageId":"p-545846aacd04215405806a05","quote":"b ) gaat een in dagen omschreven termijn in bij de aanvang van het eerste uur van de eerste dag ervan en loopt deze termijn af bij het einde van het laatste uur van de laatste dag ervan ;"},{"id":"e4","sourceId":"regulation-1182-71-time-limits","passageId":"p-545846aacd04215405806a05","quote":"c ) gaat een in weken , maanden of jaren omschreven termijn in bij de aanvang van het eerste uur van de eerste dag van de termijn en loopt deze termijn af bij het einde van het laatste uur van de dag die - in de laatste week , de laatste maand of het laatste jaar - dezelfde naam of cijferaanduiding heeft als de dag waarop de termijn ingaat ."},{"id":"e5","sourceId":"regulation-1182-71-time-limits","passageId":"p-545846aacd04215405806a05","quote":"Feestdagen , zondagen en zaterdagen zijn bij de termijnen inbegrepen , behalve indien deze dagen daarvan uitdrukkelijk zijn uitgesloten of indien de termijnen in werkdagen zijn omschreven ."},{"id":"e6","sourceId":"regulation-1182-71-time-limits","passageId":"p-545846aacd04215405806a05","quote":"Indien de laatste dag van een anders dan in uren omschreven termijn een feestdag , een zondag of een zaterdag is , dan loopt deze termijn af bij het einde van het laatste uur van de daaropvolgende werkdag ."},{"id":"e7","sourceId":"regulation-1182-71-time-limits","passageId":"p-545846aacd04215405806a05","quote":"Deze bepaling is niet van toepassing op termijnen die met terugwerkende kracht vanaf een bepaalde datum of gebeurtenis worden berekend ."},{"id":"e8","sourceId":"regulation-1182-71-time-limits","passageId":"p-545846aacd04215405806a05","quote":"Elke termijn van twee of meer dagen bevat ten minste twee werkdagen ."},{"id":"e9","sourceId":"regulation-1182-71-time-limits","passageId":"p-9badd6e431967999933d43fe","quote":"De voor de toepassing van deze verordening in aanmerking te nemen feestdagen zijn alle dagen die als zodanig zijn erkend in de Lid-Staat of bij de Instelling van de Gemeenschappen waar een handeling dient te worden verricht ."},{"id":"e10","sourceId":"regulation-1182-71-time-limits","passageId":"p-9badd6e431967999933d43fe","quote":"De voor de toepassing van deze verordening in aanmerking te nemen werkdagen zijn alle dagen , die niet feestdagen , zondagen of zaterdagen zijn ."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-2243daaf7e88c9c65cd0a3bc","quote":"zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75ea3212956a9ed9aa0a7e9b","quote":"in werking op 30 juni 2017, voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-2243daaf7e88c9c65cd0a3bc","quote":"(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Anyone computing a time limit set under the Public Procurement Act (contracting authorities and entities, candidates and tenderers).","evidenceIds":["e1"]},"action":{"text":"Computes the time limit according to Regulation 1182/71, unless the Act provides otherwise.","evidenceIds":["e1"]},"conditions":[{"text":"Start: when a period in days, weeks, months or years starts at the moment of an event or act, the day of that event or act is not counted.","evidenceIds":["e2"]}],"timing":[{"text":"A period in days starts at the beginning of the first hour of its first day and ends at the end of the last hour of its last day; a period in weeks, months or years ends at the end of the day with the same name or number as the starting day.","evidenceIds":["e3","e4"]},{"text":"Public holidays, Sundays and Saturdays are included unless expressly excluded or the period is expressed in working days; working days are all days other than public holidays, Sundays and Saturdays, and public holidays are those recognised in the Member State where the act must be done.","evidenceIds":["e5","e9","e10"]},{"text":"If the last day of a period (other than one in hours) is a public holiday, Sunday or Saturday, the period ends at the end of the last hour of the next working day; this does not apply to periods counted backwards from a date or event.","evidenceIds":["e6","e7"]},{"text":"Execution rules (royal decree of 14 January 2013, art. 4, referring to art. 167): periods in days in that decree are calendar days unless a period is expressly set in working days.","evidenceIds":["e11"]}],"quantities":[{"text":"Every period of two or more days includes at least two working days.","evidenceIds":["e8"]}],"limitations":["Research package rq-81c1ec0e2346e387bee68c82ddccba4a (public-procurement-act-2016). Assigned passages p-441b4e320a1d1bff9c69b458.","Source: Justel consolidated Dutch text of the Act of 17 June 2016 on public procurement (Wet inzake overheidsopdrachten), text updated to 16 February 2026. On 9 December 2026 Justel served this text byte-identical to the archived copy (still 'updated to 16 February 2026', last consolidated amending act 2026-02-10/01). A Justel consolidation is not the Official Gazette text: amending acts that Justel has not yet consolidated were not searched in the Gazette.","Encoding: the Justel copy is ISO-8859-1 and the index reads it as UTF-8, so '§', '°' and accented letters appear as '�' in the extracted text. Quotes are exact substrings of the extracted text; where wording with such characters matters, it is given here from the original read as ISO-8859-1.","Regulation 1182/71 is quoted from the archived EUR-Lex Dutch text (regulation-1182-71-time-limits, CELEX 31971R1182), which is the act as published in 1971 (spacing before punctuation as in that text), not a consolidated version; whether it was amended was not checked. Its own scope (art. 1) is acts of the Council and the Commission; it applies to the Act's time limits only through the reference in art. 167, 'unless otherwise provided'. Arts. 4 and 5 (entry into force of acts and acts on a given date) were read and not proposed. The Belgian list of public holidays notified under art. 2 § 1 was not archived.","Execution rules: art. 4 of the royal decree of 14 January 2013 (procurement-execution-rules-2013, passage p-2243daaf7e88c9c65cd0a3bc, wording as amended by the royal decree of 22 June 2017 from 30 June 2017) refers to art. 167 and reads periods in days as calendar days unless a period is expressly in working days. That Justel copy was not rechecked against Justel on 9 December 2026 in this follow-up; individual articles of the decree may set their own start points.","For Flie: any public-works deadline Flie shows (for example in BC25 or BC43) must name its computation rule and let the office confirm the date; Flie must not compute a legal deadline silently.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12","e13"],"note":"Art. 131 of the royal decree of 18 April 2017 puts the remaining articles of the Public Procurement Act of 17 June 2016 into force on 30 June 2017, for contracts under title 2 published from that day (or, without prior publication, for which tenders are invited from that day); art. 167 is not among the exceptions in art. 132. Art. 4 of the royal decree of 14 January 2013 on the execution of public contracts was adapted on the same day. The start for contracts in the special sectors was not checked. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f

- inputSha256: `aaf6b8c17cb252a524311286646c46c21982ca6fe90b60d78c15a53c769dfe18`
- dependencyDigests: `{}`
- passages: public-procurement-act-2016/p-f7d24fd69c20041bfe9d5698 (context), public-procurement-act-2016/p-fdbf943c15acaf6f12a06d14 (cited), public-procurement-act-2016/p-ff9db88ad678df660ad612b3 (context), public-procurement-award-royal-decree-2017-04-18/p-dd1abbbe8eba569f4e9c555b (context), public-procurement-award-royal-decree-2017-04-18/p-1e2472f6449727724a0f92d9 (cited), public-procurement-award-royal-decree-2017-04-18/p-1ba4b37dde6bdfced1c23de8 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-award-royal-decree-2017-04-18/p-9ebc52a36c1a8b08d9ddf42f (context), public-procurement-award-royal-decree-2017-04-18/p-75ea3212956a9ed9aa0a7e9b (cited), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f","kind":"obligation","title":"Public procurement in the classic sectors (title 2), reliance on the capacity of other entities (Public Procurement Act of 17 June 2016, art. 78, first paragraph, with royal decree of 18 April 2017, art. 73): for a specific contract an operator may rely on the economic and financial standing and the technical and professional ability of other entities (selection criteria of art. 71, first paragraph, 2° and 3°; royal decree arts. 67, 68 and 70), whatever the legal nature of its links with them; it must show the contracting authority that it will have the necessary resources, notably by those entities' commitment; for educational and professional qualifications or relevant professional experience it may rely on them only if they will perform the works or services concerned; it states the part of the contract concerned and the entities it proposes, in its tender and, in a two-stage procedure, also in its request to participate; the authority checks those entities against the selection criteria and exclusion grounds and must (or, for optional exclusion grounds, may) require their replacement, failing which the operator is not selected; a combination of operators may rely on its members or on other entities under the same conditions; not for contracts below EUR 30,000 (Act art. 92; royal decree art. 4 § 3)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"Een ondernemer kan, in voorkomend geval en voor een bepaalde opdracht, zich beroepen op de economische en financi"},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"Overeenkomstig artikel 78 van de wet, kan een ondernemer zich eventueel en voor een welbepaalde opdracht beroepen op de draagkracht van andere entiteiten, ongeacht de juridische aard van zijn band met die entiteiten, met betrekking tot de in artikel 67 bedoelde criteria inzake economische en financi"},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"draagkracht en de in artikelen 68 en 70 bedoelde criteria inzake technische bekwaamheid en beroepsbekwaamheid."},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"bedoelde criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, mogen de ondernemers zich evenwel slechts beroepen op de draagkracht van andere entiteiten wanneer laatstgenoemde de werken of diensten waarvoor die draagkracht vereist is, zal uitvoeren."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"Wanneer een ondernemer zich op de draagkracht van andere entiteiten wil beroepen, toont hij ten behoeve van de aanbestedende overheid aan dat hij zal kunnen beschikken over de nodige middelen, met name door overlegging van een verbintenis daartoe van deze andere entiteiten."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De aanbestedende overheid gaat overeenkomstig de artikelen 73 tot 76 van de wet na of de entiteiten op wier draagkracht een ondernemer zich wil beroepen, aan de selectiecriteria voldoen en of voor hen uitsluitingsgronden bestaan, onverminderd de mogelijkheid tot corrigerende maatregelen overeenkomstig artikel 70 van de wet."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De aanbestedende overheid eist dat de ondernemer een entiteit waartegen gronden tot uitsluiting bestaan als bedoeld in de artikelen 67 en 68 van de wet of die niet voldoet aan een toe te passen selectiecriterium, vervangt."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De aanbestedende overheid kan bovendien eisen dat de ondernemer een entiteit waarbij er niet-verplichte uitsluitingsgronden als bedoeld in artikel 69 van de wet aanwezig zijn, vervangt."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"Het niet ingaan op een verzoek tot vervanging geeft aanleiding tot een beslissing tot niet-selectie."},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"Onder dezelfde voorwaarden kan een combinatie van ondernemers zich beroepen op de draagkracht van de deelnemers aan de combinatie of van andere entiteiten."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"in zijn offerte ingeval de procedure slechts"},{"id":"e13","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"zowel in zijn aanvraag tot deelneming als in zijn offerte ingeval de procedure een eerste fase met de indiening van aanvragen tot deelneming omvat"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"antwoordt de kandidaat of inschrijver op de vraag bedoeld in deel II, C, van het in artikel 38 bedoeld UEA."},{"id":"e15","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De eerste zin van het eerste lid is slechts van toepassing wanneer een UEA moet worden ingevuld."},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1e2472f6449727724a0f92d9","quote":"De in het eerste lid bedoelde vermeldingen laten de aansprakelijkheid van de inschrijver onverlet."},{"id":"e17","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e18","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"de bepalingen van titel 1, met uitzondering van de artikelen 12"},{"id":"e19","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2"},{"id":"e20","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"Deze opdrachten kunnen tot stand komen via een aanvaarde factuur."},{"id":"e21","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e22","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e23","sourceId":"public-procurement-act-2016","passageId":"p-fdbf943c15acaf6f12a06d14","quote":"De Koning kan de nadere materi"},{"id":"e24","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75ea3212956a9ed9aa0a7e9b","quote":"Voor de overheidsopdrachten die onder het toepassingsveld van titel 2 van de wet vallen, treden de artikelen van de wet die nog niet in werking zijn getreden, met uitzondering van de in artikel 132 van dit besluit vermelde bepalingen, in werking op 30 juni 2017, voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt"},{"id":"e25","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"(1)<W 2023-02-08/01, art. 6, 004; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"An economic operator (candidate or tenderer), or a combination of operators, taking part in the award of a title-2 public contract.","evidenceIds":["e1","e2","e10","e21"]},"action":{"text":"May, for a specific contract, rely on the economic and financial standing and the technical and professional ability of other entities, whatever the legal nature of its links with them.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Royal decree of 18 April 2017, art. 73 § 1, first paragraph (made under the King's power in the last paragraph of art. 78 of the Act): the reliance concerns the economic and financial standing criteria of royal decree art. 67 and the technical and professional ability criteria of royal decree arts. 68 and 70 (art. 70: required contractor recognition for works contracts).","evidenceIds":["e2","e3","e23"]},{"text":"For the criteria on educational and professional qualifications (royal decree art. 68 § 4, 6°) or on relevant professional experience, the operator may rely on other entities only where those entities will perform the works or services for which that capacity is required.","evidenceIds":["e4"]},{"text":"The operator must show the contracting authority that it will have the necessary resources, notably by producing the other entities' commitment to that effect.","evidenceIds":["e5"]},{"text":"The contracting authority checks, under arts. 73 to 76 of the Act, whether the entities relied on meet the selection criteria and whether exclusion grounds apply to them, without prejudice to corrective measures under art. 70 of the Act. It must require the operator to replace an entity under an exclusion ground of art. 67 or 68 of the Act or that does not meet an applicable selection criterion, and may require replacement of an entity under an optional exclusion ground of art. 69 of the Act; not following a replacement request leads to a non-selection decision.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Royal decree art. 73 § 2: the candidate or tenderer states for which part of the contract it relies on that capacity and which other entities it proposes, in its tender where the procedure has a single stage with submission of tenders, and in both its request to participate and its tender where the procedure has a first stage with requests to participate; where a European Single Procurement Document (UEA/ESPD) must be completed, it also answers the question in part II, C, of that document.","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"A combination of operators may rely on the capacity of its members or of other entities under the same conditions.","evidenceIds":["e10"]},{"text":"Scope: the royal decree applies only to public contracts within title 2 of the Act (art. 4 § 1). The contract's estimated value is EUR 30,000 or more: below that value art. 92 of the Act makes public contracts subject only to title 1 (except arts. 12 to 12/8 and 14), the personal and material scope rules of chapter 1 of title 2 and art. 165 § 2, so art. 78 (title 2) does not apply to them, and only arts. 6, 7 and 124 of the royal decree apply to such limited-value contracts (art. 4 § 3); they may be concluded by an accepted invoice.","evidenceIds":["e21","e17","e18","e19","e22","e20"]}],"exceptions":[{"text":"Stating the part of the contract and the entities relied on does not affect the tenderer's liability.","evidenceIds":["e16"]}],"timing":[{"text":"Applies to title-2 contracts published, or that should have been published, from 30 June 2017, and to contracts for which tenders were invited from that date where no prior publication was required (royal decree of 18 April 2017, art. 131).","evidenceIds":["e24"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 17 June 2016 on public procurement (Wet inzake overheidsopdrachten), text updated to 16 February 2026. On 9 December 2026 Justel served this text byte-identical to the archived copy (still 'updated to 16 February 2026', last consolidated amending act 2026-02-10/01). A Justel consolidation is not the Official Gazette text: amending acts that Justel has not yet consolidated were not searched in the Gazette. The royal decree of 18 April 2017 is the Justel consolidated Dutch text, with no version dates in the archive; its art. 73 carries no amendment markers there.","Encoding: the Justel copies of the Act and of the royal decree of 18 April 2017 are ISO-8859-1 and the index reads them as UTF-8, so '§', '°' and accented letters appear as '�' in the extracted text. Quotes are exact substrings of the extracted text and stop before such characters; where wording with such characters matters, it is given here from the original read as ISO-8859-1. The Act's reliance quote stops before 'financiële draagkracht en de technische en beroepsbekwaamheid van andere entiteiten zoals bedoeld in artikel 71, eerste lid, 2° en 3°'; the decree's first quote stops before 'financiële draagkracht' (original).","Commencement: for contracts within title 2, the Act's articles not yet in force entered into force on 30 June 2017 for contracts published, or that should have been published, from that date, and for contracts for which tenders were invited from that date where no prior publication was required (royal decree of 18 April 2017, art. 131; art. 132 lists other start dates for arts. 14 § 1 and 73 § 2 of the Act only; see lk-9d07c3bb-55cf-41b4-9bb4-72ce0f4f6c87); the royal decree itself, including art. 73, entered into force on 30 June 2017 (art. 133); the rules for procedures started earlier were not researched here. Whether a given client is a contracting authority under title 2 or an entity under title 3 was not checked.","Art. 92 of the Act (passage p-a87745043ee071a5a07da9ba) as consolidated: the EUR 30,000 value is in the unbracketed original text; the words 'to 12/8' after 'arts. 12' were inserted by the Act of 22 December 2023 (art. 7, in force 1 January 2024) and 3° (art. 165 § 2) by the Act of 8 February 2023 (art. 6, in force 1 January 2025), per the Justel markers; those amending acts were not read. Related record: lk-c10cd665-85bb-40c7-8577-7a3355503ccb (art. 92). Royal decree art. 4 § 2 (social and other specific services of annex III of the Act) was not considered: works contracts are outside it.","Where the operator relies on other entities for the economic and financial criteria, the contracting authority may require joint and several liability, which takes effect only on the entity's written acceptance; without that acceptance the operator cannot rely on that entity's capacity (art. 78, second paragraph): lk-5bfbcc7b-880c-46b2-80df-ea8e0e95e7e9. The power to reserve critical tasks (third paragraph) is lk-ce6e8f40-8cd4-4c22-a3ab-ee2a791f45f1. The royal decree's art. 68 (technical criteria) and art. 70 (contractor recognition; see lk-15f46cb5-db53-45bc-b38f-f2247f6c0d07 and lk-72f4d3a8-20c2-4859-b312-12fda5cb000c) were read only to identify the criteria. The ESPD content rules of art. 73 of the Act are not restated here. Overlapping earlier records: lk-c3a2db6e-4a5c-4610-97d6-057bd3843d7a (compound statement of arts. 78 and 73) and lk-e99bbc5f-3b0e-4d4b-a52d-145580f4c68e (royal decree art. 73 with the Report to the King). Special-sector counterpart: lk-aec55c85-e94f-49c9-ab30-ea67ee1bae94 (art. 150).","Kind: the proposition schema has no 'permission' or 'power' kind; 'obligation' is used as the nearest value, and the action states the rule's deontic type ('may').","For Flie: none beyond office information; a public project could note which entities' capacity the company relied on and for which part of the contract.","LR5 improvement 2026-12-16: split from lk-2febcd81-8b85-434e-ac91-e10d81d6abee after a blind Opus final review (run-lr5-opus-w11-b4401-fb, package lp-94f5a56cbedecc9bd46ee9a8, ATOMICITY, MAJOR) found that it bundled the operator's permission to rely on other entities (art. 78, first paragraph) and the contracting authority's power to require joint and several liability (art. 78, second paragraph), with different actors. This successor states the operator's permission with the binding conditions of royal decree of 18 April 2017, art. 73, the decree's art. 4 scope and the art. 131 commencement, each quoted from the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e25","e24"],"note":"Latest start among the parts this record states: Art. 92, 3° of the Public Procurement Act of 17 June 2016 (exception of Art. 165 § 2), in force 1 January 2025. The main rule for contracts below EUR 30,000 applies from 30 June 2017 with an earlier list of exceptions. The transitional rules of the Act of 8 February 2023 are not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2febcd81-8b85-434e-ac91-e10d81d6abee","evidenceIds":["e1"],"note":"Atomic successor: art. 78, first paragraph (operator's reliance on other entities), with royal decree of 18 April 2017, art. 73."}]}
```

## lk-e1d28ea6-6901-4394-be84-b8454e5e3e75

- inputSha256: `75ced3eb898a21cdc23d651e4f75f8a5b9c75d5893d4ff01e2a840c71e611ca9`
- dependencyDigests: `{}`
- passages: public-procurement-act-2016/p-a762b02fe448a8aec9b90974 (context), public-procurement-act-2016/p-b158e8fb7463e41042c84300 (cited), public-procurement-act-2016/p-c7bd38f441d73d5ca1e2c447 (context), public-procurement-award-royal-decree-2017-04-18/p-d4098faa31547e11ba4b77cc (context), public-procurement-award-royal-decree-2017-04-18/p-b568078a589d4cbd37dfe5b2 (cited), public-procurement-award-royal-decree-2017-04-18/p-e581edf3f8876e7779c81d5b (context), public-procurement-award-royal-decree-2017-04-18/p-6ea71b761d51c1e370a3d0d0 (context), public-procurement-award-royal-decree-2017-04-18/p-120d471b3cebf79da3a0886b (cited), public-procurement-award-royal-decree-2017-04-18/p-e5ff6f4b4a29974ea3f5b215 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1d28ea6-6901-4394-be84-b8454e5e3e75","kind":"threshold","title":"Public contracts, negotiated procedure without prior publication below the amount set by the King (Public Procurement Act of 17 June 2016, art. 42 § 1, 1° a); royal decree of 18 April 2017 on award in the classic sectors, art. 90): a contracting authority may award a works, supply or services contract by negotiated procedure without prior publication, where possible after consulting several operators, when the expenditure to be approved excluding VAT is below the amount of art. 11, first paragraph, 2° (EUR 140,000 from 1 January 2026), below the amount of art. 11, first paragraph, 3° (EUR 216,000 from 1 January 2026) for certain employment, transport-support and research and development services, only for non-federal authorities, or below EUR 100,000 per lot of a contract under the art. 11 thresholds if those lots together are not more than twenty percent of the contract's estimated amount","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-b158e8fb7463e41042c84300","quote":"Overheidsopdrachten mogen enkel worden geplaatst bij onderhandelingsprocedure zonder voorafgaande bekendmaking doch, indien mogelijk, na raadpleging van meerdere ondernemers in de volgende gevallen"},{"id":"e2","sourceId":"public-procurement-act-2016","passageId":"p-b158e8fb7463e41042c84300","quote":"in geval van een overheidsopdracht voor werken, leveringen of diensten wanneer :"},{"id":"e3","sourceId":"public-procurement-act-2016","passageId":"p-b158e8fb7463e41042c84300","quote":"de goed te keuren uitgave zonder belasting over de toegevoegde waarde, is lager dan de bedragen bepaald door de Koning;"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-b568078a589d4cbd37dfe5b2","quote":"De aanbestedende overheid kan gebruik maken van de onderhandelingsprocedure zonder voorafgaande bekendmaking wanneer de goed te keuren uitgave bedoeld in artikel 42"},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-b568078a589d4cbd37dfe5b2","quote":"het in artikel 11, eerste lid, 2"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-120d471b3cebf79da3a0886b","quote":"140.000 euro]5]4]3 voor overheidsopdrachten voor leveringen en voor diensten geplaatst door de federale aanbestedende overheden bedoeld in bijlage 2, deel A"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-b568078a589d4cbd37dfe5b2","quote":"bedoelde bedrag, voor de diensten inzake arbeidsbemiddeling en vervoersondersteunende diensten"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-b568078a589d4cbd37dfe5b2","quote":"100.000 euro voor elk perceel van een opdracht waarvan het geraamde bedrag van de opdracht de drempels van artikel 11 niet bereikt, op voorwaarde dat het samengevoegde bedrag van deze percelen niet meer dan twintig percent van het geraamde bedrag van de opdracht bedraagt."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-120d471b3cebf79da3a0886b","quote":"(5)<MB 2026-01-05/02, art. 1, 008; Inwerkingtreding : 01-01-2026>"},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-b568078a589d4cbd37dfe5b2","quote":"en dit enkel voor de andere dan federale aanbestedende overheden;"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-120d471b3cebf79da3a0886b","quote":"216.000 euro]5]4]3 voor overheidsopdrachten voor leveringen en voor diensten geplaatst door aanbestedende overheden die niet onder 2"}],"actor":{"text":"Contracting authorities in the classic sectors awarding works, supply or services contracts; contractors invited to negotiate.","evidenceIds":["e2","e4"]},"action":{"text":"The authority may use the negotiated procedure without prior publication, where possible after consulting several operators, when the expenditure to be approved excluding VAT is below the amount the King set.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The general amount is that of art. 11, first paragraph, 2° of the decree, which is EUR 140,000 from 1 January 2026; point 1° of art. 90 draws no distinction between works, supplies and services.","evidenceIds":["e4","e5","e6","e9"]},{"text":"For employment services and transport-support services (listed CPV codes) and for the research and development services of art. 32, second sentence, of the Act, the higher amount of art. 11, first paragraph, 3° (EUR 216,000 from 1 January 2026) applies, and only for contracting authorities other than federal ones.","evidenceIds":["e7","e10","e11","e9"]},{"text":"For a contract below the art. 11 thresholds, lots of less than EUR 100,000 each may be awarded this way if together they are not more than twenty percent of the contract's estimated amount.","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 140,000 excluding VAT (amount of art. 11, first paragraph, 2°, from 1 January 2026); EUR 100,000 per lot, lots together at most twenty percent.","evidenceIds":["e3","e6","e8","e9"]}],"limitations":["Follow-up of P1-075 on 9 December 2026 with a newly archived source (no research package). Cited passages: p-b568078a589d4cbd37dfe5b2, p-120d471b3cebf79da3a0886b, p-b158e8fb7463e41042c84300. The Act passage is from public-procurement-act-2016 (Justel note: text updated to 16 February 2026).","Source: Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (published 9 May 2017, in force 30 June 2017; Justel note: text updated to 14 January 2026). Only the operative articles were used, not the Report to the King in the same file. The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Force on 9 December 2026 and amendments after 14 January 2026 were not verified.","The decree applies only to public contracts within title 2 of the Public Procurement Act of 17 June 2016 (classic sectors; art. 4 § 1); private works for private clients are outside it. The notice and contract documents of a specific tender must be read.","Art. 90 refers to the amount of art. 11, first paragraph, 2° rather than stating a figure, so the figure follows the yearly or biennial adjustment of art. 11 (lk-22ee3c05-a395-4cff-b881-735c7c51d416). The numbering of art. 90 and art. 42 is shown damaged in the archive and was read from context. The other cases of art. 42 (urgency, no suitable tenders, single supplier, repetition of similar works) were not stated. For the ESPD and the implicit sworn statement in this procedure see lk-2af511a5-e3dc-45ce-8dbb-9287b3f00319; contracts below EUR 30,000 follow art. 124 (lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c). The archived Dutch text of art. 90, second paragraph, pairs 'arbeidsbemiddeling' with CPV codes 63000000-9 and following and the transport-support services with 79600000-0 and following; the codes were not checked against the CPV nomenclature or the French text.","For Flie: Flie does not bid or negotiate; a project could record that a job was awarded as a public contract and keep the order letter as a document.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e9"],"note":"Start of the threshold amounts of Art. 11 of the Royal Decree of 18 April 2017 as last changed by the Ministerial Decree of 5 January 2026. The same rules applied earlier with other amounts. How the change affects contracts already published is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5

- inputSha256: `20ef9c650f29e7b1a9505d5f373abebfefea4ff6b4ce46f9ee140f92c24899fb`
- dependencyDigests: `{}`
- passages: public-procurement-act-2016/p-5c8e3f1d0ebf2e9b6c4a6952 (context), public-procurement-act-2016/p-085f416429408b468a5cda2c (cited), public-procurement-act-2016/p-ac4296f2065c28338a35f51c (context), public-procurement-placement-special-royal-decree-2017/p-742e6c9dec2e50213772e1fa (context), public-procurement-placement-special-royal-decree-2017/p-42d1ad42856d6af1033a0ff8 (cited), public-procurement-placement-special-royal-decree-2017/p-1f2f5c3c625c1dece491e036 (context), public-procurement-act-2016/p-8b0bce031c923b5792abc4c8 (context), public-procurement-act-2016/p-8d409594d3837d1cd5617de5 (cited), public-procurement-act-2016/p-96ff6c9a6f88198736ed9d2d (context), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-act-2016/p-c96226db47a06e49498ca210 (cited), public-procurement-act-2016/p-5d43bf0f1762780be6be881a (context), public-procurement-placement-special-royal-decree-2017/p-783576daa5bbc0856eb6676e (context), public-procurement-placement-special-royal-decree-2017/p-5560de89bc2d2047607af407 (cited), public-procurement-placement-special-royal-decree-2017/p-65a6045c623234f63c0098f6 (context), public-procurement-placement-special-royal-decree-2017/p-a3935860ad6e5bc203a045d1 (context), public-procurement-placement-special-royal-decree-2017/p-b4e6d6f301ab76dd56e99048 (cited), public-procurement-placement-special-royal-decree-2017/p-320054ca94981f49b0e442ac (context), public-procurement-placement-special-royal-decree-2017/p-0c1c717aebee5f006e408168 (cited), public-procurement-placement-special-royal-decree-2017/p-585afa47657a7ae15dc2d3fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5","kind":"obligation","title":"Public procurement in the special sectors (title 3), reliance on the capacity of other entities (Public Procurement Act of 17 June 2016, art. 150 § 1, first and second paragraphs, and § 3; royal decree of 18 June 2017 on award in the special sectors, art. 72): where the exclusion and selection criteria of a qualification system, or of a particular contract, include requirements on economic and financial standing or technical and professional ability, an operator may rely on the capacity of other entities, whatever the legal nature of its links with them; for criteria on the educational and professional qualifications of the service provider, the contractor or its managerial staff, or on relevant professional experience, only if those entities themselves perform the works or services for which the capacity is required; the operator proves to the contracting entity that it will have the necessary resources (for a qualification system, for its whole period of validity), for example by an undertaking of those entities; the contracting entity checks the entities relied on against the selection criteria and the exclusion grounds it invoked, must require the replacement of an entity subject to compulsory exclusion grounds (for a particular contract also one that fails the selection criterion), may require replacement for non-compulsory grounds, and a failure to replace leads to non-selection; the candidate or tenderer answers the ESPD question on reliance (part II, C) where an ESPD is required and states the part of the contract concerned and the entities proposed; a grouping may rely on the same terms; where the contracting entity requires joint and several liability, reliance for the economic and financial criteria depends on the entity's written acceptance (lk-1d80481e-de29-4da8-9165-f84109fb7231); below EUR 30,000 not for contracts of art. 94, first paragraph, 1° (art. 162)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-085f416429408b468a5cda2c","quote":"kan deze zich in voorkomend geval beroepen op de draagkracht van andere entiteiten, ongeacht de juridische aard van zijn banden met die entiteiten."},{"id":"e2","sourceId":"public-procurement-act-2016","passageId":"p-085f416429408b468a5cda2c","quote":"Wanneer de objectieve criteria en regels voor uitsluiting en selectie van ondernemers die aanvragen om gekwalificeerd te worden, voorschriften betreffende de economische en financi"},{"id":"e3","sourceId":"public-procurement-act-2016","passageId":"p-085f416429408b468a5cda2c","quote":"Wanneer dit nodig is kan een onderneming zich eveneens beroepen op de draagkracht van andere entiteiten voor een bijzondere opdracht"},{"id":"e4","sourceId":"public-procurement-act-2016","passageId":"p-085f416429408b468a5cda2c","quote":"Indien een ondernemer een beroep doet op de draagkracht van andere entiteiten voor het vervullen van de economische en financi"},{"id":"e5","sourceId":"public-procurement-act-2016","passageId":"p-085f416429408b468a5cda2c","quote":"Deze hoofdelijke aansprakelijkheid dient evenwel schriftelijk aanvaard te worden door de entiteit op wiens draagkracht beroep wordt gedaan, om uitwerking te hebben."},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-085f416429408b468a5cda2c","quote":"Indien de voormelde schriftelijke aanvaarding niet wordt gegeven, kan de kandidaat of inschrijver zich niet op een dergelijke draagkracht beroepen."},{"id":"e7","sourceId":"public-procurement-act-2016","passageId":"p-085f416429408b468a5cda2c","quote":"De Koning kan de nadere materi"},{"id":"e8","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"kan de ondernemer slechts beroep doen op de draagkracht van andere entiteiten, wanneer deze laatste de werken of de diensten waarvoor hun draagkracht vereist is zelf zullen uitvoeren of leveren."},{"id":"e9","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"brengt hij bij de aanbestedende entiteit het bewijs aan van het feit dat hij over de nodige middelen zal beschikken gedurende de gehele geldigheidsduur van het kwalificatiesysteem"},{"id":"e10","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"brengt hij bij de aanbestedende entiteit het bewijs aan van het feit dat hij over de nodige middelen zal beschikken, bijvoorbeeld door middel van de verbintenis hiertoe vanwege deze entiteiten over te maken."},{"id":"e11","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"gaat ze na of de overige entiteiten op wiens draagkracht de ondernemer overweegt beroep te doen, beantwoorden aan de toepasselijke selectiecriteria"},{"id":"e12","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"gaat ze na of de overige entiteiten op wier draagkracht de ondernemer zich wil beroepen, voldoen aan de toepasselijke selectiecriteria dan wel of er uitsluitingsgronden bestaan die werden ingeroepen door de aanbestedende entiteit"},{"id":"e13","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"De aanbestedende entiteit moet eisen dat de ondernemer een entiteit, tegen wie door haar verplichte uitsluitingsgronden worden ingeroepen, vervangt."},{"id":"e14","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"De aanbestedende entiteit eist dat de ondernemer een entiteit, die het toepasselijk selectiecriterium niet vervult of tegen wie verplichte uitsluitingsgronden bestaan die ze heeft vermeld, vervangt."},{"id":"e15","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"De aanbestedende entiteit kan bovendien eisen dat de ondernemer een entiteit vervangt"},{"id":"e16","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"Het uitblijven van een vervanging ingevolge een dergelijke vraag geeft aanleiding tot een beslissing van niet-selectie."},{"id":"e17","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"Onder dezelfde voorwaarden kan een combinatie van ondernemingen de draagkracht van de deelnemers aan de combinatie of van andere entiteiten laten gelden."},{"id":"e18","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"antwoordt de kandidaat of inschrijver op de vraag bedoeld in deel II, C, van het in artikel 46 bedoeld UEA."},{"id":"e19","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt."},{"id":"e20","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"in zijn offerte, ingeval de procedure slechts "},{"id":"e21","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"zowel in zijn aanvraag tot deelneming als in zijn offerte, ingeval de procedure een eerste fase met de indiening van aanvragen tot deelneming omvat"},{"id":"e22","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"De eerste zin van het eerste lid is slechts van toepassing wanneer een UEA moet worden ingevuld."},{"id":"e23","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-42d1ad42856d6af1033a0ff8","quote":"De in het eerste lid bedoelde vermeldingen laten de aansprakelijkheid van de inschrijver onverlet."},{"id":"e24","sourceId":"public-procurement-act-2016","passageId":"p-8d409594d3837d1cd5617de5","quote":"bedoelde overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e25","sourceId":"public-procurement-act-2016","passageId":"p-8d409594d3837d1cd5617de5","quote":"de bepalingen van titel 1, met uitzondering van de artikelen 12"},{"id":"e26","sourceId":"public-procurement-act-2016","passageId":"p-8d409594d3837d1cd5617de5","quote":"de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 3"},{"id":"e27","sourceId":"public-procurement-act-2016","passageId":"p-8d409594d3837d1cd5617de5","quote":"Deze opdrachten kunnen tot stand komen via een aanvaarde factuur."},{"id":"e28","sourceId":"public-procurement-act-2016","passageId":"p-c96226db47a06e49498ca210","quote":"lager liggen, gelijk zijn aan of hoger liggen dan de drempels voor de Europese bekendmaking voor"},{"id":"e29","sourceId":"public-procurement-act-2016","passageId":"p-c96226db47a06e49498ca210","quote":"gelijk zijn aan of hoger dan de drempels voor de Europese bekendmaking voor"},{"id":"e30","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-5560de89bc2d2047607af407","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 3 van de wet vallen."},{"id":"e31","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-5560de89bc2d2047607af407","quote":"van de wet zijn alleen de artikelen 6, 7 en 121 van dit besluit van toepassing op de in hoofdstuk 7 van titel 3 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e32","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-b4e6d6f301ab76dd56e99048","quote":"in werking op 30 juni 2017, voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt"},{"id":"e33","sourceId":"public-procurement-placement-special-royal-decree-2017","passageId":"p-0c1c717aebee5f006e408168","quote":"Dit besluit, met uitzondering van artikel 123, treedt in werking op 30 juni 2017."},{"id":"e34","sourceId":"public-procurement-act-2016","passageId":"p-8d409594d3837d1cd5617de5","quote":"(1)<W 2023-02-08/01, art. 8, 004; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"An operator (applicant for qualification, candidate or tenderer, or a grouping of operators) for a title-3 public contract that wishes to rely on the capacity of other entities.","evidenceIds":["e1","e3","e17"]},"action":{"text":"May rely on the capacity of other entities, whatever the legal nature of its links with them, for requirements on economic and financial standing or technical and professional ability; a grouping may rely on the capacity of its members or of other entities on the same terms.","evidenceIds":["e1","e3","e17"]},"conditions":[{"text":"The objective exclusion and selection criteria of a qualification system, or of the particular contract, include requirements on economic and financial standing or technical and professional ability.","evidenceIds":["e2","e3"]},{"text":"For criteria on the educational and professional qualifications of the service provider, the contractor or its managerial staff, or on relevant professional experience, the operator may rely on other entities only if those entities themselves perform the works or services for which their capacity is required (decree art. 72 §§ 1 and 2).","evidenceIds":["e7","e8"]},{"text":"The operator proves to the contracting entity that it will have the necessary resources, for example by an undertaking of those entities; for a qualification system, for the whole period of validity of the system (decree art. 72 §§ 1 and 2).","evidenceIds":["e9","e10"]},{"text":"Where the contracting entity has invoked exclusion or selection criteria under art. 151 of the Act, it checks whether the entities relied on meet the applicable selection criteria and whether exclusion grounds it invoked apply to them, without prejudice to corrective measures under art. 70; it must require the operator to replace an entity subject to compulsory exclusion grounds (for a particular contract, also one that does not meet the applicable selection criterion) and may require replacement of an entity subject to non-compulsory exclusion grounds; failure to replace after such a request leads to a decision of non-selection (decree art. 72 §§ 1 and 2).","evidenceIds":["e11","e12","e13","e14","e15","e16"]},{"text":"The candidate or tenderer answers the question in part II, C, of the ESPD where an ESPD must be completed, and states for which part of the contract it relies on that capacity and which other entities it proposes: in the tender where the procedure has a single stage, and in both the request to participate and the tender where it has a first stage with requests to participate; these statements leave the tenderer's liability unaffected (decree art. 72 § 3).","evidenceIds":["e18","e19","e20","e21","e22","e23"]},{"text":"Where the contracting entity has required joint and several liability for reliance on economic and financial capacity (lk-1d80481e-de29-4da8-9165-f84109fb7231), the candidate or tenderer cannot rely on that capacity unless the entity relied on accepts the liability in writing.","evidenceIds":["e4","e5","e6"]},{"text":"For contracts of art. 94, first paragraph, 1° (contracting authorities, and public undertakings for their public-service tasks), title 3 covers values below, at or above the EU publication thresholds, but below an estimated EUR 30,000 art. 162 makes them subject only to title 1 (except arts. 12 to 12/8 and 14), the personal and material scope rules of chapter 1 of title 3 and art. 165 § 2, so art. 150 does not apply to them; they may be concluded by an accepted invoice. The entities of art. 94, first paragraph, 2° (public undertakings outside their public-service tasks, holders of special or exclusive rights, contracting authorities producing electricity), fall under title 3 only at or above the EU publication thresholds. The decree applies only to contracts within title 3 and, for low-value contracts of chapter 7 of title 3, only its arts. 6, 7 and 121 apply (decree art. 4 §§ 1 and 3).","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31"]}],"timing":[{"text":"Title 3 of the Act applies to contracts published, or that should have been published, from 30 June 2017 (decree art. 129); the decree, including art. 72, entered into force on 30 June 2017 (art. 131).","evidenceIds":["e32","e33"]}],"limitations":["Sources: Justel consolidated Dutch text of the Act of 17 June 2016 on public procurement (public-procurement-act-2016, text updated to 16 February 2026; on 9 December 2026 Justel served it byte-identical to the archived copy) and of the royal decree of 18 June 2017 on the award of public contracts in the special sectors (public-procurement-placement-special-royal-decree-2017; art. 72 carries no Justel amendment marker). A Justel consolidation is not the Official Gazette text: amending acts that Justel has not yet consolidated were not searched in the Gazette. The archived decree page also reproduces the Report to the King and the Council of State opinion; those are explanatory, not binding.","Encoding: the Justel copies are ISO-8859-1 and the index reads them as UTF-8, so '§', '°' and accented letters appear as U+FFFD; quotations are exact substrings of the extracted text and stop before such characters (e.g. 'economische en financiële draagkracht' in the original).","Commencement: title 3 of the Act applies to contracts published, or that should have been published, from 30 June 2017, and where no prior publication is required to contracts for which tenders are invited from that date (decree of 18 June 2017, art. 129; lk-9d07c3bb-55cf-41b4-9bb4-72ce0f4f6c87); the decree itself entered into force on 30 June 2017, except art. 123 (art. 131). The rules for procedures started earlier were not researched. Title 3 covers the special sectors (water, energy, transport and postal services; the client is called 'aanbestedende entiteit'); whether a given client falls under title 3 or title 2 was not checked. Art. 162 as consolidated: the words 'to 12/8' were inserted by the Act of 22 December 2023 (art. 9, in force 1 January 2024) and 3° (art. 165 § 2) by the Act of 8 February 2023 (art. 8, in force 1 January 2025), per the Justel markers; those amending acts were not read. Related record: lk-4feb0593-0c0e-4eba-ac24-c758ddc396f2 (art. 162).","Modality: this record states a permission of the operator with the binding conditions the King set under art. 150 § 3 in decree art. 72; the schema has no 'permission' kind, so 'obligation' is used. The checks and replacement requests of decree art. 72 are duties of the contracting entity stated here as conditions of the reliance, because their outcome (non-selection) decides whether the reliance succeeds. The Council of State opinion reproduced in the archive questioned whether the own-performance limit has a basis in art. 79 of Directive 2014/25/EU; that opinion is not binding and the decree text applies as written. Decree art. 4 § 2 lists art. 72 among the articles applying to social and other specific services of annex III in the procedures it names; not relevant for works. Decree art. 73 (subcontractors whose capacity is not relied on) is related and was not stated here. The critical-tasks power of art. 150 § 2 is lk-d42f0e75-7eeb-4517-a618-a14f23ef4638. Classic-sector counterpart: lk-2febcd81-8b85-434e-ac91-e10d81d6abee (art. 78 of the Act; decree of 18 April 2017, art. 73).","For Flie: none beyond office information; a public project could note which entities' capacity the company relied on and that, for qualification or experience criteria, those entities perform the works themselves.","LR5 improvement 2026-12-16: split from lk-aec55c85-e94f-49c9-ab30-ea67ee1bae94 after two blind Opus final reviews (run-lr5-opus-w11-b4402-fa and -fb, package lp-e08395af6f407d8323b8e2e2) found that it omitted the binding conditions of the archived special-sector award decree of 18 June 2017, art. 72 (CONDITIONS, MAJOR), and combined the operator's reliance right with the contracting entity's joint-liability power (ATOMICITY, MINOR); this record states the operator's reliance right of art. 150 § 1, first and second paragraphs, with the conditions of decree art. 72, quoted from the archived text. The original keeps its text, evidence and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aec55c85-e94f-49c9-ab30-ea67ee1bae94","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 150 § 1, first and second paragraphs, with decree of 18 June 2017 art. 72 (operator's reliance right)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e34"],"note":"Public Procurement Act of 17 June 2016, art. 162: the reference to art. 165 § 2, stated in the record for contracts below EUR 30,000, applies from 1 January 2025. The capacity rule itself (art. 150; royal decree of 18 June 2017, art. 72) has no marker and has applied since 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4

- inputSha256: `dc0c3d3c232d54c136aebd3d50c253e2e5a79e7a3da6656f0d143895471f7079`
- dependencyDigests: `{"lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8": "f2ae6a28802fa63cedcf05723558ac20570c425a059c2048639e1ac06d14a8c2"}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-192d808ca745b0c4706b5b08 (context), public-procurement-award-royal-decree-2017-04-18/p-552e2b0f3068709d0ce9e77e (cited), public-procurement-award-royal-decree-2017-04-18/p-d960735d9bbfe41437723566 (context), flemish-lez-annex-gazette-2017-05-09/p-195f67827401392c3462faf6 (context), flemish-lez-annex-gazette-2017-05-09/p-8f574f1e9cee4ec3c57628bd (cited), flemish-lez-annex-gazette-2017-05-09/p-c95a240340a5f2d86dc9650c (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4","kind":"obligation","title":"Public works contracts, rejection for an abnormally low price reported to the Commission for the recognition of contractors (royal decree of 18 April 2017 on award in the classic sectors, art. 36 § 5, fourth paragraph): where a tender for a public works contract is rejected on the basis of an abnormally low price or cost, the Commission for the recognition of contractors is also informed without delay; unless the contract documents provide otherwise, not in the negotiated procedures of § 6 for works below EUR 500,000, and not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"wordt ook de Commissie voor de erkenning van aannemers onverwijld daarvan op de hoogte gebracht."},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Wanneer een offerte in het kader van een overheidsopdracht voor werken wordt geweerd op basis van een abnormaal lage prijs dan wel kost"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8f574f1e9cee4ec3c57628bd","quote":"marchés de travaux, la Commission d’Agréation des entrepreneurs"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking"},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro."},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking"}],"actor":{"text":"The contracting authority that rejects a tender for a public works contract (for example of a construction company) on the basis of an abnormally low price or cost.","evidenceIds":["e1"]},"action":{"text":"Informs the Commission for the recognition of contractors without delay of the rejection.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e4"]},{"text":"Only for works contracts and only for rejections on the basis of an abnormally low (not abnormally high) price or cost.","evidenceIds":["e2"]},{"text":"The Report to the King (explanatory, not binding) says this Commission is systematically informed for works contracts where the rejection is for an abnormally low price or cost.","evidenceIds":["e3"]}],"exceptions":[{"text":"Unless the contract documents provide otherwise, art. 36 does not apply in the competitive procedure with negotiation, the simplified negotiated procedure with prior publication or the negotiated procedure without prior publication, for a works contract with an estimated value below EUR 500,000, or a supplies or services contract below the thresholds for European publication (art. 36 § 6).","evidenceIds":["e8","e9","e10","e11"]},{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so art. 36 does not apply to them (art. 4 § 3).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Without delay ('onverwijld').","evidenceIds":["e1"]},{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e7"]}],"limitations":["The operative text is quoted from the Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (public-procurement-award-royal-decree-2017-04-18, text updated to 14 January 2026; art. 36 carries no amendment marker) and the Act of 17 June 2016 (public-procurement-act-2016). The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette. The Report to the King (archived in the Official Gazette issue of 9 May 2017, registered as flemish-lez-annex-gazette-2017-05-09) is explanatory, not binding.","Scope: art. 36 stands in Title 1, chapter 5 of the decree (correction of errors and examination of prices or costs) and covers works, supplies and services contracts within Title 2 of the Act of 17 June 2016 (art. 4 § 1). Art. 4 § 2 (social and other specific services) and § 4 (appointment of a lawyer) are not relevant to works contracts and are not covered. Private works for private clients are outside it. Not legal advice.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published before 30 June 2017 fell under the royal decree of 15 July 2011 (repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","The decree does not state the content of this notification; the consequences of such a notification for the contractor's recognition under the Act of 20 March 1991 were not researched in this record. The other § 5 notifications are in lk-369159f1-a86d-4715-afeb-f89d32d33b57 and lk-f033175d-d7de-4e27-8a62-b99ccf2b066a.","Negative scenario: a works contract with an estimated value of EUR 300,000 awarded by negotiated procedure without prior publication, whose contract documents do not apply art. 36, falls outside this rule (no inquiry or rejection under art. 36) under § 6 (the Report notes that general principles on abnormal prices still apply; see lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62); nor does it apply to a contract below EUR 30,000 (art. 4 § 3 of the decree, art. 92 of the Act).","LR5 improvement 2026-12-16: split from the compound record lk-78264fa1-cccc-4809-8702-18c766507328, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found joined the § 3 outcome with the separate § 5 notification duties, each with its own trigger and recipient, and lacked the § 6 and art. 4 § 3 exclusions; this record states one § 5 notification. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e7"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-78264fa1-cccc-4809-8702-18c766507328","evidenceIds":["e1"],"note":"Atomic successor: art. 36 § 5, fourth paragraph (notification to the Commission for the recognition of contractors)."},{"type":"DEPENDS_ON","target":"lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8","evidenceIds":["e2"],"note":"The notification follows a rejection of the tender under art. 36 § 3."}]}
```

## lk-369159f1-a86d-4715-afeb-f89d32d33b57

- inputSha256: `1820e9ea2948b2dea947669f83418d977268c26c682ade9dd1d0170436244aa5`
- dependencyDigests: `{"lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8": "f2ae6a28802fa63cedcf05723558ac20570c425a059c2048639e1ac06d14a8c2"}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-192d808ca745b0c4706b5b08 (context), public-procurement-award-royal-decree-2017-04-18/p-552e2b0f3068709d0ce9e77e (cited), public-procurement-award-royal-decree-2017-04-18/p-d960735d9bbfe41437723566 (context), flemish-lez-annex-gazette-2017-05-09/p-195f67827401392c3462faf6 (context), flemish-lez-annex-gazette-2017-05-09/p-8f574f1e9cee4ec3c57628bd (cited), flemish-lez-annex-gazette-2017-05-09/p-c95a240340a5f2d86dc9650c (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-369159f1-a86d-4715-afeb-f89d32d33b57","kind":"obligation","title":"Public contracts, rejection for an abnormal price reported to the Competition Authority (royal decree of 18 April 2017 on award in the classic sectors, art. 36 § 5, first paragraph): where a tender for a works, supplies or services contract is rejected on the basis of an abnormal (high or low) price or cost, the contracting authority informs the Auditor-General of the Belgian Competition Authority without delay, stating at least the identification data of the tenderers concerned, the subject of the contract and the abnormally high or low price or cost; unless the contract documents provide otherwise, not in the negotiated procedures of § 6 for works below EUR 500,000, and not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"deelt de aanbestedende overheid dat onverwijld mee aan de Auditeur-generaal van de Belgische Mededingingsautoriteit."},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd op basis van een abnormale prijs dan wel kost"},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Deze mededeling bevat minstens de volgende inlichtingen : de identificatiegegevens van de betreffende inschrijvers, het voorwerp van de opdracht, alsook de abnormaal hoge of lage prijs dan wel kost."},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8f574f1e9cee4ec3c57628bd","quote":"pour l’Autorité belge de la Concurrence et, en ce qui concerne les"},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e7","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling"},{"id":"e10","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro."},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking"}],"actor":{"text":"The contracting authority that rejects a tender (for example of a construction company) on the basis of an abnormal price or cost.","evidenceIds":["e1"]},"action":{"text":"Informs the Auditor-General of the Belgian Competition Authority without delay of the rejection, with at least the identification data of the tenderers concerned, the subject of the contract and the abnormally high or low price or cost.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e5"]},{"text":"Applies to every rejection on the basis of an abnormal price or cost, high or low, in a works, supplies or services contract.","evidenceIds":["e2"]},{"text":"The Report to the King (explanatory, not binding) says the Competition Authority is among the bodies systematically informed.","evidenceIds":["e4"]}],"exceptions":[{"text":"Unless the contract documents provide otherwise, art. 36 does not apply in the competitive procedure with negotiation, the simplified negotiated procedure with prior publication or the negotiated procedure without prior publication, for a works contract with an estimated value below EUR 500,000, or a supplies or services contract below the thresholds for European publication (art. 36 § 6).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so art. 36 does not apply to them (art. 4 § 3).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Without delay ('onverwijld').","evidenceIds":["e1"]},{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e8"]}],"limitations":["The operative text is quoted from the Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (public-procurement-award-royal-decree-2017-04-18, text updated to 14 January 2026; art. 36 carries no amendment marker) and the Act of 17 June 2016 (public-procurement-act-2016). The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette. The Report to the King (archived in the Official Gazette issue of 9 May 2017, registered as flemish-lez-annex-gazette-2017-05-09) is explanatory, not binding.","Scope: art. 36 stands in Title 1, chapter 5 of the decree (correction of errors and examination of prices or costs) and covers works, supplies and services contracts within Title 2 of the Act of 17 June 2016 (art. 4 § 1). Art. 4 § 2 (social and other specific services) and § 4 (appointment of a lawyer) are not relevant to works contracts and are not covered. Private works for private clients are outside it. Not legal advice.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published before 30 June 2017 fell under the royal decree of 15 July 2011 (repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","The other § 5 notifications (Social Intelligence and Investigation Service, European Commission for incompatible State aid, Commission for the recognition of contractors) are not covered here; see lk-f033175d-d7de-4e27-8a62-b99ccf2b066a and lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4. What the Competition Authority does with the information was not researched.","Negative scenario: a works contract with an estimated value of EUR 300,000 awarded by negotiated procedure without prior publication, whose contract documents do not apply art. 36, falls outside this rule (no inquiry or rejection under art. 36) under § 6 (the Report notes that general principles on abnormal prices still apply; see lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62); nor does it apply to a contract below EUR 30,000 (art. 4 § 3 of the decree, art. 92 of the Act).","LR5 improvement 2026-12-16: split from the compound record lk-78264fa1-cccc-4809-8702-18c766507328, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found joined the § 3 outcome with the separate § 5 notification duties, each with its own trigger and recipient, and lacked the § 6 and art. 4 § 3 exclusions; this record states one § 5 notification. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e8"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-78264fa1-cccc-4809-8702-18c766507328","evidenceIds":["e1"],"note":"Atomic successor: art. 36 § 5, first paragraph (notification to the Auditor-General of the Competition Authority)."},{"type":"DEPENDS_ON","target":"lk-fae204c6-f737-4ed5-b6c0-b7ca3dbe79c8","evidenceIds":["e2"],"note":"The notification follows a rejection of the tender under art. 36 § 3."}]}
```

## lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c

- inputSha256: `39d406f90b201f6539fb1890fb0c17b85a9471e00e9bd67a7c9cfb9adb133711`
- dependencyDigests: `{}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-award-royal-decree-2017-04-18/p-0975770c0bcf7d8d8619425a (context), public-procurement-award-royal-decree-2017-04-18/p-aef330c6708b3b964505f77c (cited), public-procurement-award-royal-decree-2017-04-18/p-3e73491b36550f999512661c (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-3857f7caf5a101e8add3b0a8 (cited), public-procurement-award-royal-decree-2017-04-18/p-64b290fc0c62084df8fa8a67 (cited), public-procurement-award-royal-decree-2017-04-18/p-efbe7697bb3e4e026bddb59b (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c","kind":"obligation","title":"Public contracts of limited value (royal decree of 18 April 2017 on award in the classic sectors, arts. 4 § 3 and 124; Public Procurement Act of 17 June 2016, art. 92): for contracts with an estimated value below EUR 30,000 only arts. 6, 7 and 124 of the decree apply; the contracting authority awards after consulting, where possible, the conditions of several operators, without having to ask for tenders, and must be able to prove that consultation; such contracts may be concluded by an accepted invoice","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef330c6708b3b964505f77c","quote":"plaatst de aanbestedende overheid zijn opdracht na raadpleging, indien mogelijk, van de voorwaarden van meerdere ondernemers maar zonder dat om de indiening van offertes moet worden verzocht."},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aef330c6708b3b964505f77c","quote":"Het bewijs van die raadpleging moet door de aanbestedende overheid geleverd kunnen worden."},{"id":"e4","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :"},{"id":"e5","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"Deze opdrachten kunnen tot stand komen via een aanvaarde factuur."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-64b290fc0c62084df8fa8a67","quote":"Een overheidsopdracht mag evenmin worden gesplitst om de opdracht aan de bekendmakingsregels te onttrekken, tenzij objectieve redenen dit rechtvaardigen."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-64b290fc0c62084df8fa8a67","quote":"De geraamde waarde van een opdracht wordt berekend op basis van het totaal te betalen bedrag, zonder belasting over de toegevoegde waarde, zoals geraamd door de aanbestedende overheid."},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3857f7caf5a101e8add3b0a8","quote":"De raming van het bedrag van de opdracht bij het opstarten van de procedure bepaalt de regels die gedurende het hele verloop ervan toepasselijk zijn"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Contracting authorities awarding public contracts of limited value, and the operators they consult.","evidenceIds":["e1","e2"]},"action":{"text":"The authority awards after consulting, where possible, the conditions of several operators, without having to request tenders, and must be able to prove the consultation; the contract may be concluded by an accepted invoice.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The contract's estimated value is below EUR 30,000.","evidenceIds":["e4"]},{"text":"Only arts. 6, 7 and 124 of the decree apply, so the ESPD, debt-check and recognition articles of the decree do not apply to these contracts.","evidenceIds":["e1"]},{"text":"The estimated value follows art. 7, which forbids splitting a contract to avoid the publication rules without objective reasons.","evidenceIds":["e6"]}],"quantities":[{"text":"Estimated value below EUR 30,000, computed without VAT (decree art. 7 § 1); the estimate at the start of the procedure fixes the rules applicable throughout (art. 6).","evidenceIds":["e4","e7","e8"]}],"limitations":["Follow-up of P1-075 on 9 December 2026 with a newly archived source (no research package). Cited passages: p-aef330c6708b3b964505f77c, p-75eaaf94e46e3ca9e5eb684e, p-64b290fc0c62084df8fa8a67, p-a87745043ee071a5a07da9ba. The Act passage is from public-procurement-act-2016 (Justel note: text updated to 16 February 2026).","Source: Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (published 9 May 2017, in force 30 June 2017; Justel note: text updated to 14 January 2026). Only the operative articles were used, not the Report to the King in the same file. The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Force on 9 December 2026 and amendments after 14 January 2026 were not verified.","The decree applies only to public contracts within title 2 of the Public Procurement Act of 17 June 2016 (classic sectors; art. 4 § 1); private works for private clients are outside it. The notice and contract documents of a specific tender must be read.","The Act art. 92 is lk-c10cd665-85bb-40c7-8577-7a3355503ccb (which articles of the Act apply); this proposition adds the decree's award rule. Art. 6 of the decree (p-3857f7caf5a101e8add3b0a8) says the estimate at the start of the procedure determines the applicable rules. The estimated value is computed without VAT under art. 7 § 1 of the decree, which applies to these contracts; art. 3 of the decree (amounts in the decree exclude VAT) concerns the decree's own amounts. The Act's own computation rule was not checked. The execution rules of the royal decree of 14 January 2013 do not apply below EUR 30,000 (art. 5 of that decree, as noted in lk-b7ea09ba-8318-48e7-a754-e26b7217269c).","For Flie: a small public order by accepted invoice behaves like an ordinary customer job in Flie; the office could keep the consultation request and the accepted invoice as documents.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: review B (QUANTITY, MINOR): added the VAT basis of the estimated value (art. 7 § 1) and art. 6 from the same decree."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e9"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a

- inputSha256: `cf437d734545bec71f8c17d968a128732efc47ff74b3eedaf284287d7e54f6b0`
- dependencyDigests: `{}`
- passages: public-procurement-award-royal-decree-2017-04-18/p-aef13f29d4e06ee3940a841a (context), public-procurement-award-royal-decree-2017-04-18/p-6cfa39dc41e3f81151c43f23 (cited), public-procurement-award-royal-decree-2017-04-18/p-06200130a8e28d20f6093f25 (context), public-procurement-award-royal-decree-2017-04-18/p-3e020e9246d73532d5aa7a5f (context), public-procurement-award-royal-decree-2017-04-18/p-fdf16eb5138a13f1a6b9b87a (cited), public-procurement-award-royal-decree-2017-04-18/p-43a3f1a50a59e506f191d8ce (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a","kind":"obligation","title":"Public contracts awarded by open or restricted procedure, quantity corrections in the ranking of tenders (royal decree of 18 April 2017 on award in the classic sectors, art. 86 §§ 4-5): quantities accepted by the contracting authority that are equal to or greater than those of the original bill of quantities or inventory are carried into all bills or inventories, for the ranking only; accepted reductions benefit only the tenderers that reported them and only insofar as their justification is accepted (the authority's accepted quantity where the tenderer proposed less; the tenderer's quantity where it lies between the accepted and the original quantity; the original quantity where the tenderer proposed more); corrections proposed in regular or irregular tenders of selected or provisionally selected tenderers are taken into account; not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-6cfa39dc41e3f81151c43f23","quote":"enkel in het voordeel van de inschrijvers die ze gemeld hebben en enkel in de mate dat hun verantwoording is aanvaard."},{"id":"e2","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-6cfa39dc41e3f81151c43f23","quote":"Enkel voor de rangschikking van de offertes worden de hoeveelheden aanvaard door de aanbestedende overheid die groter zijn dan of gelijk zijn aan de hoeveelheden van de oorspronkelijke opmeting of inventaris, zonder onderscheid naar alle opmetingen of inventarissen gebracht."},{"id":"e3","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-6cfa39dc41e3f81151c43f23","quote":"wordt, indien de hoeveelheid voorgesteld door de inschrijver kleiner is dan de hoeveelheid aanvaard door de aanbestedende overheid, deze laatste hoeveelheid in de opmeting of inventaris gebracht;"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-6cfa39dc41e3f81151c43f23","quote":"wordt, indien de hoeveelheid voorgesteld door de inschrijver ligt tussen de hoeveelheid aanvaard door de aanbestedende overheid en de hoeveelheid van de oorspronkelijke opmeting of inventaris, de hoeveelheid voorgesteld door de inschrijver in de opmeting of inventaris gebracht;"},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-6cfa39dc41e3f81151c43f23","quote":"de door de inschrijver voorgestelde hoeveelheid teruggebracht tot de hoeveelheid van de oorspronkelijke opmeting of inventaris."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-6cfa39dc41e3f81151c43f23","quote":"houdt de aanbestedende overheid rekening met de verbeteringen die zijn voorgesteld in al dan niet regelmatige offertes die door geselecteerde of voorlopig geselecteerde inschrijvers overeenkomstig artikel 66, "},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-fdf16eb5138a13f1a6b9b87a","quote":"TITEL 2. - Gunning bij openbare of niet-openbare procedure"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"The contracting authority ranking tenders in an open or restricted procedure after tenderers (for example construction companies) corrected quantities.","evidenceIds":["e2","e6"]},"action":{"text":"Carries quantities it has accepted that are equal to or greater than the original quantities into all bills of quantities or inventories, for the ranking of tenders only; applies accepted reductions only in favour of the tenderers that reported them and only insofar as their justification is accepted, using: (1) the accepted quantity where the tenderer proposed a smaller one; (2) the tenderer's quantity where it lies between the accepted and the original quantity; (3) the original quantity where the tenderer proposed a greater one.","evidenceIds":["e2","e1","e3","e4","e5"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree, and only in the open or restricted procedure (Title 2 of the decree, in which art. 86 stands).","evidenceIds":["e8","e7"]},{"text":"For the application of art. 86 the authority takes into account corrections proposed in regular or irregular tenders submitted by selected or provisionally selected tenderers (§ 5).","evidenceIds":["e6"]}],"exceptions":[{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act of 17 June 2016) are subject only to arts. 6, 7 and 124 of the decree, so art. 86 does not apply to them (art. 4 § 3).","evidenceIds":["e9","e10"]}],"timing":[{"text":"The decree, except art. 126, entered into force on 30 June 2017 (art. 133).","evidenceIds":["e11"]}],"limitations":["The operative text is quoted from the Justel consolidated Dutch text of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors (public-procurement-award-royal-decree-2017-04-18, text updated to 14 January 2026; art. 86 carries no amendment marker) and the Act of 17 June 2016 (public-procurement-act-2016). The archive holds no version dates; force on 16 December 2026 and any amendment after the consolidation date were not verified against the Belgian Official Gazette. The Report to the King (archived in the Official Gazette issue of 9 May 2017, registered as flemish-lez-annex-gazette-2017-05-09) is explanatory, not binding.","Scope: art. 86 stands in Title 2 of the decree (award in the open or restricted procedure), chapter 5 (correction of tenders); its own terms do not cover the negotiated procedures of Title 3, where art. 95 refers to correction under art. 34, and whether contract documents apply art. 86 there was not researched. Art. 4 § 2 (social and other specific services) is not relevant to works. Private works for private clients are outside it. Not legal advice.","Transition: the decree entered into force on 30 June 2017 (art. 133); art. 131 brings the provisions of the Act not yet in force into force on that date for contracts published, or for which tenders are invited, from that date. Contracts published earlier fell under the royal decree of 15 July 2011 (arts. 97 and 98, merged into art. 86; repealed by art. 127 except chapter 10); which rules govern such a contract was not researched.","The lump-sum effect of an accepted reduction (§ 1) is in lk-5e23c5a5-d981-47fb-953f-310a8be6c499; the unpriced item (§ 2) in lk-15b39bcf-5a46-4eb3-84f3-fe171b875d84. The Report to the King says § 4 now applies to all open and restricted procedures, also where several award criteria are used; that explanation was not quoted here.","Negative scenario: in a negotiated procedure without prior publication, art. 86 § 4 does not apply by its own terms (Title 3; art. 95 refers to correction under art. 34).","LR5 improvement 2026-12-16: split from the compound record lk-ae93570c-ac8a-493a-81d2-38d25835c325, which two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found joined three rules of art. 86 with different triggers (§ 1 lump sum, § 4 ranking, § 2 unpriced item) and lacked the Title 2 scope; this record states the § 4 ranking rule with its three cases and the § 5 rule on which tenders' corrections count, with the open or restricted procedure scope, the low-value exclusion and the entry into force. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e11"],"note":"Start of the Royal Decree of 18 April 2017 on awarding public contracts (Art. 133). The quoted parts carry no amendment marker in the archived consolidation. Under Art. 131 the decree applies to contracts published, or for which tenders are invited, from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ae93570c-ac8a-493a-81d2-38d25835c325","evidenceIds":["e2"],"note":"Atomic successor: art. 86 §§ 4-5 (ranking treatment of accepted increases and reductions)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2006-12-27-gazette p-f22e114e9d0406cf288d5889 (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0, lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
Art. 138. Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- de gedetacheerde stagiairs en, in voorkomend geval, op de instellingen waar zij hun studies of hun beroepsopleiding volgen;
- de gedetacheerde zelfstandigen;
- de gedetacheerde zelfstandige stagiairs en, in voorkomend geval, op de instellingen waar zij hun studies of hun opleiding voor de toegang tot een vrij beroep volgen.
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in België of met de aard van hun activiteiten, categorieën van gedetacheerde werknemers en hun werkgevers en categorieën van gedetacheerde stagiairs evenals de instellingen waar zij hun studies of hun beroepsopleiding volgen, uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in België of met de aard van hun activiteiten, categorieën van gedetacheerde zelfstandigen en categorieën van gedetacheerde zelfstandige stagiairs evenals de instellingen waar zij hun studies of hun beroepsopleiding volgen, uitsluiten van de toepassing van dit hoofdstuk.
Afdeling 2. - De voorafgaande
melding voor gedetacheerde werknemers
Onderafdeling 1. - De voorafgaande melding
```

### programme-act-2006-12-27-gazette p-eb69082d36445aea0e4ce2b4 (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 139. Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
Voorafgaandelijk aan aanvang van zijn stage op het Belgische grondgebied, moet de gedetacheerde stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
Wanneer de werkgever of een aangestelde of zijn lasthebber of de gedetacheerde stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt, in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
```

### programme-act-2006-12-27-gazette p-b258444eaa049fab798981bd (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen
van de eindgebruikers of opdrachtgevers
```

### limosa-trainees-act-2013-11-11 p-738736a51977e17e449658c2 (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
Art. 3. In artikel 138 van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de bepalingen onder het tweede en het vierde streepje opgeheven;
2° in het tweede lid worden de woorden "en categorieën van gedetacheerde stagiairs evenals de instellingen waar zij hun studies of hun beroepsopleiding volgen," opgeheven;
3° in het derde lid worden de woorden "en categorieën van gedetacheerde zelfstandige stagiairs evenals de instellingen waar zij hun studies of hun beroepsopleiding volgen," opgeheven.
```

### limosa-trainees-act-2013-11-11 p-d5daa6f2190e0069043f05e0 (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
Art. 4. In artikel 139 van dezelfde wet worden de volgende wijzigingen aangebracht :
1° het tweede lid wordt opgeheven;
2° in het derde lid worden de woorden "of de gedetacheerde stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt," opgeheven.
```

### limosa-trainees-act-2013-11-11 p-025989938e4a0764f37a5a4b (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
Art. 5. In artikel 141, eerste lid, van dezelfde wet worden de woorden "en 5°" opgeheven.
```

### limosa-trainees-act-2013-11-11 p-0c2949054e5580e3964ee3b8 (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 12. In artikel 183 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, worden de woorden "en gedetacheerde stagiairs" opgeheven;
2° in het eerste lid, 2°, worden de woorden "en gedetacheerde zelfstandige stagiairs" opgeheven;
3° in het tweede lid, worden de woorden ", stagiairs, zelfstandigen of zelfstandige stagiairs" vervangen door de woorden "of zelfstandigen".
HOOFDSTUK 4. - Slotbepaling
```

### limosa-trainees-act-2013-11-11 p-bbd8cffdf2a533225d752d53 (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 13. Deze wet heeft uitwerking met ingang van 1 juli 2013.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 11 november 2013.
FILIP
Van Koningswege :
De Eerste Minister,
E. DI RUPO
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van de Werk,
Mevr. M. DE CONINCK
De Minister van Zelfstandigen,
Mevr. S. LARUELLE
De staatssecretaris voor de Bestrijding van sociale en fiscale fraude,
J. CROMBEZ
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### limosa-trainees-act-2013-11-11 p-feadb1c9ce4a0198e7e06eca (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Parlementaire werkzaamheden
Kamer van voklsvertegenwoordigers. - Stuk : 53K2952. - Senaat. - Stuk : (5-2291). (Erratum,B.St. 19-05-2014,p. 39884)
```

### programme-act-2006-12-27-gazette p-b2a0d728185997bdc4c7849b (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1° werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2° gedetacheerde werknemers : de personen bedoeld in punt 1° die in België tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan België,
b) zijn aangeworven in een ander land dan België;
3° werkgevers : de natuurlijke of rechtspersonen die de in 2° bedoelde werknemers tewerkstellen;
4° stagiairs : personen die in het kader van een studieprogramma of een beroepsopleiding een verplichte of vrijwillige stage doorlopen om het diploma of getuigschrift te verwerven of om praktijkervaring op te doen;
5° gedetacheerde stagiairs : de personen geviseerd in punt 4° die in het kader van een buitenlands studieprogramma of een buitenlandse beroepsopleiding op het belgische grondgebied een stage of een deel van een stage verrichten;
6° instelling waar de stagiair zijn studie of zijn beroepsopleiding volgt : het bedrijf, de openbare of privé onderwijsinstelling of elke andere entiteit voor dewelke de stage wordt uitgeoefend;
7° zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;
8° gedetacheerde zelfstandigen :
a) de personen bedoeld in punt 7° die in België tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan België,
b) de personen die uit het buitenland komen en zich naar België begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen of om er zich tijdelijk te vestigen als zelfstandige;
9° zelfstandige stagiairs : personen die in het kader van een studieprogramma of een opleiding voor de toegang tot een vrij beroep een verplichte of vrijwillige stage uitvoeren om het diploma, titel of getuigschrift te verwerven of om praktijkervaring op te doen;
10° gedetacheerde zelfstandige stagiairs : de personen geviseerd in punt 9° die in het kader van een buitenlands studieprogramma of een buitenlandse beroepsopleiding op het belgische grondgebied een stage of een deel van een stage verrichten;
11° instelling waar de zelfstandige stagiair zijn studie of zijn opleiding voor de toegang tot een vrij beroep volgt : het bedrijf, de openbare of privé onderwijsinstelling of elke andere entiteit voor dewelke de stage wordt uitgeoefend.
```

### limosa-royal-decree-2007-03-20 p-7fb2897352be7e2694df91f9 (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0)

```text
Tekst
```

### limosa-royal-decree-2007-03-20 p-d4495f87122afadeb081cf88 (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0)

```text
Artikel 1.De volgende categorieën van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1;
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen (...); <KB 2007-08-31/34, art. 1, 1°, 002; Inwerkingtreding : 01-04-2007>
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 1, 2°, 002; Inwerkingtreding : 01-04-2007>
6° De werknemers die door een overheidsdienst worden tewerkgesteld;
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag;
8° De leden van een diplomatieke of consulaire zending;
9° De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar België komen om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, officiële vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;
10° De artiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België, nodig voor deze activiteiten, niet meer dan 21 dagen per kwartaal bedraagt;
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
----------
(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27-gazette p-91cecdf207e737558c13908b (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, gewijzigd bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als volgt :
« 14° de verblijfstoestand voor de vreemdelingen bedoeld in artikel 2. »
```

### programme-act-2006-12-27-gazette p-e4ead5edf3c99c17471ce635 (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007.
HOOFDSTUK IX. - Gezinbijslag
Afdeling 1. - Bevestiging van koninklijke besluiten
```

### programme-act-2006-12-27-gazette p-94b6434a273b23af757c5857 (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0, lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders en het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van 20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden bevestigd bij deze wet.
```

### programme-act-2006-12-27-gazette p-ad2369c3f0a4dabdb5fa3780 (context by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0)

```text
Art. 164. De verklaringen van terbeschikkingstelling, bedoeld in artikel 8 van de wet van 2 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, en in artikel 6ter van het koninklijk besluit nr 5 betreffende het bijhouden van sociale documenten, die opgestuurd zijn voor de datum van inwerkingtreding van de huidige wet aan het DG Toezicht sociale wetten van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, zullen verder effect sorteren tot de voorziene datum van de terbeschikkingstelling in België die aangegeven is in de verklaring van terbeschikkingstelling, met een maximale duur van zes maanden.
```

### programme-act-2006-12-27-gazette p-077993a5c057b8f6ea7d10a9 (cited by lk-31a773b0-64fd-4c53-898e-6e8d6e8a9846, lk-8dc72301-da21-4c3f-bb3e-54f54e587566, lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0)

```text
Art. 165. Indien de werkzaamheden op het Belgische grondgebied zoals bepaald in artikelen 139 en 153, reeds een aanvang genomen hebben vóór de inwerkingtreding van de huidige wet, verstrijkt de termijn voor het doen van de verplichte melding 6 maanden na de inwerkingtreding van dit hoofdstuk.
Afdeling 6. - Rijksregister van de natuurlijke personen
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context by lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (cited by lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0)

```text
Art. 139.Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de werkgever of een aangestelde of zijn lasthebber [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (context by lk-a7b0bae6-5cef-4ed7-a98d-7274e465b6c0, lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-limosa p-3fa4273b5a697cefbb33a51f (context by lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
75202 BELGISCH STAATSBLAD — 28.12.2006 − Ed. 3 — MONITEUR BELGE
Afdeling 2. — De voorafgaande Section 2. — La déclaration préalable
melding voor gedetacheerde werknemers pour les travailleurs salariés détachés
Onderafdeling 1. — De voorafgaande melding Sous-section 1re. — La déclaration préalable
```

### programme-act-2006-limosa p-13348c4dcb72b2d88eddd8dc (cited by lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
Art. 139. Voorafgaandelijk aan de tewerkstelling van een werkne­ Art. 139. Préalablement à l’occupation d’un travailleur salarié déta­
mer gedetacheerd op het Belgische grondgebied moet zijn werkgever of chésur le territoire belge, son employeur, ou un préposé ou mandataire
een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale de celui-ci doit effectuer une déclaration par voie électronique, auprès
Zekerheid een elektronische melding doen, opgemaakt overeenkomstig de l’Office national de sécurité sociale, établie conformément à l’article
```

### programme-act-2006-limosa p-cc5b7f2bbc1587a0ff64fce2 (cited by lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
artikel 140, volgens de modaliteiten bepaald door de Koning. 140, selon les modalités déterminées par le Roi.
Voorafgaandelijk aan aanvang van zijn stage op het Belgische Préalablement au début de son stage sur le territoire belge, le
grondgebied, moet de gedetacheerde stagiair of de instelling waar hij stagiaire étranger détaché ou l’institution auprès de laquelle il suit ses
zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale études ou sa formation professionnelle doit effectuer, auprès de l’Office
Zekerheid een elektronische melding doen, opgemaakt overeenkomstig national de sécurité sociale une déclaration par voie électronique,
```

### programme-act-2006-limosa p-156fcbfeca561e666804f27b (context by lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
artikel 140, volgens de modaliteiten bepaald door de Koning. établie conformément à l’article 140, selon les modalités déterminées
par le Roi.
Wanneer de werkgever of een aangestelde of zijn lasthebber of de Lorsque l’employeur, son préposé ou mandataire ou le stagiaire
gedetacheerde stagiair of de instelling waar hij zijn studies of beroep­ détaché ou l’institution auprès de laquelle il suit ses études ou sa
sopleiding volgt, in de onmogelijkheid verkeren om deze melding via formation professionnelle sont dans l’incapacité de faire cette déclara­
elektronische weg te doen, mogen zij deze zenden per fax of per brief tion par voie électronique, ils peuvent l’adresser, par fax ou par
aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten courrier, à l’Office national de sécurité sociale, selon les modalités ﬁxées
bepaald door deze Rijksdienst. par cet Office.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt Dès que la déclaration visée aux alinéas précédents est effectuée, le
de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet déclarant reçoit un accusé de réception conformément à l’article 3 de la
van 24 februari 2003 betreffende de modernisering van het beheer van loi du 24 février 2003 concernant la modernisation de la gestion de la
de sociale zekerheid en betreffende de elektronische communicatie sécurité sociale et concernant la communication électronique entre des
tussen ondernemingen en de federale overheid. Indien de melding is entreprises et l’autorité fédérale. Lorsque la déclaration a été faite par
gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid fax ou par courrier l’Office national de sécurité sociale délivre un accusé
een ontvangstmelding af per fax of per brief overeenkomstig een model de réception par fax ou par courrier suivant un modèle qu’il établit.
dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding Le Roi détermine le délai dans lequel une déclaration préalable peut
kan worden geannuleerd. être annulée.
Indien de detachering langer duurt dan de initieel gemelde duur, Lorsque le détachement se prolonge au delà de la durée initialement
moet de aangever, voorafgaand aan het einde van de gemelde duur, een déclarée, le déclarant doit procéder à une nouvelle déclaration préala­
```

### programme-act-2006-limosa p-e439c469e63e73eed64fcab6 (context by lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
BELGISCH STAATSBLAD — 28.12.2006 − Ed. 3 — MONITEUR BELGE 75201
HOOFDSTUK VIII. — Voorafgaande melding CHAPITRE VIII. — Déclaration préalable
voor gedetacheerde werknemers en zelfstandigen pour les travailleurs salariés et indépendants détachés
Afdeling 1. — Toepassingsgebied en omschrijvingen Section 1re. — Champ d’application et déﬁnitions
```

### programme-act-2006-limosa p-18ee5fdb1ae08ed61a43e514 (cited by lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoerings­ Art. 137. Pour l’application du présent chapitre et de ses arrêtés
besluiten, wordt begrepen onder : d’exécution, on entend par :
1° werknemers : de personen die tegen loon en onder het gezag van 1° travailleurs salariés : les personnes qui fournissent des prestations
een andere persoon, arbeidsprestaties leveren; de travail, contre rémunération et sous l’autorité d’une autre personne;
2° gedetacheerde werknemers : de personen bedoeld in punt 1° die in 2° travailleurs salariés détachés : les personnes visées au point 1° qui
België tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij, effectuent temporairement ou partiellement une prestation de travail en
Belgique et qui, soit,
a) gewoonlijk werken op het grondgebied van een of meer andere a) travaillent habituellement sur le territoire d’un ou plusieurs pays
landen dan België, autres que la Belgique,
b) zijn aangeworven in een ander land dan België; b) ont été engagés dans un pays autre que la Belgique;
3° werkgevers : de natuurlijke of rechtspersonen die de in 2° 3° employeurs : les personnes physiques ou morales qui occupent les
bedoelde werknemers tewerkstellen; travailleurs visés au 2°;
4° stagiairs : personen die in het kader van een studieprogramma of 4° stagiaires : les personnes qui parcourent dans le cadre d’un
een beroepsopleiding een verplichte of vrijwillige stage doorlopen om programme d’études ou d’une formation professionnelle un stage
het diploma of getuigschrift te verwerven of om praktijkervaring op te obligatoire ou volontaire aﬁn d’acquérir le diplôme ou certiﬁcat ou une
doen; expérience pratique;
5° gedetacheerde stagiairs : de personen geviseerd in punt 4° die in 5° stagiaires détachés : les personnes visées au point 4° qui effectuent
het kader van een buitenlands studieprogramma of een buitenlandse sur le territoire belge dans le cadre d’un programme d’études étranger
beroepsopleiding op het belgische grondgebied een stage of een deel ou d’une formation professionnelle étrangère un stage ou une partie
van een stage verrichten; d’un stage;
```

### programme-act-2006-limosa p-0612905ad5d04cf5c2cc4e82 (context by lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
6° instelling waar de stagiair zijn studie of zijn beroepsopleiding 6° institution auprès de laquelle le stagiaire suit ses études ou sa
volgt : het bedrijf, de openbare of privé onderwijsinstelling of elke formation professionnelle : l’entreprise, l’établissement d’enseignement
andere entiteit voor dewelke de stage wordt uitgeoefend; privé ou public ou toute autre entité pour laquelle le stage est suivi;
7° zelfstandigen : alle natuurlijke personen die een beroepsbezigheid 7° travailleurs indépendants : toutes les personnes physiques, qui
uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een exercent une activité professionnelle en raison de laquelle elles ne sont
statuut verbonden zijn; pas engagées dans les liens d’un contrat de travail ou d’un statut;
8° gedetacheerde zelfstandigen : 8° travailleurs indépendants détachés :
a) de personen bedoeld in punt 7° die in België tijdelijk of gedeeltelijk a) les personnes visées au point 7° qui exercent temporairement ou
een of meerdere zelfstandige activiteiten uitoefenen zonder er perma­ partiellement une ou plusieurs activités indépendantes en Belgique
nent te verblijven en die gewoonlijk werken op het grondgebied van sans y résider de manière permanente et qui travaillent habituellement
een of meer andere landen dan België, sur le territoire d’un ou plusieurs pays autres que la Belgique,
b) de personen die uit het buitenland komen en zich naar België b) les personnes venant de l’étranger qui se rendent en Belgique dans
begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen le but d’y exercer temporairement une activité professionnelle indépen­
of om er zich tijdelijk te vestigen als zelfstandige; dante ou de s’y installer temporairement comme indépendant;
9° zelfstandige stagiairs : personen die in het kader van een 9° stagiaires indépendants : les personnes qui effectuent dans le cadre
studieprogramma of een opleiding voor de toegang tot een vrij beroep d’un programme d’études ou d’accès à une profession libérale un stage
een verplichte of vrijwillige stage uitvoeren om het diploma, titel of obligatoire ou volontaire aﬁn d’acquérir le diplôme, titre ou certiﬁcat ou
getuigschrift te verwerven of om praktijkervaring op te doen; une expérience pratique;
10° gedetacheerde zelfstandige stagiairs : de personen geviseerd in 10° stagiaires indépendants détachés : les personnes visées au point
punt 9° die in het kader van een buitenlands studieprogramma of een 9° qui effectuent sur le territoire belge dans le cadre d’un programme
```

### programme-act-2006-12-27-gazette-fr p-af6445d8deb6fc22157f3b4b (context by lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
Art. 138. Le présent chapitre s'applique :
- aux travailleurs salariés détachés et à leurs employeurs;
- aux stagiaires détachés et, le cas échéant, aux institutions auprès desquelles ils suivent leurs études ou leur formation professionnelle;
- aux travailleurs indépendants détachés;
- aux stagiaires indépendants détachés et, le cas échéant, aux institutions auprès desquelles ils suivent leurs études ou l'accès à une profession libérale.
Le Roi peut exclure de l'application du présent chapitre, le cas échéant dans les conditions qu'Il détermine, et compte tenu de la durée de leurs prestations en Belgique ou de la nature de leurs activités, des catégories de travailleurs salariés détachés et leurs employeurs et des catégories de stagiaires détachés ainsi que les institutions auprès desquelles ils suivent leurs études ou leur formation professionnelle.
Le Roi peut aussi exclure de l'application du présent chapitre, le cas échéant dans les conditions qu'Il détermine, et compte tenu de la durée de leurs prestations en Belgique ou de la nature de leurs activités, des catégories de travailleurs indépendants détachés et des catégories de stagiaires indépendants détachés ainsi que les institutions auprès desquelles ils suivent leurs études ou leur formation professionnelle.
Section 2. - La déclaration préalable
pour les travailleurs salariés détachés
Sous-section 1re. - La déclaration préalable
```

### programme-act-2006-12-27-gazette-fr p-34b6cf0775de0c84a0b6e7ef (cited by lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 139. Préalablement à l'occupation d'un travailleur salarié détachésur le territoire belge, son employeur, ou un préposé ou mandataire de celui-ci doit effectuer une déclaration par voie électronique, auprès de l'Office national de sécurité sociale, établie conformément à l'article 140, selon les modalités déterminées par le Roi.
Préalablement au début de son stage sur le territoire belge, le stagiaire étranger détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle doit effectuer, auprès de l'Office national de sécurité sociale une déclaration par voie électronique, établie conformément à l'article 140, selon les modalités déterminées par le Roi.
Lorsque l'employeur, son préposé ou mandataire ou le stagiaire détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle sont dans l'incapacité de faire cette déclaration par voie électronique, ils peuvent l'adresser, par fax ou par courrier, à l'Office national de sécurité sociale, selon les modalités fixées par cet Office.
Dès que la déclaration visée aux alinéas précédents est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi du 24 février 2003 concernant la modernisation de la gestion de la sécurité sociale et concernant la communication électronique entre des entreprises et l'autorité fédérale. Lorsque la déclaration a été faite par fax ou par courrier l'Office national de sécurité sociale délivre un accusé de réception par fax ou par courrier suivant un modèle qu'il établit.
Le Roi détermine le délai dans lequel une déclaration préalable peut être annulée.
Lorsque le détachement se prolonge au delà de la durée initialement déclarée, le déclarant doit procéder à une nouvelle déclaration préalablement à la fin de la durée déclarée.
```

### programme-act-2006-12-27-gazette-fr p-f8f5022b4089a462b804ed28 (cited by lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 140. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 139.
L'Office national de sécurité sociale définit le contenu de ces groupes de données.
Sous-section 2. - Obligation des utilisateurs
finaux ou des commanditaires
```

### chamber-doc-51-2773-001 p-b8e2753a24b3fd6db740567b (context by lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
Art. 135 Art. 135
Cet article définit le champ d’application du présent Dit artikel omschrijft het toepassingsgebied van dit
chapitre et donne compétence au Roi d’en exclure, dans hoofdstuk en geeft bevoegdheid aan de Koning om, on-
les conditions qu’Il détermine, certaines catégories de der de voorwaarden die Hij bepaalt, bepaalde catego-
travailleurs salariés détachés, de travailleurs indépen- rieën van gedetacheerde werknemers, zelfstandigen,
dants détachés ou de stagiaires et stagiaires indépen- stagiairs of zelfstandige stagiairs uit te sluiten van de
dants détachés, tenant compte de la durée de leurs pres- toepassing ervan, rekening houdend met de duur van
tations en Belgique ou de la nature de leurs activités. hun prestaties in België of de aard van hun werkzaam-
heden.
Section 2 Afdeling 2
La déclaration préalable pour De voorafgaande melding
les travailleurs salariés détachés voor gedetacheerde werknemers
re
Sous-section 1 Onderafdeling 1
La déclaration préalable De voorafgaande melding
```

### chamber-doc-51-2773-001 p-f6b18f74776d1497e6da064d (cited by lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
Art. 136 Art. 136
La déclaration doit être effectuée avant que les activi- De melding moet gebeuren voordat de werkzaamhe-
tés sur le territoire belge aient effectivement été enta- den op het Belgische grondgebied effectief aangevan-
mées. Cette méthode permet d’éviter le phénomène clas- gen worden. Deze methodologie vermijdt het klassieke
sique des « déclarations du premier jour », à savoir que fenomeen dat opduikt bij « eerstedagsmeldingen » : dat
lors d’inspections, tout le monde a subitement « com- bij inspecties op het terrein iedereen plots « pas die dag
mencé à travailler ce jour ». begonnen was met werken ».
Le chapitre dispose que la déclaration doit en prin- In het Hoofdstuk wordt bepaald dat de melding in prin-
cipe se faire par voie électronique. cipe elektronisch moet gebeuren.
Tant l’employeur étranger que son préposé ou par Zowel de buitenlandse werkgever, zijn aangestelde
exemple un mandataire belge peuvent effectuer vala- als bijvoorbeeld een Belgische lasthebber/mandataris
blement la déclaration, ce qui permet d’accroître l’effica- kunnen de melding rechtsgeldig doen. Dit verhoogt de
cité de la mesure. efficiëntie van de maatregel.
L’alinéa 4 a été inséré étant donné que tous les sta- Aangezien het Hoofdstuk alle stagiairs, werkgevers
giaires, employeurs ou travailleurs indépendants dans of zelfstandigen van waar ook ter wereld viseert én we-
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/001 97
le monde entier sont visés par le chapitre et compte tenu gens een mogelijk conflict met de EU-wetgeving is dit
d’un conflit éventuel avec la législation de l’UE. vierde lid ingevoerd.
```

### chamber-doc-51-2773-001 p-46094611b353c5f394e50525 (context by lk-13331255-48a8-434a-a8c1-879138db2b42)

```text
La déclaration préalable vise à constituer une ban- De voorafgaande melding heeft als doel een zo nauw
que de données de l’occupation en Belgique, reflétant le mogelijk bij de realiteit aansluitende databank van de
plus possible la situation réelle. Les obligations des tewerkstelling in België op te bouwen. De verplichtingen
employeurs et des stagiaires se limitent dès lors à une van werkgevers en stagiairs beperken zich dan ook tot
simple déclaration. Aucune forme d’autorisation préala- een loutere melding. Geen enkele vorm van vooraf-
ble n’est instaurée. L’accusé de réception confirme le gaande toestemming wordt hier gecreëerd. Het ont-
fait qu’une déclaration formellement valable a été effec- vangstbewijs bevestigt dat er een formeel geldige mel-
tuée et décharge les intéressés de leurs responsabilités ding is gedaan en ontlast de betrokkenen van hun aan-
dans le contexte du présent chapitre. sprakelijkheid in de context van dit hoofdstuk.
Une annulation de la déclaration (lorsque l’activité Een annulatie van de melding (dit wil zeggen de ge-
prévue sur le territoire belge n’a pas eu lieu) doit garan- plande activiteit op het Belgisch grondgebied is niet door-
tir l’actualité des données. Toutefois, une possibilité illi- gegaan) moet voorzien worden om de gegevens up-to-
mitée d’annulation est trop dangereuse car elle comporte date te houden. Een onbeperkte mogelijkheid tot annu-
le risque qu’une annulation serait systématiquement ef- latie is dan weer te gevaarlijk omdat daar het risico be-
fectuée au terme des activités afin « d’effacer les tra- staat dat systematisch bij afloop van de werkzaamhe-
ces ». den een annulatie zou ingediend worden om de « spo-
ren te wissen ».
Étant donné que la déclaration porte sur la durée pré- Aangezien de melding de voorziene (op het moment
vue (au moment de la déclaration), il peut arriver que le van de melding) duur beoogt, kan het voorkomen dat de
détachement dure plus longtemps. detachering langer uitloopt.
```

### programme-act-2006-12-27 p-ebf4260176f58a6228b75671 (context by lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, gewijzigd bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als volgt :
" 14� de verblijfstoestand voor de vreemdelingen bedoeld in artikel 2. "
```

### programme-act-2006-12-27 p-2451785af2eaf4b45001c283 (cited by lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007.
HOOFDSTUK IX. - Gezinbijslag.
Afdeling 1. - Bevestiging van koninklijke besluiten.
```

### programme-act-2006-12-27 p-577b34ffebd96c6c280f17ec (context by lk-13331255-48a8-434a-a8c1-879138db2b42, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders en het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van 20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden bevestigd bij deze wet.
```

### programme-act-2006-limosa p-e28b4e257da6bc17dd532954 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de vooraf­ Art. 140. Le Roi détermine les groupes de données qui doivent
gaande melding zoals bedoeld in artikel 139 moeten worden opgeno­ ﬁgurer dans la déclaration préalable visée à l’article 139.
men.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze L’Office national de sécurité sociale déﬁnit le contenu de ces groupes
groepen gegevens. de données.
Onderafdeling 2. — Verplichtingen Sous-section 2. — Obligation des utilisateurs
van de eindgebruikers of opdrachtgevers ﬁnaux ou des commanditaires
```

### programme-act-2006-limosa p-dab26c10d933d847aef774f3 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 141. Iedere persoon bij wie of voor wie door personen bedoeld Art. 141. Toute personne auprès de laquelle ou pour laquelle sont
in artikel 137, 2° en 5°, rechtstreeks of via onderaanneming werkzaam­ occupés, directement ou en sous-traitance, des personnes visés à
heden verricht worden, moet via elektronische weg, voorafgaand aan l’article 137, 2° et 5°, doit communiquer par voie électronique,
het begin van de tewerkstelling van deze personen, de identiteitsgege­ préalablement au début de l’occupation de ces personnes, les données
vens van deze personen die niet in de mogelijkheid zijn het ontvangst­ d’identiﬁcation des personnes qui ne sont pas en mesure de présenter
bewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit l’accusé de réception délivré conformément à l’article 139, alinéa 4, du
hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale présent chapitre, à l’Office national de sécurité sociale suivant les
Zekerheid, volgens de modaliteiten bepaald door de Koning. modalités déterminées par le Roi.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt Dès que la déclaration visée à l’alinéa précédent est effectuée, le
de aangever een ontvangstbewijs overeenkomstig artikel 3 van de déclarant reçoit un accusé de réception conformément à l’article 3 de la
voornoemde wet van 24 februari 2003. loi précitée du 24 février 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die Le Roi détermine les modalités et les groupes de données qui doivent
moeten voorkomen in deze melding. ﬁgurer dans cette déclaration.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze L’Office national de sécurité sociale déﬁnit le contenu de ces groupes
groepen gegevens. de données.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze Le Roi peut désigner les personnes dispensées de cette obligation.
verplichting.
BELGISCH STAATSBLAD — 28.12.2006 − Ed. 3 — MONITEUR BELGE 75203
Onderafdeling 3. — Wijzigende en schorsende bepalingen Sous-section 3. — Dispositions modiﬁcatives et abrogatoires
Onderonderafdeling 1. — Wijziging van de wet van 5 maart 2002 tot Sous-sous-section 1re. — Modiﬁcation de la loi du 5 mars 2002
```

### programme-act-2006-limosa p-ad7a9d641bac43e544f01636 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
omzetting van de richtlijn 96/71/EG van het Europees Parlement en transposant la directive 96/71/CE du Parlement européen et du
de Raad van 16 december 1996 betreffende de terbeschikkingstelling Conseil du 16 décembre 1996 concernant le détachement de tra­
van werknemers met het oog op het verrichten van diensten, en tot vailleurs effectué dans le cadre d’une prestation de services et
invoering van een vereenvoudigd stelsel betreffende het bijhouden instaurant un régime simpliﬁé pour la tenue de documents sociaux
van sociale documenten door ondernemingen die in België werkne­ par les entreprises qui détachent des travailleurs en Belgique
mers ter beschikking stellen
```

### programme-act-2006-12-27 p-53f4d577d01610752fb647a8 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
Art. 141.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>
Onderafdeling 3. - Wijzigende en schorsende bepalingen.
Onderonderafdeling 1. - Wijziging van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen.
```

### programme-act-2006-12-27 p-e7119f362778e61cd9ccc021 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
Art. 142. Artikel 8 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen, wordt vervangen als volgt :
" Art. 8. - De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven. ".
Onderonderafdeling 2. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten
```

### programme-act-2006-12-27-gazette p-96f7a87826124114a3283a88 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 141. Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2° en 5°, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
Onderafdeling 3. - Wijzigende en schorsende bepalingen
Onderonderafdeling 1. - Wijziging van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen
```

### programme-act-2006-12-27-gazette p-88d8bb584ea1229e07310d06 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
Art. 142. Artikel 8 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, wordt vervangen als volgt :
« Art. 8. - De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven. ».
Onderonderafdeling 2. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten
```

### programme-act-2006-12-27-gazette-fr p-8b19d889881f918a8754d454 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 141. Toute personne auprès de laquelle ou pour laquelle sont occupés, directement ou en sous-traitance, des personnes visés à l'article 137, 2° et 5°, doit communiquer par voie électronique, préalablement au début de l'occupation de ces personnes, les données d'identification des personnes qui ne sont pas en mesure de présenter l'accusé de réception délivré conformément à l'article 139, alinéa 4, du présent chapitre, à l'Office national de sécurité sociale suivant les modalités déterminées par le Roi.
Dès que la déclaration visée à l'alinéa précédent est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003.
Le Roi détermine les modalités et les groupes de données qui doivent figurer dans cette déclaration.
L'Office national de sécurité sociale définit le contenu de ces groupes de données.
Le Roi peut désigner les personnes dispensées de cette obligation.
Sous-section 3. - Dispositions modificatives et abrogatoires
Sous-sous-section 1re. - Modification de la loi du 5 mars 2002 transposant la directive 96/71/CE du Parlement européen et du Conseil du 16 décembre 1996 concernant le détachement de travailleurs effectué dans le cadre d'une prestation de services et instaurant un régime simplifié pour la tenue de documents sociaux par les entreprises qui détachent des travailleurs en Belgique
```

### programme-act-2006-12-27-gazette-fr p-c933e5eac4520741c13d293a (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
Art. 142. L'article 8 de la loi du 5 mars 2002 transposant la directive 96/71/CE du Parlement européen et du Conseil du 16 décembre 1996 concernant le détachement de travailleurs effectué dans le cadre d'une prestation de services et instaurant un régime simplifié pour la tenue de documents sociaux par les entreprises qui détachent des travailleurs en Belgique est remplacé par la disposition suivante :
« Art. 8. - L'employeur qui a effectué la déclaration préalable, visée à l'article 139 de la loi-programme (I) du 27 décembre 2006 et l'employeur qui en est dispensé en vertu de l'article 138, alinéa 2, de la même loi, ne sont pas tenus d'établir, durant une période déterminée par le Roi, le règlement de travail visé à l'article 4 de la loi du 8 avril 1965 instituant les règlements de travail.
Dans les mêmes conditions, il n'est pas tenu de respecter les dispositions qui figurent sous le titre II, chapitre IV, section 2, de la loi-programme du 22 décembre 1989. ».
Sous-sous-section 2. - Modification de l'arrêté royal n° 5
du 23 octobre 1978 relatif à la tenue des documents sociaux
```

### limosa-trainees-act-2013-11-11 p-7d96b95e131c1c6af25666c8 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 6. In artikel 153 van dezelfde wet worden de volgende wijzigingen aangebracht :
1° het tweede lid wordt opgeheven;
2° in het derde lid worden de woorden "of de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt," opgeheven.
```

### programme-act-2006-12-27-gazette p-f85c0de38f11cc3d92ae44fc (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 149. Artikel 69 van de wet van 4 augustus 1978 tot economische heroriëntering wordt opgeheven.
Onderonderafdeling 5. - Wijziging van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten
```

### programme-act-2006-12-27-gazette p-51d68d6da8bb27531cc90ade (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 150. Artikel 1bis, § 1, 5°, van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten, vervangen bij de wet van 23 maart 1994 en gewijzigd bij de wetten van 23 maart 1999, 24 december 1999, 26 juni 2000 en 24 januari 2003, word aangevuld met de volgende leden :
« D), a) van 1.875 tot 6.250 euro, aan de werkgever, zijn aangestelden of lasthebbers die zich niet schikken naar de bepalingen voorgeschreven door het hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan;
b) van 125 tot 1.250 euro, al wie die zich niet schikt naar de bepalingen van artikel 138 van de programmawet (I) van 27 december 2007 ».
```

### programme-act-2006-12-27-gazette p-068eb0a675d19d80505adb24 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 151. In artikel 11, tweede lid van voornoemde wet van 30 juni 1971, gewijzigd bij de wetten van 10 april 1973, 4 augustus 1978, het koninklijk besluit nr. 5 van 23 oktober 1978, en de wetten van 2 juli 1981, 24 juli 1987, 30 december 1988, 22 december 1989, 20 juli 1991, 5 augustus 1992, 1 juni 1993, 23 maart 1994, 30 maart 1994, 23 maart 1999, 26 maart 1999, 26 juni 2000 et 24 januari 2003, worden de woorden « en C, a) en b) » vervangen door de woorden « en C, a) en b) en D, a) en b) ».
```

### programme-act-2006-errata-2007-02-23 p-ae1fa2e3880cc7a01efff1a3 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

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
Inhoudstafel van 23 februari 2007
Numac : 2007022162
2007022162
```

### programme-act-2006-errata-2007-02-23 p-d71b81a2ff823b8119252b89 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (1). - Errata
In het Belgisch Staatsblad van 28 december 2006, derde editie, nr.424 :
- bladzijde 75204 : in de tekst van artikel 150 « artikel 141 van de programmawet (1) 27 december 2006 » lezen in plaats van « artikel 138 van de programmawet (1) van 27 december 2007 ».
```

### programme-act-2006-errata-2007-02-23 p-40432dd12f3580946e6182c2 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2007-02-23&lg_txt=n&numac_search=2007022162 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 februari 2007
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

### programme-act-2006-12-27 p-5cd2c7ed933a83293abf43f9 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 149. Artikel 69 van de wet van 4 augustus 1978 tot economische herori�ntering wordt opgeheven.
Onderonderafdeling 5. - Wijziging van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten
```

### programme-act-2006-12-27 p-ca518fe6d3fe75bc20083a8f (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 150. Artikel 1bis, � 1, 5�, van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten, vervangen bij de wet van 23 maart 1994 en gewijzigd bij de wetten van 23 maart 1999, 24 december 1999, 26 juni 2000 en 24 januari 2003, word aangevuld met de volgende leden :
" D), a) van 1.875 tot 6.250 euro, aan de werkgever, zijn aangestelden of lasthebbers die zich niet schikken naar de bepalingen voorgeschreven door het hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan;
b) van 125 tot 1.250 euro, al wie die zich niet schikt naar de bepalingen van (artikel 141 van de programmawet (I) van 27 december 2006) ". <Erratum, zie B.St. 23-02-2007, p. 8822>
```

### programme-act-2006-12-27 p-1d6f824867549719ff8a485a (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 151. In artikel 11, tweede lid van voornoemde wet van 30 juni 1971, gewijzigd bij de wetten van 10 april 1973, 4 augustus 1978, het koninklijk besluit nr. 5 van 23 oktober 1978, en de wetten van 2 juli 1981, 24 juli 1987, 30 december 1988, 22 december 1989, 20 juli 1991, 5 augustus 1992, 1 juni 1993, 23 maart 1994, 30 maart 1994, 23 maart 1999, 26 maart 1999, 26 juni 2000 en 24 januari 2003, worden de woorden " en C, a) en b) " vervangen door de woorden " en C, a) en b) en D, a) en b) ".
```

### chamber-doc-51-2773-001 p-48147218d083d2c332f87888 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
pays avec lesquels la Belgique a conclu une convention regeling van andere landen, waarmee België een weder-
de réciprocité. ». kerigheidsakkoord heeft afgesloten. ».
Cet article 69 présentait bon nombre de lacunes, com- Dit artikel 69 vertoonde nogal wat gebreken die in
blées par l’article ci-dessus : bovenstaand artikel verholpen zijn :
— au cours de la première journée de présence: voir — tijdens de eerste dag van aanwezigheid : zie com-
commentaire de l’article 140 du présent chapitre, à pré- mentaar bij artikel 140 van dit hoofdstuk, nu vooraf-
sent déclaration préalable; gaande melding;
— certificat UE détachement : était prévu uniquement — EU bewijs van detachering : was enkel voor de
pour le détachement en droit social (beaucoup plus large sociaalrechtelijke detachering (nu veel breder) en enkel
actuellement) et seulement au sein de l’Espace écono- binnen de Europese Economische Ruimte en Zwitser-
mique européen et en Suisse (à présent dans le monde land (nu wereldwijd); bovendien was het moeilijk om de
entier); par ailleurs, il était difficile de vérifier l’authenti- authenticiteit van het detacheringsformulier te verifiëren
cité du formulaire de détachement (à présent, recher- (nu on-line opzoeken in de databank door de controleur/
che en ligne dans la banque de données par le contrô- inspecteur);
leur/l’inspecteur);
— uniquement pour les travailleurs salariés; à présent — enkel voor werknemers; nu ook voor zelfstandigen
également pour les travailleurs indépendants et les sta- en stagiairs;
giaires;
— pas d’exigences formelles pour la déclaration: don- — geen vormvereisten voor de melding : zeer be-
nées d’identification très limitées (nom et adresse) de la perkte identificatiegegevens (naam en adres) van de
```

### chamber-doc-51-2773-001 p-581bacce5eaf7cb83d9ea5e5 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
personne et de son employeur; persoon en zijn werkgever;
— pas de centralisation auprès d’un service, mais dé- — geen centralisatie bij een dienst maar meldingen
clarations auprès de sections régionales de l’Inspection bij regionale afdelingen van de Sociale Inspectie; nu wel
sociale, déclarations à présent centralisées et disponi- gecentraliseerd en elektronisch beschikbaar én voor alle
bles par voie électronique et pour tous les services d’ins- inspectiediensten.
pection.
Le déclarant reçoit un accusé de réception qui lui ser- De aangever ontvangt een ontvangstbewijs dat dienst
vira de preuve en cas de contrôle. doet als bewijs in geval van controle.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/001 99
Les alinéas relatifs au contenu des groupes de don- De paragrafen die betrekking hebben op de inhoud
nées visent à permettre aux administrations concernées van de groepen gegevens hebben als doel om de be-
d’en adapter rapidement le contenu tenant compte de trokken administraties toe te laten er de inhoud snel van
l’évolution de la jurisprudence européenne. te kunnen aanpassen, rekening houdend met de evolu-
tie van de Europese rechtspraak.
Certaines catégories d’utilisateurs peuvent être dis- Bepaalde categorieën van gebruikers kunnen worden
pensées d’effectuer pareille déclaration. Cette disposi- vrijgesteld van de verplichting om een dergelijke mel-
tion s’inspire également de la loi de réorientation écono- ding te doen. Deze bepaling is eveneens geïnspireerd
mique du 4 août 1978. op de wet op de economische heroriëntering van 4 au-
```

### chamber-doc-51-2773-001 p-a239b82375368e9ce917ab52 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743)

```text
gustus 1978.
Sous-section 3 Onderafdeling 3
Dispositions modificatives et abrogatoires Wijzigende en schorsende bepalingen
Sous-sous-section 1ière Onderonderafdeling 1
Modification de la Loi du 5 mars 2002 transposant la Wijziging van de wet van 5 maart 2002 tot omzetting
directive 96/71/CE du Parlement européen et du van de richtlijn 96/71/EG van het Europees Parlement
Conseil du 16 décembre 1996 concernant en de Raad van 16 december 1996 betreffende de
le détachement de travailleurs effectué terbeschikkingstelling van werknemers met het oog op
dans le cadre d’une prestation de services het verrichten van diensten, en tot invoering van een
et instaurant un régime simplifié pour vereenvoudigd stelsel betreffende het bijhouden van
la tenue de documents sociaux par les entreprises sociale documenten door ondernemingen die in België
qui détachent des travailleurs en Belgique werknemers ter beschikking stellen
```

### limosa-royal-decree-2007-03-20 p-33a20ccffeca2ab946a4ff73 (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 7.De melding bedoeld in artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 bevat de volgende gegevens :
1° Identificatiegegevens van de aangever. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
2° Identificatiegegevens met betrekking tot de gedetacheerde werknemer of zelfstandige [1 ...]1. In het geval dat deze reeds beschikt over een identificatienummer van het Rijksregister of Identificatienummer van de Kruispuntbank bedoeld in artikel 8 van voornoemde wet van 15 januari 1990, volstaat dit nummer.
3° Identificatiegegevens met betrekking tot de werkgever van de gedetacheerde werknemer [1 ...]. [1 In het geval dat deze reeds beschikt]1 over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
----------
(1)<KB 2013-12-20/13, art. 3, 004; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-13461db86d1b0f1c0c8a5cf2 (cited by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 8. Zijn vrijgesteld van de verplichting opgelegd door artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 om via elektronische weg aan de bevoegde instelling de hierbij bedoelde werknemers of zelfstandigen te melden :
- elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt.
```

### limosa-royal-decree-2007-03-20 p-3ce913fdb589965d704d949f (context by lk-3c848726-9eb3-4028-9c32-4d22393f8743, lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 9.Worden, onverminderd de plichten van de officieren van gerechtelijke politie, aangewezen als ambtenaren en beambten belast met het toezicht op de uitvoering van Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 :
1° [2 ...]2
2° de [1 ...]1 inspecteurs van de Algemene directie Toezicht op de Sociale Wetten van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
3° de sociale [1 ...]1 inspecteurs van de Algemene directie Inspectie van de Rijksdienst voor Sociale Zekerheid;
4° de [1 sociale inspecteurs]1 van de Algemene directie Toezicht op het Welzijn op het Werk van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
5° de [1 sociale inspecteurs]1 van de Rijksdienst voor Arbeidsvoorziening, aangewezen overeenkomstig artikel 22 van de wet van 14 februari 1961 voor economische expansie;
6° de [1 sociale inspecteurs]1 van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen.
Als een van deze aangewezen ambtenaren feiten vaststelt die onder de bevoegdheid vallen van een andere dienst belast met het toezicht op de huidige wet, dan maakt deze ambtenaar onmiddellijk aan de bevoegde controledienst de elementen over die nodig zijn voor de vaststelling van de inbreuk.
----------
(1)<KB 2013-03-19/01, art. 4, 003; Inwerkingtreding : 01-07-2013>
(2)<KB 2017-06-22/02, art. 23, 005; Inwerkingtreding : 01-07-2017>
```

### programme-act-2006-limosa p-f9b218d85d3bef356956d4aa (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de vooraf­ Art. 154. Le Roi détermine les groupes de données qui doivent
gaande melding zoals bedoeld in artikel 150 moeten worden opgeno­ ﬁgurer dans la déclaration préalable visée à l’article 153.
men.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen L’Institut national d’assurances sociales pour travailleurs indépen­
bepaalt de inhoud van deze groepen gegevens. dants déﬁnit le contenu de ces groupes de données.
Onderafdeling 2. — Verplichtingen Sous-Section 2. — Obligation des utilisateurs
van de eindgebruikers of opdrachtgevers ﬁnaux ou des commanditaires
```

### programme-act-2006-limosa p-b29e4661e4f48b2036c5797f (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155. Iedere persoon bij wie of voor wie door personen bedoeld Art. 155. Toute personne auprès de laquelle ou pour laquelle sont
in artikel 137, 8° en 10°, rechtstreeks of via onderaanneming werkzaam­ occupés, directement ou en sous-traitance, des personnes visés à
heden verricht worden, moet via elektronische weg, voorafgaand aan l’article 137, 8° et 10°, doit communiquer par voie électronique,
het begin van de tewerkstelling van deze personen, de identiteitsgege­ préalablement au début de l’occupation de ces personnes, les données
vens van deze personen die niet in de mogelijkheid zijn het ontvangst­ d’identiﬁcation des personnes qui ne sont pas en mesure de présenter
bewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit l’accusé de réception délivré conformément à l’article 153, alinéa 4, du
hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale présent chapitre, à l’Institut national d’assurances sociales pour tra­
verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door vailleurs indépendants, selon le cas, suivant les modalités déterminées
de Koning. par le Roi.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt Dès que la déclaration visée à l’alinéa précédent est effectuée, le
de aangever een ontvangstbewijs overeenkomstig artikel 3 van de déclarant reçoit un accusé de réception conformément à l’article 3 de la
voornoemde wet van 24 februari 2003. loi précitée du 24 février 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die Le Roi détermine les modalités et les groupes de données qui doivent
moeten voorkomen in deze melding. ﬁgurer dans cette déclaration.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen L’Institut national d’assurances sociales pour travailleurs indépen­
bepaalt de inhoud van deze groepen gegevens. dants déﬁnit le contenu de ces groupes de données.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze Le Roi peut désigner les personnes dispensées de cette obligation.
verplichting.
Afdeling 4. — Toezicht en sancties Section 4. — Surveillance et sanctions
```

### programme-act-2006-limosa p-3dedd2dc6e7fe9a660c743ff (context by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 156. Onverminderd de bevoegdheden van de officieren van Art. 156. Sans préjudice des attributions des officiers de la police
gerechtelijke politie, houden de door de Koning aangewezen ambtena­ judiciaire, les fonctionnaires désignés par le Roi surveillent le respect
ren toezicht op de naleving van dit hoofdstuk en de uitvoeringsbeslui­ du présent chapitre et de ses arrêtés d’exécution.
ten ervan.
Deze ambtenaren oefenen dit toezicht uit overeenkomstig de bepa­ Ces fonctionnaires exercent cette surveillance conformément aux
lingen van de wet van 16 november 1972 betreffende de arbeidsinspec­ dispositions de la loi du 16 novembre 1972 concernant l’inspection du
tie. travail.
75206 BELGISCH STAATSBLAD — 28.12.2006 − Ed. 3 — MONITEUR BELGE
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-e2aa1f2b9222527f22a4189e (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-2609d9a6aa28741b18f1bf4b (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 8� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 7, 017; Inwerkingtreding : 01-07-2013>
Afdeling 4. - Toezicht en sancties.
```

### programme-act-2006-12-27 p-65b7ad063f5d0db8646f82b7 (context by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 156. [1 De inbreuken op de bepalingen van dit hoofdstuk en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 103, 011; Inwerkingtreding : 01-07-2011>
```

### programme-act-2006-12-27-gazette p-def3153e633d38b2c8109f1b (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen
van de eindgebruikers of opdrachtgevers
```

### programme-act-2006-12-27-gazette p-efa66e8ced311b1489cb337c (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0, lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155. Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 8° en 10°, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
Afdeling 4. - Toezicht en sancties
```

### programme-act-2006-12-27-gazette p-87642e232cc4d8d32b1e749e (context by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 156. Onverminderd de bevoegdheden van de officieren van gerechtelijke politie, houden de door de Koning aangewezen ambtenaren toezicht op de naleving van dit hoofdstuk en de uitvoeringsbesluiten ervan.
Deze ambtenaren oefenen dit toezicht uit overeenkomstig de bepalingen van de wet van 16 november 1972 betreffende de arbeidsinspectie.
```

### limosa-trainees-act-2013-11-11 p-c7cc56ddf76646c3f7a3abfa (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 7. In artikel 155, eerste lid, van dezelfde wet, worden de woorden "en 10°" opgeheven.
```

### limosa-trainees-act-2013-11-11 p-8fae44a66259036b2bb20f37 (context by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 8. In artikel 163 van dezelfde wet, gewijzigd bij de wet van 7 maart 2007, worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden ", zelfstandigen en stagiairs" vervangen door de woorden "en zelfstandigen";
2° in het tweede lid worden de woorden ", zelfstandige of stagiair" vervangen door de woorden "en zelfstandige".
HOOFDSTUK 3. - Wijzigingen van het Sociaal Strafwetboek
```

### chamber-doc-51-2773-001 p-da8fc1386359cf54c53eed10 (context by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 151 Art. 151
Cette disposition vise à permettre à l’administration Deze bepaling maakt het mogelijk voor de betrokken
concernée d’adapter rapidement le contenu des grou- administratie om de inhoud van de groepen gegevens
pes de données qui peuvent être sollicités, tenant compte die gevraagd kunnen worden, snel aan te passen, reke-
de l’évolution de la jurisprudence européenne. ning houdend met de evolutie van de Europese recht-
spraak.
Sous-section 2 Onderafdeling 2
Obligations des utilisateurs finaux Verplichtingen van de eindgebruikers
ou des commanditaires of opdrachtgevers
```

### chamber-doc-51-2773-001 p-07183d57a4276d483acdbac3 (cited by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 152 Art. 152
Cet article s’inspire de l’article 69 de la loi du 4 août Dit artikel is geïnspireerd op artikel 69 van de wet op
1978 de réorientation économique. de economische heroriëntering van 4 augustus 1978.
« Section 2. — Occupation en Belgique de travail- « Afdeling 2. — Tewerkstelling in België van arbei-
leurs soumis au régime de sécurité sociale étranger ders onderworpen aan een buitenlands sociaal zeker-
heidsstelsel
```

### chamber-doc-51-2773-001 p-7bb6c8a4dc351a4307dd05b7 (context by lk-5d9897ee-ea6c-487d-8a94-b506aebe3dd0)

```text
Art. 69. — § 1er. Toute personne auprès de laquelle Art. 69. — § 1. Elke persoon bij wie of voor wie werk-
ou pour laquelle sont occupés des travailleurs de tiers nemers van derden worden gebezigd, die onderworpen
qui restent assujettis au régime de sécurité sociale d’un blijven aan een sociale zekerheidsregeling van een an-
État membre de la Communauté européenne autre que dere Lid-Staat van de Europese Gemeenschap dan
la Belgique, doit communiquer, au cours de la première België, moet tijdens de eerste dag van aanwezigheid
journée de présence de ces travailleurs, au service de van deze werknemers aan de dienst Sociale Inspectie
l’Inspection sociale du ministère de la Prévoyance so- van het ministerie van Sociale Voorzorg schriftelijk de
ciale, les noms de ceux qui ne sont pas en mesure de namen mededelen van degenen die het bewijs van deze
fournir la preuve de leur assujettissement par la présen- onderwerping niet kunnen leveren door voorlegging van
tation du certificat de détachement prévu par l’article 11 het bij artikel 11 van de verordening (EEG) n r 574 72
du Règlement (CEE) n° 574 72 du Conseil du 21 mars van de Raad van 21 maart 1972 tot vaststelling van de
1972 fixant les modalités d’application du Règlement wijze van toepassing van de verordening (EEG) nr 1408
(CEE) n° 1408 71 à l’application des régimes de sécu- 71 betreffende de toepassing van de sociale zekerheids-
rité sociale aux travailleurs salariés et à leur famille, qui regelingen op loontrekkenden en hun gezinnen die zich
se déplacent à l’intérieur de la Communauté, ainsi que binnen de gemeenschap verplaatsen, voorziene bewijs
la communication du nom ou de la dénomination et van detachering, evenals de naam of benaming en het
l’adresse de leurs employeurs. Le Roi désigne, par ar- adres van hun werkgevers. De Koning duidt bij in Minis-
rêté délibéré en Conseil des ministres, les personnes terraad overlegd besluit de personen aan die vrijgesteld
dispensées de cette obligation. Il peut l’étendre aux tra- zijn van deze verplichting. Hij kan deze uitbreiden voor
vailleurs assujettis au régime de sécurité sociale d’autres werknemers onderworpen aan de sociale zekerheids-
```

### programme-act-2006-limosa p-431d71dd042ff7ce3779af7a (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
artikel 4, § 1, ter beschikking houden van de door de Koning visé à l’article 4, § 1er. Ils peuvent être dispensés par le Roi, dans les
aangewezen ambtenaren, op hun verzoek. Zij kunnen door de Koning conditions qu’Il détermine, en tenant compte de la durée limitée de
vrijgesteld worden, volgens de voorwaarden die Hij bepaalt, rekening­ leurs activités en Belgique ou de la nature particulière de ces activités,
houdend met de beperkte duur van hun activiteiten in België of de de l’obligation de tenir des documents équivalents. ».
bijzondere aard van deze activiteiten, van de verplichting om verge­
lijkbare documenten bij te houden. ».
```

### programme-act-2006-limosa p-c894f4b171742de75ac24436 (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
Art. 146. Artikel 6sexies van hetzelfde besluit wordt vervangen als Art. 146. L’article 6sexies du même arrêté est remplacé par la
volgt : disposition suivante :
« Art. 6sexies. — § 1. Na aﬂoop van de tewerkstellingsperiode « Art. 6sexies. — § 1er. Au terme de la période d’occupation visée à
bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van l’article 6ter, les employeurs sont tenus, durant une période de deux
twee jaren, ertoe gehouden de afschriften van de in artikel 6quinquies ans, d’envoyer les copies des documents équivalents visées à l’article
bedoelde vergelijkbare documenten over te zenden aan de door de 6quinquies, aux fonctionnaires désignés par le Roi, à leur demande.
Koning aangewezen ambtenaren, op hun verzoek.
```

### programme-act-2006-limosa p-03a7a2584610bd58bc13535f (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde § 2. Lorsque les employeurs ne mettent pas les documents équiva­
vergelijkbare documenten niet ter beschikking stellen of verzenden lents visés à l’article 6quinquies à disposition ou ne les envoient pas
overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, conformément à cet article et au § 1er du présent article, alors que la
wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in arti­ demande en a été faite, ils sont tenus d’établir et de tenir le compte
kel 4, § 1, bedoelde individuele rekening op te stellen en bij te individuel visé à l’article 4, § 1er. ».
houden. ».
75204 BELGISCH STAATSBLAD — 28.12.2006 − Ed. 3 — MONITEUR BELGE
```

### programme-act-2006-limosa p-2621d42df72c6626c78b57f5 (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 147. In hetzelfde besluit wordt een artikel 6septies ingevoegd, Art. 147. Un article 6septies, rédigé comme suit, est inséré dans le
luidende : même arrêté :
« Art. 6septies. — Na aﬂoop van de door de Koning krachtens de « Art. 6septies. — Au terme de la période déterminée par le Roi en
artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers vertu des articles 6quater et 6quinquies, les employeurs doivent établir et
verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten tenir les documents sociaux prévus par ou en vertu du chapitre II. ».
op te stellen en bij te houden. ».
Onderonderafdeling 3. — Wijziging van de wet van 12 april 1965 Sous-sous-section 3. — Modiﬁcation de la loi du 12 avril 1965
betreffende de bescherming van het loon der werknemers concernant la protection de la rémunération des travailleurs
```

### social-documents-royal-decree-5-1978 p-c99ccdd889dd94338146e3a0 (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 6quinquies.[1 De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen en het bijhouden van de individuele rekening bedoeld in artikel 4, § 1, van dit besluit voor zover zij, gedurende de periode van tewerkstelling bedoeld in artikel 6ter, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 4, § 1, bedoelde individuele rekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
De werkgevers bedoeld in het eerste lid kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
De documenten bedoeld in het eerste lid, 1° en 2°, kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 20, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 21, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-d7a296d10f012ecd0391c386 (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 6sexies.[1 § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1° en 2°, op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek.
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden.]1
[2 § 3. Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-b04323817756abfdd55d3f4b (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007> De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit.
[1 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>
```

### programme-act-2006-12-27-gazette p-642110724da37b91d03daa6a (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 145. Artikel 6quinquies van hetzelfde besluit wordt vervangen als volgt :
« Art. 6quinquies. - De werkgevers worden vrijgesteld gedurende een door de Koning vastgestelde periode, van het opstellen en het bijhouden van de individuele rekening bedoeld bij artikel 4, § 1, van dit besluit voor zover zij, gedurende de in artikel 6ter bedoelde tewerkstellingsperiode, een afschrift van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de individuele rekening bedoeld bij artikel 4, § 1, ter beschikking houden van de door de Koning aangewezen ambtenaren, op hun verzoek. Zij kunnen door de Koning vrijgesteld worden, volgens de voorwaarden die Hij bepaalt, rekeninghoudend met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, van de verplichting om vergelijkbare documenten bij te houden. ».
```

### programme-act-2006-12-27-gazette p-7c8ddc8908379382c1423fb0 (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
Art. 146. Artikel 6sexies van hetzelfde besluit wordt vervangen als volgt :
« Art. 6sexies. - § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van twee jaren, ertoe gehouden de afschriften van de in artikel 6quinquies bedoelde vergelijkbare documenten over te zenden aan de door de Koning aangewezen ambtenaren, op hun verzoek.
```

### programme-act-2006-12-27-gazette p-e2780def9f4c9b12a9faee91 (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde vergelijkbare documenten niet ter beschikking stellen of verzenden overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden. ».
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-146228e2e93f307060340114 (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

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
Dossiernummer : 1978102301
Naar boven
Naar boven
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-27844b92e1ec7025e027307e (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Titel
1978102310
23 OKTOBER 1978. - Koninklijk besluit nr. 5 betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 08-07-1989 en tekstbijwerking tot 11-07-2022)
Publicatie: 2 december 1978
Nummer: 1978102310
bladzijde: 14952
Dossiernummer: 1978-10-23/01
Inwerkingtreding : 1 januari 1981
22 gearchiveerde versies
60 uitvoeringbesluiten
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-6a07fc673846f06971e52fbb (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9, lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Inhoudstafel
Hoofdstuk I_ Toepassingsgebied.
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-0e5ab9ab4c83210ad97f190e (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
Art. 6quinquies.[1 De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen en het bijhouden van de individuele rekening bedoeld in artikel 4, § 1, van dit besluit voor zover zij, gedurende de periode van tewerkstelling bedoeld in artikel 6ter, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 4, § 1, bedoelde individuele rekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
De werkgevers bedoeld in het eerste lid kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
De documenten bedoeld in het eerste lid, 1° en 2°, kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 20, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 21, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-c01867aeff8952b82293a4e6 (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
Art. 6sexies.[1 § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1° en 2°, op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek.
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden.]1
[2 § 3. Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-2d452b6b8beec60bdfc290ad (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### chamber-doc-51-2773-001 p-7e4deb2a480a6e097166d45e (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
102 DOC 51 2773/001
Il est également prévu que le Roi peut dispenser cer- Er wordt eveneens bepaald dat de Koning bepaalde
tains employeurs de tenir à disposition des inspections werkgevers kan vrijstellen van verplichting om vergelijk-
concernées des documents équivalents pour les mê- bare documenten voor dezelfde werknemerscatego-
mes catégories de travailleurs, en tout ou en partie, qui rieën, geheel of gedeeltelijk, die zullen bepaald worden
seront déterminées en vertu de l’article 135, alinéa 2, de krachtens artikel 135, tweede lid, van deze programma-
la présente loi-programme. Ainsi ces employeurs seront wet, ter beschikking te houden van de betrokken inspec-
dispensés non seulement d’établir et de tenir le compte tiediensten. Zo zullen deze werkgevers niet enkel vrij-
individuel mais également de tenir à disposition des ins- gesteld worden van het opstellen en het bijhouden van
pections concernées des documents équivalents au de individuele rekening, maar eveneens vrijgesteld van
compte individuel. de verplichting om met de individuele rekening verge-
lijkbare documenten ter beschikking te houden van de
betrokken inspectiediensten.
```

### chamber-doc-51-2773-001 p-f3608dcaf5d179732daf6823 (cited by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
Art. 143 Art. 143
Le nouvel article 6sexies reprend partiellement les Het nieuwe artikel 6sexies neemt gedeeltelijk de be-
dispositions qui figurent actuellement à l’article 6quin- palingen over die momenteel vermeld zijn in artikel 6quin-
quies. quies.
Il est prévu qu’au terme de l’occupation des travailleurs Er is voorzien dat na de tewerkstelling van de werk-
détachés sur le territoire belge, l’employeur étranger est nemers die ter beschikking gesteld zijn op het Belgische
tenu d’envoyer les documents équivalents au compte grondgebied, de buitenlandse werkgever de verplichting
individuel aux inspections concernées, lorsque ceux-ci heeft om de documenten die vergelijkbaar zijn met de
en font la demande et ce, durant une période de deux individuele rekening over te maken aan de betrokken
ans. inspecties, op hun verzoek, en dit gedurende een pe-
riode van twee jaar.
Il est également prévu que l’employeur étranger est Tevens wordt er bepaald dat de buitenlandse werk-
tenu d’établir le compte individuel prévu par l’arrêté royal gever ertoe gehouden is om de individuele rekening op
n° 5 : te maken, zoals deze is voorzien is in het koninklijk be-
sluit nr 5 :
— lorsqu’il ne met pas ces documents équivalents à — wanneer hij deze vergelijkbare documenten niet ter
la disposition des inspections concernées conformément beschikking stelt van de betrokken inspecties, in over-
au nouvel article 6quinquies; eenstemming met het nieuwe artikel 6quinquies;
— ou lorsqu’au terme de l’occupation des travailleurs — of wanneer hij na de tewerkstelling van de in Bel-
détachés en Belgique, il n’envoie pas les documents gië ter beschikking gestelde werknemers de vergelijk-
```

### chamber-doc-51-2773-001 p-fe7beacf249b3764c6c8a7be (context by lk-95e303d4-7fe2-488e-a09b-9ff48893daf9)

```text
équivalents aux inspections concernées lorsque ces bare documenten niet verzendt naar de betrokken in-
derniers en font la demande. specties wanneer deze laatste hierom verzoeken.
```

### programme-act-2006-limosa p-695ddfc6d721a155eae0ea4c (context by lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
nieuwe melding doen. blement à la ﬁn de la durée déclarée.
```

### chamber-doc-51-2773-001 p-cff8bb091cca03287fc9c0ee (context by lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Un dépassement de la durée déclarée du détache- Een overschrijding van de gemelde duur van de
ment doit (dans l’esprit de l’obligation de déclaration), detachering moet (in lijn met de geest van de meldings-
être déclaré avant le terme de la durée déjà déclarée. plicht) gemeld worden vooraleer de reeds gemelde duur
La procédure est identique à celle de la déclaration ini- verstrijkt. De procedure is identiek aan de initiële mel-
tiale. ding.
```

### chamber-doc-51-2773-001 p-3bb432292e89a6445dd72356 (cited by lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 137 Art. 137
Cette disposition vise à permettre à l’administration Deze bepaling heeft als doel om de betrokken admi-
concernée d’adapter rapidement le contenu des grou- nistratie toe te laten de inhoud van de groepen gege-
pes de données qui peuvent être sollicités, tenant compte vens die gevraagd kunnen worden, aan te passen, re-
de l’évolution de la jurisprudence européenne. kening houdend met de evolutie van de Europese recht-
spraak.
Sous-section 2 Onderafdeling 2
Obligations des utilisateurs finaux Verplichtingen van de eindgebruikers of
ou des commanditaires opdrachtgevers
```

### chamber-doc-51-2773-001 p-8671b8bdd2faceb90442485b (context by lk-ba69f4f9-81ea-41b5-97fb-b9134c2900ea)

```text
Art. 138 Art. 138
Cet article s’inspire de l’article 69 de la loi du 4 août Dit artikel is geïnspireerd op artikel 69 van de wet op
1978 de réorientation économique : de economische heroriëntering van 4 augustus 1978 :
« Section 2. — Occupation en Belgique de tra- « Afdeling 2. — Tewerkstelling in België van arbei-
vailleurs soumis au régime de sécurité sociale étranger ders onderworpen aan een buitenlands sociaal zeker-
heidsstelsel
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
98 DOC 51 2773/001
```

### programme-act-2006-limosa p-2159f3f146b0c28f2c04c647 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
noemde wet van 24 februari 2003. Indien de melding is gedaan per fax loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax
of per brief, levert het Rijksinstituut voor de sociale verzekeringen der ou par courrier l’Institut national d’assurances sociales pour tra­
zelfstandigen een ontvangstmelding per fax of per brief overeenkom­ vailleurs indépendants délivre un accusé de réception par fax ou par
stig een model dat hij vaststelt. courrier suivant un modèle qu’il établit.
De Koning bepaalt binnen welke termijn een voorafgaande melding Le Roi détermine le délai dans lequel une déclaration préalable peut
kan worden geannuleerd. être annulée.
Indien de detachering langer duurt dan de initieel voorziene duur, Lorsque le détachement se prolonge au-delà de la durée initialement
moet de aangever voorafgaand aan het einde van de initieel voorziene prévue, le déclarant doit procéder à une nouvelle déclaration préala­
duur van de detachering, een nieuwe melding doen. blement à la ﬁn de la durée du détachement initialement prévue.
```

### chamber-doc-51-2773-031 p-00b745dbc5849859972bcd88 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
voie électronique, ils peuvent l’adresser, par fax ou par via elektronische weg te doen, mogen zij deze zenden
courrier, à l’Institut national d’assurances sociales pour per fax of per brief aan het Rijksinstituut voor de sociale
travailleurs indépendants, selon les modalités fixées par verzekeringen der zelfstandigen volgens de modalitei-
cette institution. ten bepaald door deze instelling.
Dès que la déclaration visée aux alinéas précédents Zodra de melding bedoeld in de vorige leden is uitge-
est effectuée, le déclarant reçoit un accusé de réception voerd, ontvangt de aangever een ontvangstbewijs over-
conformément à l’article 3 de la loi précitée du 24 février eenkomstig artikel 3 van voornoemde wet van 24 fe-
2003. Lorsque la déclaration a été faite par fax ou par bruari 2003. Indien de melding is gedaan per fax of per
courrier l’Institut national d’assurances sociales pour tra- brief, levert het Rijksinstituut voor de sociale verzekerin-
vailleurs indépendants délivre un accusé de réception gen der zelfstandigen een ontvangstmelding per fax of
par fax ou par courrier suivant un modèle qu’il établit. per brief overeenkomstig een model dat hij vaststelt.
Le Roi détermine le délai dans lequel une déclaration De Koning bepaalt binnen welke termijn een vooraf-
préalable peut être annulée. gaande melding kan worden geannuleerd.
Lorsque le détachement se prolonge au-delà de la Indien de detachering langer duurt dan de initieel voor-
durée initialement prévue, le déclarant doit procéder à ziene duur, moet de aangever voorafgaand aan het einde
une nouvelle déclaration préalablement à la fin de la van de initieel voorziene duur van de detachering, een
durée du détachement initialement prévue. nieuwe melding doen.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER ·5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
66 DOC 51 2773/031
```

### chamber-doc-51-2773-031 p-fa638ff53bf450cf03c10c1a (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154 Art. 154
Le Roi détermine les groupes de données qui doivent De Koning bepaalt de groepen gegevens die in de
figurer dans la déclaration préalable visée à l’article 153. voorafgaande melding zoals bedoeld in artikel 150 moe-
ten worden opgenomen.
L’Institut national d’assurances sociales pour tra- Het Rijksinstituut voor de sociale verzekeringen der
vailleurs indépendants définit le contenu de ces grou- zelfstandigen bepaalt de inhoud van deze groepen ge-
pes de données. gevens.
Sous-Section 2 Onderafdeling 2
Obligation des utilisateurs finaux ou des Verplichtingen van de eindgebruikers of
commanditaires opdrachtgevers
```

### chamber-doc-51-2773-031 p-0b8418d82daa905ef8687b7c (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155 Art. 155
Toute personne auprès de laquelle ou pour laquelle Iedere persoon bij wie of voor wie door personen be-
sont occupés, directement ou en sous-traitance, des per- doeld in artikel 137, 8° en 10° rechtstreeks of via onder-
sonnes visés à l’article 137, 8° et 10°, doit communiquer aanneming werkzaamheden verricht worden, moet via
par voie électronique, préalablement au début de l’oc- elektronische weg, voorafgaand aan het begin van de
cupation de ces personnes, les données d’identification tewerkstelling van deze personen, de identiteitsgegevens
des personnes qui ne sont pas en mesure de présenter van deze personen die niet in de mogelijkheid zijn het
l’accusé de réception délivré conformément à l’arti- ontvangstbewijs afgeleverd overeenkomstig artikel 153,
cle 153, alinéa 4, du présent chapitre, à l’Institut natio- vierde lid, van dit hoofdstuk, voor te leggen, melden aan
nal d’assurances sociales pour travailleurs indépendants, het Rijksinstituut voor de sociale verzekeringen der zelf-
selon le cas, suivant les modalités déterminées par le standigen, volgens de modaliteiten bepaald door de
Roi. Koning.
Dès que la déclaration visée à l’alinéa précédent est Zodra de melding bedoeld in het vorige lid is uitge-
effectuée, le déclarant reçoit un accusé de réception voerd, ontvangt de aangever een ontvangstbewijs over-
conformément à l’article 3 de la loi précitée du 24 février eenkomstig artikel 3 van de voornoemde wet van 24 fe-
2003. bruari 2003.
Le Roi détermine les modalités et les groupes de don- De Koning bepaalt de modaliteiten en de groepen
nées qui doivent figurer dans cette déclaration. gegevens die moeten voorkomen in deze melding.
L’Institut national d’assurances sociales pour tra- Het Rijksinstituut voor de sociale verzekeringen der
vailleurs indépendants définit le contenu de ces grou- zelfstandigen bepaalt de inhoud van deze groepen ge-
```

### chamber-doc-51-2773-001 p-48dd3434da539d5818f83ad1 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
dans l’incapacité de faire cette déclaration par voie électroni- heid verkeren om deze melding via elektronische weg te doen,
que, ils peuvent l’adresser, par fax ou par courrier, à l’institut mogen zij deze zenden per fax of per brief aan het Rijksinstituut
national d’assurances sociales pour travailleurs indépendants, voor de Sociale Verzekeringen der Zelfstandigen volgens de
selon les modalités fixées par cette institution. modaliteiten bepaald door deze instelling.
Dès que la déclaration visée aux alinéas précédents est Zodra de melding bedoeld in de vorige leden is uitgevoerd,
effectuée, le déclarant reçoit un accusé de réception confor- ontvangt de aangever een ontvangstbewijs overeenkomstig
mément à l’article 3 de la loi précitée du 24 février 2003. Lors- artikel 3 van voornoemde wet van 24 februari 2003. Indien de
que la déclaration a été faite par fax ou par courrier l’institut melding is gedaan per fax of per brief, levert het Rijksinstituut
national d’assurances sociales pour travailleurs indépendants voor de Sociale Verzekeringen der Zelfstandigen een ont-
délivre un accusé de réception par fax ou par courrier suivant vangstmelding per fax of per brief overeenkomstig een model
un modèle qu’il établit. dat hij vaststelt.
Le Roi détermine le délai dans lequel une déclaration préa- De Koning bepaalt binnen welke termijn een voorafgaande
lable peut être annulée. melding kan worden geannuleerd.
Lorsque le détachement se prolonge au-delà de la durée Indien de detachering langer duurt dan de initieel voor-
initialement prévue, le déclarant doit procéder à une nouvelle ziene duur, moet de aangever voorafgaand aan het einde van
déclaration préalablement à la fin de la durée du détache- de initieel voorziene duur van de detachering, een nieuwe
ment initialement prévue. melding doen.
```

### chamber-doc-51-2773-001 p-3a4f9dcadc0db56e3383d5cd (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153 Art. 153
Le Roi détermine les groupes de données qui doivent figu- De Koning bepaalt de groepen gegevens die in de vooraf-
rer dans la déclaration préalable visée à l’article 152. gaande melding zoals bedoeld in artikel 152 moeten worden
opgenomen.
L’institut national d’assurances sociales pour travailleurs Het Rijksinstituut voor de Sociale Verzekeringen der Zelf-
indépendants définit le contenu de ces groupes de données. standigen bepaalt de inhoud van deze groepen gegevens.
Sous-Section 2 Onderafdeling 2
Obligation des utilisateurs finaux ou des commanditaires Verplichtingen van de eindgebruikers of opdrachtgevers
```

### chamber-doc-51-2773-001 p-80ca61235d00936aebe71486 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154 Art. 154
Toute personne auprès de laquelle ou pour laquelle sont Iedere persoon bij wie of voor wie door personen bedoeld
occupés, directement ou en sous-traitance, des personnes in artikel 136, 8° en 10°, rechtstreeks of via onderaanneming
visés à l’article 136, 8°, et 10°, doit communiquer par voie werkzaamheden verricht worden, moet via elektronische weg,
électronique, préalablement au début de l’occupation de ces voorafgaand aan het begin van de tewerkstelling van deze
personnes, les données d’identification des personnes qui ne personen, de identiteitsgegevens van deze personen die niet
sont pas en mesure de présenter l’accusé de réception déli- in de mogelijkheid zijn het ontvangstbewijs afgeleverd over-
vré conformément à l’article 152, alinéa 4, de la présente loi, eenkomstig artikel 152, vierde lid, van deze wet, voor te leg-
à l’Institut national d’assurances sociales pour travailleurs in- gen, melden aan het Rijksinstituut voor de Sociale Verzeke-
dépendants, selon le cas, suivant les modalités déterminées ringen der Zelfstandigen, volgens de modaliteiten bepaald
par le Roi. door de Koning.
Dès que la déclaration visée à l’alinéa précédent est effec- Zodra de melding bedoeld in het vorige lid is uitgevoerd,
tuée, le déclarant reçoit un accusé de réception conformé- ontvangt de aangever een ontvangstbewijs overeenkomstig
ment à l’article 3 de la loi précitée du 24 février 2003. artikel 3 van de voornoemde wet van 24 februari 2003.
Le Roi détermine les modalités et les groupes de données De Koning bepaalt de modaliteiten en de groepen gege-
qui doivent figurer dans cette déclaration. vens die moeten voorkomen in deze melding.
L’institut national d’assurances sociales pour travailleurs Het Rijksinstituut voor de Sociale Verzekeringen der Zelf-
indépendants définit le contenu de ces groupes de données. standigen bepaalt de inhoud van deze groepen gegevens.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
```

### programme-act-2006-12-27 p-2abb0c90b0716c1e7bff40cc (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153.Voorafgaandelijk aan de uitoefening van een beroepsactiviteit door een zelfstandige gedetacheerd op het Belgische grondgebied moet deze of zijn lasthebber bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de gedetacheerde zelfstandige of zijn lasthebber, [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen volgens de modaliteiten bepaald door deze instelling.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van voornoemde wet van 24 februari 2003. Indien de melding is gedaan per fax of per brief, levert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een ontvangstmelding per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel voorziene duur, moet de aangever voorafgaand aan het einde van de initieel voorziene duur van de detachering, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 6, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27-fr p-66040b870d2528b9e7f3a96c (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153.Préalablement à l'exercice de l'activité professionnelle d'un travailleur indépendant détaché sur le territoire belge, celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
[1 ...]1
Lorsque l'indépendant détaché ou son mandataire [1 ...]1 sont dans l'incapacité de faire cette déclaration par voie électronique, ils peuvent l'adresser, par fax ou par courrier, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon les modalités fixées par cette institution.
Dès que la déclaration visée aux alinéas précédents est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax ou par courrier l'Institut national d'assurances sociales pour travailleurs indépendants délivre un accusé de réception par fax ou par courrier suivant un modèle qu'il établit.
Le Roi détermine le délai dans lequel une déclaration préalable peut être annulée.
Lorsque le détachement se prolonge au-delà de la durée initialement prévue, le déclarant doit procéder à une nouvelle déclaration préalablement à la fin de la durée du détachement initialement prévue.
----------
(1)<L 2013-11-11/03, art. 6, 017; En vigueur : 01-07-2013>
```

### programme-act-2006-12-27-fr p-1eba9e25b0d7492a5e48327f (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Sous-section 2. - Obligation des utilisateurs finaux ou des commanditaires.
```

### programme-act-2006-12-27-fr p-30f0acd0e796f2dc578587f8 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155.Toute personne auprès de laquelle ou pour laquelle sont occupés, directement ou en sous-traitance, des personnes visés à l'article 137, 8° [1 ...]1, doit communiquer par voie électronique, préalablement au début de l'occupation de ces personnes, les données d'identification des personnes qui ne sont pas en mesure de présenter l'accusé de réception délivré conformément à l'article 153, alinéa 4, du présent chapitre, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon le cas, suivant les modalités déterminées par le Roi.
Dès que la déclaration visée à l'alinéa précédent est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003.
Le Roi détermine les modalités et les groupes de données qui doivent figurer dans cette déclaration.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Le Roi peut désigner les personnes dispensées de cette obligation.
----------
(1)<L 2013-11-11/03, art. 7, 017; En vigueur : 01-07-2013>
Section 4. - Surveillance et sanctions.
```

### programme-act-2006-12-27-fr p-27086c3e6593362fe491d485 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 152. Dans l'article 13ter de la loi précitée du 30 juin 1971, inséré par la loi-programme du 27 décembre 2005, les mots " - 1erbis, 5°, D, a et b " sont insérés entre les mots " - 1erbis, 5°, C " et " 1erbis, 6°, a, b, c, d, e et f ".
Section 3. - Déclaration préalable pour les indépendants détachés.
Sous-section 1re. - La déclaration préalable.
```

### programme-act-2006-errata-2007-01-24 p-bdc375151c6f638f92b8fbf7 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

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
Inhoudstafel van 24 januari 2007
Numac : 2007200103
2007200103
```

### programme-act-2006-errata-2007-01-24 p-575126d7f544f5e1a28e9512 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (I). - Errata
In het Belgisch Staatsblad van 28 december 2006, derde editie, nr. 424 :
- bladzijde 75180 : in de tekst van artikel 13 « CO2 » lezen in plaats van « CO2 »;
- bladzijde 75183 : in de tekst van artikel 29, « 2751 » lezen in plaats van « 2751 » en in de tekst van artikel 30, « 2753 » in plaats van « 2753 »;
- bladzijde 75184 : in de Nederlandse tekst van artikel 38 « 456 » lezen in plaats van « 452 »;
- bladzijde 75261 : in de Nederlandse tekst « Châteauneuf-de-Grasse » lezen in plaats van « Châteauneuf-de-Grase »;
- bladzijde 75262 : in de nota gevoegd bij voornoemde wet, in de lijst van Stukken van de Senaat, lezen
« Nr. 8 : Amendementen.
Nr. 9 : Beslissing om niet te amenderen. »
in plaats van
« Nr. 8 : Beslissing om niet te amenderen. ».
```

### programme-act-2006-errata-2007-01-24 p-300fda9a03ec02fdad424af4 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2007-01-24&lg_txt=n&numac_search=2007200103 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 januari 2007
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

### programme-act-2006-12-27-gazette p-30f0cbaf29de39f2755181a6 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153. Voorafgaandelijk aan de uitoefening van een beroepsactiviteit door een zelfstandige gedetacheerd op het Belgische grondgebied moet deze of zijn lasthebber bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
Voorafgaandelijk aan de aanvang van zijn stage op het Belgische grondgebied, moet de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
Wanneer de gedetacheerde zelfstandige of zijn lasthebber, of de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt, in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen volgens de modaliteiten bepaald door deze instelling.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van voornoemde wet van 24 februari 2003. Indien de melding is gedaan per fax of per brief, levert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een ontvangstmelding per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel voorziene duur, moet de aangever voorafgaand aan het einde van de initieel voorziene duur van de detachering, een nieuwe melding doen.
```

### programme-act-2006-12-27-gazette-fr p-b2be164e692999709275516a (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153. Préalablement à l'exercice de l'activité professionnelle d'un travailleur indépendant détaché sur le territoire belge, celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
Préalablement au début de son stage sur le territoire belge, le stagiaire indépendant détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants, une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
Lorsque l'indépendant détaché ou son mandataire ou le stagiaire indépendant détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle sont dans l'incapacité de faire cette déclaration par voie électronique, ils peuvent l'adresser, par fax ou par courrier, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon les modalités fixées par cette institution.
Dès que la déclaration visée aux alinéas précédents est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax ou par courrier l'Institut national d'assurances sociales pour travailleurs indépendants délivre un accusé de réception par fax ou par courrier suivant un modèle qu'il établit.
Le Roi détermine le délai dans lequel une déclaration préalable peut être annulée.
Lorsque le détachement se prolonge au-delà de la durée initialement prévue, le déclarant doit procéder à une nouvelle déclaration préalablement à la fin de la durée du détachement initialement prévue.
```

### programme-act-2006-12-27-gazette-fr p-494875a935f9e4ee1752cd9a (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Sous-Section 2. - Obligation des utilisateurs
finaux ou des commanditaires
```

### programme-act-2006-12-27-gazette-fr p-4f2a55aa76faedee84cf11b2 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155. Toute personne auprès de laquelle ou pour laquelle sont occupés, directement ou en sous-traitance, des personnes visés à l'article 137, 8° et 10°, doit communiquer par voie électronique, préalablement au début de l'occupation de ces personnes, les données d'identification des personnes qui ne sont pas en mesure de présenter l'accusé de réception délivré conformément à l'article 153, alinéa 4, du présent chapitre, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon le cas, suivant les modalités déterminées par le Roi.
Dès que la déclaration visée à l'alinéa précédent est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003.
Le Roi détermine les modalités et les groupes de données qui doivent figurer dans cette déclaration.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Le Roi peut désigner les personnes dispensées de cette obligation.
Section 4. - Surveillance et sanctions
```

### programme-act-2006-12-27-gazette p-53f05e9de7ef6ee19d55861d (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 152. In artikel 13ter van voornoemde wet van 30 juni 1971, ingevoegd bij de programmawet van 27 december 2005, worden de woorden « - 1bis, 5°, D, a en b « ingevoegd tussen de woorden « - 1bis, 5°, C » en de woorden « 1bis, 6°, a, b, c, d, e en f ».
Afdeling 3. - Voorafgaande melding voor gedetacheerde zelfstandigen
Onderafdeling 1. - De voorafgaande melding
```

### programme-act-2006-12-27-gazette p-3ee6d05e88ee4137e0b069e9 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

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
Inhoudstafel van 28 december 2006
Numac : 2006021362
2006021362
```

### programme-act-2006-12-27-gazette p-89253eb9b608b809d754831f (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (I) (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
TITEL I. - Algemene bepaling
```

### programme-act-2006-12-27-gazette-fr p-bdf22525f564b1ff1b4f9cd7 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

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
Moniteur belge
Sommaire du 28 décembre 2006
Numac : 2006021362
2006021362
```

### programme-act-2006-12-27-gazette-fr p-feb0c3a6c1ff0aae8c980371 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Service public fédéral Chancellerie du Premier Ministre
27 DECEMBRE 2006. - Loi-programme (I) (1)
ALBERT II, Roi des Belges,
A tous, présents et à venir, Salut.
Les Chambres ont adopté et Nous sanctionnons ce qui suit :
TITRE Ier. - Disposition générale
```

### programme-act-2006-limosa p-c3216ec264190bf4d2fa87a8 (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 143. Artikel 6ter van het koninklijk besluit nr. 5 van 23 okto­ Art. 143. L’article 6ter de l’arrêté royal n° 5 du 23 octobre 1978 relatif
ber 1978 betreffende het bijhouden van sociale documenten, wordt à la tenue des documents sociaux, est remplacé par la disposition
vervangen als volgt : suivante :
« Art. 6ter. — Voor de toepassing van dit hoofdstuk wordt onder « Art. 6ter. — Pour l’application du présent chapitre, on entend par
werkgevers verstaan de werkgevers, in de zin van artikel 1 van dit employeurs, les employeurs, au sens de l’article 1er du présent arrêté,
besluit, die op het Belgisch grondgebied één of meer werknemers in de qui occupent sur le territoire belge un ou plusieurs travailleurs au sens
zin van artikel 1 tewerkstellen die hetzij gewoonlijk werken op het de l’article 1er qui, soit travaillent habituellement sur le territoire d’un
grondgebied van één of meer andere landen dan België, hetzij zijn ou de plusieurs pays autre que la Belgique, soit ont été engagés dans un
aangeworven in een ander land dan België. ». pays autre que la Belgique. ».
```

### programme-act-2006-limosa p-55a09af070f1f9dd784464ee (cited by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 144. Artikel 6quater van hetzelfde besluit wordt vervangen als Art. 144. L’article 6quater du même arrêté est remplacé par la
volgt : disposition suivante :
« Art. 6quater. — De werkgevers die de voorafgaande aangifte, « Art. 6quater. — Les employeurs qui ont effectué la déclaration
bedoeld bij het artikel 139 van de programmawet (I) van 27 decem­ préalable visée à l’article 139 de la loi-programme (I) du 27 décem­
ber 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn ber 2006 et les employeur qui en sont dispensés en vertu de l’article 138,
krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een alinéa 2, de la même loi, sont dispensés durant une période déterminée
door de Koning vastgestelde periode vrijgesteld van het opstellen en par le Roi, d’établir et de tenir les documents sociaux prévus par ou en
het bijhouden van de sociale documenten bepaald bij of krachtens vertu du chapitre II du présent arrêté, à l’exception du compte
hoofdstuk II van dit besluit, met uitzondering van de individuele individuel visé à l’article 4, § 1er, 2, du présent arrêté. ».
rekening bedoeld bij artikel 4, § 1, 2, van dit besluit. ».
```

### programme-act-2006-limosa p-45a8cddfde7c3661467573a8 (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 145. Artikel 6quinquies van hetzelfde besluit wordt vervangen Art. 145. L’article 6quinquies du même arrêté est remplacé par la
als volgt : disposition suivante :
« Art. 6quinquies. — De werkgevers worden vrijgesteld gedurende « Art. 6quinquies. — Les employeurs sont dispensés, durant une
een door de Koning vastgestelde periode, van het opstellen en het période déterminée par le Roi, d’établir et de tenir le compte individuel
bijhouden van de individuele rekening bedoeld bij artikel 4, § 1, van dit visé à l’article 4, § 1er, du présent arrêté pour autant que, durant la
besluit voor zover zij, gedurende de in artikel 6ter bedoelde tewerk­ période d’occupation visée à l’article 6ter, ils tiennent à la disposition
stellingsperiode, een afschrift van de documenten betreffende het loon des fonctionnaires désignés par le Roi, à leur demande, une copie des
bepaald door de wetgeving van het land waar de werkgever gevestigd documents relatifs à la rémunération prévus par la législation du pays
is en welke vergelijkbaar zijn met de individuele rekening bedoeld bij où est établi l’employeur et qui sont équivalents au compte individuel
```

### programme-act-2006-limosa p-d4bff84210ad80f7db3d9f86 (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 148. In de wet van 12 april 1965 betreffende de bescherming van Art. 148. Un article 15bis, rédigé comme suit, est inséré dans la loi du
het loon der werknemers wordt een artikel 15bis ingevoegd, luidende : 12 avril 1965 concernant la protection de la rémunération des tra-
vailleurs :
« Art. 15bis. — § 1. Voor de toepassing van dit artikel wordt onder « Art. 15bis. — § 1er. Pour l’application du présent article, on entend
werkgevers verstaan de werkgevers in de zin van artikel 1, die op het par employeurs, les employeurs, au sens de l’article 1er, qui occupent
Belgisch grondgebied één of meer werknemers in de zin van artikel 1 sur le territoire belge un ou plusieurs travailleurs au sens de l’article 1er
tewerkstellen die hetzij gewoonlijk werken op het grondgebied van één qui, soit travaillent habituellement sur le territoire d’un ou de plusieurs
of meer andere landen dan België, hetzij zijn aangeworven in een ander pays autre que la Belgique, soit ont été engagés dans un pays autre que
land dan België. la Belgique.
```

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 6ter.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgisch grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van dit artikel tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.]1
----------
(1)<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (cited by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### social-documents-royal-decree-5-1978 p-509c0bca5ea367f578f531a9 (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 7. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 7, 015; Inwerkingtreding : 01-07-2011>
```

### programme-act-2006-12-27-gazette p-9d78888a8b4c552bbcdb925c (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 143. Artikel 6ter van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, wordt vervangen als volgt :
« Art. 6ter. - Voor de toepassing van dit hoofdstuk wordt onder werkgevers verstaan de werkgevers, in de zin van artikel 1 van dit besluit, die op het Belgisch grondgebied één of meer werknemers in de zin van artikel 1 tewerkstellen die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België. ».
```

### programme-act-2006-12-27-gazette p-461311850c2e2b8b9715cfa5 (cited by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 144. Artikel 6quater van hetzelfde besluit wordt vervangen als volgt :
« Art. 6quater. - De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit. ».
```

### programme-act-2006-12-27-gazette p-5d54898bf2e8bfaddfc15bfd (cited by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 147. In hetzelfde besluit wordt een artikel 6septies ingevoegd, luidende :
« Art. 6septies. - Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden. ».
Onderonderafdeling 3. - Wijziging van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers
```

### programme-act-2006-12-27-gazette p-7537bf8d9e90aed0c6b7bb02 (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 148. In de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt een artikel 15bis ingevoegd, luidende :
« Art. 15bis. - § 1. Voor de toepassing van dit artikel wordt onder werkgevers verstaan de werkgevers in de zin van artikel 1, die op het Belgisch grondgebied één of meer werknemers in de zin van artikel 1 tewerkstellen die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.
```

### posting-act-royal-decree-2007-04-01 p-c7e51e78cd15db92dabe4ac7 (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Tekst
```

### posting-act-royal-decree-2007-04-01 p-c0aab8adae346513a98dcd85 (cited by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Artikel 1.[1 De duur van de periode bedoeld in artikel 8, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, in de artikelen 6quater en 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, en in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden.]1
----------
(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-eec3902923ef946b7f38556f (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 2.[1 De werkgevers bedoeld in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en in artikel 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, zijn vrijgesteld van het bezorgen van de vergelijkbare documenten en vertalingen bedoeld in deze artikelen voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.
De werkgevers bedoeld in artikel 7/1, § 3, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, zijn vrijgesteld, gedurende een periode van één jaar, van het bezorgen van de documenten bedoeld in artikel 7/1, §§ 1 en 2, voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.]1
----------
(1)<KB 2017-12-05/05, art. 5, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-4ecc345f54d2e01a2c5b2ae6 (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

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
Dossiernummer : 2007040134
Naar boven
Naar boven
```

### posting-act-royal-decree-2007-04-01 p-b83011f7a531b781f1a895e8 (cited by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Titel
2007012139
1 APRIL 2007. - [Koninklijk besluit van 1 april 2007 houdende diverse uitvoeringsmaatregelen betreffende de detachering van werknemers in België.] <KB 2017-12-05/05, art. 3, 002; Inwerkingtreding : 01-02-2018>(NOTA : Raadpleging van vroegere versies vanaf 12-04-2007 en tekstbijwerking tot 10-11-2022)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 12 april 2007
Nummer: 2007012139
bladzijde: 20208
Dossiernummer: 2007-04-01/34
Inwerkingtreding : 1 april 2007
Deze tekst wijzigt de volgende tekst:
2002012514
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### posting-act-royal-decree-2007-04-01 p-fcd9c5f373c3c2d67d13a501 (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Inhoudstafel
```

### chamber-doc-51-2773-001 p-78e285c1db7b0c8df61d858e (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 140 Art. 142
Cet article reprend la définition du travailleur détaché In dit artikel wordt de definitie van de ter beschikking
qui figure actuellement à l’article 6ter, § 1er, de l’AR n° 5 gestelde werknemer overgenomen zoals die momen-
du 23 octobre 1978. teel vermeld is in het artikel 6ter, § 1, van het koninklijk
besluit nr 5 van 23 oktober 1978.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
DOC 51 2773/001 101
```

### chamber-doc-51-2773-001 p-a38baebea4e81fb95ea06d22 (cited by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
Art. 141 Art. 141
Le nouvel article 6quater prévoit que l’employeur qui Het nieuw artikel 6quater bepaalt dat de werkgever
détache des travailleurs en Belgique est dispensé, du- die werknemers naar België detacheert vrijgesteld is,
rant une période déterminée par arrêté royal, d’établir et gedurende een bij koninklijk besluit bepaalde periode,
de tenir les documents sociaux visés au chapitre II de van het opstellen en bijhouden van de sociale documen-
l’arrêté royal n° 5 du 23 octobre 1978 : ten bedoeld in hoofdstuk II van het koninklijk besluit nr 5
van 23 oktober 1978 :
— lorsqu’il a effectué la déclaration préalable en vertu — wanneer hij de voorafgaande melding heeft gedaan
de l’article 138 de la présente loi-programme, krachtens artikel 138 van deze programmawet;
— ou lorsqu’il est dispensé de l’établir en vertu de l’ar- — of wanneer hij vrijgesteld is van het opstellen er-
ticle 137, alinéa 2, de la même loi. van krachtens artikel 137, tweede lid, van dezelfde wet.
Dans la mesure où la déclaration préalable ne con- Voor zover de voorafgaande melding geen inlichtin-
tient pas d’informations sur les conditions de rémunéra- gen bevat inzake de loonvoorwaarden van de gedeta-
tion des travailleurs détachés, il est prévu que la décla- cheerde werknemers, wordt bepaald dat de vooraf-
ration préalable n’a pas d’impact sur l’établissement et gaande melding geen effect heeft op het opstellen en
la tenue du compte individuel visé à l’article 4, § 1er, 2°, het bijhouden van de individuele rekening bedoeld in
de l’arrêté royal n° 5. Sur ce point, un autre système de artikel 4, § 1, 2°, van het koninklijk besluit nr 5. Op dit
dispense, basé sur la tenue de documents équivalents, punt werd in het nieuw artikel 6quinquies, ingevoerd door
est prévu dans le nouvel article 6quinquies, introduit par artikel 144 van dit hoofdstuk, een ander systeem van
l’article 144 du présent chapitre. vrijstelling bepaald dat gebaseerd is op het bijhouden
```

### chamber-doc-51-2773-001 p-288a7f55b2805dda6d379c0b (context by lk-c4b16ab1-699a-455c-933d-455f0c233db2)

```text
van vergelijkbare documenten.
La référence à l’article 15 de la loi du 12 avril 1965 De verwijzing naar artikel 15 van de wet van 12 april
concernant la protection de la rémunération des tra- 1965 betreffende de bescherming van het loon der werk-
vailleurs a été supprimée. Un système de dispense re- nemers werd opgeheven. Een systeem van vrijstelling
latif à l’établissement du décompte visé à l’article 15bis, inzake het opstellen van een afrekening bedoeld in arti-
identique à celui prévu par le nouvel article 6quinquies kel 15bis, identiek aan deze bepaald door het nieuw ar-
de l’arrêté royal n° 5 et basé sur la tenue de documents tikel 6quinquies van het koninklijk besluit nr 5 en geba-
équivalents, a été introduit dans la loi du 12 avril 1965 seerd op het bijhouden van vergelijkbare documenten,
susmentionnée, par l’article 145 du présent chapitre. werd door artikel 145 van dit hoofdstuk ingevoerd in de
bovenvermelde wet van 12 april 1965.
```

### programme-act-2023-12-22 p-8f6c836319f6e8f6c5f0ddba (cited by lk-32889860-54a3-4ce6-9144-7fe8bef704bc, lk-55b655d1-a9f9-4c56-9c17-617d93224ba7)

```text
Art. 69. In hetzelfde besluit wordt een artikel 23bis/1 ingevoegd, luidende:
"Art. 23bis/1. De vennootschappen die onderworpen zijn aan de Belgische vennootschapsbelasting of de Belgische belasting der niet-inwoners die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun werkende vennoten in te schrijven en bij te werken in de Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de werkend vennoot, namelijk de naam, de voornaam, het rijksregisternummer of bis-nummer van de werkend vennoot, alsook de begin- en einddatum van zijn activiteit als werkend vennoot in de vennootschap.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
Vóór het ogenblik waarop de werkend vennoot zijn activiteiten in de vennootschap begint als werkend vennoot en, in geval van het einde van deze activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde, delen de vennootschappen via elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de Kruispuntbank van Ondernemingen.
Voor de toepassing van dit artikel dient beschouwd te worden als werkend vennoot, iedere houder van minstens één aandeel in een vennootschap bedoeld in het eerste lid, die in België persoonlijk een reële activiteit uitoefent binnen die vennootschap zonder dat hij, voor deze activiteit, aangegeven wordt in het stelsel van de loontrekkenden op het ogenblik waarop deze activiteit wordt uitgeoefend.".
```

### programme-act-2023-12-22 p-9c7e2fe3480e3f5880bc0977 (cited by lk-32889860-54a3-4ce6-9144-7fe8bef704bc, lk-55b655d1-a9f9-4c56-9c17-617d93224ba7)

```text
Art. 70. In hetzelfde besluit wordt een artikel 23bis/2 ingevoegd, luidende:
"Art. 23bis/2. De zelfstandigen die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun helpers in te schrijven en bij te werken in de Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de helper, namelijk de naam, de voornaam, het rijksregisternummer of bis-nummer van de helper, alsook de begin- en einddatum van zijn activiteit als helper.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
Voor de toepassing van dit artikel dient beschouwd te worden als helper, de personen bedoeld in artikel 6, met uitzondering van de personen bedoeld in de artikelen 7 en 7bis.
Vóór het ogenblik waarop de helper zijn activiteiten begint als helper en, in geval van het einde van deze activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde, delen de zelfstandigen via elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de Kruispuntbank van Ondernemingen.".
```

### programme-act-2023-12-22 p-32de81438d077ea09ae78c5d (context by lk-32889860-54a3-4ce6-9144-7fe8bef704bc)

```text
Art. 71. In hetzelfde besluit wordt een artikel 23bis/3 ingevoegd, luidende:
"Artikel 23bis/3. Met het oog op de preventie, de vaststelling, de vervolging en de bestraffing van de inbreuken op de wetgeving die tot haar respectieve bevoegdheid behoort, heeft het Rijksinstituut voor de sociale verzekeringen der zelfstandigen toegang tot de gegevens bedoeld in artikel 23bis/1 en 23bis/2 van dit besluit en artikel III.29 van het Wetboek van economisch recht en kan het deze gegevens en informatie kruisen met andere gegevens.
De Koning bepaalt de voorwaarden en toepassingsmodaliteiten van dit artikel.".
Afdeling 2. - Wijzigingen van het Wetboek van economisch recht
```

### programme-act-2023-12-22 p-05ed469a1c177d64c9678e04 (cited by lk-32889860-54a3-4ce6-9144-7fe8bef704bc)

```text
Art. 72. Artikel I.4 van het Wetboek van economisch recht wordt aangevuld met de bepalingen onder 6° en 7°, luidende:
"6° werkend vennoot: de persoon zoals gedefinieerd in artikel 23bis/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen";
"7° helper: de persoon zoals gedefinieerd in artikel 6 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, met uitzondering van de personen bedoeld in de artikelen 7 en 7bis van voornoemd besluit.".
```

### programme-act-2023-12-22 p-251a10bf29056645443db409 (context by lk-32889860-54a3-4ce6-9144-7fe8bef704bc)

```text
Art. 73. In artikel III.15, derde lid, van hetzelfde Wetboek, worden de woorden "en hun gemandateerden" vervangen door de woorden ", hun gemandateerden, hun werkende vennoten en hun helpers".
```

### royal-decree-38-1967 p-79e03f34c9e05ef215393aee (cited by lk-32889860-54a3-4ce6-9144-7fe8bef704bc, lk-55b655d1-a9f9-4c56-9c17-617d93224ba7)

```text
vennoot, alsook de begin- en einddatum van zijn activiteit als werkend vennoot in de vennootschap.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
Vóór het ogenblik waarop de werkend vennoot zijn activiteiten in de vennootschap begint als werkend vennoot
en, in geval van het einde van deze activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde,
delen de vennootschappen via elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de
Kruispuntbank van Ondernemingen.
Voor de toepassing van dit artikel dient beschouwd te worden als werkend vennoot, iedere houder van
minstens één aandeel in een vennootschap bedoeld in het eerste lid, die in België persoonlijk een reële activiteit
uitoefent binnen die vennootschap zonder dat hij, voor deze activiteit, aangegeven wordt in het stelsel van de
loontrekkenden op het ogenblik waarop deze activiteit wordt uitgeoefend.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 69, 098; Inwerkingtreding : 01-07-2024>
Art. 23bis/2. [1 De zelfstandigen die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet van
27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid
der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun helpers in te schrijven en bij te werken in de
```

### royal-decree-38-1967 p-b0609055748760742e101aa4 (cited by lk-32889860-54a3-4ce6-9144-7fe8bef704bc, lk-55b655d1-a9f9-4c56-9c17-617d93224ba7)

```text
Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de helper, namelijk de
naam, de voornaam, het rijksregisternummer of bis-nummer van de helper, alsook de begin- en einddatum van
zijn activiteit als helper.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
Voor de toepassing van dit artikel dient beschouwd te worden als helper, de personen bedoeld in artikel 6, met
Pagina 30 van 38 Copyright Belgisch S taatsblad 09-06-2026
uitzondering van de personen bedoeld in de artikelen 7 en 7bis.
Vóór het ogenblik waarop de helper zijn activiteiten begint als helper en, in geval van het einde van deze
activiteit, ten laatste binnen vijftien dagen volgend op de datum van dit einde, delen de zelfstandigen via
elektronische weg de in het eerste lid bedoelde inlichtingen mee aan de Kruispuntbank van Ondernemingen.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 70, 098; Inwerkingtreding : 01-07-2024>
Art. 23bis/3.[1 Met het oog op de preventie, de vaststelling, de vervolging en de bestraffing van de inbreuken op
de wetgeving die tot haar respectieve bevoegdheid behoort, heeft het Rijksinstituut voor de sociale
verzekeringen der zelfstandigen toegang tot de gegevens bedoeld in artikel 23bis/1 en 23bis/2 van dit besluit en
```

### royal-decree-38-1967 p-d4fc40376c422faa2f6e736c (context by lk-32889860-54a3-4ce6-9144-7fe8bef704bc)

```text
artikel III.29 van het Wetboek van economisch recht en kan het deze gegevens en informatie kruisen met andere
gegevens.
De Koning bepaalt de voorwaarden en toepassingsmodaliteiten [2 van de gegevensverwerking]2.]1
[2 Indien de vennootschap of de zelfstandige de verplichting tot mededeling van de gegevens met betrekking
tot de werkende vennoten of helpers, bedoeld in de artikelen 23bis/1 en 23bis/2, niet heeft vervuld, is het
Rijksinstituut gemachtigd om zelf over te gaan tot de inschrijving en de bijwerking van deze gegevens in de
Kruispuntbank van Ondernemingen.]2
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 71, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 144, 100; Inwerkingtreding : 11-06-2026>
```

### economic-law-code-2013 p-2782542af267046fd61f838d (context by lk-32889860-54a3-4ce6-9144-7fe8bef704bc)

```text
Art. I.3. [1 Voor de toepassing van boek III, titel 1, gelden de volgende definities :
1� dwingende redenen van algemeen belang : redenen zoals in het bijzonder de openbare orde, de openbare veiligheid, de staatsveiligheid, de volksgezondheid, de handhaving van het financi�le evenwicht van het sociale zekerheidsstelsel, de bescherming van consumenten, afnemers van diensten en werknemers, de eerlijkheid van handelstransacties, de fraudebestrijding, de bescherming van het milieu en het stedelijke milieu, dierenwelzijn, de intellectuele eigendom, het behoud van het nationaal historisch en artistiek erfgoed en doelstellingen van het sociaal beleid en het cultuurbeleid;
2� beroepsaansprakelijkheidsverzekering : een door de dienstverrichter afgesloten verzekering ter dekking, jegens afnemers en, in voorkomend geval, derden, van zijn eventuele aansprakelijkheid in het geval van schade voortvloeiend uit de verrichting van de dienst;
3� arbeidsrecht : alle wettelijke, reglementaire of conventionele bepalingen betreffende de arbeids- en tewerkstellingsvoorwaarden met inbegrip van het welzijn van werknemers bij de uitvoering van hun werk en de daarmee gepaard gaande organisatorische structuren, alsook de controles en de sancties die daarop betrekking hebben en ook de relaties tussen de sociale partners, zoals het recht om collectieve arbeidsovereenkomsten te onderhandelen en deze te sluiten en toe te passen en het recht om te staken en vakbondsacties te voeren;
4� lidstaat van vestiging : de lidstaat op wiens grondgebied de betrokken dienstverrichter is gevestigd;
5� recht van sociale zekerheid : alle wets-, verordenings- en sectorale bepalingen betreffende de inning van de bijdragen en de organisatie en toekenning van de sociale uitkeringen waarop de sociaal verzekerden recht hebben en die tot doel hebben een al dan niet beroepsgebonden inkomen toe te kennen, te vervangen of aan te vullen, om ze te vrijwaren tegen de gevolgen van de sociale risico's die gedekt worden in de reglementeringen betreffende de verzekeringsplicht voor werknemers en zelfstandigen, geneeskundige verzorging en uitkeringen, arbeidsongevallen en beroepsziekten, pensioenen, gezinsbijslag, werkloosheid, jaarlijkse vakantie, tegemoetkomingen voor personen met een handicap;
6� federale co�rdinator : de natuurlijke persoon benoemd binnen de FOD Economie, om in het kader van de administratieve samenwerking, bepaald in de artikelen XV.35 tot XV.48, het aanspreekpunt te zijn tussen de Europese Commissie en de bevoegde autoriteiten bedoeld in artikel I.2, 2�.]1
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
```

### economic-law-code-2013 p-18689bb15bad5ab56a05b439 (cited by lk-32889860-54a3-4ce6-9144-7fe8bef704bc)

```text
Art. I.4.[1 Voor de toepassing van boek III, titel 2 gelden de volgende definities :
1� [2 geregistreerde entiteit]2 : elke entiteit die zich dient in te schrijven in de Kruispuntbank van Ondernemingen krachtens artikel III.16;
2� dienst : openbare dienst, instelling, natuurlijke persoon of rechtspersoon, aan wie taken van openbare dienst of van algemeen belang zijn toevertrouwd in uitvoering van boek III, titel 2;
3� beheersdienst : de dienst binnen de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie belast met het beheer van de Kruispuntbank van Ondernemingen;
4� de minister : de minister bevoegd voor Middenstand;]1
[2 5� inschrijvingsplichtige onderneming : elke entiteit die zich dient in te schrijven krachtens artikel III.49;]2
[3 6� werkend vennoot: de persoon zoals gedefinieerd in artikel 23bis/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen";
"7� helper: de persoon zoals gedefinieerd in artikel 6 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, met uitzondering van de personen bedoeld in de artikelen 7 en 7bis van voornoemd besluit.]3
----------
(1)<Ingevoegd bij W 2013-07-17/32, art. 2, 007; Inwerkingtreding : 09-05-2014>
(2)<W 2018-04-15/14, art. 37, 059; Inwerkingtreding : 01-11-2018>
(3)<W 2023-12-22/06, art. 72, 126; Inwerkingtreding : 01-07-2024>
Art. I.4/1. [1 Voor de toepassing van boek III, titel 3, hoofdstuk 1, geldt de volgende definitie :
1� onderneming: iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen.]1
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 38, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-d8f53c647e1c999a1d226d1f (context by lk-32889860-54a3-4ce6-9144-7fe8bef704bc)

```text
Art. I.5.[1 Voor de toepassing van boek III, titel 3, hoofdstuk 2, geldt de volgende definitie :
1� boekhoudplichtige onderneming : een onderneming in de zin van artikel III.82;]1
----------
(1)<W 2018-04-15/14, art. 39, 059; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 2. - [1 Definities eigen aan Boek IV.]1
----------
(1)<W 2016-06-29/01, art. 2, 036; Inwerkingtreding : 16-07-2016>
```

### programme-act-2023-12-22 p-8e9d9e45ea7351d0d4b4997a (context by lk-55b655d1-a9f9-4c56-9c17-617d93224ba7)

```text
Art. 68. In artikel 17quater, eerste lid, van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009, worden de woorden "of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend de betrokken vennootschap" ingevoegd tussen de woorden "de zelfstandige" en de woorden "die de beslissing".
```

### royal-decree-38-1967 p-ab88a441f6e72d3673616af4 (context by lk-55b655d1-a9f9-4c56-9c17-617d93224ba7)

```text
§ 2. [2 De sociaal inspecteurs en de sociaal controleurs van het Rijksinstituut]2 zien toe op de naleving van de
verplichtingen die voortvloeien uit de toepassing van dit besluit en van de stelsels bedoeld in artikel 18. Onder
meer vergewissen zij zich ervan of de zelfstandigen die gehouden zijn zich aan te sluiten bij een sociale
verzekeringskas voor zelfstandigen deze verplichting naleven.
[2 De sociaal inspecteurs en de sociaal controleurs van het Rijksinstituut oefenen dit toezicht uit
overeenkomstig de bepalingen van [3 het Sociaal Strafwetboek]3.]2
[2 ...]2
[2 ...]2
[2 ...]2
----------
(1)<W 2009-12-23/04, art. 93, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2010-04-28/01, art. 88, 055; Inwerkingtreding : 20-05-2010>
(3)<W 2016-02-29/09, art. 76, 068; Inwerkingtreding : 01-05-2016>
(4)<W 2019-05-07/07, art. 5, 083; Inwerkingtreding : 01-04-2019>
Art. 23bis/1. [1 De vennootschappen die onderworpen zijn aan de Belgische vennootschapsbelasting of de
Belgische belasting der niet-inwoners die werken uitoefenen zoals bedoeld in artikel 30bis, § 1, 1°, a), van de wet
van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, zijn gehouden de exacte inlichtingen betreffende hun werkende vennoten in te schrijven
en bij te werken in de Kruispuntbank van Ondernemingen. Deze inlichtingen zijn de identificatiegegevens van de
werkend vennoot, namelijk de naam, de voornaam, het rijksregisternummer of bis-nummer van de werkend
```

### public-procurement-act-2016 p-27304a211036f3b04282f2a8 (context by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Art. 166. De bevoegde overheden verstrekken, ieder wat hem betreft, de inlichtingen die opgevraagd worden in het kader van het informatiesysteem interne markt, hierna "IMI", ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees parlement en de Raad van 25 oktober 2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt en tot intrekking van Beschikking 2008/49/EG van de Commissie, teneinde de informatie uit te wisselen zoals bedoeld in de artikelen 53 tot 55, 67 tot 70, 73, 75, 77 en 84, voor de klassieke sectoren, en in de artikelen 133, 5°, 152 en 153, eerste lid, 3°, gelezen in samenhang met de artikelen 55, 77 en 84, voor de speciale sectoren.
Op vraag van een gemeenschaps- of gewestregering, of van het in artikel 163, § 2, bedoelde aanspreekpunt, verstrekken de aanbesteders de in het eerste lid bedoelde inlichtingen.
TITEL 5. - Slot-, wijzigings-, opheffings- en diverse bepalingen
HOOFDSTUK 1. - Diverse bepalingen
Berekening termijnen
```

### public-procurement-act-2016 p-441b4e320a1d1bff9c69b458 (cited by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Art. 167. Behoudens indien anders is bepaald gebeurt de berekening van de krachtens deze wet bepaalde termijnen overeenkomstig de verordening 1182/71 van de Raad van 3 juni 1971 houdende vaststelling van de regels die van toepassing zijn op termijnen, data en aanvangs- en vervaltijden.
Energie-efficiëntieprestaties
```

### public-procurement-act-2016 p-300279e8c714ad479250feb2 (context by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Art. 168. § 1. Dit artikel is uitsluitend van toepassing op de overheidsopdrachten, prijsvragen en raamovereenkomsten die onder het toepassingsgebied vallen van titel 2 van deze wet, alsook op de overheidsopdrachten, prijsvragen en raamovereenkomsten die ingevolge de werking van de bepalingen van Onderafdeling 3 van Afdeling 2 van Hoofdstuk I van titel 2, van het materieel toepassingsgebied van deze titel uitgesloten worden.
§ 2. De Staat, de Gewesten en de Gemeenschappen verwerven wat de door de Koning vast te stellen producten, diensten en gebouwen betreft, uitsluitend producten, diensten en gebouwen met hoge energie-efficiëntieprestaties. Hetzelfde geldt ten aanzien van de publiekrechtelijke instellingen waarvan ofwel de werkzaamheden in hoofdzaak door een van de eerstgenoemde overheden gefinancierd wordt, ofwel het beheer onderworpen is aan het toezicht van een van die overheden, ofwel de leden van de directie, van de raad van bestuur of van de raad van toezicht voor meer dan de helft door een van die overheden zijn aangewezen. Wat de van de Gewesten of van de Gemeenschappen afhangende publiekrechtelijke instellingen betreft is de verplichting echter slechts van toepassing voor zover het bestuursinstellingen betreft waarvan de werkingssfeer overeenstemt met deze van het Gewest of van de Gemeenschap.
De aanbestedende overheden onderworpen aan het in het eerste lid bedoelde verplichting worden, voor de toepassing van dit artikel, "centrale overheden" genoemd.
Voor de toepassing van dit artikel wordt onder "het verwerven van een gebouw" ook de huur en het verwerven van zakelijke rechten op een gebouw verstaan.
De aanbestedende overheden waarop het eerste lid niet toepasselijk is, overwegen wat de door de Koning vast te stellen producten, diensten en gebouwen betreft, de verwerving van producten, diensten en gebouwen met hoge energie-efficiëntieprestaties.
Als voorwaarde voor de verwerving van producten, diensten en gebouwen met hoge energie-efficiëntieprestaties geldt dat die in overeenstemming zijn met de kosteneffectiviteit, de economische haalbaarheid, de duurzaamheid in een breder verband, de technische geschiktheid, alsmede met de aanwezigheid van voldoende concurrentie.
Alle aanbestedende overheden overwegen bij het plaatsen van opdrachten voor diensten de mogelijkheid energieprestatiecontracten voor de lange termijn te sluiten die energiebesparingen op de lange termijn opleveren.
§ 3. De Koning stelt de nadere regels vast voor de toepassing van paragraaf 2. Daartoe bepaalt Hij onder meer de minimumeisen inzake energie-efficiëntieprestatie voor de door Hem te bepalen producten, diensten en gebouwen.
[-1 Schone en energiezuinige voertuigen]-1
```

### regulation-1182-71-time-limits p-9badd6e431967999933d43fe (cited by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Artikel 2
1 . De voor de toepassing van deze verordening in aanmerking te nemen feestdagen zijn alle dagen die als zodanig zijn erkend in de Lid-Staat of bij de Instelling van de Gemeenschappen waar een handeling dient te worden verricht .
Elke Lid-Staat deelt daartoe aan de Commissie de lijst mede van de in zijn wetgeving als feestdag erkende dagen . De Commissie maakt in het Publikatieblad van de Europese Gemeenschappen de door de Lid-Staten medegedeelde lijsten bekend , welke lijsten worden aangevuld met de bij de Instellingen van de Gemeenschappen als feestdag erkende dagen .
2 . De voor de toepassing van deze verordening in aanmerking te nemen werkdagen zijn alle dagen , die niet feestdagen , zondagen of zaterdagen zijn .
```

### regulation-1182-71-time-limits p-545846aacd04215405806a05 (cited by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Artikel 3
1 . Wanneer een in uren omschreven termijn ingaat op het ogenblik waarop een gebeurtenis of een handeling plaatsvindt , wordt het uur waarin deze gebeurtenis of handeling plaatsvindt , niet bij de termijn inbegrepen .
Wanneer een in dagen , weken , maanden of jaren omschreven termijn ingaat op het ogenblik waarop een gebeurtenis of handeling plaatsvindt , wordt de dag waarop deze gebeurtenis of handeling plaatsvindt , niet bij de termijn inbegrepen .
2 . Behoudens het bepaalde in de leden 1 en 4 :
a ) gaat een in uren omschreven termijn in bij de aanvang van het eerste uur ervan en loopt deze termijn af bij het einde van het laatste uur ervan ;
b ) gaat een in dagen omschreven termijn in bij de aanvang van het eerste uur van de eerste dag ervan en loopt deze termijn af bij het einde van het laatste uur van de laatste dag ervan ;
c ) gaat een in weken , maanden of jaren omschreven termijn in bij de aanvang van het eerste uur van de eerste dag van de termijn en loopt deze termijn af bij het einde van het laatste uur van de dag die - in de laatste week , de laatste maand of het laatste jaar - dezelfde naam of cijferaanduiding heeft als de dag waarop de termijn ingaat . Indien in de laatste maand van een termijn die is omschreven in maanden of jaren , de dag die bepalend is voor het einde van de termijn , ontbreekt , dan loopt deze termijn af bij het einde van het laatste uur van de laatste dag van deze maand ;
d ) wordt , indien een termijn gedeelten van een maand omvat , voor de berekening van deze gedeelten een maand geacht uit dertig dagen te bestaan .
3 . Feestdagen , zondagen en zaterdagen zijn bij de termijnen inbegrepen , behalve indien deze dagen daarvan uitdrukkelijk zijn uitgesloten of indien de termijnen in werkdagen zijn omschreven .
4 . Indien de laatste dag van een anders dan in uren omschreven termijn een feestdag , een zondag of een zaterdag is , dan loopt deze termijn af bij het einde van het laatste uur van de daaropvolgende werkdag .
Deze bepaling is niet van toepassing op termijnen die met terugwerkende kracht vanaf een bepaalde datum of gebeurtenis worden berekend .
5 . Elke termijn van twee of meer dagen bevat ten minste twee werkdagen .
HOOFDSTUK II
Data en aanvangs - en vervaltijden
```

### regulation-1182-71-time-limits p-4a93f4114df5903ae9830256 (context by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Artikel 4
1 . Behoudens het bepaalde in dit artikel , is artikel 3 , met uitzondering van de leden 4 en 5 daarvan , van toepassing op de termijnen van in werking treden , van kracht worden , van toepassing worden , buiten werking treden , niet meer van kracht zijn of niet meer van toepassing zijn van rechtshandelingen van de Raad of de Commissie , of van bepalingen van die rechtshandelingen .
2 . Wanneer is bepaald dat rechtshandelingen van de Raad of de Commissie , dan wel bepalingen van zodanige rechtshandelingen , op een bepaalde datum in werking treden , van kracht worden of van toepassing worden , dan geschiedt dit bij de aanvang van het eerste uur van de dag waarop die datum valt .
Deze bepaling is eveneens van toepassing wanneer voornoemde rechtshandelingen of bepalingen op een gegeven aantal dagen vanaf het ogenblik waarop een gebeurtenis of een handeling plaatsvindt , in werking dienen te treden , van kracht dienen te worden of van toepassing dienen te worden .
3 . Wanneer is bepaald dat rechtshandelingen van de Raad of de Commissie , dan wel bepalingen van zodanige rechtshandelingen , op een bepaalde datum buiten werking treden , niet meer van kracht zijn of niet meer van toepassing zijn , dan geschiedt dit bij het einde van het laatste uur van de dag waarop die datum valt .
Deze bepaling is eveneens van toepassing , wanneer voornoemde rechtshandelingen of bepalingen op een gegeven aantal dagen vanaf het ogenblik waarop een gebeurtenis of een handeling plaatsvindt , buiten werking dienen te treden , niet meer van kracht dienen te zijn of niet meer van toepassing dienen te zijn .
```

### regulation-1182-71-time-limits p-eef5fcad10fb922e2a3434fd (context by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Artikel 1
Behoudens andersluidende bepalingen , is deze verordening van toepassing op door de Raad en de Commissie krachtens het Verdrag tot oprichting van de Europese Economische Gemeenschap of het Verdrag tot oprichting van de Europese Gemeenschap voor Atoomenergie vastgestelde of vast te stellen rechtshandelingen .
HOOFDSTUK I
Termijnen
```

### procurement-execution-rules-2013 p-9728f7c33e98572df6beb095 (context by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Art. 3.Elk bedrag, waarde of kost vermeld in dit besluit is een bedrag, waarde of kost zonder belasting over de toegevoegde waarde [1 , tenzij anders vermeld]1 .
----------
(1)<KB 2014-02-07/10, art. 66, 002; Inwerkingtreding : 03-03-2014>
Vaststelling van de termijnen
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (cited by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (context by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### public-procurement-award-royal-decree-2017-04-18 p-9ebc52a36c1a8b08d9ddf42f (context by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca, lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f)

```text
Art. 130. De aanbestedende overheid die gebruikt maakt van de overgangsmaatregelen vervat in de artikelen 128 of 129 maakt hier melding van in de opdrachtdocumenten. Zij geeft aan welke vereisten gelden, desgevallend, op het vlak van de ondertekening van het UEA, de aanvraag tot deelneming of de offertes.
Inwerkingtredingsbepalingen
```

### public-procurement-award-royal-decree-2017-04-18 p-75ea3212956a9ed9aa0a7e9b (cited by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca, lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f)

```text
Art. 131. Voor de overheidsopdrachten die onder het toepassingsveld van titel 2 van de wet vallen, treden de artikelen van de wet die nog niet in werking zijn getreden, met uitzondering van de in artikel 132 van dit besluit vermelde bepalingen, in werking op 30 juni 2017, voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd5f373e33eabc4f9caef8d0 (context by lk-0b410ead-f5eb-43e2-b75e-7a0a378fbfca, lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f, lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 132.Voor de overheidsopdrachten die onder het toepassingsveld van titel 2 van de wet vallen, [1 treedt artikel 14, § 1, eerste lid, van de wet]1 in werking op een van de volgende data voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf de desbetreffende datum wordt uitgenodigd tot het indienen van een offerte :
1° 30 juni 2017, wanneer deze bepalingen worden toegepast door aankoopcentrales;
2° 30 juni 2017 voor de opdrachten waarbij gebruik wordt gemaakt van dynamische aankoopsystemen, elektronische veilingen of elektronische catalogi;
3° 18 oktober 2018 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking;
4° 1 januari 2020 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking.
[1 Voor de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen, treedt artikel 73, § 2, van de wet in werking op 18 april 2018 voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 44, 003; Inwerkingtreding : 18-04-2018>
```

### public-procurement-act-2016 p-f7d24fd69c20041bfe9d5698 (context by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f)

```text
Art. 77. § 1. Ingeval de aanbestedende overheid de overlegging eist van een door een onafhankelijke instantie opgestelde verklaring dat de ondernemer voldoet aan bepaalde kwaliteitsnormen, met inbegrip van normen inzake toegankelijkheid voor gehandicapten, verwijst zij naar regelingen voor kwaliteitsbewaking op basis van de desbetreffende Europese normenreeks die door geaccrediteerde instanties overeenkomstig de Europese normenreeks zijn gecertificeerd. Zij erkent gelijkwaardige certificaten van in andere lidstaten gevestigde instellingen. Zij aanvaardt eveneens andere bewijzen inzake gelijkwaardige kwaliteitsgaranties wanneer de betrokken ondernemer die certificaten niet binnen de gestelde termijnen kan verkrijgen om redenen die niet aan hem toe te schrijven zijn, mits de ondernemer het bewijs levert dat de voorgestelde maatregelen op het gebied van de kwaliteitsbewaking aan de kwaliteitsnormen voldoen.
§ 2. Wanneer de aanbestedende overheid de overlegging eist van een door een onafhankelijke instantie opgestelde verklaring dat de ondernemer voldoet aan bepaalde systemen of normen inzake milieubeheer, verwijst zij naar het communautair milieubeheer- en milieuauditsysteem (EMAS) van de Europese Unie of enig ander milieubeheersysteem als erkend overeenkomstig artikel 45 van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie, of andere normen inzake milieubeheer op basis van de toepasselijke Europese of internationale normen die door geaccrediteerde instanties zijn gecertificeerd. Zij erkent gelijkwaardige certificaten van in andere lidstaten gevestigde instellingen.
Indien een ondernemer, om redenen die hem niet aangerekend kunnen worden, aantoonbaar geen toegang had tot de certificaten of niet de mogelijkheid had deze binnen de gestelde termijnen te verwerven, aanvaardt de aanbestedende overheid andere passende bewijzen van gelijkwaardige maatregelen inzake milieubeheer, mits de ondernemer aantoont dat deze maatregelen gelijkwaardig zijn aan die welke krachtens het toepasselijke milieubeheersysteem of de norm vereist zijn.
Beroep op de draagkracht van andere entiteiten
```

### public-procurement-act-2016 p-fdbf943c15acaf6f12a06d14 (cited by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f)

```text
Art. 78. Een ondernemer kan, in voorkomend geval en voor een bepaalde opdracht, zich beroepen op de economische en financiële draagkracht en de technische en beroepsbekwaamheid van andere entiteiten zoals bedoeld in artikel 71, eerste lid, 2° en 3°.
Indien een ondernemer een beroep doet op de draagkracht van andere entiteiten voor het vervullen van de economische en financiële criteria, kan de aanbestedende overheid eisen dat de ondernemer en die entiteiten hoofdelijk aansprakelijk zijn voor de uitvoering van de opdracht, voor zover deze mogelijkheid om hoofdelijke aansprakelijkheid te eisen niet werd uitgesloten in de opdrachtdocumenten. Om uitwerking te hebben dient de hoofdelijke aansprakelijkheid evenwel schriftelijk aanvaard te worden door de entiteit op wiens draagkracht beroep wordt gedaan. Indien de voormelde schriftelijke aanvaarding niet wordt gegeven, kan de kandidaat of inschrijver zich niet op de draagkracht van die entiteit beroepen. Het onderhavig lid doet geen afbreuk aan krachtens andere wetten ingestelde hoofdelijke aansprakelijkheidsregelingen, met name op het vlak van sociale, fiscale of loonschulden.
In het geval van overheidsopdrachten voor werken, diensten en plaatsings- of installatiewerkzaamheden in het kader van een opdracht voor leveringen kan de aanbestedende overheid eisen dat bepaalde kritieke taken rechtstreeks door de inschrijver zelf worden verricht, of wanneer de offerte door een combinatie van ondernemers als bedoeld in artikel 8, § 2, is ingediend, door een deelnemer aan die combinatie.
De Koning kan de nadere materiële en procedurele regels bepalen.
Beperking van het aantal kandidaten
```

### public-procurement-act-2016 p-ff9db88ad678df660ad612b3 (context by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f)

```text
Art. 79. § 1. Bij niet-openbare procedures, mededingingsprocedures met onderhandeling, concurrentie-gerichte dialogen en innovatie-partnerschappen kan de aanbestedende overheid het aantal aan de selectiecriteria beantwoordende kandidaten die zij tot indiening van een offerte of tot een dialoog zal uitnodigen, beperken op voorwaarde dat het overeenkomstig paragraaf 2 bepaalde minimumaantal gekwalificeerde kandidaten voorhanden is.
§ 2. De aanbestedende overheid vermeldt in de aankondiging van een opdracht de objectieve en niet-discriminerende criteria of regels die zij voornemens is te hanteren, alsmede het minimum- en in voorkomend geval het maximumaantal kandidaten dat zij voornemens is uit te nodigen.
Bij niet-openbare procedures bedraagt het minimumaantal kandidaten vijf. Bij mededingingsprocedures met onderhandeling, concurrentiegerichte dialogen en innovatiepartnerschappen bedraagt het minimumaantal kandidaten drie. Het aantal uitgenodigde kandidaten moet in elk geval volstaan om daadwerkelijke mededinging te waarborgen.
De aanbestedende overheid nodigt een aantal kandidaten uit dat ten minste gelijk is aan het vereiste minimumaantal. Wanneer het aantal kandidaten dat aan de selectiecriteria en de minimumvoorschriften inzake bekwaamheid voldoet, echter lager is dan het door de aanbestedende overheid vastgestelde minimumaantal, kan deze aanbestedende overheid de procedure voortzetten door de kandidaten met de vereiste bekwaamheden uit te nodigen. De aanbestedende overheid kan tot dezelfde procedure geen ondernemers toelaten die niet om deelneming hebben verzocht, of kandidaten die niet over de vereiste bekwaamheden beschikken.
§ 3. Voor de opdrachten lager dan de drempels voor de Europese bekendmaking, is de in de tweede paragraaf, eerste lid, bedoelde verplichting om het minimum- en in voorkomend geval het maximumaantal kandidaten te vermelden, niet van toepassing.
Beperking van het aantal offertes en oplossingen
```

### public-procurement-award-royal-decree-2017-04-18 p-dd1abbbe8eba569f4e9c555b (context by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f)

```text
Art. 72. § 1. De aanbestedende overheid kan eisen dat de certificaten, verklaringen en andere bewijsmiddelen bedoeld in paragraaf 2 en in de artikelen 67, 68 en 70 worden voorgelegd om aan te tonen dat gronden voor uitsluiting als bedoeld in de artikelen 67 tot 69 van de wet ontbreken en dat de selectiecriteria overeenkomstig artikel 71 van de wet zijn vervuld.
De aanbestedende overheid eist geen andere bewijsmiddelen dan die bedoeld in dit artikel en in artikel 77 van de wet. In verband met artikel 78 van de wet kunnen ondernemers gebruik maken van alle passende middelen om ten aanzien van de aanbestedende overheid te bewijzen dat zij de nodige middelen tot hun beschikking zullen hebben.
§ 2. Onverminderd artikel 67, § 1, vierde lid, van de wet, wordt als voldoende bewijs dat de ondernemer niet verkeert in een van de in de artikelen 67, 68 en 69, eerste lid, 2°, van de wet bedoelde situaties door de aanbestedende overheid aanvaard :
1° voor de in artikel 67 van de wet bedoelde verplichte uitsluitingsgronden, een uittreksel uit het desbetreffende register, zoals een uittreksel uit het strafregister of, bij gebreke daarvan, een gelijkwaardig document dat is afgegeven door een bevoegde rechterlijke of administratieve instantie van het land van oorsprong of het land waar de ondernemer is gevestigd, waaruit blijkt dat aan de betrokken eisen is voldaan;
2° voor de artikelen 68 en 69, eerste lid, 2°, van de wet, een door de bevoegde instantie van het betrokken land afgegeven certificaat.
Wanneer dergelijke documenten of certificaten niet door het betrokken land worden uitgegeven, of indien deze documenten niet alle in de artikelen 67 en 68 van de wet en de in artikel 69, eerste lid, 2°, van de wet, bedoelde gevallen dekken, kunnen zij worden vervangen door een verklaring onder ede of, in landen waar niet voorzien is in verklaringen onder ede, door een plechtige verklaring die door betrokkene wordt afgelegd ten overstaan van een bevoegde rechterlijke of administratieve instantie, een notaris of een bevoegde beroepsorganisatie van het land van herkomst of van het land waar de ondernemer gevestigd is.
De ondernemer kan desgevallend aan de bevoegde overheden van de Lidstaat waarin hij gevestigd is een officiële verklaring vragen die bevestigt dat de in deze paragraaf bedoelde documenten of certificaten niet zijn afgegeven of dat zij niet alle gevallen bedoeld in de artikelen 67 en 68 van de wet en in artikel 69, eerste lid, 2°, van de wet dekken. Die officiële verklaringen worden beschikbaar gesteld via de onlinedatabank van certificaten, e-Certis, vermeld in artikel 76 van de wet.
```

### public-procurement-award-royal-decree-2017-04-18 p-1e2472f6449727724a0f92d9 (cited by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f)

```text
Art. 73. § 1. Overeenkomstig artikel 78 van de wet, kan een ondernemer zich eventueel en voor een welbepaalde opdracht beroepen op de draagkracht van andere entiteiten, ongeacht de juridische aard van zijn band met die entiteiten, met betrekking tot de in artikel 67 bedoelde criteria inzake economische en financiële draagkracht en de in artikelen 68 en 70 bedoelde criteria inzake technische bekwaamheid en beroepsbekwaamheid. Wat betreft de in artikel 68, § 4, 6°, bedoelde criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, mogen de ondernemers zich evenwel slechts beroepen op de draagkracht van andere entiteiten wanneer laatstgenoemde de werken of diensten waarvoor die draagkracht vereist is, zal uitvoeren. Wanneer een ondernemer zich op de draagkracht van andere entiteiten wil beroepen, toont hij ten behoeve van de aanbestedende overheid aan dat hij zal kunnen beschikken over de nodige middelen, met name door overlegging van een verbintenis daartoe van deze andere entiteiten.
De aanbestedende overheid gaat overeenkomstig de artikelen 73 tot 76 van de wet na of de entiteiten op wier draagkracht een ondernemer zich wil beroepen, aan de selectiecriteria voldoen en of voor hen uitsluitingsgronden bestaan, onverminderd de mogelijkheid tot corrigerende maatregelen overeenkomstig artikel 70 van de wet. De aanbestedende overheid eist dat de ondernemer een entiteit waartegen gronden tot uitsluiting bestaan als bedoeld in de artikelen 67 en 68 van de wet of die niet voldoet aan een toe te passen selectiecriterium, vervangt. De aanbestedende overheid kan bovendien eisen dat de ondernemer een entiteit waarbij er niet-verplichte uitsluitingsgronden als bedoeld in artikel 69 van de wet aanwezig zijn, vervangt. Het niet ingaan op een verzoek tot vervanging geeft aanleiding tot een beslissing tot niet-selectie.
Onder dezelfde voorwaarden kan een combinatie van ondernemers zich beroepen op de draagkracht van de deelnemers aan de combinatie of van andere entiteiten.
§ 2. Wanneer de kandidaat of de inschrijver beroep doet op de draagkracht van andere entiteiten als bedoeld in paragraaf 1, antwoordt de kandidaat of inschrijver op de vraag bedoeld in deel II, C, van het in artikel 38 bedoeld UEA. Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt. Dit laatste gebeurt :
1° in zijn offerte ingeval de procedure slechts één fase met de indiening van offertes omvat;
2° zowel in zijn aanvraag tot deelneming als in zijn offerte ingeval de procedure een eerste fase met de indiening van aanvragen tot deelneming omvat.
De in het eerste lid bedoelde vermeldingen laten de aansprakelijkheid van de inschrijver onverlet.
In de situatie van het eerste lid, 2°, verifieert de aanbestedende overheid in de latere fases van de procedure of de inschrijver de in de inleidende zin van dat lid bedoelde vermeldingen in zijn offerte heeft opgenomen en of deze overeenstemmen met de vermeldingen in zijn aanvraag tot deelneming, die in de eerste fase tot zijn selectie hebben geleid.
De eerste zin van het eerste lid is slechts van toepassing wanneer een UEA moet worden ingevuld.
```

### public-procurement-award-royal-decree-2017-04-18 p-1ba4b37dde6bdfced1c23de8 (context by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f)

```text
Art. 74. Ten aanzien van onderaannemers op wier draagkracht de ondernemer geen beroep doet, kan de aanbestedende overheid de inschrijver in de opdrachtdocumenten verzoeken om in zijn offerte te vermelden welk gedeelte van de opdracht hij eventueel voornemens is in onderaanneming te geven en welke onderaannemers hij voorstelt.
De in het eerste lid bedoelde vermelding laat de aansprakelijkheid van de inschrijver onverlet.
HOOFDSTUK 13. - Modaliteiten voor het onderzoek van de offertes en regelmatigheid van de offertes
```

### public-procurement-act-2016 p-83af246847663cbd56876e01 (context by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f, lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 91. De Federale Staat, de gemeenschappen en de gewesten, alsook de door hen bepaalde aanbestedende overheden, kunnen de deelname aan hun respectieve plaatsingsprocedures voor overheidsopdrachten voor diensten die uitsluitend betrekking hebben op diensten op het gebied van gezondheid, sociale en culturele diensten als bedoeld in artikel 88 en die vallen onder de CPV-codes 75121000-0, 75122000-7, 75123000-4, 79622000-0, 79624000-4, 79625000-1, 80110000-8, 80300000-7, 80420000-4, 80430000-7, 80511000-9, 80520000-5, 80590000-6, van 85000000-9 tot en met 85323000-9, 92500000-6, 92600000-7, 98133000-4, 98133110-8, aan bepaalde organisaties voorbehouden.
Een organisatie als bedoeld in het eerste lid moet aan alle hierna volgende voorwaarden voldoen :
1° haar doel is het vervullen van een opdracht van algemeen belang die verband houdt met de in het eerste lid bedoelde diensten;
2° winsten worden opnieuw geïnvesteerd met het oogmerk het doel van de organisatie te behartigen. Wanneer winsten worden uitgekeerd of herverdeeld, dan moet dit op grond van participatieve overwegingen geschieden;
3° de beheers- of eigendomsstructuren van de organisatie die de opdracht uitvoert, zijn gebaseerd op werknemersaandeelhouderschap of beginselen van participatie, of vergen de actieve participatie van werknemers, gebruikers of belanghebbenden, en
4° door de betrokken aanbestedende overheid is uit hoofde van dit artikel in de laatste drie jaar aan de organisatie geen opdracht voor de diensten in kwestie gegund.
De opdracht heeft een maximale looptijd van drie jaar.
In de aankondiging van een opdracht of de vooraankondiging wordt naar dit artikel verwezen.
HOOFDSTUK 7. - Overheidsopdrachten van beperkte waarde
Bepalingen die van toepassing zijn op overheidsopdrachten van beperkte waarde - Aanvaarde factuur
```

### public-procurement-act-2016 p-a87745043ee071a5a07da9ba (cited by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f, lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :
1° de bepalingen van titel 1, met uitzondering van de artikelen 12 [2 tot 12/8]2 en 14;
2° de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2;
[1 3° artikel 165, § 2.]1
Deze opdrachten kunnen tot stand komen via een aanvaarde factuur.
----------
(1)<W 2023-02-08/01, art. 6, 004; Inwerkingtreding : 01-01-2025>
(2)<W 2023-12-22/14, art. 7, 005; Inwerkingtreding : 01-01-2024>
TITEL 3. - Overheidsopdrachten in de speciale sectoren
HOOFDSTUK I. - Toepassingsgebied
Afdeling 1. - Toepassingsgebied ratione personae
Toepassingsgebied - Algemeen
```

### public-procurement-act-2016 p-199e7ee7728e013c1e9386d0 (context by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f, lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5, lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 93. De aanbestedende entiteiten bedoeld in artikel 2, 4°, zijn onderworpen aan de toepassing van deze titel, indien ze één van de in de artikelen 96 tot 102 bedoelde activiteiten uitoefenen.
Een niet-limitatieve lijst van de overheidsbedrijven wordt opgesteld door de Koning.
Toepassingsgebied in functie van de geraamde waarde van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f, lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f, lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 4. § 1. Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen.
§ 2. De volgende artikelen zijn van toepassing op de overheidsopdrachten voor sociale en andere specifieke diensten opgesomd in bijlage III van de wet :
1° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129 wanneer de aanbestedende overheid beslist de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 1°, van de wet;
2° alleen de artikelen 6 tot 8, 10, 11, 18, § 2, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de onderhandelingsprocedure zonder voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 2°, van de wet;
3° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de procedure sui generis met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 4°, van de wet;
4° alle artikelen die van toepassing zijn op de gekozen plaatsingsprocedure of aankooptechniek wanneer de aanbestedende overheid beslist artikel 89, § 1, eerste lid, 3°, van de wet toe te passen.
De aanbestedende overheid kan andere bepalingen van dit besluit toepasselijk maken op de overheidsopdrachten inzake sociale en andere specifieke diensten. Daartoe vermeldt zij de bedoelde andere bepalingen in de opdrachtdocumenten.
§ 3. Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde.
§ 4. Alleen artikel 125, en de artikelen die door deze bepaling van toepassing worden verklaard, zijn van toepassing op de in artikel 28, § 1, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-788f0a52-ed32-4c10-aaeb-e95110ebb23f, lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### public-procurement-act-2016 p-a762b02fe448a8aec9b90974 (context by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75)

```text
Art. 41. § 1. Overheidsopdrachten mogen enkel worden geplaatst bij vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking in de volgende gevallen :
1° voor de leveringen en diensten waarvan het geraamde bedrag lager ligt dan de betreffende drempel voor de Europese bekendmaking;
2° voor de werken waarvan het geraamde bedrag lager ligt dan 750.000 euro.
§ 2. In een vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking kan elke belangstellende ondernemer naar aanleiding van een aankondiging van een opdracht een offerte indienen.
De termijn voor ontvangst van de offertes bedraagt ten minste tweeëntwintig dagen vanaf de verzenddatum van de aankondiging van een opdracht. Artikel 37, §§ 3 tot 5, is van toepassing.
De offerte moet vergezeld gaan van de door de aanbestedende overheid gevraagde informatie voor de selectie.
§ 3. Met het oog op de verbetering van hun inhoud kan de aanbestedende overheid met de inschrijvers over de initiële offertes en over alle volgende offertes die door hen werden ingediend onderhandelen, met uitzondering van de definitieve offertes.
Over de minimumeisen en de gunningscriteria wordt niet onderhandeld.
§ 4. Tijdens de onderhandelingen verzekert de aanbestedende overheid de gelijke behandeling van alle inschrijvers. Daartoe verstrekt zij geen discriminerende informatie die bepaalde inschrijvers kan bevoordelen ten opzichte van andere. Zij stelt alle inschrijvers wier offerte niet is afgewezen overeenkomstig paragraaf 5 schriftelijk in kennis van eventuele andere wijzigingen in de technische specificaties of andere opdrachtdocumenten dan die waarbij de minimumeisen worden vastgesteld. Na deze wijzigingen biedt de aanbestedende overheid de inschrijvers voldoende tijd om hun offertes, indien nodig, aan te passen en opnieuw in te dienen.
Overeenkomstig artikel 13 maakt de aanbestedende overheid de vertrouwelijke inlichtingen die een aan de onderhandelingen deelnemende kandidaat of inschrijver heeft verstrekt, niet zonder diens schriftelijke toestemming aan de andere deelnemers bekend. Deze toestemming mag geen algemene strekking hebben, maar moet verwijzen naar de beoogde bekendmaking van specifieke inlichtingen.
§ 5. De vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking kan in opeenvolgende fasen verlopen, zodat het aantal offertes waarover moet worden onderhandeld wordt beperkt door toepassing van de gunningscriteria uit de aankondiging van een opdracht of een ander opdrachtdocument. De aanbestedende overheid geeft in de aankondiging van een opdracht of een ander opdrachtdocument aan of zij van deze mogelijkheid gebruik zal maken.
§ 6. Indien de aanbestedende overheid voornemens is de onderhandelingen af te sluiten, stelt zij de resterende inschrijvers daarvan in kennis en stelt zij een gemeenschappelijke termijn vast voor de indiening van nieuwe of aangepaste offertes. De aanbestedende overheid controleert of de definitieve offertes voldoen aan de minimumeisen en overeenstemmen met artikel 66, § 1, beoordeelt de definitieve offertes aan de hand van de gunningscriteria en gunt de opdracht krachtens de artikelen 79 tot 84.
Indien de aanbestedende overheid beslist om niet te onderhandelen, geldt de initiële offerte als definitieve offerte.
§ 7. De Koning kan de nadere bijkomende procedurele regels bepalen die van toepassing zijn op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking.
Gebruik van de onderhandelingsprocedure zonder voorafgaande bekendmaking
```

### public-procurement-act-2016 p-b158e8fb7463e41042c84300 (cited by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75; excerpt; retrieve the complete passage with source.passages)

```text
Art. 42. § 1. Overheidsopdrachten mogen enkel worden geplaatst bij onderhandelingsprocedure zonder voorafgaande bekendmaking doch, indien mogelijk, na raadpleging van meerdere ondernemers in de volgende gevallen :
1° in geval van een overheidsopdracht voor werken, leveringen of diensten wanneer :
a) de goed te keuren uitgave zonder belasting over de toegevoegde waarde, is lager dan de bedragen bepaald door de Koning;
b) voor zover dit strikt noodzakelijk is, de termijnen voor de openbare of niet-openbare procedure of de mededingingsprocedure met onderhandeling wegens dwingende spoed voortvloeiend uit onvoorzienbare gebeurtenissen voor de aanbestedende overheid, niet in acht kunnen worden genomen. De ter rechtvaardiging van de dwingende spoed ingeroepen omstandigheden mogen in geen geval aan de aanbestedende overheid te wijten zijn;
c) geen of geen geschikte aanvraag tot deelneming of offerte werd ingediend ingevolge een openbare of niet-openbare procedure, mits de oorspronkelijke voorwaarden van de opdracht niet wezenlijk worden gewijzigd, en, voor opdrachten die gelijk zijn aan of hoger zijn dan de drempels voor de Europese bekendmaking, aan de Europese Commissie op haar verzoek een verslag wordt overgelegd;
Een aanvraag tot deelneming wordt niet geschikt geacht wanneer de betrokken ondernemer overeenkomstig de artikelen 67 tot 70 moet of kan worden uitgesloten, of niet aan de overeenkomstig artikel 71 door de aanbestedende overheid bepaalde selectiecriteria voldoet. Een offerte wordt ongeschikt bevonden als zij niet relevant is voor de opdracht, omdat zij, zonder wezenlijke wijzigingen, kennelijk niet voorziet in de in de opdrachtdocumenten omschreven behoeften en eisen van de aanbestedende overheid.
d) de werken, leveringen of diensten alleen door een bepaalde ondernemer kunnen worden verricht, om een van de volgende redenen :
i) de opdracht heeft als doel het vervaardigen of verwerve
[... 4158 characters after]
```

### public-procurement-act-2016 p-c7bd38f441d73d5ca1e2c447 (context by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75)

```text
Over de gunningscriteria wordt niet onderhandeld. Voor de opdrachten waarvan het geraamde bedrag gelijk is aan of hoger ligt dan de drempels voor de Europese bekendmaking, mag evenmin onderhandeld worden over de minimumeisen.
Voor de opdrachten waarvan het geraamde bedrag deze drempels niet bereikt, kan onderhandeld worden over de minimumeisen, voor zover dit niet uitgesloten werd in de opdrachtdocumenten.
§ 3. Behoudens andersluidende bepaling in de opdrachtdocumenten zijn de onderstaande bepalingen niet van toepassing op de onderhandelingsprocedure zonder voorafgaande bekendmaking, voor de opdrachten waarvan het geraamde bedrag lager ligt dan de betreffende drempel voor de Europese bekendmaking :
1° artikel 69 met betrekking tot de facultatieve uitsluitingsgronden;
2° artikel 71 betreffende de selectiecriteria.
Bovendien is, behoudens andersluidende bepaling in de opdrachtdocumenten, het artikel 81 betreffende de gunningscriteria niet van toepassing wanneer gebruik wordt gemaakt van de onderhandelingsprocedure zonder voorafgaande bekendmaking in de onderstaande gevallen :
1° de diverse gevallen waarin slechts één ondernemer kan worden geraadpleegd zoals bedoeld in de paragraaf 1, 1°, d), 2°, of 4°, b), ongeacht het geraamde bedrag;
2° in het geval van dwingende spoed zoals bedoeld in de paragraaf 1, 1°, b), voor de opdrachten waarvan het geraamde bedrag lager ligt dan de betreffende drempel voor de Europese bekendmaking;
3° wanneer het gaat om op een grondstoffenmarkt genoteerde en aangekochte leveringen als bedoeld in de paragraaf 1, 4°, c), voor de opdrachten waarvan het geraamde bedrag lager ligt dan de betreffende drempel voor de Europese bekendmaking;
4° wanneer het gaat om de aankoop van leveringen of diensten tegen bijzonder gunstige voorwaarden in de onder de in paragraaf 1, 3°, bedoelde gevallen, voor de opdrachten waarvan het geraamde bedrag lager ligt dan de drempels voor de Europese bekendmaking alsook, desgevallend, voor de gelegenheidsaankopen als bedoeld in de paragraaf 1, tweede lid.
§ 4. De Koning kan de nadere bijkomende procedurele regels inzake deze procedure bepalen.
HOOFDSTUK 3. - Technieken en instrumenten voor elektronische en samengestelde opdrachten
Raamovereenkomsten
```

### public-procurement-award-royal-decree-2017-04-18 p-d4098faa31547e11ba4b77cc (context by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75)

```text
Art. 89.Als de eventueel verlengde verbintenistermijn verstrijkt zonder dat de opdracht is gesloten en de aanbestedende overheid in dit stadium geen toepassing maakt van artikel 85 van de wet, gaat ze als volgt te werk.
Vooraleer de opdracht te gunnen, vraagt de aanbestedende overheid schriftelijk aan de inschrijver in kwestie of hij instemt met het behoud van zijn offerte. Als die inschrijver daarmee zonder voorbehoud instemt, gaat de aanbestedende overheid over tot de gunning en de sluiting van de opdracht.
Indien de inschrijver in kwestie slechts instemt met het behoud van zijn offerte mits hij een wijziging van zijn offerte krijgt, gebeuren de gunning en de sluiting van de opdracht met inbegrip van de gevraagde wijziging indien de inschrijver de wijziging verantwoordt op grond van omstandigheden die zich na [1 de limietdatum en het limietuur]1 voor de indiening van de offertes hebben voorgedaan en de aldus gewijzigde offerte de economisch meest voordelige blijft.
Als de inschrijver in kwestie niet instemt met het behoud van zijn offerte of de gevraagde wijziging niet gerechtvaardigd blijkt of de gewijzigde offerte niet de economisch meest voordelige blijft, richt de aanbestedende overheid zich :
1° hetzij achtereenvolgens, volgens de rangschikking, tot de andere regelmatige inschrijvers. In dit geval zijn eveneens het tweede en derde lid toepasselijk;
2° hetzij gelijktijdig tot al de andere regelmatige inschrijvers met de vraag hun offerte te herzien, op grond van de oorspronkelijke voorwaarden van de opdracht, om de opdracht vervolgens te gunnen en te sluiten op basis van de offerte die de economisch meest voordelige is geworden. De gevraagde wijzigingen moeten verantwoord worden op grond van omstandigheden die zich na [1 de limietdatum en het limietuur]1 voor de indiening van de offertes hebben voorgedaan, opdat ze in aanmerking zouden komen. De aanbestedende overheid houdt hierbij ook rekening met de bij toepassing van het derde lid gewijzigde offerte, voor zover de gegeven rechtvaardiging werd aanvaard.
In het geval waarbij de economisch meest voordelige offerte, overeenkomstig artikel 81, § 2, eerste lid, 1°, van de wet, uitsluitend op basis van de prijs wordt bepaald, kan de in het vierde lid, 2°, bedoelde herziening alleen betrekking hebben op de offerteprijs.
----------
(1)<KB 2018-04-15/01, art. 41, 003; Inwerkingtreding : 28-04-2018>
TITEL 3. - Gunning bij onderhandelingsprocedure zonder voorafgaande bekendmaking en bij mededingingsprocedure met onderhandeling
HOOFDSTUK 1. - Specifieke drempels
```

### public-procurement-award-royal-decree-2017-04-18 p-b568078a589d4cbd37dfe5b2 (cited by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75)

```text
Art. 90. De aanbestedende overheid kan gebruik maken van de onderhandelingsprocedure zonder voorafgaande bekendmaking wanneer de goed te keuren uitgave bedoeld in artikel 42, § 1, 1°, a), van de wet, lager ligt dan :
1° het in artikel 11, eerste lid, 2°, bedoelde bedrag;
2° het in artikel 11, eerste lid, 3°, bedoelde bedrag, voor de diensten inzake arbeidsbemiddeling en vervoersondersteunende diensten, alsook voor de in artikel 32, tweede zin, van de wet bedoelde opdrachten voor diensten inzake onderzoek en ontwikkeling, en dit enkel voor de andere dan federale aanbestedende overheden;
3° 100.000 euro voor elk perceel van een opdracht waarvan het geraamde bedrag van de opdracht de drempels van artikel 11 niet bereikt, op voorwaarde dat het samengevoegde bedrag van deze percelen niet meer dan twintig percent van het geraamde bedrag van de opdracht bedraagt.
Wat de in het eerste lid, 2°, bedoelde arbeidsbemiddeling betreft is het voormelde punt alleen van toepassing op de opdrachten met CPV-code 63000000-9 tot en met 63734000-3 (met uitzondering van 63711200-8, 63712700-0, 63712710-3, en 63727000-1 tot en met 63727200-3), alsook 98361000-1. Wat de in lid 1, 2°, bedoelde vervoersondersteunende activiteiten betreft is dit punt alleen van toepassing op de opdrachten met CPV-code 79600000-0 tot en met 79635000-4 (met uitzondering van 79611000-0, 79632000-3, 79633000-0), alsook op 98500000-8 tot en met 98514000-9.
```

### public-procurement-award-royal-decree-2017-04-18 p-e581edf3f8876e7779c81d5b (context by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75)

```text
Art. 91. De aanbestedende overheid kan gebruik maken van de mededingingsprocedure met onderhandeling wanneer het in artikel 38, § 1, f), van de wet, geraamde bedrag van de opdracht lager is dan :
1° 750.000 euro voor de opdrachten voor werken;
2° het in artikel 11, eerste lid, 2° dan wel 3°, bepaalde bedrag voor de opdrachten voor leveringen en diensten, afhankelijk van het feit of het al dan niet een federale aanbestedende overheid betreft.
HOOFDSTUK 2. - Verloop en sluiting van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-6ea71b761d51c1e370a3d0d0 (context by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75)

```text
Art. 10. De aanbestedende overheid moet in staat zijn het bewijs van de verzending van de aankondiging te kunnen leveren.
De door het Bureau voor Publicaties van de Europese Unie en door de Federale Overheidsdienst Beleid en Ondersteuning verstrekte bevestiging van de bekendmaking van de verzonden informatie, met vermelding van de datum van de bekendmaking, geldt als bewijs van de bekendmaking van de aankondiging.
Afdeling 2. - Europese drempels
```

### public-procurement-award-royal-decree-2017-04-18 p-120d471b3cebf79da3a0886b (cited by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75)

```text
Art. 11.De Europese drempelbedragen zijn :
1° [3 [4 [5 5.404.000 euro]5]4]3 voor de overheidsopdrachten voor werken;
2° [3 [4 [5 140.000 euro]5]4]3 voor overheidsopdrachten voor leveringen en voor diensten geplaatst door de federale aanbestedende overheden bedoeld in bijlage 2, deel A, en voor door deze laatste georganiseerde prijsvragen; wat betreft overheidsopdrachten voor leveringen geplaatst door federale aanbestedende overheden die op het gebied van defensie werkzaam zijn, geldt deze drempel alleen voor opdrachten betreffende producten die onder bijlage 2, deel B vallen;
3° [3 [4 [5 216.000 euro]5]4]3 voor overheidsopdrachten voor leveringen en voor diensten geplaatst door aanbestedende overheden die niet onder 2° vallen en voor door deze overheden georganiseerde prijsvragen; deze drempel is ook van toepassing op overheidsopdrachten voor leveringen die betrekking hebben op producten welke niet onder bijlage 2, deel B vallen en geplaatst zijn door federale aanbestedende overheden die op het gebied van defensie werkzaam zijn;
4° 750.000 euro voor de overheidsopdrachten voor diensten die betrekking hebben op sociale en andere specifieke diensten zoals bedoeld in hoofdstuk 6 van de wet.
De in het eerste lid, 1°, 2° en 3°, bedoelde bedragen worden door de bevoegde minister aangepast op basis van de herzieningen bedoeld in artikel 19, tweede lid, van de wet.
NOTA: Voor een opdracht of een concessie waarvan de geraamde waarde gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking, moet rekening worden gehouden, wat de datum van bekendmaking betreft, met de datum van bekendmaking in het Bulletin der Aanbestedingen.
----------
(1)<MB 2017-12-21/02, art. 2, 002; Inwerkingtreding : 01-01-2018>
(2)<MB 2019-12-20/03, art. 2, 004; Inwerkingtreding : 01-01-2020>
(3)<MB 2021-12-08/04, art. 2, 005; Inwerkingtreding : 01-01-2022>
(4)<MB 2023-12-13/02, art. 2, 007; Inwerkingtreding : 01-01-2024>
(5)<MB 2026-01-05/02, art. 1, 008; Inwerkingtreding : 01-01-2026>
```

### public-procurement-award-royal-decree-2017-04-18 p-e5ff6f4b4a29974ea3f5b215 (context by lk-e1d28ea6-6901-4394-be84-b8454e5e3e75)

```text
Art. 12. Niettegenstaande artikel 7, § 1, mag de aanbestedende overheid wanneer werken, homogene leveringen of diensten de drempels vermeld in artikel 11 bereiken en in percelen worden verdeeld, van de toepassing van de Europese bekendmaking afwijken voor percelen waarvan het individuele geraamde bedrag, kleiner is dan 1.000.000 euro voor werken, respectievelijk 80.000 euro voor leveringen en diensten, voor zover hun samengevoegde geraamde waarde twintig procent van de geraamde waarde van het geheel van de percelen niet overschrijdt. De bepalingen van de Belgische bekendmaking zijn in dat geval van toepassing op de percelen in kwestie.
Afdeling 3. - Europese bekendmaking
```

### public-procurement-act-2016 p-5c8e3f1d0ebf2e9b6c4a6952 (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 149. De aanbestedende entiteit kan objectieve regels en criteria opstellen voor de uitsluiting en selectie van inschrijvers of kandidaten; deze regels en criteria worden ter beschikking gesteld van belangstellende ondernemers.
Wanneer de aanbestedende entiteit een passend evenwicht tot stand moet brengen tussen de bijzondere kenmerken van de plaatsingsprocedure en de daarvoor noodzakelijke middelen, kunnen zij in niet-openbare procedures, onderhandelingsprocedures, concurrentiegerichte dialogen, of innovatiepartnerschappen objectieve regels en criteria vaststellen om in deze behoefte te voorzien en kunnen zij het aantal kandidaten beperken dat tot de inschrijving of tot onderhandelingen zal worden uitgenodigd. Bij de vaststelling van het aantal gegadigden wordt echter rekening gehouden met de noodzaak voldoende mededinging te waarborgen.
Beroep op de draagkracht van andere entiteiten
```

### public-procurement-act-2016 p-085f416429408b468a5cda2c (cited by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 150. § 1. Wanneer de objectieve criteria en regels voor uitsluiting en selectie van ondernemers die aanvragen om gekwalificeerd te worden, voorschriften betreffende de economische en financiële draagkracht van de ondernemer of zijn technische en beroepsbekwaamheid inhouden, kan deze zich in voorkomend geval beroepen op de draagkracht van andere entiteiten, ongeacht de juridische aard van zijn banden met die entiteiten.
Wanneer dit nodig is kan een onderneming zich eveneens beroepen op de draagkracht van andere entiteiten voor een bijzondere opdracht, wanneer de objectieve criteria en regels voor uitsluiting en selectie van kandidaten en inschrijvers voorschriften betreffende de economische en financiële draagkracht van de ondernemer of zijn technische en beroepsbekwaamheid inhouden.
Indien een ondernemer een beroep doet op de draagkracht van andere entiteiten voor het vervullen van de economische en financiële criteria, kan de aanbestedende entiteit, voor zover deze mogelijkheid niet uitgesloten werd door de opdrachtdocumenten, eisen dat de ondernemer en die entiteiten hoofdelijk aansprakelijk zijn voor de uitvoering van de opdracht. Deze hoofdelijke aansprakelijkheid dient evenwel schriftelijk aanvaard te worden door de entiteit op wiens draagkracht beroep wordt gedaan, om uitwerking te hebben. Indien de voormelde schriftelijke aanvaarding niet wordt gegeven, kan de kandidaat of inschrijver zich niet op een dergelijke draagkracht beroepen. Het onderhavig lid doet geen afbreuk aan krachtens andere wetten ingestelde hoofdelijke aansprakelijkheidsregelingen, met name op het vlak van sociale, fiscale of loonschulden.
§ 2. In het geval van overheidsopdrachten voor werken, diensten en plaatsings- of installatiewerkzaamheden in het kader van een opdracht voor diensten kan de aanbestedende entiteit eisen dat bepaalde kritieke taken rechtstreeks door de inschrijver zelf worden verricht, of wanneer de offerte door een combinatie van ondernemers als bedoeld in artikel 8, § 2, is ingediend, door een deelnemer aan die combinatie.
§ 3. De Koning kan de nadere materiële en procedurele regels bepalen omtrent het beroep op de draagkracht van andere entiteiten.
Gebruik van uitsluitingsgronden en selectiecriteria als bedoeld in titel 2
```

### public-procurement-act-2016 p-ac4296f2065c28338a35f51c (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 151. § 1. De objectieve regels en criteria voor uitsluiting en selectie van ondernemers die aanvragen om de kwalificatie te bekomen in het kader van een kwalificatiesysteem, en de objectieve regels en criteria voor uitsluiting en selectie van kandidaten en inschrijvers in openbare of niet-openbare procedures, onderhandelingsprocedures, concurrentiegerichte dialogen of innovatiepartnerschappen, kunnen de in artikelen 67 tot 69 bedoelde uitsluitingsgronden inhouden volgens de krachtens deze bepalingen opgelegde voorwaarden.
Wanneer de aanbestedende entiteit een aanbestedende overheid is, omvatten deze regels en criteria de in artikelen 67 tot 69 bedoelde uitsluitingsgronden volgens de in dat artikel bedoelde voorwaarden.
In voorkomend geval moet ook rekening worden gehouden met de in artikel 70 bedoelde corrigerende maatregelen.
§ 2. De in paragraaf 1 bedoelde regels en criteria kunnen de in artikel 71 bedoelde selectiecriteria inhouden volgens de krachtens deze bepaling bepaalde voorwaarden.
§ 3. Voor de toepassing van de paragrafen 1 en 2 zijn de krachtens de artikelen 73 tot 76 bepaalde regels van toepassing.
De kandidaten of inschrijvers moeten, op het ogenblik van de indiening van de aanvragen tot deelneming of de offerte, dan wel op het ogenblik van de aanvraag tot kwalificatie en voor de opdrachten gelijk aan of hoger dan de drempel voor de Europese bekendmaking, het in artikel 73 bedoelde Uniform Europees Aanbestedingsdocument voorleggen, tenzij wanneer gebruik wordt gemaakt van de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging in de in artikel 124, § 1, 4° tot 6° en 8° tot 11° bedoelde gevallen.
De Koning kan, voor opdrachten die lager zijn dan de drempel voor de Europese bekendmaking, de gevallen bepalen waarbij het Uniform Europees Aanbestedingsdocument eveneens moet worden voorgelegd overeenkomstig het tweede lid.
Kwaliteitsnormen en normen inzake milieubeheer
```

### public-procurement-placement-special-royal-decree-2017 p-742e6c9dec2e50213772e1fa (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5; excerpt; retrieve the complete passage with source.passages)

```text
Art. 71. § 1. Wanneer bij een opdracht voor werken, de werken die er het voorwerp van uitmaken overeenkomstig artikel 3, eerste lid, van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken, slechts mogen worden uitgevoerd door ondernemers die ofwel hiertoe erkend zijn, ofwel aan de voorwaarden ertoe voldoen of nog het bewijs geleverd hebben van het feit dat ze voldoen aan de voorwaarden voor de erkenning bepaald door of krachtens de voormelde wet, vermelden de aankondiging van de opdracht of, bij gebrek daaraan, de opdrachtdocumenten welke erkenning vereist is in overeenstemming met de eerder aangehaalde wet en haar uitvoeringsbesluiten.
De aanvraag tot deelneming of de offerte vermeldt :
1° ofwel dat de kandidaat of inschrijver over de vereiste erkenning beschikt;
2° ofwel dat de kandidaat of inschrijver in het bezit is van een certificaat of ingeschreven is op een officiële lijst van erkende aannemers in een andere lidstaat van de Europese Unie. In dat geval kan de kandidaat of inschrijver bij zijn aanvraag tot deelneming of offerte het door de bevoegde certificeringsinstelling afgeleverde certificaat of het door de bevoegde instantie van de lidstaat bevestigde bewijs van inschrijving voegen, alsook elk document dat de gelijkwaardigheid tussen deze certificering of inschrijving en de vereiste erkenning als bedoeld in het eerste lid kan aantonen. Op dit certificaat worden de referenties vermeld op grond waarvan de inschrijving van die ondernemers op de officiële lijst of certificering mogelijk was, alsmede de classificatie op deze lijst;
3° ofwel dat de kandidaat of inschrijver de toepassing inroept van artikel 3, eerste lid, 2°, van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken. De aanbestedende entiteit stelt de Commissie voor erkenning der aannemers ingesteld door de voormelde wet hiervan onmiddellijk op de hoogte.
In geval van een openbare procedure of een vereenvoudigde onderhandelingsprocedure met voorafgaande oproep tot mededinging kan de aanbestedende entiteit, indien zij de voorwaarden vastgesteld door of krachtens de wet van 20 maart 1991 voldoende acht om de selectie van de inschrijvers uit te voeren, zich beperken tot de vermelding bedoeld in het eerste lid, zonder van de inschrijvers andere inlichtingen of documenten betreffende hun economische, financiële, alsook hun technische of beroepsbekwaamheid te eisen.
§ 2. De ondernemers die erkend zijn overeenkomstig de voornoemde wet van 20 maart 1991 verwijzen, wat betreft de inlichtingen vereist op basis van de delen III tot V van het UEA, naar het internetadres waarop de aanbestedende entiteit de betrokken certifica(a)t(en) kan ophalen of voegen er een afschrift van toe.
Deze ondernemers vullen de velden van het UEA in die daar betrekking op hebben. In dit geval zijn ze niet verplicht de delen III tot V van het UEA in te vullen, behalve wanneer de aanbestedende entiteit bijkomende selectiecriteria bepaalt ten opzichte van deze die zijn voorzien in de reglementering aangaande de erkenning van aannemers. In dat laatste geval maakt de aanbestedende entiteit hier melding van in de aankondiging van opdracht of, in afwezigheid daarvan, in de opdrachtdocumenten.
In afwijking van het tweede lid vult de ondernemer het UEA niet in voor de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging in de in artikel 124, § 1, 4°, 5°, 6° en 8° van de wet bedoelde gevallen en voor de opdrachten voor werken waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking, maar hij maakt de betreffende inlichtingen of bewijzen over aan de aanbestedende entiteit.
§ 3. De ondernemers die niet erkend zijn, noch overeenkomstig de voornoemde wet van 20 maart 1991, noch in een andere lidstaat, vullen het UEA in overeenkomstig de weerhouden uitsluitingsgronden en/of selectiecriteria. De krachtens de voornoemde wet van 20 maart 1991 voor het beheer van het erkenningssysteem bevoegde federale overheidsdienst neemt, zo nodig, contact op met de ondernemer teneinde de rechtvaardigende stukken te bekomen.
In afwijking van het eerste lid vult de ondernemer het UEA niet in voor de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging in de in artikel 124, § 1, 4°, 5°, 6° en 8° van de wet bedoelde gevallen en voor de opdrachten voor werken waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking, maar hij maakt de betreffende inlichtingen en bewijzen over aan de aanbestedende entiteit, die deze op haar beurt doorgeeft aan de voor het beheer van het erkenningssysteem bevoegde federale overheidsdienst.
§ 4. De ondernemers die houder zijn van een certificaat of ingeschreven op een officiële lijst van erkende aannemers in een andere lidstaat van de Europese Unie kunnen, wat betreft de inlichtingen vereist in de delen III tot V van het UEA, verwijzen naar het internetadres waarop de aanbestedende entiteit de betrokken certifica(a)t(en) kan ophalen of voegen een afschrift toe van dit certificaat of van een bewijs van inschrijving.
De in het eerste lid bedoelde ondernemers vullen die velden van het UEA in die daar betrekking op hebben. Indien de aanbestedende entiteit geen toegang heeft tot de bedoelde certificaten via een internetadres, moet de ondernemer deze afleveren samen met het UEA. De aanbestedende entiteit maakt de voormelde gegevens op haar beurt over aan de voor het beheer van het erkenningssysteem bevoegde federale overheidsdienst.
In afwijking van het tweede lid vullen de ondernemers het UEA niet in voor de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging in de in artikel 124, § 1, 4°, 5°, 6° en 8° van de wet bedoelde gevallen en voor de opdrachten voor werken waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking, maar maken de betreffende inlichtingen en bewijzen over aan de aanbestedende entiteit, die deze op haar beurt doorgeeft aan de voor het beheer van het erkenningssys
[... 233 more characters]
```

### public-procurement-placement-special-royal-decree-2017 p-42d1ad42856d6af1033a0ff8 (cited by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 72. § 1. Overeenkomstig artikel 150 van de wet en wanneer de regels en objectieve criteria voor uitsluiting en selectie van de ondernemers die vragen om in het kader van een kwalificatiesysteem opgenomen te worden, voorschriften omvatten inzake economische en financiële draagkracht van de ondernemer of inzake zijn technische en beroepsbekwaamheid, kan deze laatste desgevallend de draagkracht van andere entiteiten doen gelden. Wat betreft de criteria inzake de studie- en beroepskwalificaties van de dienstverlener of van de titularis of van het leidinggevend personeel van de onderneming of de criteria betreffende de overeenstemmende beroepservaring, kan de ondernemer slechts beroep doen op de draagkracht van andere entiteiten, wanneer deze laatste de werken of de diensten waarvoor hun draagkracht vereist is zelf zullen uitvoeren of leveren. Indien een ondernemer wenst beroep te doen op de draagkracht van andere entiteiten, brengt hij bij de aanbestedende entiteit het bewijs aan van het feit dat hij over de nodige middelen zal beschikken gedurende de gehele geldigheidsduur van het kwalificatiesysteem, bijvoorbeeld door middel van de overlegging van een verbintenis te dien einde vanwege deze entiteiten.
Wanneer de aanbestedende entiteit, overeenkomstig artikel 151 van de wet, uitsluitings- of selectiecriteria heeft ingeroepen, gaat ze na of de overige entiteiten op wiens draagkracht de ondernemer overweegt beroep te doen, beantwoorden aan de toepasselijke selectiecriteria en of er uitsluitingsgronden werden ingeroepen door de aanbestedende entiteit en dit, onverminderd de mogelijkheid om corrigerende maatregelen te laten gelden, overeenkomstig artikel 70 van de wet, gelezen in combinatie met artikel 151 van de wet. De aanbestedende entiteit moet eisen dat de ondernemer een entiteit, tegen wie door haar verplichte uitsluitingsgronden worden ingeroepen, vervangt. De aanbestedende entiteit kan bovendien eisen dat de ondernemer een entiteit vervangt tegen wie niet-verplichte uitsluitingsgronden kunnen ingeroepen worden door de voornoemde entiteit. Het uitblijven van een vervanging ingevolge een dergelijke vraag geeft aanleiding tot een beslissing van niet-selectie.
Onder dezelfde voorwaarden kan een combinatie van ondernemingen de draagkracht van de deelnemers aan de combinatie of van andere entiteiten laten gelden.
§ 2. Overeenkomstig artikel 150 van de wet en wanneer de objectieve regels en criteria voor uitsluiting en selectie van de kandidaten en inschrijvers in openbare, niet-openbare of onderhandelingsprocedures, in concurrentiegerichte dialogen of in innovatiepartnerschappen voorschriften omvatten betreffende de economische en financiële draagkracht van de ondernemer, of betreffende zijn technische en beroepscapaciteiten, kan deze laatste desgevallend de draagkracht van andere entiteiten doen gelden. Wat betreft de criteria inzake studie- en beroepskwalificaties van de dienstverlener of van de titularis of van het leidinggevend personeel van de onderneming, of de criteria betreffende de overeenstemmende beroepservaring, kan de ondernemer slechts beroep doen op de draagkracht van andere entiteiten, wanneer deze laatste de werken of de diensten waarvoor hun draagkracht vereist is zelf zullen uitvoeren of leveren. Indien een ondernemer wenst beroep te doen op de draagkracht van andere entiteiten, brengt hij bij de aanbestedende entiteit het bewijs aan van het feit dat hij over de nodige middelen zal beschikken, bijvoorbeeld door middel van de verbintenis hiertoe vanwege deze entiteiten over te maken.
Wanneer de aanbestedende entiteit, overeenkomstig artikel 151 van de wet, uitsluitings- of selectiecriteria heeft ingeroepen, gaat ze na of de overige entiteiten op wier draagkracht de ondernemer zich wil beroepen, voldoen aan de toepasselijke selectiecriteria dan wel of er uitsluitingsgronden bestaan die werden ingeroepen door de aanbestedende entiteit en dit, onverminderd de mogelijkheid tot corrigerende maatregelen overeenkomstig artikel 70 van de wet, gelezen in combinatie met artikel 151 van de wet. De aanbestedende entiteit eist dat de ondernemer een entiteit, die het toepasselijk selectiecriterium niet vervult of tegen wie verplichte uitsluitingsgronden bestaan die ze heeft vermeld, vervangt. De aanbestedende entiteit kan bovendien eisen dat de ondernemer een entiteit vervangt, tegen wie niet-verplichte uitsluitingsgronden kunnen ingeroepen worden door de voornoemde entiteit. Het uitblijven van een vervanging ingevolge een dergelijke vraag geeft aanleiding tot een beslissing van niet-selectie.
Onder dezelfde voorwaarden kan een combinatie van ondernemingen de draagkracht van de deelnemers aan de combinatie of van andere entiteiten laten gelden.
§ 3. Wanneer de kandidaat of de inschrijver een beroep doet op de draagkracht van andere entiteiten als bedoeld in de paragrafen 1 en 2, antwoordt de kandidaat of inschrijver op de vraag bedoeld in deel II, C, van het in artikel 46 bedoeld UEA. Hij vermeldt tevens voor welk deel van de opdracht hij beroep doet op deze draagkracht, alsook welke andere entiteiten hij voorstelt. Dit laatste gebeurt:
1° in zijn offerte, ingeval de procedure slechts één fase met de indiening van offertes omvat;
2° zowel in zijn aanvraag tot deelneming als in zijn offerte, ingeval de procedure een eerste fase met de indiening van aanvragen tot deelneming omvat.
De in het eerste lid bedoelde vermeldingen laten de aansprakelijkheid van de inschrijver onverlet.
In de situatie van het eerste lid, 2°, verifieert de aanbestedende entiteit in de latere fases van de procedure of de inschrijver de in de inleidende zin van dat lid bedoelde vermeldingen in zijn offerte heeft opgenomen en of deze overeenstemmen met de vermeldingen in zijn aanvraag tot deelneming, die in de eerste fase tot zijn selectie hebben geleid.
De eerste zin van het eerste lid is slechts van toepassing wanneer een UEA moet worden ingevuld.
```

### public-procurement-placement-special-royal-decree-2017 p-1f2f5c3c625c1dece491e036 (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 73. Ten aanzien van onderaannemers op wier draagkracht de ondernemer geen beroep doet, kan de aanbestedende entiteit de inschrijver in de opdrachtdocumenten verzoeken om in zijn offerte te vermelden welk gedeelte van de opdracht hij eventueel voornemens is in onderaanneming te geven en welke onderaannemers hij voorstelt.
De in het eerste lid bedoelde vermelding laat de aansprakelijkheid van de inschrijver onverlet.
HOOFDSTUK 12. - Regelmatigheid van de offertes
```

### public-procurement-act-2016 p-8b0bce031c923b5792abc4c8 (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 161. De Federale Staat, de Gemeenschappen en de Gewesten, alsook de door hen bepaalde instanties die tevens aanbestedende overheid zijn, kunnen de deelname aan hun respectieve plaatsingsprocedures voor overheidsopdrachten voor diensten die uitsluitend betrekking hebben op diensten op het gebied van gezondheid, sociale en culturele diensten als bedoeld in artikel 158 en die vallen onder de CPV-codes 75121000-0, 75122000-7, 75123000-4, 79622000-0, 79624000-4, 79625000-1, 80110000-8, 80300000-7, 80420000-4, 80430000-7, 80511000-9, 80520000-5, 80590000-6, van 85000000-9 tot en met 85323000-9, 92500000-6, 92600000-7, 98133000-4, 98133110-8, aan bepaalde organisaties voorbehouden.
Een organisatie als bedoeld in het eerste lid moet aan alle hierna volgende voorwaarden voldoen :
1° haar doel is het vervullen van een opdracht van algemeen belang die verband houdt met de in het eerste lid bedoelde diensten;
2° winsten worden opnieuw geïnvesteerd met het oogmerk het doel van de organisatie te behartigen. Wanneer winsten worden uitgekeerd of herverdeeld, dan moet dit op grond van participatieve overwegingen geschieden;
3° de beheers- of eigendomsstructuren van de organisatie die de opdracht uitvoert, zijn gebaseerd op werknemersaandeelhouderschap of beginselen van participatie, of vergen de actieve participatie van werknemers, gebruikers of belanghebbenden;
4° door de betrokken aanbestedende overheid is uit hoofde van dit artikel in de laatste drie jaar aan de organisatie geen opdracht voor de diensten in kwestie gegund.
De opdracht heeft een maximale looptijd van drie jaar.
In de aankondiging van een opdracht of de vooraankondiging wordt naar dit artikel verwezen.
HOOFDSTUK 7. - Overheidsopdrachten van beperkte waarde
Van toepassing zijnde bepalingen op overheidsopdrachten van beperkte waarde - Aanvaarde factuur
```

### public-procurement-act-2016 p-8d409594d3837d1cd5617de5 (cited by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 162. De in artikel 94, eerste lid, 1°, bedoelde overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :
1° de bepalingen van titel 1, met uitzondering van de artikelen 12 [2 tot 12/8]2 en 14;
2° de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 3;
[1 3° artikel 165, § 2.]1
Deze opdrachten kunnen tot stand komen via een aanvaarde factuur.
----------
(1)<W 2023-02-08/01, art. 8, 004; Inwerkingtreding : 01-01-2025>
(2)<W 2023-12-22/14, art. 9, 005; Inwerkingtreding : 01-01-2024>
TITEL 4. - Bestuur
Handhaving
```

### public-procurement-act-2016 p-96ff6c9a6f88198736ed9d2d (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 163.§ 1. Behoudens andersluidende bepaling is deze titel van toepassing op de plaatsing door de in artikel 2, 5°, bedoelde aanbesteders van overheidsopdrachten waarvan het bedrag gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking.
§ 2. De Koning stelt een aanspreekpunt in voor de samenwerking met de Europese Commissie wat betreft de toepassing van deze titel en van de wetten en besluiten inzake overheidsopdrachten.
§ 3. Het aanspreekpunt is belast met het opstellen, uiterlijk op 18 april 2017 en vervolgens elke drie jaar, van een rapport dat bestemd is voor de Europese Commissie. Dat rapport bevat de resultaten van steekproefsgewijze monitoringactiviteiten inzake de toepassing van de regels betreffende het plaatsen van overheidsopdrachten en informatie over :
1° de institutionele organisatie en de betrokken toezichthoudende instanties;
2° de preventie, opsporing en adequate melding van gevallen van fraude, corruptie, belangenvermenging en andere ernstige onregelmatigheden in het kader van de plaatsing van overheidsopdrachten;
3° in voorkomend geval, de meest voorkomende factoren die tot verkeerde toepassing of rechtsonzekerheid leiden, met inbegrip van mogelijke structurele of terugkerende problemen bij de toepassing van de regels;
4° de mate van deelname van kleine en middelgrote ondernemingen, hierna "K.M.O.'s", aan de plaatsingsprocedures van de paragraaf 1 bedoelde opdrachten;
5° het ter beschikking stellen aan aanbesteders en ondernemers, in het bijzonder K.M.O.'s, van informatie over de toepassing van wetten, besluiten en omzendbrieven inzake overheidsopdrachten, alsook over de interpretatie ervan;
6° het ter beschikking stellen van ondersteuning of instrumenten zodat aanbesteders de plaatsingsprocedures kunnen plannen en uitvoeren.
Voor de toepassing van het eerste lid geldt voor "K.M.O." de ondernemingen waar minder dan 250 personen werkzaam zijn en waarvan de jaaromzet 50 miljoen euro of het jaarlijkse balanstotaal 43 miljoen euro niet overschrijdt. [1 De Koning kan ondercategorieën van ondernemingen bepalen waarop het in het eerste lid, 4°, bedoelde rapport eveneens betrekking op moet hebben, naast de in het onderhavige lid bedoelde algemene definitie die geldt voor "kmo".]1
Het eerste rapport heeft betrekking op de periode vanaf de inwerkingtreding van deze wet tot 31 december 2016 en nadien op opeenvolgende periodes van drie jaar.
§ 4. [1 ...]1
§ 5. De gemeenschaps- en gewestregeringen bezorgen het aanspreekpunt, uiterlijk op 15 maart 2017 en vervolgens elke 3 jaar, de resultaten van de steekproefsgewijze monitoringactiviteiten en de informatie, als bedoeld in paragraaf 3, die op hen betrekking heeft.
Daartoe kunnen de gemeenschaps- en gewestregeringen, ieder wat hen betreft, alle nuttige inlichtingen en informatie opvragen bij de aanbesteders die onder hun bevoegdheden vallen.
§ 6. Het aanspreekpunt is belast met de bekendmaking van de resultaten van de monitoringactiviteiten door middel van passende informatiemiddelen.
§ 7. In voorkomend geval bezorgen de gemeenschaps- en gewestregeringen het aanspreekpunt informatie over de praktische uitvoering van het strategische beleid inzake overheidsopdrachten.
§ 8. Onverminderd het bepaalde in wetten, decreten en ordonnanties inzake archieven, houden de aanbesteders, ten minste gedurende tien jaar vanaf de datum van sluiting van de opdracht en in ieder geval zolang de waarborgtermijn loopt, kopieën bij van alle gesloten overeenkomsten met een waarde van ten minste :
1° 1.000.000 euro voor overheidsopdrachten voor leveringen of diensten;
2° 10.000.000 euro voor overheidsopdrachten voor werken.
De aanbesteders verlenen toegang tot deze opdrachten; de toegang tot specifieke documenten of informatie kan echter worden geweigerd voor zover en onder de voorwaarden bepaald in het toepasselijke recht van de Europese Unie of de toepasselijke wetten, decreten en ordonnanties inzake toegang tot bestuursdocumenten en gegevensbescherming.
```

### public-procurement-act-2016 p-c96226db47a06e49498ca210 (cited by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 94. Deze titel is van toepassing op de in artikel 2, 17° tot 21°, omschreven overheidsopdrachten, alsook op de in artikel 2, 31°, omschreven prijsvragen en de in artikel 2, 35° bedoelde raamovereenkomsten, waarvan de geraamde waarden, behoudens andersluidende bepaling :
1° lager liggen, gelijk zijn aan of hoger liggen dan de drempels voor de Europese bekendmaking voor :
a) de aanbestedende overheden bedoeld in artikel 2, 1°, behalve in het onder 2°, c, bedoelde geval;
b) de overheidsbedrijven bedoeld in artikel 2, 2°, voor de opdrachten die betrekking hebben op hun taken van openbare dienst in de zin van een wet, decreet of ordonnantie;
2° gelijk zijn aan of hoger dan de drempels voor de Europese bekendmaking voor :
a) de overheidsbedrijven bedoeld in artikel 2, 2°, voor de opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
b) de personen die genieten van de speciale of exclusieve rechten bedoeld in artikel 2, 3° ;
c) de aanbestedende overheden bedoeld in artikel 2, 1°, voor de opdrachten die betrekking hebben op de productie van elektriciteit.
De Koning is gemachtigd om bepaalde bedragen in functie van de herzieningen voorzien in de Europese richtlijnen en die de waarde aangeven van de drempels waarvan sprake in deze richtlijnen aan te passen.
De onderhavige titel heeft geen betrekking op de niet-economische diensten van algemeen belang.
Voor de toepassing van dit hoofdstuk omvat het begrip overheidsopdrachten ook de raamovereenkomst en de prijsvragen.
Afdeling 2. - Toepassingsgebied wat de bedoelde activiteiten betreft
Gemeenschappelijke bepalingen betreffende het toepassingsgebied Bedoelde activiteiten
```

### public-procurement-act-2016 p-5d43bf0f1762780be6be881a (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 95. Voor de toepassing van de artikelen 96, 97 en 98, omvat het begrip "toevoer" de productie en groothandel en kleinhandel.
De productie van gas in de vorm van winning valt echter onder artikel 102.
Gas en warmte
```

### public-procurement-placement-special-royal-decree-2017 p-783576daa5bbc0856eb6676e (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-placement-special-royal-decree-2017 p-5560de89bc2d2047607af407 (cited by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 4. § 1. Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 3 van de wet vallen. Overeenkomstig artikel 94, eerste lid, van de wet, is het onderhavige besluit niet van toepassing op de overheidsopdrachten waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking geplaatst door :
1° de overheidsbedrijven bedoeld in artikel 2, 2°, van de wet voor de opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
2° de personen die genieten van bijzondere of exclusieve rechten bepaald in artikel 2, 3°, van de wet;
3° de aanbestedende overheden bedoeld in artikel 2, 1°, van de wet voor de opdrachten die betrekking hebben op de productie van elektriciteit.
§ 2. Onverminderd de bepalingen van titel 3, hoofdstuk 6 van de wet, zijn de volgende artikelen van toepassing op de overheidsopdrachten voor sociale en andere specifieke diensten opgesomd in bijlage III van de wet:
1° alleen de artikelen 6 tot 11, 21, 22, 31, 32, 33, 46 tot 58, 61, 63, 65 tot 73, 125 en 126 wanneer de aanbestedende entiteit beslist de vereenvoudigde onderhandelingsprocedure met voorafgaande oproep tot mededinging te gebruiken overeenkomstig artikel 159, § 1, eerste lid, 1°, van de wet;
2° alleen de artikelen 6 tot 8, 10, 11, 33, 46 tot 58, 61, 63, 65 tot 69, 72, 73, 125 en 126 wanneer de aanbestedende entiteit beslist de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging te gebruiken overeenkomstig artikel 159, § 1, eerste lid, 2°, van de wet;
3° alleen de artikelen 6 tot 11, 21, 22, 31, 32, 33, 46 tot 58, 61, 63, 65 tot 69, 72, 73, 125 en 126 wanneer de aanbestedende entiteit beslist de procedure sui generis met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 159, § 1, eerste lid, 4°, van de wet;
4° alle artikelen die van toepassing zijn op de gekozen plaatsingsprocedure of aankooptechniek wanneer de aanbestedende entiteit beslist artikel 159, § 1, eerste lid, 3°, van de wet toe te passen.
De aanbestedende entiteit kan andere bepalingen van dit besluit toepasselijk maken op de overheidsopdrachten inzake sociale en andere specifieke diensten. Daartoe vermeldt zij de bedoelde andere bepalingen in de opdrachtdocumenten.
§ 3. Overeenkomstig artikel 162 van de wet zijn alleen de artikelen 6, 7 en 121 van dit besluit van toepassing op de in hoofdstuk 7 van titel 3 van de wet bedoelde overheidsopdrachten van beperkte waarde.
§ 4. Alleen artikel 122 en de artikelen die door deze bepaling van toepassing worden verklaard, zijn van toepassing op de in artikel 28, § 1, 4°, a) en b), van de wet, samen gelezen met artikel 108, eerste lid, 2°, van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure.
```

### public-procurement-placement-special-royal-decree-2017 p-65a6045c623234f63c0098f6 (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 5. Een niet-limitatieve lijst van overheidsbedrijven in de zin van artikel 2, 2°, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van opdracht
```

### public-procurement-placement-special-royal-decree-2017 p-a3935860ad6e5bc203a045d1 (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 128. In het kader van de in artikel 120 bedoelde vrijstellingsprocedure, kunnen de aanvragen doorgestuurd worden naar de Eerste Minister, en dit tot de instelling door de Koning, krachtens artikel 163, § 2, van de wet, van het aanspreekpunt.
Inwerkingtredingsbepalingen
```

### public-procurement-placement-special-royal-decree-2017 p-b4e6d6f301ab76dd56e99048 (cited by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 129. Voor de overheidsopdrachten die onder het toepassingsveld van titel 3 van de wet vallen, treden de artikelen van de wet die nog niet in werking zijn getreden, met uitzondering van de in artikel 130 van dit besluit vermelde bepalingen, in werking op 30 juni 2017, voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.
```

### public-procurement-placement-special-royal-decree-2017 p-320054ca94981f49b0e442ac (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 130.Voor de overheidsopdrachten die onder het toepassingsveld van titel 3 van de wet vallen, [1 treedt artikel 14, § 1, eerste lid, van de wet]1, in werking op een van de volgende data voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf de desbetreffende datum wordt uitgenodigd tot het indienen van een offerte:
1° 30 juni 2017, wanneer deze bepalingen worden toegepast door aankoopcentrales;
2° 30 juni 2017 voor de opdrachten waarbij gebruik wordt gemaakt van dynamische aankoopsystemen, elektronische veilingen of elektronische catalogi;
3° 18 oktober 2018 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking;
4° 1 januari 2020 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking.
[1 Voor de overheidsopdrachten die onder het toepassingsgebied van titel 3 van de wet vallen, treedt artikel 73, § 2, van de wet, samen gelezen met artikel 151, § 3, eerste en tweede lid, van de wet in werking op 18 april 2018 voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 56, 003; Inwerkingtreding : 18-04-2018>
```

### public-procurement-placement-special-royal-decree-2017 p-0c1c717aebee5f006e408168 (cited by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Art. 131. Dit besluit, met uitzondering van artikel 123, treedt in werking op 30 juni 2017.
```

### public-procurement-placement-special-royal-decree-2017 p-585afa47657a7ae15dc2d3fe (context by lk-e6bdb42d-ad14-4235-a044-c2a6b7172df5)

```text
Artikel 123 treedt in werking op 1 mei 2018.
Slotbepaling
```

### public-procurement-award-royal-decree-2017-04-18 p-192d808ca745b0c4706b5b08 (context by lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57)

```text
Art. 36. § 1. Indien uit het prijs- of kostenonderzoek overeenkomstig artikel 35 blijkt dat er prijzen of kosten worden aangeboden die abnormaal laag of hoog lijken, voert de aanbestedende overheid een bevraging van deze laatste uit. Wanneer gebruik wordt gemaakt van de mededingingsprocedure met onderhandeling, de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking en de onderhandelingsprocedure zonder voorafgaande bekendmaking, wordt de bevraging uitgevoerd op de laatst ingediende offertes. Dit belet niet dat de aanbestedende overheid deze bevraging reeds kan verrichten in een vroeger stadium van de procedure.
§ 2. Bij de prijzen- of kostenbevraging verzoekt de aanbestedende overheid de inschrijver om de nodige schriftelijke verantwoording over de samenstelling van de abnormaal geachte prijs of kost te verstrekken binnen een termijn van twaalf dagen, tenzij de uitnodiging een langere termijn bepaalt. Wanneer echter gebruik wordt gemaakt van de onderhandelingsprocedure zonder voorafgaande bekendmaking, kan de aanbestedende overheid, mits uitdrukkelijk gemotiveerde bepaling in de opdrachtdocumenten, in een kortere termijn voorzien.
De inschrijver draagt de bewijslast van de verzending van de verantwoording.
De verantwoording houdt met name verband met :
1° de doelmatigheid van het bouwproces, van het productieproces van de producten of van de dienstverlening;
2° de gekozen technische oplossingen of de uitzonderlijk gunstige omstandigheden waarvan de inschrijver kan profiteren bij de uitvoering van de werken, de levering van de producten of het verlenen van de diensten;
3° de originaliteit van de door de inschrijver aangeboden werken, producten of diensten;
4° de eventuele ontvangst van rechtmatig toegekende overheidssteun door de inschrijver.
In het kader van de in het eerste lid bedoelde prijzen- of kostenbevraging verzoekt de aanbestedende overheid de inschrijver om de schriftelijke verantwoordingen over te maken inzake de eerbiediging van de verplichtingen bedoeld in artikel 7, eerste lid, van de wet, die van toepassing zijn in de domeinen van het sociaal, arbeids- en milieurecht, met inbegrip van de verplichtingen die van toepassing zijn op het vlak van welzijn, lonen en sociale zekerheid.
De aanbestedende overheid is er echter niet toe gehouden om verantwoordingen te vragen voor prijzen voor verwaarloosbare posten.
Zo nodig ondervraagt de aanbestedende overheid de inschrijver opnieuw. Dit gebeurt schriftelijk. In dit geval kan de termijn van twaalf dagen worden ingekort.
§ 3. De aanbestedende overheid beoordeelt de ontvangen verantwoordingen en :
1° stelt ofwel vast dat het bedrag van een of meer niet-verwaarloosbare posten een abnormaal karakter vertoont en weert de offerte omwille van de substantiële onregelmatigheid waarmee deze behept is;
2° ofwel, stelt vast dat het totale offertebedrag een abnormaal karakter vertoont en weert de offerte omwille van de substantiële onregelmatigheid waarmee deze behept is;
3° ofwel, motiveert in de gunningsbeslissing dat het totale offertebedrag geen abnormaal karakter vertoont.
De aanbestedende overheid wijst de offerte eveneens af wanneer zij heeft vastgesteld dat het totale offertebedrag abnormaal laag is omdat de offerte niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het milieu-, sociaal- of arbeidsrecht omwille van de substantiële onregelmatigheid waarmee deze behept is. Wanneer de offerte niet voldoet aan de verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit mee overeenkomstig paragraaf 5, tweede lid.
In het kader van beoordeling kan de aanbestedende overheid ook rekening houden met inlichtingen die niet afkomstig zijn van de inschrijver. Deze gegevens worden voorgelegd aan de inschrijver teneinde hem de kans te geven hierop te reageren.
Wanneer een aanbestedende overheid vaststelt dat een offerte abnormaal laag lijkt ten gevolge van door de inschrijver verkregen overheidssteun, kan de offerte alleen op die grond worden afgewezen na overleg met de inschrijver en deze niet binnen een door de aanbestedende overheid gestelde toereikende termijn kan aantonen dat de betrokken steun verenigbaar is met de interne markt, in de zin van artikel 107 van het Verdrag betreffende de Werking van de Europese Unie. Wanneer de aanbestedende overheid in een dergelijke situatie een offerte afwijst, deelt zij dit mee overeenkomstig paragraaf 5, derde lid. Onderhavig lid is enkel van toepassing voor de opdrachten waarvan het geraamd bedrag gelijk is aan of hoger dan de drempels voor de Europese bekendmaking.
§ 4. Als bij een opdracht voor werken of voor een opdracht voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs, en voor zover minstens vier offertes in aanmerking genomen werden overeenkomstig de derde en vierde leden, voert de aanbestedende overheid een prijzen- of kostenbevraging uit overeenkomstig de paragrafen 2 en 3, voor elke offerte waarvan het totale offertebedrag minstens vijftien procent onder het gemiddelde bedrag van de door de inschrijvers ingediende offertes ligt. Hetzelfde geldt voor de opdrachten voor werken en voor de opdrachten voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure wanneer de economisch meest voordelige offerte geëvalueerd wordt op basis van de beste prijs-kwaliteitsverhouding waarbij het prijscriterium ten minste vijftig procent uitmaakt van het totaal gewicht van de gunningscriteria. In dit laatste geval kan de aanbestedende overheid echter in de opdrachtdocumenten een hoger percentage voorzien dan vijftien procent.
Het gemiddelde van de bedragen wordt als volgt berekend :
```

### public-procurement-award-royal-decree-2017-04-18 p-552e2b0f3068709d0ce9e77e (cited by lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57)

```text
1° indien het aantal offertes gelijk is aan of groter dan zeven, door zowel de laagste offerte uit te sluiten als de hoogste offertes die samen een vierde van het aantal ingediende offertes vormen. Indien dit aantal niet deelbaar is door vier, wordt het vierde naar de hogere eenheid afgerond;
2° indien het aantal offertes lager ligt dan zeven, door de laagste en de hoogste offerte uit te sluiten.
De berekening van het gemiddelde van de bedragen is gebaseerd op alle offertes van de geselecteerde inschrijvers. Wat de openbare procedure betreft mag deze berekening eveneens gebeuren op basis van de offertes van de voorlopig geselecteerde inschrijvers overeenkomstig artikel 75.
In het kader van deze berekening kan de aanbestedende overheid echter beslissen om geen rekening te houden met de manifest onregelmatige offertes.
De opdrachtdocumenten kunnen deze paragraaf toepasselijk maken voor opdrachten voor leveringen of opdrachten voor andere diensten dan deze bedoeld in artikel 2, 13°, geplaatst bij openbare of niet-openbare procedure en waarbij de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs.
§ 5. Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd op basis van een abnormale prijs dan wel kost, deelt de aanbestedende overheid dat onverwijld mee aan de Auditeur-generaal van de Belgische Mededingingsautoriteit. Deze mededeling bevat minstens de volgende inlichtingen : de identificatiegegevens van de betreffende inschrijvers, het voorwerp van de opdracht, alsook de abnormaal hoge of lage prijs dan wel kost.
Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd omwille van de vaststelling dat deze abnormaal laag is omdat zij niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit onverwijld mee aan de Sociale inlichtingen- en opsporingsdienst, met opgave van de in het eerste lid bedoelde inlichtingen.
Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd omwille van de vaststelling dat deze abnormaal laag is ingevolge niet met de interne markt verenigbare overheidssteun, stelt de aanbestedende overheid de Europese Commissie daarvan onverwijld in kennis. Een kopij van deze kennisgeving wordt eveneens onverwijld doorgestuurd naar het in artikel 163, § 2, van de wet, bedoelde aanspreekpunt.
Wanneer een offerte in het kader van een overheidsopdracht voor werken wordt geweerd op basis van een abnormaal lage prijs dan wel kost, wordt ook de Commissie voor de erkenning van aannemers onverwijld daarvan op de hoogte gebracht.
§ 6. Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling, noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking, voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro.
```

### public-procurement-award-royal-decree-2017-04-18 p-d960735d9bbfe41437723566 (context by lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57)

```text
Art. 37. De aanbestedende overheid kan personen aanwijzen voor het uitvoeren van alle verificaties van de boekhoudkundige stukken en alle onderzoeken ter plaatse, teneinde de juistheid na te gaan van de gegevens verstrekt in het kader van het in de artikelen 35 of 36 bedoelde onderzoek of bevraging.
De aanbestedende overheid mag de aldus ingewonnen inlichtingen voor andere doeleinden gebruiken dan voor het onderzoek van de prijzen of kosten in de loop van de betrokken plaatsingsprocedure. Zij mag deze inlichtingen zo nodig ook gebruiken tijdens de uitvoeringsfase van de betrokken opdracht.
HOOFDSTUK 6. - Het Uniform Europees Aanbestedingsdocument (UEA) en de impliciete verklaring op erewoord
```

### flemish-lez-annex-gazette-2017-05-09 p-195f67827401392c3462faf6 (context by lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57)

```text
A titre d’exemple, quelques lignes directrices peuvent être formulées. de karakteristieken van de opdracht. Toch kunnen, bij wijze van
Un pourcentage légèrement plus élevé ne sera indiqué que lorsque le voorbeeld, een aantal richtsnoeren worden aangereikt. Zo zal in
poids du critère « prix » est très important par rapport aux autres principe slechts een licht verhoogd percentage nodig zijn wanneer het
critères (par exemple 90 % pour le critère du prix). Par contre, lorsque gewicht van het prijscriterium sterk doorweegt ten opzichte van de
le critère « prix » se rapproche de 50 %, le pourcentage à prendre en andere criteria (bijvoorbeeld 90 % voor het prijscriterium). Wanneer het
compte pourrait être significativement plus élevé. Même s’ils ne sont criterium prijs aanleunt bij de 50 %, zou het percentage dat in
pas interdits, en règle générale, les pourcentages supérieurs à 30 % sont aanmerking wordt genomen aanzienlijk hoger kunnen liggen. Zelfs al
moins recommandés. Il est bien évident que la fixation du pourcentage worden percentages hoger dan 30 % niet verboden, deze zullen
approprié dépend de la nature et des caractéristiques du marché et est doorgaans genomen minder aangewezen zijn. Vanzelfsprekend hangt
ainsi laissé à l’appréciation du pouvoir adjudicateur. de bepaling van het gepast percentage af van de aard en karakteristie-
ken van de opdracht. Zodoende wordt de bepaling van het gepast
percentage overgelaten aan de keuze van de aanbestedende overheid.
Une clarification est apportée à propos des offres qu’il convient de Tevens wordt een verduidelijking gegeven wat betreft de offertes die
prendre en considération pour le calcul de la moyenne des montants in aanmerking dienen genomen te worden voor de berekening van het
des offres déposées. Il est précisé que le calcul de la moyenne se fonde gemiddelde bedrag van de ingediende offertes. De berekening van het
sur les offres des soumissionnaires sélectionnés. Toutefois, en procédure gemiddelde is gebaseerd op de offertes van de geselecteerde inschrij-
ouverte, le calcul s’effectue sur la base des offres des soumissionnaires vers. Niettemin gebeurt de berekening, in de openbare procedure, op
provisoirement sélectionnés. Pour de plus amples informations à ce basis van de offertes van de voorlopig geselecteerde inschrijvers. Voor
sujet il est renvoyé au commentaire relatif à l’article 75. nadere toelichting hieromtrent wordt verwezen naar de commentaar bij
```

### flemish-lez-annex-gazette-2017-05-09 p-8f574f1e9cee4ec3c57628bd (cited by lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57)

```text
artikel 75.
Enfin, il convient d’insister sur le fait qu’il est possible pour le Tenslotte past het aan te dringen op het feit dat het mogelijk is voor
pouvoir adjudicateur de ne pas tenir compte des offres manifestement de aanbestedende overheid om geen rekening te houden met manifest
irrégulières. onregelmatige offertes.
Quant au paragraphe 5, il reprend partiellement le paragraphe 3 de Paragraaf 5 neemt paragraaf 3 van artikel 99 van koninklijk besluit
l’article 99 de l’arrêté royal du 15 juillet 2011. Le paragraphe 5 précité van 15 juli 2011 gedeeltelijk over. De voormelde paragraaf bepaalt dat
prévoit que l’Autorité belge de Concurrence, la Commission d’agréa- de Belgische Mededingingsautoriteit, de Commissie voor de erkenning
tion des entrepreneurs, le Service d’information et de recherche sociale van aannemers, de Sociale Inlichtingen- en Opsporingsdienst van de
du Service Public Fédéral Emploi, la Commission européenne et le Federale Overheidsdienst Werkgelegenheid, de Europese Commissie
point de contact sont informés de l’écartement de l’offre sur la base d’un en het aanspreekpunt worden ingelicht van de wering van de offerte op
prix ou d’un coût anormalement bas ou de la constatation d’un prix ou basis van een abnormaal lage prijs of kost. Sommige van de hierboven
d’un coût anormalement élevé. Certaines des institutions susmention- bedoelde instellingen moeten ook worden ingelicht in geval van wering
nées doivent également être informées en cas de rejet en raison d’un omwille van een abnormaal hoge prijs of kost. Het is de bedoeling dat
prix ou d’un coût anormalement élevés. Le but pour les autorités de aangewezen overheden de problemen waarmee bepaalde activitei-
désignées est de connaître les problèmes auxquels certains secteurs tensectoren worden geconfronteerd zouden kennen en verhelpen. Niet
d’activités sont confrontés et ainsi d’y remédier. Toutes les autorités alle voormelde overheden worden systematisch gecontacteerd. Dat is
précitées ne seront pas systématiquement contactées. Ce n’est le cas que slechts het geval voor de Belgische Mededingingsautoriteit en, voor de
pour l’Autorité belge de la Concurrence et, en ce qui concerne les opdrachten voor werken, voor de Commissie voor de erkenning van
marchés de travaux, la Commission d’Agréation des entrepreneurs aannemers (voor zover het een wering wegens abnormaal lage prijs of
(pour autant qu’il s’agisse d’un rejet dû à un prix ou un coût kost betreft). De hoger vermelde Sociale inlichtingen –en opsporings-
```

### flemish-lez-annex-gazette-2017-05-09 p-c95a240340a5f2d86dc9650c (context by lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57)

```text
anormalement bas). Le Service d’information et de recherche sociale ne dienst van zijn kant moet slechts gecontacteerd worden wanneer de
doit être contacté que lorsque l’offre est écartée sur base de la offerte wordt geweerd omwille van de vaststelling dat deze abnormaal
constatation qu’elle est anormalement basse suite au non-respect des laag is omdat zij niet voldoet aan de verplichtingen op het vlak van het
obligations en matière de droit social et du travail fédéral. L’approche federaal sociaal- of arbeidsrecht. De aanpak is gelijkaardig wat de
est similaire en ce qui concerne le rejet sur base de la constatation de wering betreft omwille van vaststelling van abnormaal lage offerteprij-
prix de l’offre anormalement bas suite au non-respect des règles du zen ingevolge de niet-eerbiediging van de interne marktregels inzake
marché intérieur concernant les aides d’état. overheidssteun.
Le paragraphe 6 précise que l’article 36 n’est applicable ni à la Paragraaf 6 bepaalt dat artikel 36 niet toepasselijk is op de
procédure concurrentielle avec négociation, ni à la procédure négociée mededingingsprocedure met onderhandeling, noch op de vereenvou-
directe avec publication préalable, ni à la procédure négociée sans digde onderhandelingsprocedure met voorafgaande bekendmaking,
publication préalable pour autant qu’il s’agisse d’un marché dont le noch op de onderhandelingsprocedure zonder voorafgaande bekend-
montant estimé est inférieur aux seuils européens pour les marchés de making, voor zover het om een opdracht gaat waarvan het geraamde
fournitures et de services et inférieur à 500.000 euros pour les marchés bedrag lager ligt dan de Europese drempels wat de opdrachten voor
de travaux. Il est toutefois possible d’y déroger par le biais d’une leveringen en diensten betreft en lager dan 500.000 euro wat de
disposition en ce sens dans les documents du marché. opdrachten voor werken betreft. Niettemin is het mogelijk om hiervan
af te wijken door het invoegen van een bepaling in die zin in de
opdrachtdocumenten.
Il est toutefois important de rappeler que bien que l’article 36 ne soit Het is niettemin belangrijk er aan te herinneren dat alhoewel
pas applicable aux procédures susmentionnées, il ne faut pas considé- artikel 36 niet van toepassing is op de hoger vermelde procedures, toch
rer qu’aucune règle n’existe en la matière. La problématique est niet dient geconcludeerd te worden dat er geen regels bestaan in dit
```

### public-procurement-award-royal-decree-2017-04-18 p-9f3d2d98d91bc5050790b0f1 (cited by lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 133. Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017.
```

### public-procurement-award-royal-decree-2017-04-18 p-044948be79411f54376923de (context by lk-024aa6e4-1eef-4b3a-89ab-f11fce7b04e4, lk-369159f1-a86d-4715-afeb-f89d32d33b57, lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c, lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Artikel 126 treedt in werking op 1 mei 2018.
Slotbepaling
```

### public-procurement-award-royal-decree-2017-04-18 p-0975770c0bcf7d8d8619425a (context by lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c)

```text
Art. 123. Wanneer het een prijsvraag betreft waarvoor een voorafgaande Europese bekendmaking verplicht is, wordt een aankondiging van de resultaten van de prijsvraag bekendgemaakt die de inlichtingen in bijlage 6.B omvat.
De aankondiging wordt naar het Publicatieblad van de Europese Unie en naar het Bulletin der Aanbestedingen verzonden binnen een termijn van dertig dagen na de keuze van het ontwerp of de ontwerpen.
Bepaalde gegevens betreffende de resultaten van de prijsvraag mogen niet meegedeeld worden indien de openbaarmaking ervan de toepassing van een wet zou belemmeren, in strijd zou zijn met het algemeen belang, nadelig zou zijn voor de rechtmatige commerciële belangen van de overheidsbedrijven of particuliere ondernemingen, of de eerlijke mededinging tussen de dienstverleners zou kunnen schaden.
TITEL 6. - Overheidsopdrachten van beperkte waarde
```

### public-procurement-award-royal-decree-2017-04-18 p-aef330c6708b3b964505f77c (cited by lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c)

```text
Art. 124. Voor de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde plaatst de aanbestedende overheid zijn opdracht na raadpleging, indien mogelijk, van de voorwaarden van meerdere ondernemers maar zonder dat om de indiening van offertes moet worden verzocht.
Het bewijs van die raadpleging moet door de aanbestedende overheid geleverd kunnen worden.
TITEL 7. - Overheidsopdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure
```

### public-procurement-award-royal-decree-2017-04-18 p-3e73491b36550f999512661c (context by lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c)

```text
Art. 125. De in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte, zijn onderworpen aan de beginselen van titel 1 van de wet, met uitzondering van de artikelen 12 en 14 van de wet. Deze overheidsopdrachten worden geplaatst na raadpleging, indien mogelijk, van de voorwaarden van meerdere advocaten maar zonder dat om de indiening van offertes moet worden verzocht.
Het bewijs van die raadpleging moet door de aanbestedende overheid geleverd kunnen worden.
De in het eerste lid bedoelde opdrachten mogen niet tot stand komen via een aanvaarde factuur, behalve indien hun geraamd bedrag lager ligt dan het in artikel 92, eerste lid, van de wet bedoelde bedrag.
TITEL 8. - Eind-, opheffings-, overgangs- en inwerkingtredingsbepalingen
Vraag tot toegang tot Telemarc
```

### public-procurement-award-royal-decree-2017-04-18 p-3857f7caf5a101e8add3b0a8 (cited by lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c)

```text
Art. 6. De raming van het bedrag van de opdracht bij het opstarten van de procedure bepaalt de regels die gedurende het hele verloop ervan toepasselijk zijn, voor zover de toepassing van deze regels afhankelijk is van het geraamde waarde van de opdracht of van de verplichte voorafgaande Europese bekendmaking.
```

### public-procurement-award-royal-decree-2017-04-18 p-64b290fc0c62084df8fa8a67 (cited by lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c)

```text
Art. 7. § 1. De geraamde waarde van een opdracht wordt berekend op basis van het totaal te betalen bedrag, zonder belasting over de toegevoegde waarde, zoals geraamd door de aanbestedende overheid. De raming houdt rekening met de duur en de totale waarde van de opdracht en met name met de volgende elementen :
1° alle vereiste of toegestane opties;
2° alle percelen;
3° alle herhalingen als bedoeld in artikel 42, § 1, 2°, van de wet;
4° alle vaste en voorwaardelijke gedeelten van de opdracht;
5° alle premies of betalingen waarin de aanbestedende overheid voorziet ten voordele van de kandidaten, deelnemers of inschrijvers;
6° desgevallend de herzieningsbepalingen;
7° de verlengingen.
§ 2. Indien een aanbestedende overheid uit afzonderlijke operationele eenheden bestaat, wordt de geraamde totale waarde van de opdrachten van al de operationele eenheden in beschouwing genomen.
Niettegenstaande het eerste lid kunnen, indien een afzonderlijke operationele eenheid zelfstandig verantwoordelijk is voor haar overheidsopdrachten of bepaalde categorieën daarvan, de waarden op het niveau van elke operationele eenheid worden geraamd.
§ 3. De keuze van de methode voor de berekening van de geraamde waarde van een overheidsopdracht mag niet bedoeld zijn om de opdracht aan de bekendmakingsregels te onttrekken. Een overheidsopdracht mag evenmin worden gesplitst om de opdracht aan de bekendmakingsregels te onttrekken, tenzij objectieve redenen dit rechtvaardigen.
§ 4. De geraamde waarde is geldig op het tijdstip waarop de aankondiging van opdracht wordt verzonden of, in gevallen waarin niet in een dergelijke aankondiging is voorzien, op het tijdstip waarop de plaatsingsprocedure voor de aanbestedende overheid aanvangt, bijvoorbeeld, op het tijdstip waarop de opdrachtdocumenten worden verzonden.
§ 5. Bij de berekening van de waarde van een raamovereenkomst en een dynamisch aankoopsysteem wordt uitgegaan van de geraamde maximale waarde, exclusief belasting over de toegevoegde waarde, van alle voor de totale duur van de raamovereenkomst of het dynamisch aankoopsysteem voorgenomen opdrachten.
§ 6. Bij de berekening van de waarde van een innovatiepartnerschap wordt uitgegaan van de geraamde maximale waarde, exclusief belasting over de toegevoegde waarde, van de onderzoeks- en ontwikkelingsactiviteiten die zullen plaatsvinden in alle fases van het voorgenomen partnerschap, alsmede van de leveringen, diensten of werken die zullen worden ontwikkeld en verworven.
§ 7. In het geval van overheidsopdrachten voor werken worden, bij de berekening van de geraamde waarde, de kost van de werken in aanmerking genomen, alsmede de geraamde totale waarde van de leveringen en diensten die door de aanbestedende overheid ter beschikking van de opdrachtnemer zijn gesteld indien deze nodig zijn voor de uitvoering van de werken.
§ 8. In het geval van overheidsopdrachten voor leveringen of voor diensten die met een zekere regelmaat worden verleend of die bestemd zijn om binnen een bepaalde termijn te worden hernieuwd, wordt voor de berekening van de geraamde waarde van de opdracht de volgende grondslag genomen :
1° ofwel de totale reële waarde van de tijdens het voorafgaande boekjaar of tijdens de voorafgaande twaalf maanden geplaatste soortgelijke opeenvolgende opdrachten, indien mogelijk gecorrigeerd voor verwachte wijzigingen in hoeveelheid of waarde gedurende de twaalf maanden volgend op de eerste opdracht;
2° ofwel de totale geraamde waarde van de opeenvolgende opdrachten die geplaatst worden gedurende de twaalf maanden volgend op de eerste levering, of gedurende het boekjaar, indien dit zich over meer dan twaalf maanden uitstrekt.
§ 9. In het geval van overheidsopdrachten voor leveringen die betrekking hebben op leasing, huur, of huurkoop van producten wordt voor de berekening van de geraamde waarde van de opdracht de volgende grondslag genomen :
1° bij overheidsopdrachten met een bepaalde duur, de totale geraamde waarde voor de gehele looptijd indien deze ten hoogste twaalf maanden bedraagt, dan wel de totale waarde indien de looptijd meer dan twaalf maanden bedraagt, met inbegrip van de geraamde restwaarde;
```

### public-procurement-award-royal-decree-2017-04-18 p-efbe7697bb3e4e026bddb59b (context by lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c)

```text
2° bij overheidsopdrachten voor onbepaalde duur of waarvan de looptijd niet kan worden bepaald, het maandelijks te betalen bedrag vermenigvuldigd met achtenveertig.
§ 10. De raming van opdrachten voor diensten omvat de totale vergoeding van de dienstverlener.
Voor de berekening van dit bedrag worden in aanmerking genomen :
1° verzekeringsdiensten : de te betalen premie en andere vormen van vergoeding;
2° bankdiensten en andere financiële diensten : te betalen honoraria, provisies en rente, alsmede andere vormen van vergoeding;
3° opdrachten betreffende een ontwerp : te betalen honoraria, provisies en andere vormen van vergoeding.
§ 11. In het geval van overheidsopdrachten voor diensten waarvoor geen totale prijs is vermeld, wordt voor de berekening van de geraamde waarde van de opdracht de volgende grondslag genomen :
1° bij opdrachten met een vaste looptijd die gelijk is aan of korter is dan achtenveertig maanden : de totale waarde voor de gehele looptijd;
2° bij opdrachten voor onbepaalde tijd of waarvan de looptijd langer is dan achtenveertig maanden : de maandelijkse waarde vermenigvuldigd met achtenveertig.
HOOFDSTUK 3. - Bekendmaking
Afdeling 1. - Algemene bekendmakingsregels
```

### public-procurement-award-royal-decree-2017-04-18 p-aef13f29d4e06ee3940a841a (context by lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 86. § 1. Wanneer een inschrijver, overeenkomstig de artikelen 34 en 79, § 2, de hoeveelheid van één of meer posten van de samenvattende opmeting of inventaris heeft verbeterd, ziet de aanbestedende overheid die wijzigingen na, verbetert ze zo nodig volgens eigen berekeningen en wijzigt desgevallend de opmetingen of inventarissen gevoegd bij de offertes.
Voor de inschrijver die een vermindering heeft voorgesteld met toepassing van artikel 79, § 2, 2°, wordt de totale prijs die overeenstemt met de aldus verminderde hoeveelheid een forfaitaire prijs, op voorwaarde en in de mate dat de aanbestedende overheid deze verbetering aanvaardt.
Wanneer de aanbestedende overheid de wijzigingen van een post met vermoedelijke hoeveelheden niet door eigen berekeningen kan nazien, brengt zij de voorgestelde verhoging of verlaging van de hoeveelheid terug tot de oorspronkelijke hoeveelheid van de opmeting of inventaris.
§ 2. Wanneer een inschrijver voor een willekeurige post van de samenvattende opmeting of de inventaris geen prijs heeft vermeld, kan de aanbestedende overheid hetzij de offerte als onregelmatig weren, hetzij ze behouden door de leemte aan te vullen met behulp van de volgende formule :
P = L x Y
X
waarbij dient te worden begrepen onder :
- P : de prijs van de post waarvoor de inschrijver geen prijs heeft vermeld;
- L : de verkregen waarde op basis van het rekenkundig gemiddelde van de prijs, desgevallend verbeterd door de aanbestedende overheid volgens artikel 34 en paragraaf 1 van dit artikel, die voor die post werd aangegeven door de inschrijvers die de prijs in hun samenvattende opmeting of inventaris hebben vermeld;
- Y : het totale bedrag van de opmeting of de inventaris van de inschrijver die voor de betrokken post geen prijs heeft vermeld, eventueel verbeterd op grond van de juist bevonden hoeveelheden voor elke post van de opmeting of de inventaris en overeenkomstig artikel 34 en paragraaf 1 van dit artikel;
- X : de verkregen waarde op basis van het rekenkundig gemiddelde van het totale bedrag van de opmeting of inventaris van alle inschrijvers die de prijs voor de betrokken post hebben vermeld, eventueel verbeterd op grond van de juist bevonden hoeveelheden voor elke post van de opmeting of de inventaris en overeenkomstig artikel 34, en paragraaf 1 van dit artikel zonder rekening te houden met de prijs die voor die post werd aangegeven.
Indien de inschrijver voor verschillende posten geen prijs heeft vermeld, wordt voor de berekening van de waarde van X geen rekening gehouden met de prijs die de andere inschrijvers voor die posten hebben vermeld.
Voor de berekening van de waarden L en X kan de aanbestedende overheid beslissen geen rekening te houden met de offertes die voor de betrokken post een abnormale prijs vermelden.
§ 3. Telkens er met toepassing van artikel 79, § 2, een leemte in de samenvattende opmeting of in de inventaris is aangevuld, gaat de aanbestedende overheid als volgt te werk :
1° ze onderzoekt de gegrondheid van die aanvulling en verbetert ze zo nodig volgens haar eigen bevindingen.
Indien de andere inschrijvers geen prijzen voor deze leemten hebben voorgesteld, worden deze prijzen, voor elke post, met het oog op de rangschikking van de offertes, volgens de onderstaande formule berekend en blijven ze behouden bij de definitieve verbetering van de offertes :
S = L x Y
X
waarbij dient te worden begrepen onder :
- S : de prijs van de leemte;
```

### public-procurement-award-royal-decree-2017-04-18 p-6cfa39dc41e3f81151c43f23 (cited by lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
- L : het eventueel door de aanbestedende overheid verbeterde bedrag voor de leemte in de samenvattende opmeting of de inventaris van de inschrijver die op de leemte heeft gewezen;
- X : het totale offertebedrag van dezelfde inschrijver, desgevallend verbeterd op grond van de juist bevonden hoeveelheden voor elke post van de samenvattende opmeting of inventaris en overeen-komstig artikel 34 en paragraaf 1 van dit artikel, zonder met de leemten rekening te houden;
- Y : het totale offertebedrag van de betrokken inschrijver die de leemte niet heeft vermeld, even-tueel verbeterd op grond van de juist bevonden hoeveelheden voor elke post van de samenvattende opmeting of de inventaris en overeenkomstig artikel 34 en paragraaf 1 van dit artikel, zonder met de leemte rekening te houden;
2° wanneer verscheidene inschrijvers dezelfde leemte hebben vermeld, worden L en X in de voormelde formule verkregen door het rekenkundig gemiddelde te nemen van de waarden L en X in de samenvattende opmeting of inventaris van die inschrijvers;
3° in de gevallen bedoeld in 1° en 2° wordt de eenheidsprijs van de leemte verkregen door het bedrag S te delen door de overeenstemmende hoeveelheid, zoals die eventueel door de aanbestedende overheid is verbeterd;
4° voor de berekening van de prijzen van een leemte overeenkomstig 1° en 2° kan de aanbestedende overheid beslissen geen rekening te houden met de offerte waarin voor die leemtepost een abnormale prijs is geboden.
Als geen enkele inschrijver een normale prijs heeft geboden voor die leemte, kan de aanbestedende overheid de opdracht gunnen zonder die post.
§ 4. Enkel voor de rangschikking van de offertes worden de hoeveelheden aanvaard door de aanbestedende overheid die groter zijn dan of gelijk zijn aan de hoeveelheden van de oorspronkelijke opmeting of inventaris, zonder onderscheid naar alle opmetingen of inventarissen gebracht.
Daarentegen spelen de wijzigingen die door de aanbestedende overheid aanvaard worden en die een vermindering van de hoeveelheden tot gevolg hebben, enkel in het voordeel van de inschrijvers die ze gemeld hebben en enkel in de mate dat hun verantwoording is aanvaard. Aldus :
1° wordt, indien de hoeveelheid voorgesteld door de inschrijver kleiner is dan de hoeveelheid aanvaard door de aanbestedende overheid, deze laatste hoeveelheid in de opmeting of inventaris gebracht;
2° wordt, indien de hoeveelheid voorgesteld door de inschrijver ligt tussen de hoeveelheid aanvaard door de aanbestedende overheid en de hoeveelheid van de oorspronkelijke opmeting of inventaris, de hoeveelheid voorgesteld door de inschrijver in de opmeting of inventaris gebracht;
3° wordt, indien de hoeveelheid voorgesteld door de inschrijver, groter is dan de hoeveelheid van de oorspronkelijke opmeting of inventaris, de door de inschrijver voorgestelde hoeveelheid teruggebracht tot de hoeveelheid van de oorspronkelijke opmeting of inventaris.
§ 5. Voor de toepassing van dit artikel houdt de aanbestedende overheid rekening met de verbeteringen die zijn voorgesteld in al dan niet regelmatige offertes die door geselecteerde of voorlopig geselecteerde inschrijvers overeenkomstig artikel 66, § 2, van de wet zijn ingediend.
HOOFDSTUK 6. - Gunning van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-06200130a8e28d20f6093f25 (context by lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 87. § 1. In het geval van vereiste of toegestane varianten wordt de economisch meest voordelige offerte bepaald op grond van één enkele rangschikking van de basisoffertes en de variantenoffertes overeenkomstig artikel 81 van de wet.
Indien vrije varianten mogen worden voorgesteld, bepaalt de aanbestedende overheid welke vrije varianten ze niet in aanmerking neemt. Op de andere vrije varianten is het vorige lid toepasselijk.
De aanbestedende overheid neemt de vereiste of toegestane opties in aanmerking en beslist welke vrije opties ze in aanmerking neemt voor de bepaling van de inschrijver met de economisch meest voordelige offerte. In geval van vereiste, toegestane of vrije opties die door de aanbestedende overheid in aanmerking worden genomen wordt de economisch meest voordelige offerte bepaald op grond van de rangschikking van de offertes verhoogd met de erin geboden economische voordelen.
Indien een inschrijver in strijd met artikel 48, § 3, aan een vrije of toegestane optie een meerprijs of een andere tegenprestatie heeft verbonden, wordt die vrije of toegestane optie buiten beschouwing gelaten voor zover zulks mogelijk is. Zo niet bevat zijn offerte een onregelmatigheid die overeenkomstig artikel 76 moet worden beoordeeld.
Wanneer inschrijvers conform artikel 50 een prijsvermindering of een verbeteringsvoorstel van hun offerte hebben gedaan, wordt, voor om het even welk perceel, de economisch meest voordelige regelmatige offerte bepaald rekening houdende met de prijsverminderingen of verbeteringsvoorstellen voor bepaalde gegroepeerde percelen en met het economisch meest voordelige geheel van alle percelen.
Wanneer de aanbestedende overheid toepassing maakt van artikel 49, eerste lid, 2°, en de inschrijver met de economisch meest voordelige regelmatige offerte niet voldoet aan het vereiste minimale niveau voor meerdere percelen, wordt hem enkel dat aantal percelen gegund waarvoor hij wel voldoet aan dat vereiste minimale niveau, met inachtneming van de voorkeurvolgorde als bedoeld in artikel 49, derde lid. Bij gebrek aan deze laatste houdt de aanbestedende overheid een loting tussen de percelen in kwestie waartoe de betrokkenen worden uitgenodigd.
§ 2. Wanneer verscheidene regelmatige offertes in gelijke mate als economisch meest voordelige worden beschouwd, vraagt de aanbestedende overheid de inschrijvers in kwestie met het oog op een beslissing schriftelijke prijsverminderingen of verbeteringsvoorstellen voor hun offerte in te dienen.
Zijn de offertes daarna nog gelijkwaardig, dan houdt de aanbestedende overheid een loting waartoe de betrokkenen worden uitgenodigd.
De onderhavige paragraaf is niet van toepassing op de elektronische veiling, in welk geval artikel 111, tweede lid, van toepassing is.
HOOFDSTUK 7. - Sluiting van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-3e020e9246d73532d5aa7a5f (context by lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 75. Overeenkomstig de modaliteiten bepaald in artikel 66, § 2, van de wet, kan de aanbestedende overheid, wanneer zij gebruik maakt van de openbare procedure, voor een opdracht waarvan het geraamd bedrag gelijk is aan of hoger ligt dan de drempels voor de Europese bekendmaking, overgaan tot het nazicht van de offertes na verificatie van de afwezigheid van uitsluitingsgronden en eerbiediging van de selectiecriteria op basis van het UEA. De aanbestedende overheid moet niettemin, alvorens hij van deze mogelijkheid gebruik maakt, de afwezigheid nagaan van fiscale en sociale schulden overeenkomstig artikel 68 van de wet en van de artikelen 62 en 63 van dit besluit alsook, in voorkomend geval, de in artikel 70 van de wet bedoelde corrigerende maatregelen evalueren.
Wat betreft de opdrachten waarvan de geraamde waarde lager ligt dan deze van de drempels voor de Europese bekendmaking kan de aanbestedende overheid in een openbare procedure of in een vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, overgaan tot het nazicht van de offertes. Vooraleer hij van deze mogelijkheid gebruikt maakt, moet de aanbestedende overheid :
1° de afwezigheid nagaan van fiscale en sociale schulden overeenkomstig artikel 68 van de wet en van de artikelen 62 en 63 van dit besluit;
2° in voorkomend geval, de in artikel 70 van de wet bedoelde corrigerende maatregelen evalueren.
In de overige gevallen slaat het nazicht van de regelmatigheid van de offertes slechts op de offertes van de geselecteerde inschrijvers.
```

### public-procurement-award-royal-decree-2017-04-18 p-fdf16eb5138a13f1a6b9b87a (cited by lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 76. § 1. De aanbestedende overheid gaat na of de offertes regelmatig zijn.
De offerte kan substantieel of niet substantieel onregelmatig zijn.
Een offerte is substantieel onregelmatig wanneer ze van aard is de inschrijver een discriminerend voordeel te bieden, tot concurrentievervalsing te leiden, de beoordeling van de offerte van de inschrijver of de vergelijking ervan met de andere offertes te verhinderen, of de verbintenis van de inschrijver om de opdracht onder de gestelde voorwaarden uit te voeren onbestaande, onvolledig of onzeker te maken.
De volgende onregelmatigheden worden met name als substantieel beschouwd :
1° de niet-naleving van het milieu-, sociaal of arbeidsrecht, voor zover deze niet-naleving strafrechtelijk gesanctioneerd wordt;
2° de niet-naleving van de vereisten bedoeld in de artikelen 38, 42, 43, § 1, 44, 48, § 2, eerste lid, 54, § 2, 55, 83 en 92 van dit besluit en in artikel 14 van de wet, voor zover zij verplichtingen bevatten ten aanzien van de inschrijvers;
3° de niet-naleving van de minimale eisen en de vereisten die als substantieel worden aangemerkt in de opdrachtdocumenten.
§ 2. De offerte die slechts een of meer niet-substantiële onregelmatigheden bevat die, zelfs gecumuleerd of gecombineerd, niet de in paragraaf 1, derde lid, bedoelde gevolgen teweeg brengen, wordt niet nietig verklaard.
§ 3. Wanneer gebruik wordt gemaakt van een openbare of niet-openbare procedure, verklaart de aanbestedende overheid de substantieel onregelmatige offerte nietig. Dit is ook het geval voor een offerte die meerdere niet-substantiële onregelmatigheden bevat wanneer de cumulatie of combinatie ervan de in paragraaf 1, derde lid, bedoelde gevolgen teweeg brengt.
§ 4. De onderhavige paragraaf is van toepassing op het regelmatigheidsonderzoek van de offertes die geen finale offertes zijn bij de opdrachten met een geraamde waarde gelijk aan of hoger dan de drempel voor de Europese bekendmaking waarbij gebruik wordt gemaakt van een procedure waarin onderhandelingen toegelaten zijn en onverminderd artikel 39, § 7, tweede lid, van de wet. Wanneer het een finale offerte betreft is paragraaf 3 van toepassing.
Wanneer een offerte die meerdere niet substantiële onregelmatigheden bevat die door hun cumulatie of combinatie de in paragraaf 1, derde lid, bedoelde gevolgen teweeg brengen, verschaft de aanbestedende overheid de inschrijver de mogelijkheid om deze onregelmatigheden te regulariseren vóór de onderhandelingen worden aangevat.
De aanbestedende overheid verklaart de offerte die een substantiële onregelmatigheid bevat nietig, behalve indien anders is bepaald in de opdrachtdocumenten. In dat laatste geval verschaft zij de inschrijver de mogelijkheid om een substantiële onregelmatigheid te regulariseren vóór de onderhandelingen worden aangevat, tenzij de aanbestedende overheid ten aanzien van de betreffende onregelmatigheid heeft aangegeven dat deze geen voorwerp kan uitmaken van regularisatie.
§ 5. De onderhavige paragraaf is van toepassing op het regelmatigheidsonderzoek van de offertes bij de opdrachten met een geraamde waarde lager dan de drempel voor de Europese bekendmaking waarbij gebruik wordt gemaakt van een procedure waarin onderhandelingen toegelaten zijn en onverminderd paragraaf 2 en artikel 39, § 7, tweede lid, van de wet. De aanbestedende overheid beslist om hetzij de substantieel onregelmatige offerte nietig te verklaren, hetzij om deze onregelmatigheid te laten regulariseren. Hetzelfde geldt indien de offerte meerdere niet-substantiële onregelmatigheden bevat, wanneer de cumulatie of combinatie ervan de in paragraaf 1, derde lid, bedoelde gevolgen teweeg brengt.
TITEL 2. - Gunning bij openbare of niet-openbare procedure
HOOFDSTUK 1. - Vorm en inhoud van de offerte
```

### public-procurement-award-royal-decree-2017-04-18 p-43a3f1a50a59e506f191d8ce (context by lk-cddd4a6c-e4b9-42a8-bd6c-228bc8e9437a)

```text
Art. 77. Als bij de opdrachtdocumenten een formulier is gevoegd voor het opmaken van de offerte en het invullen van de samenvattende opmeting of de inventaris, maakt de inschrijver daarvan gebruik. Doet hij dit niet, dan draagt hij de volle verantwoordelijkheid voor de volledige overeenstemming van de door hem aangewende documenten met het formulier.
```

