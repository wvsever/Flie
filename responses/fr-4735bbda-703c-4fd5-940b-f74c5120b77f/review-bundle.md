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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-09695e3d-577d-4202-abe7-f8eab2559607

- inputSha256: `85d5a197002df70683aed5e13bc374dab8e28d0bf5366228bf8bc2d1401a0d89`
- dependencyDigests: `{}`
- passages: regulation-987-2009/p-98e81908aeb0b5d2cc78e013 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (cited), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (cited), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-5fe1896c3c753b9515b4eb55 (context), regulation-2026-2359/p-1c90f872fc4fbe130f1544c3 (context), regulation-2026-2359/p-622834784ce283d907f058a7 (cited), regulation-2026-2359/p-9f47d9262e892844887f5fe9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09695e3d-577d-4202-abe7-f8eab2559607","kind":"amendment","title":"Regulation 987/2009 arts. 96-97: Regulation (EEC) No 574/72 is repealed from 1 May 2010, the date Regulation 987/2009 enters into force, but keeps legal effect for listed instruments; references to 574/72 are read as references to 987/2009","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-028f40dfd592b6be383566e4","quote":"Verordening (EEG) nr. 574/72 wordt met ingang van 1 mei 2010 ingetrokken."},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-028f40dfd592b6be383566e4","quote":"Verordening (EEG) nr. 574/72 blijft evenwel van kracht en behoudt haar rechtsgevolgen voor de toepassing van:"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-028f40dfd592b6be383566e4","quote":"zulks zolang die verordening niet wordt ingetrokken of gewijzigd"},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-028f40dfd592b6be383566e4","quote":"de Overeenkomst betreffende de Europese Economische Ruimte"},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-028f40dfd592b6be383566e4","quote":"moeten worden gelezen als verwijzingen naar de toepassingsverordening"},{"id":"e6","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-8bd48f146e30ee87d600803c","quote":"Met uitzondering van artikel 107 blijft Verordening (EEG) nr. 574/72 evenwel van kracht en behoudt zij haar rechtsgevolgen voor de toepassing van:"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-8bd48f146e30ee87d600803c","quote":"zijn de regels inzake de omrekening van valuta onderworpen aan artikel 90."},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-622834784ce283d907f058a7","quote":"artikel 96, leden 1 en 1 bis;"},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf die datum:"}],"actor":{"text":"EU legislator; institutions and persons applying the social security coordination rules.","evidenceIds":["e1","e6"]},"action":{"text":"Repeals Regulation (EEC) No 574/72 with effect from 1 May 2010; references to it in Directive 98/49/EC and other Community acts are to be read as references to Regulation 987/2009.","evidenceIds":["e1","e5"]},"exceptions":[{"text":"Regulation 574/72 remains in force and keeps its legal effects for Regulation 859/2003 (third-country nationals), Regulation 1661/85 (Greenland), and the EEA Agreement, the EC-Switzerland agreement and other agreements referring to it, as long as those are not amended or repealed.","evidenceIds":["e2","e3","e4"]},{"text":"From 1 November 2026 (Regulation (EU) 2026/2359; new art. 97, second paragraph, point 1(p)) art. 96(1), second subparagraph, keeps Regulation 574/72 in force for those instruments with the exception of its art. 107, and a new art. 96(1 bis) makes currency conversion for that legislation subject to art. 90 of Regulation 987/2009.","evidenceIds":["e11","e12","e13","e14"]}],"timing":[{"text":"Repeal and entry into force of Regulation 987/2009 on 1 May 2010. Art. 97 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates for the provisions that regulation amends.","evidenceIds":["e1","e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-9b7e7fe3ab3445ead0d18b6515227adc. Passage p-028f40dfd592b6be383566e4 is art. 96; art. 97 (p-b578b7262175ca22893f0d3e) is context.","Source: Regulation (EC) No 987/2009 as originally published (OJ L 284 of 30 October 2009, Dutch text; title passage p-09865cf122d02e3395ece789). Art. 97 (context passage p-b578b7262175ca22893f0d3e) originally set entry into force on 1 May 2010. Checked 8 December 2026: the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; according to EUR-Lex the last one before 1 November 2026) is the current wording and lists the amending Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492; the consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) adds Regulation (EU) 2026/2359 (regulation-2026-2359, in force 1 November 2026), which replaces art. 97 with staggered application dates. That 2026 consolidation already prints wording that applies only from 2 November 2028 (for example arts. 14 to 16) without marking it as not yet applicable, so it is not cited here as current law. Regulation 883/2004 is archived in versions consolidated to 31 July 2019 and to 1 November 2026.","EU regulation, directly applicable in every Member State (art. 97); no national transposition or binding royal decree is involved.","The EEA and Swiss agreements were later updated: EEA Joint Committee Decision No 76/2011 (eea-joint-committee-decision-76-2011) took Regulations 883/2004 and 987/2009 into the EEA Agreement and states that Regulations 1408/71 and 574/72 are to be deleted from it; EU-Switzerland Joint Committee Decision No 1/2012 (eu-switzerland-joint-committee-decision-1-2012) replaced Annex II so that Regulations 883/2004 and 987/2009 apply with Switzerland (part A of the consolidated Annex II still lists Regulations 1408/71 and 574/72 as items 3 and 4, not read further). See the separate propositions on those decisions; the EEA decision's entry-into-force date is not in the archived text.","For Flie: posting certificates issued under the old regime (E101 forms) belong to the period before 1 May 2010; current certificates under 987/2009 are the A1 attestation (art. 19, not in this package).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e9","e10","e13","e6"],"note":"Art. 96(1) and (1 bis) of Regulation 987/2009 apply in the wording of Regulation (EU) 2026/2359 from 1 November 2026: published on 27 October 2026, in force on the first day of the next month (art. 3; new art. 97, point 1(p)). The repeal of Regulation 574/72 itself, with the other exceptions, applies from 1 May 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-986c69ac-3c83-4957-8216-c064250dc5c7

- inputSha256: `92e15f62ebd17e4e41b6222a508dde535370d78948f0cc4bb1886d89a01da31b`
- dependencyDigests: `{"lk-0c983594-9785-4a56-a9bb-6df8d6bef4f3": "b8cd92a78be74d943ebb46c1fd9a148b29199f41a1622a8300024a532ca289d5"}`
- passages: regulation-987-2009/p-7e80022cbe5140351ed85eed (context), regulation-987-2009/p-36d2b74a6f81793c8514ba77 (cited), regulation-987-2009/p-14da2dcabc8480d9c6486e45 (context), regulation-987-2009-consolidated-2018-01-01/p-b3ecd9cff82655642e8d4f6e (context), regulation-987-2009-consolidated-2018-01-01/p-6b97a8d0a93e89297d428f9f (cited), regulation-987-2009-consolidated-2018-01-01/p-e79babf6a7260bc65ec7014f (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (context), regulation-883-2004/p-104fc250d549b287976c612f (context), regulation-883-2004/p-aa0b61fbb52c8888be5777f8 (cited), regulation-883-2004/p-6ac6661fe02f41f701c7f4d5 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-9f47d9262e892844887f5fe9 (context), regulation-2026-2359/p-0058c39a454565d0ed93ac6c (cited), regulation-2026-2359/p-968fa0415d14dd04dbba8acd (context), regulation-2026-2359/p-7478eac879f9585eb29ffa0d (context), regulation-2026-2359/p-05c42a6d7b67f3a66b58ab11 (cited), regulation-2026-2359/p-bf6124462938c9af618f3c2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-986c69ac-3c83-4957-8216-c064250dc5c7","kind":"definition","title":"Regulation 987/2009 art. 14(2): for the posting rule of art. 12(1) of Regulation 883/2004, an employer 'normally carries out its activities' in its Member State of establishment only if it normally carries out substantial activities there, other than purely internal management activities, assessed on all criteria characterising its activities and tailored to each employer and the real nature of the activities","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"Voor de toepassing van artikel 12, lid 1, van de basisverordening hebben de woorden „die daar zijn werkzaamheden normaliter verricht” betrekking op een werkgever die normaliter op het grondgebied van de lidstaat waar hij is gevestigd"},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"substantiële werkzaamheden verricht die verder gaan dan louter intern beheer"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"Dit wordt vastgesteld aan de hand van alle criteria die de door de werkgever uitgevoerde werkzaamheden kenmerken."},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"De ter zake dienende criteria moeten zijn toegesneden op de specifieke kenmerken van elke werkgever en de ware aard van de werkzaamheden."},{"id":"e5","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-6b97a8d0a93e89297d428f9f","quote":"De ter zake dienende criteria moeten zijn toegesneden op de specifieke kenmerken van elke werkgever en de ware aard van de werkzaamheden."},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-aa0b61fbb52c8888be5777f8","quote":"voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht"},{"id":"e8","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-0058c39a454565d0ed93ac6c","quote":"artikel 14, leden 1, 1 bis, 3, 5 bis, 10 en 12;"},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-05c42a6d7b67f3a66b58ab11","quote":"voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht"}],"actor":{"text":"Employer that posts an employee from the Member State where it is established, and the institutions applying art. 12(1) of Regulation 883/2004.","evidenceIds":["e1"]},"action":{"text":"For the purposes of art. 12(1) of Regulation 883/2004, the words 'which normally carries out its activities there' refer to an employer that normally carries out substantial activities, other than purely internal management activities, in the territory of the Member State in which it is established. This is determined by taking account of all criteria characterising the activities carried out by the employer; the relevant criteria must be suited to the specific characteristics of each employer and the real nature of the activities carried out.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Scope: the paragraph applies only for the purposes of art. 12(1) of Regulation 883/2004 (posted employees), and thus only to persons within the personal scope of that Regulation (art. 2(1)).","evidenceIds":["e1","e6","e7"]}],"timing":[{"text":"Regulation 987/2009 applies from 1 May 2010 (art. 97). Art. 97 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates only for the provisions that regulation amends.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Art. 14(2) is not among the paragraphs of art. 14 that Regulation (EU) 2026/2359 replaces or inserts (paragraphs 1, 1 bis, 3, 5 bis, 10 and 12). The replaced art. 12(1) of Regulation 883/2004, applying from 2 November 2028, keeps the words the paragraph defines.","evidenceIds":["e13","e14"]}],"limitations":["Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-36d2b74a6f81793c8514ba77 is art. 14 of Regulation 987/2009; only paragraph 2 is stated here. Paragraph 1 (persons recruited with a view to posting) is in lk-9e807063-b79a-4e34-981a-9bfc50510ff7. The self-employed counterpart (art. 14(3)) is not stated here.","Source: Regulation (EC) No 987/2009 as published (OJ L 284 of 30 October 2009, Dutch text, regulation-987-2009) and the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; the last one before 1 November 2026), which shows the amendments by Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492. Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026) replaces art. 97 with staggered application dates; the archived consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition is involved.","Art. 14(2) reads the same in the 2009 text and in the consolidation of 1 January 2018 (passage p-6b97a8d0a93e89297d428f9f).","The archived texts list no specific criteria for substantial activities beyond this general rule; Administrative Commission decisions and guidance (for example Decision A2) were not read and are not binding law here.","For Flie: relevant to posting abroad and to foreign employers' workers on Belgian sites (A1 attestation and Limosa context); Flie does not assess whether an employer carries out substantial activities and must not present a worker as covered by one State's legislation as a confirmed fact.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w13-df7f-imp): split from the compound record lk-757e2ca5-bd6a-4c0c-a228-4eec1f89d570, which the blind Opus initial reviews run-lr5-opus-w13-df7f-a and -b found joined independently amendable rules; this record states art. 14(2), now with its third sentence (criteria tailored to each employer and the real nature of the activities) that the original omitted. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-757e2ca5-bd6a-4c0c-a228-4eec1f89d570","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"DEFINES","target":"lk-0c983594-9785-4a56-a9bb-6df8d6bef4f3","evidenceIds":["e1","e2"],"note":"Art. 14(2) of Regulation 987/2009 defines 'which normally carries out its activities there' in art. 12(1) of Regulation 883/2004."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e8","e10"],"note":"Art. 97 of Regulation 987/2009: in force on 1 May 2010; the new art. 97 repeats that date. The archived consolidations show no amendment of art. 14(2). The quoted words of art. 12(1) of Regulation 883/2004 only name the term that art. 14(2) defines."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35

- inputSha256: `e0a6c13b78d013bbe5f374dfa0532f22449292975f2746cfc52e7a186dd5c75e`
- dependencyDigests: `{}`
- passages: regulation-987-2009-consolidated-2018-01-01/p-b3ecd9cff82655642e8d4f6e (context), regulation-987-2009-consolidated-2018-01-01/p-6b97a8d0a93e89297d428f9f (cited), regulation-987-2009-consolidated-2018-01-01/p-e79babf6a7260bc65ec7014f (context), regulation-987-2009/p-7e80022cbe5140351ed85eed (context), regulation-987-2009/p-36d2b74a6f81793c8514ba77 (cited), regulation-987-2009/p-14da2dcabc8480d9c6486e45 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (context), regulation-883-2004/p-aa0b61fbb52c8888be5777f8 (context), regulation-883-2004/p-6ac6661fe02f41f701c7f4d5 (cited), regulation-883-2004/p-5b99923963b30b8d530ff1fa (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-9f47d9262e892844887f5fe9 (context), regulation-2026-2359/p-0058c39a454565d0ed93ac6c (cited), regulation-2026-2359/p-968fa0415d14dd04dbba8acd (context), regulation-987-2009-consolidated-2018-01-01/p-cf8e30b6a6f68ad424299697 (cited), regulation-987-2009-consolidated-2018-01-01/p-1de7dd49017a82ab24f308d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35","kind":"definition","title":"Regulation 987/2009 art. 14(5), (5 ter) and (7): a person 'normally pursues an activity as an employed person in two or more Member States' when he or she, simultaneously or alternately, for the same or different undertakings or employers, pursues one or more separate activities in two or more Member States; marginal activities are disregarded; the duration of the activity (permanent, or ad hoc or temporary) distinguishes this from posting","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-6b97a8d0a93e89297d428f9f","quote":"iemand die gelijktijdig of afwisselend, voor dezelfde onderneming of werkgever of voor verschillende ondernemingen of werkgevers, op het grondgebied van twee of meer lidstaten één of meer afzonderlijke werkzaamheden uitoefent"},{"id":"e2","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-6b97a8d0a93e89297d428f9f","quote":"Voor de toepassing van artikel 13, lid 1, van de basisverordening wordt onder degene die „in twee of meer lidstaten werkzaamheden in loondienst pleegt te verrichten” verstaan"},{"id":"e3","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-6b97a8d0a93e89297d428f9f","quote":"worden marginale werkzaamheden buiten beschouwing gelaten"},{"id":"e4","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-6b97a8d0a93e89297d428f9f","quote":"Artikel 16 van de uitvoeringsverordening is op alle onder dit artikel bedoelde gevallen van toepassing."},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"is de duur van de werkzaamheid in een of meer lidstaten (of zij permanent, dan wel ad hoc of tijdelijk van aard is) doorslaggevend"},{"id":"e6","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"de in de arbeidsovereenkomst bepaalde arbeidsplaats"},{"id":"e7","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"Daartoe wordt een algemene beoordeling verricht van alle relevante feiten"},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e9","sourceId":"regulation-883-2004","passageId":"p-6ac6661fe02f41f701c7f4d5","quote":"Op degene die in twee of meer lidstaten werkzaamheden in loondienst pleegt te verrichten, is van toepassing:"},{"id":"e10","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-0058c39a454565d0ed93ac6c","quote":"artikel 14, leden 1, 1 bis, 3, 5 bis, 10 en 12;"},{"id":"e16","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-cf8e30b6a6f68ad424299697","quote":"02009R0987 — NL — 01.01.2018 — 007.001"}],"actor":{"text":"Employee who works in two or more Member States, his or her employer or employers, and the institutions applying art. 13(1) of Regulation 883/2004.","evidenceIds":["e2","e9"]},"action":{"text":"For the purposes of art. 13(1) of Regulation 883/2004, a person who 'normally pursues an activity as an employed person in two or more Member States' is a person who, simultaneously or alternately, for the same undertaking or employer or for various undertakings or employers, exercises one or more separate activities in two or more Member States (art. 14(5)). Marginal activities are disregarded when the applicable legislation is determined under art. 13 of Regulation 883/2004, and art. 16 of Regulation 987/2009 (the procedure) applies to all cases under art. 14 (art. 14(5 ter)).","evidenceIds":["e2","e1","e3","e4"]},"conditions":[{"text":"To distinguish these activities from posting under art. 12(1) and (2) of Regulation 883/2004, the duration of the activity in one or more Member States (whether permanent, or ad hoc or temporary) is decisive; an overall assessment of all relevant facts is made, including, for an employed person, the place of work as defined in the employment contract (art. 14(7)).","evidenceIds":["e5","e6","e7"]},{"text":"Scope: the definition applies for the purposes of art. 13(1) of Regulation 883/2004 (persons normally employed in two or more Member States) and thus only to persons within the personal scope of that Regulation (art. 2(1)).","evidenceIds":["e2","e9","e8"]}],"timing":[{"text":"Regulation 987/2009 applies from 1 May 2010 (art. 97). Art. 97 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates only for the provisions that regulation amends.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Art. 14(5), (5 ter) and (7) are not among the paragraphs of art. 14 that Regulation (EU) 2026/2359 replaces or inserts (paragraphs 1, 1 bis, 3, 5 bis, 10 and 12).","evidenceIds":["e15"]}],"limitations":["Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Art. 14(5) was replaced and art. 14(5 bis) and (5 ter) were inserted by Regulation (EU) No 465/2012; they are quoted from the consolidation of 1 January 2018 (passage p-6b97a8d0a93e89297d428f9f). Paragraph 7 reads the same in the 2009 text and in that consolidation. The self-employed definition (art. 14(6)), the seat or place of business (art. 14(5 bis), replaced from 2 November 2028) and the substantial-part test (art. 14(8) to (10), in lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2) are not stated here.","Source: Regulation (EC) No 987/2009 as published (OJ L 284 of 30 October 2009, Dutch text, regulation-987-2009) and the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; the last one before 1 November 2026), which shows the amendments by Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492. Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026) replaces art. 97 with staggered application dates; the archived consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition is involved.","For Flie: hours per country could be summarised for the administrator as information for the competent institution; Flie must not decide the applicable legislation.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w13-df7f-imp): split from the compound record lk-7cefa671-f189-4ecf-8a5a-80f3b3461a59, which the blind Opus initial reviews run-lr5-opus-w13-df7f-a and -b found joined independently amendable rules; this record states art. 14(5), (5 ter) and (7), now with the second sentence of art. 14(5 ter). The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7cefa671-f189-4ecf-8a5a-80f3b3461a59","evidenceIds":["e1","e3","e5","e6"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e16","e10"],"note":"Date of the archived consolidation of Regulation 987/2009 that prints art. 14(5) and (5 ter) in the quoted wording. That wording comes from Regulation (EU) No 465/2012, published on 8 June 2012, whose own start date is not archived, so it applied earlier, probably from 2012. Art. 14(7) applies from 1 May 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-10bfa891-38fc-45d1-8197-ad9b8544843e

- inputSha256: `cbbfbd75286f7762bde400d55a3b72c2aaae3b5e2b1914009daa887cea1d325f`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-01cf067b73faa0c2a08d2e3b (context), rva-infoblad-e21-construction-economic/p-ee2db0e5cc7af81b70ab3567 (cited), rva-infoblad-e21-construction-economic/p-f54da206ca9853b954ccb77b (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-24ff689884090c6293b2da58 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (context), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-c3624729bfc897cf1b9fdc2a (context), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-e1284fecd2c3c20e13fb78f6 (cited), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-f43e47e11619447b8acc12d6 (cited), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-6ae2e016edb0232bc65faaac (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10bfa891-38fc-45d1-8197-ad9b8544843e","kind":"financial","title":"Act of 3 July 1978, art. 51, § 7, fourth paragraph, and royal decree of 3 May 1999, art. 2: wage due by an employer that complied neither with the notice formalities nor with the monthly first-day communication for economic unemployment of manual workers (seven days normal wage, seven more days normal wage, then normal wage capped at the unemployment wage ceiling); RVA leaflet E21 as guidance","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ee2db0e5cc7af81b70ab3567","quote":"Indien u de voorziene werkloosheid niet meedeelt en u de 1ste effectieve werkloosheidsdag niet of voortijdig meedeelt, moet u:"},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ee2db0e5cc7af81b70ab3567","quote":"voor de eerste 7 dagen (niet beperkt tot de lopende maand): het normale loon betalen;"},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ee2db0e5cc7af81b70ab3567","quote":"voor de volgende 7 dagen (niet beperkt tot de lopende maand): het normale loon betalen;"},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-ee2db0e5cc7af81b70ab3567","quote":"voor de rest van de maand: het begrensd loon betalen (*)."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.)"},{"id":"e7","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-4d16087473c60ef80c6e9091","quote":"Laatste update : 1.09.2026"},{"id":"e8","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"},{"id":"e9","sourceId":"rva-t66-temporary-unemployment-amount-archive-2025-06-13","passageId":"p-e1284fecd2c3c20e13fb78f6","quote":"Laatste update : 01.02.2025"},{"id":"e10","sourceId":"rva-t66-temporary-unemployment-amount-archive-2025-06-13","passageId":"p-f43e47e11619447b8acc12d6","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand"},{"id":"e11","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e12","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"De werkgever die zich niet gedraagt naar de in artikel 51,"},{"id":"e13","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;"},{"id":"e14","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;"},{"id":"e15","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49,"},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"eerste lid, of]3 van artikel 50, derde lid.)"},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"}],"actor":{"text":"The employer of manual workers whose contracts are suspended for lack of work for economic reasons under art. 51 of the Act of 3 July 1978, that complied neither with the notice formalities referred to in art. 51, § 7, first paragraph (§§ 1, 2 and 5), nor with the monthly electronic communication of the first day of actual suspension of art. 51, § 3quater (art. 51, § 7, third paragraph).","evidenceIds":["e5","e16","e17","e12"]},"action":{"text":"Pays the worker the normal wage within the meaning of art. 56 of the Act for seven days from the first day of actual suspension; then the normal wage for the days of actual suspension in the following seven days; then, for further days of actual suspension, the normal wage capped at the wage ceiling used to calculate unemployment benefits (art. 51, § 7, fourth paragraph, of the Act; art. 2 of the royal decree of 3 May 1999, which sets the amount the Act leaves to the King).","evidenceIds":["e5","e13","e14","e11"]},"conditions":[{"text":"If the employer complies late with the § 3quater communication, the wage duty covers only the period before the communication (art. 51, § 7, fourth paragraph, last sentence).","evidenceIds":["e6"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): the leaflet applies this cumulative sanction where the planned unemployment was not communicated and the first effective day was communicated 'niet of voortijdig' (not or prematurely), so it treats a premature first-day communication as a missing one. No binding text read states this reading.","evidenceIds":["e1"]}],"exceptions":[{"text":"No § 3quater communication is due for a worker for whom, in the same calendar month, a communication was already made under art. 49, § 2, first paragraph (technical disruption), or art. 50, third paragraph (bad weather), of the Act; in that case there is no § 3quater failure for that month and this cumulative sanction does not arise from it.","evidenceIds":["e18","e19"]}],"timing":[{"text":"Art. 51, § 7, third and fourth paragraphs, are in force since 1 January 1999 (Act of 26 March 1999); the royal decree of 3 May 1999 is in force since 1 October 1999.","evidenceIds":["e20","e15"]}],"quantities":[{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): the first 7 days and the next 7 days at normal wage are 'not limited to the current month', and the capped wage is due 'for the rest of the month'. The royal decree of 3 May 1999 states no month limit for the capped wage, so the month limit rests on the leaflet alone.","evidenceIds":["e2","e3","e4"]},{"text":"The capped wage after the 7 + 7 days is the normal wage capped at the ceiling for unemployment benefits (royal decree of 3 May 1999, art. 2, legislation); RVA sheet T66 (guidance) gives that ceiling as EUR 3,571.18 a month, indexed on 1 September 2026, and EUR 3,432.38 in its version of 1 February 2025.","evidenceIds":["e11","e7","e8","e9","e10"]}],"limitations":["Leading texts: art. 51, § 7, of the Act of 3 July 1978 (employment-contracts-act-1978, archived Justel consolidation updated to 15 June 2026; section signs are damaged in the extraction, so quotes stop before them) and arts. 2 and 3 of the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03, Justel, no amendment shown); both were read. The RVA leaflet E21 (archived update of 18 March 2025) and RVA sheet T66 are guidance and are cited only for the points labelled as guidance. The PC 124 royal decree of 30 July 2010 sets the notice formalities to which § 7, first paragraph, refers through § 1; those formalities are in other records.","Later versions of the leaflet and of T66 were not verified.","Follow-up 2026-12-09: legal basis added as evidence: art. 51, § 7, fourth paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, archived). The Act is read in the archived Justel consolidated text (employment-contracts-act-1978, updated to 15 June 2026); section signs are damaged in the extraction, so quotes start after them. Documentation-only difference: the Act gives seven days of normal wage and then a normal wage set by the King for the following suspended days; the leaflet reads this as 7 plus 7 days of normal wage (cumulative) and then a capped wage for the rest of the month. The second seven days at normal wage and the month limit are not in the Act text read; the King's implementing definition is the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03, archived; see the next limitation). No Flie behaviour depends on it (Flie does not compute these sanctions).","Follow-up 2026-12-09: the royal decree of 3 May 1999 setting the normal wage for art. 51, § 7, third and fourth paragraphs, is archived as `normal-wage-economic-unemployment-royal-decree-1999-05-03` (Justel, in force 1 October 1999, no amendment shown) and was read now. Its art. 2 (employer that does not comply with art. 51, § 7, first and third paragraphs) requires the normal wage within the meaning of art. 56 for seven days from the first day of actual suspension, the normal wage for the following seven days of actual suspension, and afterwards the normal wage capped at the wage ceiling used to calculate unemployment benefits. This confirms the leaflet's 7 + 7 days at normal wage and the capped wage that follows. The decree does not limit the capped wage to 'the rest of the month' and states no euro amount; those remain the leaflet's statements (guidance). Claims unchanged.","Follow-up 2026-12-10: RVA sheet T66 (rva-infosheet-t66-temporary-unemployment-benefit-amount, guidance, update of 1 September 2026) and its archive copy of 13 June 2025 (rva-t66-temporary-unemployment-amount-archive-2025-06-13, update of 1 February 2025) are now archived and read. They give the wage ceiling for unemployment benefits as EUR 3,571.18 a month (indexed on 1 September 2026) and EUR 3,432.38 a month before that; neither gives EUR 3,500.99, whose source stays unknown (register row 36; row 46 compares T66 with the RVA amounts page). All three figures are guidance; the royal decree of 3 May 1999 caps the wage at that ceiling without a euro amount.","Fable review 2026-12-10: the first limitation still said the underlying law was not re-read, although art. 51, § 7 and the royal decree of 3 May 1999 are quoted since 9 December 2026; it now says which texts were read. The royal decree of 3 May 1999 (law) confirms the leaflet's seven plus seven days at normal wage and the capped wage after them, so the law and the leaflet no longer differ on those points; the leaflet's 'rest of the month' and the euro amounts remain guidance. Claims and evidence unchanged.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w14-2098-a and -b; b found the leaflet still leading), the record is restated with the law leading: title, actor and action now come from art. 51, § 7, fourth paragraph, of the Act and art. 2 of the royal decree of 3 May 1999; the leaflet's 'rest of the month' and 'premature equals none' readings are labelled as guidance; the § 3quater monthly exemption was added as an exception and the in-force dates as timing. The euro amounts stay guidance. The earlier limitations below the first two are kept as history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e8","e15","e20","e21"],"note":"The record states the unemployment wage ceiling of EUR 3,571.18, which RVA sheet T66 (guidance) gives as indexed on 1 September 2026; that is the latest start among the parts stated. The binding rule is older: art. 51, § 7, of the Act of 3 July 1978 from 1 January 1999, the Royal Decree of 3 May 1999 from 1 October 1999, and the current § 3quater wording from 1 October 2012. For earlier periods the rule applied with a lower ceiling."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The wage ceiling of EUR 3,571.18 changes with each indexation; the next date is not archived."},"verifiedOn":"2026-12-24"}}
```

## lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e

- inputSha256: `dfd55792ec2eec5745fa7ee9f0507ed39e418fbbaf5b53c6d7b97242e9936d9c`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-63c7ca546754f59b2ac35c1c (context), rva-infoblad-e21-construction-economic/p-2a01b3700fdaa97870e42bb3 (cited), rva-infoblad-e21-construction-economic/p-37d9747fe69ddd0976ce9f89 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e","kind":"obligation","title":"Act of 3 July 1978 art. 51 § 5: a new notice to the workers and a new communication to the RVA each time the employer increases the planned unemployment days or moves from partial work to full suspension (PC 124; RVA E21 practice marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-2a01b3700fdaa97870e42bb3","quote":"Indien u binnen een aangekondigde regeling het aantal werkloosheidsdagen wenst te verhogen of wenst over te gaan van een regeling van gedeeltelijke arbeid naar volledige schorsing, dan moet u daarvan aan alle partijen (behalve aan de ondernemingsraad) een nieuwe kennisgeving/mededeling doen."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-2a01b3700fdaa97870e42bb3","quote":"Opgelet: Bij een verhoging van het aantal werkloosheidsdagen, moet u steeds de einddatum respecteren zoals opgegeven in de oorspronkelijke mededeling."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-2a01b3700fdaa97870e42bb3","quote":"Enkel indien u een einde maakt aan de mededeling, vervalt de einddatum en kan u een volledig nieuwe regeling laten ingaan"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen"},{"id":"e11","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"}],"actor":{"text":"Employer in the construction joint committee (PC 124; royal decree of 30 July 2010, art. 1, in force 3 September 2010) that has announced an economic-unemployment regime for manual workers under art. 51 of the Act.","evidenceIds":["e7","e11","e4"]},"action":{"text":"Each time it increases the originally planned number of unemployment days or moves from a partial-work regime to full suspension, must comply again with art. 51 § 1 or § 2 (art. 51 § 5): for PC 124 a new notice to the workers under art. 2 of the royal decree of 30 July 2010 and, on the same day, an electronic communication of it to the RVA (art. 51 § 1, third paragraph). E21 states the same.","evidenceIds":["e4","e6","e8","e9","e1"]},"conditions":[{"text":"The duration of the suspension or partial-work regime is counted on the duration stated in the employer's notice (art. 51 § 6, first paragraph). E21 reads this as: when days are increased, the end date of the original communication must still be respected, and only ending the communication (art. 51 § 6, second paragraph) removes that end date and allows a wholly new regime.","evidenceIds":["e5","e2","e3"]},{"text":"Guidance only (E21): the new notice and communication go to all parties except the works council. Art. 51 § 5 refers to §§ 1 or 2; whether the same-day information of the works council or union delegation on the economic reasons (§ 2bis) is required again for a § 5 notice is not stated in the Act and stays unknown.","evidenceIds":["e1","e10"]}],"timing":[{"text":"PC 124 notice periods (royal decree of 30 July 2010, art. 2): for full suspension at the latest four working days in advance so that the suspension can start on the fifth day; for partial work at least seven days in advance, the day of posting not included. The communication to the RVA is made on the day of the posting or individual notice (art. 51 § 1, third paragraph).","evidenceIds":["e8","e9","e6"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Binding texts read: art. 51 §§ 1, 2bis, 5 and 6 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026) and arts. 1, 2 and 6 of the royal decree of 30 July 2010. The PC 124 notice periods and form are also recorded in lk-742b6ea0-c85c-451b-a551-3b5b56f56587 and lk-a6280b58-3113-428d-9920-2a4757b43f3b.","The wage consequence of not complying with § 5 (normal wage for seven days, art. 51 § 7, first paragraph) is not restated here.","LR5 improvement 2026-12-16: after two blind Opus reviews (run-lr5-opus-w14-955a-a and -b) art. 51 §§ 5 and 6 of the Act and art. 2 of the royal decree of 30 July 2010 now lead; the works-council exclusion is marked as E21 guidance with the § 2bis question left unknown; the stale limitation that the law was not re-read is removed.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e12","e11"],"note":"Art. 51 of the Act of 3 July 1978: the electronic communication to the RVA comes from art. 7 of the Act of 4 July 2011, in force 1 October 2011. That is the latest start among the binding parts stated. Paragraph 5 itself is older, and the PC 124 Royal Decree of 30 July 2010 applies from 3 September 2010. The RVA leaflet cited as guidance is from 2025; the start of that practice is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7807b663-3b08-4768-997a-bc91aacc326b

- inputSha256: `d7e85f1734777db19afe606df17b9754d64e1b477e691dab6c144b3de30850ec`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-ee2db0e5cc7af81b70ab3567 (context), rva-infoblad-e21-construction-economic/p-f54da206ca9853b954ccb77b (cited), rva-infoblad-e21-construction-economic/p-8e365ffeb9fcee294e3099d9 (context), unemployment-royal-decree-1991/p-a1ce8706e68be2c9c2d54e9d (context), unemployment-royal-decree-1991/p-7dbdcf88602cf0cecf45196f (cited), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-dd58af1c800a99713784ece4 (context), unemployment-royal-decree-1991/p-d7eaf4da05e9ae92efb99919 (cited), unemployment-royal-decree-1991/p-82c473858e35f16dc6c103e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7807b663-3b08-4768-997a-bc91aacc326b","kind":"exception","title":"Unemployment royal decree art. 42bis: a full-time or voluntary part-time worker who becomes temporarily unemployed is admitted to benefits with exemption from the waiting period (from 1 July 2022; reference amended from 1 March 2026; RVA E21 wording marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f54da206ca9853b954ccb77b","quote":"Werknemers die vanaf 01.07.2022 tijdelijk werkloos worden gesteld wegens economische oorzaken, hebben onmiddellijk recht op uitkeringen en moeten niet voldoen aan toelaatbaarheidsvoorwaarden."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f54da206ca9853b954ccb77b","quote":"De gebruikelijke vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o. a. arbeidsgeschikt zijn, de voorwaarden voor de uitoefening van een nevenactiviteit ...)."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"wordt de voltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"In afwijking van artikel 33 wordt de vrijwillig deeltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"Moet evenmin wachttijdvoorwaarden vervullen de leerling bedoeld in artikel 27,"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"die tijdelijk werkloos wordt gesteld en alternerend onderwijs of onderwijs met beperkt leerplan of een erkende deeltijdse opleiding of een alternerende opleiding volgt zonder nog onderworpen te zijn aan de leerplicht."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(1)<KB 2022-07-07/01, art. 2, 302; Inwerkingtreding : 01-07-2022>"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(2)<W 2025-07-18/06, art. 113, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-d7eaf4da05e9ae92efb99919","quote":"tekstbijwerking tot 14-10-2026"}],"actor":{"text":"A full-time worker, or a voluntary part-time worker, who becomes temporarily unemployed, whatever the cause of the temporary unemployment (the article is not limited to economic reasons); in construction, for example, a manual worker placed in economic temporary unemployment.","evidenceIds":["e3","e4","e1"]},"action":{"text":"Is admitted to unemployment benefits with exemption from the waiting period, by derogation from art. 30 (full-time) or art. 33 (voluntary part-time) of the royal decree of 25 November 1991 (art. 42bis, first paragraph).","evidenceIds":["e3","e4"]},"conditions":[{"text":"Only the waiting period is waived; the other conditions of the decree for admission and compensation still apply. E21 words this as 'no admissibility conditions' and names as still applicable the usual compensability conditions (e.g. fitness for work, rules on secondary activities); that wording is guidance and broader than the decree.","evidenceIds":["e3","e1","e2"]},{"text":"An apprentice within art. 27, 2°, c, who is placed in temporary unemployment while following alternating or limited-curriculum education or an approved part-time or alternating training, and who is no longer subject to compulsory education, need not meet waiting-period conditions either (art. 42bis, second paragraph).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Art. 42bis was inserted by the royal decree of 7 July 2022 (art. 2), in force 1 July 2022; the reference in its first sentence ('van artikel 30') was amended by the Act of 18 July 2025 (art. 113), in force 1 March 2026. Consolidated text updated to 14 October 2026. E21 also gives 1 July 2022.","evidenceIds":["e7","e8","e9","e1"]}],"limitations":["Guidance source: RVA/ONEM employer leaflet E21 on economic temporary unemployment in construction (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025). It describes RVA practice, is cited only for the points marked as guidance and is not law; later versions of the leaflet were not checked.","Binding text read: art. 42bis of the royal decree of 25 November 1991 (unemployment-royal-decree-1991, Justel consolidated text updated to 14 October 2026). The waiting-period conditions of arts. 30 and 33 themselves (changed from 1 March 2026) are recorded in lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e and are not restated here.","Benefit entitlement is decided by the RVA and the payment institutions; Flie does not establish entitlement.","LR5 improvement 2026-12-16: after two blind Opus reviews (run-lr5-opus-w14-955a-a and -b) art. 42bis now leads; the scope is widened to every worker who becomes temporarily unemployed (not only for economic reasons), the rule is limited to the waiting period, the apprentice paragraph and the 1 March 2026 amendment are added, and the leaflet's 'no admissibility conditions' is marked as guidance; the stale limitations that the law and its continued force were not verified are removed.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e8"],"note":"Start of the current wording of art. 42bis of the royal decree of 25 November 1991, last changed by art. 113 of the Programme Act of 18 July 2025 according to the Justel footnote. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67

- inputSha256: `8a63b41689f2a63ffe8b1cccccf41c80860158eb36158c4a2c610ca02640f33a`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-8fc32d3a07b756e99463e99a (context), rva-infoblad-e21-construction-economic/p-8eb4836635779f3cbf047c73 (cited), rva-infoblad-e21-construction-economic/p-0c32fb329a34283647e0ab8c (context), rva-infoblad-e21-construction-economic/p-a42a60bcfe9dbc152f0f14db (context), rva-infoblad-e21-construction-economic/p-c9607fbe840456fc2f8e159e (cited), rva-infoblad-e21-construction-economic/p-196dc0018b5d52c865b674d1 (context), unemployment-royal-decree-1991/p-0b9ae8025705010d443c2273 (context), unemployment-royal-decree-1991/p-03f9c371ff57b0670446cdde (cited), unemployment-royal-decree-1991/p-fa5594792b199fce636e992f (context), unemployment-royal-decree-1991/p-6cd4076fd47c97fcff5be809 (context), unemployment-royal-decree-1991/p-b5bba7cf68e41e6eaae4606b (cited), unemployment-royal-decree-1991/p-557ab57ebb49a58375857ce3 (context), temporary-work-act-1987/p-eddad8ff3baf7756a324d0fa (context), temporary-work-act-1987/p-0bd06f56040565c07efd725f (cited), temporary-work-act-1987/p-e04a92885deedab6ceea2b3f (cited), temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (context), rva-infoblad-e21-construction-economic/p-1a2f32fae52d9407e3dc0b94 (context), rva-infoblad-e21-construction-economic/p-cbed162168a88bd458e9c8fd (cited), rva-infoblad-e21-construction-economic/p-1227ba34fd1e606b27a14da0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67","kind":"obligation","title":"Unemployment royal decree arts. 137 and 138bis with arts. 7 and 8 of the Act of 24 July 1987: for an agency worker placed in temporary unemployment, the temporary work agency, as the employer under the agency work contract, issues and electronically transmits the monthly temporary-unemployment certificate (RVA E21 guidance: ASR scenario 5 stating the user undertaking's enterprise number)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-8eb4836635779f3cbf047c73","quote":"Wanneer het gaat om uitzendkrachten, moet de ASR altijd verricht worden worden door het uitzendkantoor, met vermelding van uw KBO-nummer."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-c9607fbe840456fc2f8e159e","quote":"Dien maandelijks na het einde van de maand een elektronische aangifte in (ASR scenario 5) voor de werkloos gestelde arbeiders;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"De werkgever overhandigt uit eigen beweging:"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28,"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"50, 51 of 77/4]3 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-03f9c371ff57b0670446cdde","quote":"vermeldend de uren van werkloosheid, na het verstrijken van de maand;"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"De werkgever, zijn aangestelde of lasthebber moet op de wijze en binnen de voorwaarden bepaald door de wet van 24 februari 2003"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"door middel van een elektronische techniek overmaken."},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-0bd06f56040565c07efd725f","quote":"de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen"},{"id":"e10","sourceId":"temporary-work-act-1987","passageId":"p-0bd06f56040565c07efd725f","quote":"de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;"},{"id":"e11","sourceId":"temporary-work-act-1987","passageId":"p-e04a92885deedab6ceea2b3f","quote":"Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7"},{"id":"e12","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-cbed162168a88bd458e9c8fd","quote":"voor uitzendarbeiders, aangeworven ter vervanging van arbeiders die arbeidsongeschikt zijn;"},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-b5bba7cf68e41e6eaae4606b","quote":"(4)<KB 2024-07-09/07, art. 4, 326; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The temporary work agency ('uitzendbureau': the undertaking that hires agency workers to place them at users, art. 7, 1°, of the Act of 24 July 1987), being the employer party to the agency work contract (art. 7, 2°, and art. 8 § 1: the agency worker undertakes towards the agency, and no proof is admitted against the presumption that this is an employment contract), for an agency worker whose work is suspended in temporary unemployment while placed at a construction user undertaking.","evidenceIds":["e9","e10","e11","e4","e5"]},"action":{"text":"Art. 137 § 1, 2°, b), and art. 138bis § 1 of the royal decree of 25 November 1991 put on 'de werkgever' the duty to issue, after the end of the month, a temporary-unemployment certificate stating the hours of unemployment and to transmit its data by electronic means; applied to an agency worker, that employer is the temporary work agency (reading of arts. 7 and 8 of the Act of 24 July 1987; neither text names the agency expressly). Guidance only (E21): this declaration is the monthly ASR scenario 5, which for agency workers is always made by the temporary work agency, stating the user undertaking's enterprise number (KBO number); the decree does not require the user's number.","evidenceIds":["e3","e6","e7","e8","e9","e10","e11","e1","e2"]},"conditions":[{"text":"Guidance only (E21): economic temporary unemployment in construction can be applied to agency workers hired to replace manual workers who are unfit for work. No binding text read states this condition; E21 does not address other forms of temporary unemployment for agency workers in this line.","evidenceIds":["e12"]}],"timing":[{"text":"After the end of each month (art. 137 § 1, 2°, b)); E21 guidance: monthly, after the end of the month. Art. 138bis was inserted by the royal decree of 20 January 2017 (in force 8 February 2017); its dates are recorded in lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4.","evidenceIds":["e6","e2"]}],"limitations":["Binding text read: arts. 137 and 138bis of the royal decree of 25 November 1991 (unemployment-royal-decree-1991) and arts. 7 and 8 of the Act of 24 July 1987 on temporary work (temporary-work-act-1987; art. 7 carries no amendment marker, art. 8 § 1 is in the wording of the Act of 30 August 2016, in force 1 October 2016). That the agency is the 'werkgever' of art. 137 for an agency worker is a reading of these texts; no archived text names the agency for this certificate expressly, and the decree contains no specific rule for agency workers.","Guidance source: RVA/ONEM employer leaflet E21 (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025); it is not law and is cited only for the ASR scenario 5 label, the user undertaking's KBO number and the agency-worker condition. The Act of 24 February 2003 and the rules on the form of the electronic declaration were not read. Whether the suspension of an agency work contract falls under arts. 49, 50, 51 or 77/4 of the Act of 3 July 1978 is not established by the texts read and stays unknown.","Related record: the employer's monthly certificate in general is lk-c4d671b9-0414-42a5-8ad3-53e2c7f576c4.","For Flie: a user undertaking's time records may help the agency, but Flie must not claim the declaration was filed unless confirmed by the authoritative service.","LR5 improvement 2026-12-16: created by splitting lk-7e93aa8b-de37-4004-b965-2ad849022154 after two blind Opus initial reviews (run-lr5-opus-w14-955a-a and -b, 16 December 2026); it states the agency-worker rule (the original's evidence e3) as guidance only.","LR5 improvement 2026-12-16: after the blind final review run-lr5-opus-w14-g3-fa (finding f1, GUIDANCE_AS_LAW), rebuilt on arts. 137 and 138bis of the royal decree of 25 November 1991 and arts. 7 and 8 of the Act of 24 July 1987, with E21 kept only for the ASR label, the user's KBO number and (finding f2) the agency-worker condition; the earlier 'employer stays unknown' statement is removed.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7e93aa8b-de37-4004-b965-2ad849022154","evidenceIds":["e1"],"note":"Atomic successor: agency workers (the original's evidence e3), guidance only."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e13"],"note":"The latest part used is art. 138bis of the royal decree of 25 November 1991 on electronic transmission, changed by art. 4 of the royal decree of 9 July 2024 according to the Justel footnote. The rules on temporary agency work that the record also uses are older; an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-baae53e4-1eac-4833-81f8-6f51550debff

- inputSha256: `537bd4200e62caa2362677628cddc283213eae47544ffb9ab1ef62b4f354f697`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-bf0ce8c0a6c523babea1b035 (context), rva-infoblad-e21-construction-economic/p-7619c959bde67eeaddd0ebd8 (cited), rva-infoblad-e21-construction-economic/p-b1b9b58a23986f8d2ddf0415 (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (cited), employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (context), employment-contracts-act-1978/p-3a219d4181e6e7494907924a (cited), employment-contracts-act-1978/p-0106a7dc2c31f62a0b3d9246 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context), pc124-economic-unemployment-royal-decree-2010/p-7a3402840c7199f4b1e01110 (context), pc124-economic-unemployment-royal-decree-2010/p-68f45fba816c17bac0bfe17e (cited), pc124-economic-unemployment-royal-decree-2010/p-4acfbb25dc46a4c863219571 (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (context), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (cited), rva-communications-royal-decree-2011/p-4898a6b9595ce88a1bdb7642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-baae53e4-1eac-4833-81f8-6f51550debff","kind":"obligation","title":"PC 124 economic temporary unemployment (Act of 3 July 1978 art. 51, § 1, fifth and sixth paragraphs): the electronic communication to the RVA must state the start and end dates and only the planned suspension regime, the economic reasons, the workers' names, first names and social security numbers or the departments concerned, and (from 15 February 2018) the employer's commitment not to outsource the suspended work (art. 30quinquies, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-7619c959bde67eeaddd0ebd8","quote":"De mededeling aan de RVA moet dezelfde inlichtingen bevatten als de kennisgeving aan de werknemers, met uitzonderingvan de data waarop de arbeiders werkloos zullen zijn (enkel het voorziene schorsingsregime moet vermeld worden). De mededeling moet eveneens de economische oorzaken vermelden die de volledige schorsing of het stelsel van gedeeltelijke arbeid rechtvaardigen."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"De in het derde lid bedoelde mededeling vermeldt daarenboven :"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-3a219d4181e6e7494907924a","quote":"Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-00f7f97073566f20f03da580","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e11","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e12","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-68f45fba816c17bac0bfe17e","quote":"Dit besluit treedt in werking op 3 september 2010."},{"id":"e13","sourceId":"rva-communications-royal-decree-2011","passageId":"p-3f6f20f1d4d1cabc6038cdb5","quote":"De inhoud van dit formulier wordt door het beheerscomit"}],"actor":{"text":"Employer of manual workers in an undertaking under PC 124 making the electronic communication of art. 51, § 1, third paragraph, of the Act to the RVA.","evidenceIds":["e10","e11"]},"action":{"text":"Must state in the communication the start and end dates of the full suspension or partial-work regime and only the planned suspension regime (not each worker's unemployment dates), and in addition the economic reasons, either the names, first names and social security numbers of the workers concerned or the departments where work is suspended, and its commitment to comply with art. 30quinquies, second paragraph.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Scope and time: the royal decree of 30 July 2010 applies to employers and manual workers of undertakings under PC 124 (art. 1) and is in force from 3 September 2010 (art. 6).","evidenceIds":["e11","e12"]},{"text":"The commitment refers to art. 30quinquies, second paragraph: the lack of work must be independent of the employer's will, which is not the case where it outsources to third parties the work its suspended workers would normally have done.","evidenceIds":["e9"]},{"text":"The RVA management committee sets the content of the electronic form, taking account of the data the Act requires (royal decree of 14 November 2011, art. 2, second paragraph).","evidenceIds":["e13"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): the communication contains the same information as the notice to the workers except the dates on which each worker is unemployed (only the planned suspension regime), plus the economic reasons; the leaflet does not mention the art. 30quinquies commitment.","evidenceIds":["e1"]}],"timing":[{"text":"The commitment item applies from 15 February 2018 (Act of 15 January 2018, art. 9).","evidenceIds":["e8"]}],"limitations":["Binding text leads: art. 51, § 1, of the Act of 3 July 1978 (employment-contracts-act-1978, Justel consolidated text; section signs and degree marks are damaged in the extraction, so quotations stop before them), which applies in PC 124 through the royal decree of 30 July 2010 adopted under that paragraph (pc124-economic-unemployment-royal-decree-2010, arts. 1, 2 and 6), and art. 2 of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011, Justel text updated to 20 July 2016). RVA/ONEM leaflet E21 (update of 18 March 2025) is administrative guidance; it is cited only in claims labelled as guidance and never leads.","The paragraph count follows the Justel text: § 1, fifth paragraph ('De in het tweede lid, 1°, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden'), sixth paragraph ('De in het derde lid bedoelde mededeling vermeldt daarenboven'). Art. 5 of the royal decree of 30 July 2010 likewise cites the fifth paragraph for the dates.","The current RVA electronic form, its field names and any further data it asks for were not verified.","The same-day electronic communication itself is a separate record: lk-7d71c726-d326-44a5-8fad-9d76ac824cdc.","For Flie: Flie may prepare these data for the office; it must not claim the communication was made unless the RVA's acknowledgement confirms it.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: split from lk-d27b431e-b206-4143-ad17-4e28168e7b5e (content part) after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led and that the content claim omitted the employer's art. 30quinquies commitment required since 15 February 2018 (and, per reviewer b, the workers' or departments' identification); rebuilt on art. 51, § 1, fifth and sixth paragraphs, with E21 labelled as guidance."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d27b431e-b206-4143-ad17-4e28168e7b5e","evidenceIds":["e4","e7"],"note":"Content of the RVA communication from the compound original, now led by art. 51, § 1, fifth and sixth paragraphs, of the Act of 3 July 1978."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-15","evidenceIds":["e8","e12"],"note":"Art. 51, § 1, of the Act of 3 July 1978: the commitment on outsourcing comes from art. 9 of the Act of 15 January 2018, in force 15 February 2018. That is the latest start among the parts stated. The other items are older, and the PC 124 Royal Decree of 30 July 2010 applies from 3 September 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d5c114f0-b082-438b-b34c-d15747e36503

- inputSha256: `a0883b713c03e19268ed86a01a7021d053911b069bc3714c95ad9601c83f2e27`
- dependencyDigests: `{"lk-d314cbe7-8df9-4606-bcd1-ac80bf777835": "f9e857caf200b2ff718bb155de27bdbc3af15aa0961482c2a8cdda08e9e56ce5"}`
- passages: rva-infoblad-e21-construction-economic/p-325027296c072703d614ed98 (context), rva-infoblad-e21-construction-economic/p-69425b5636551174b110db5d (cited), rva-infoblad-e21-construction-economic/p-49882846ac00eaedca2f03d0 (context), unemployment-royal-decree-1991/p-84d1dd5a1ed0dfc0fe0f572e (context), unemployment-royal-decree-1991/p-23a1eafc9d2c02dcd0e8482a (cited), unemployment-royal-decree-1991/p-1fafe2f78a23b33d5b92142d (cited), unemployment-royal-decree-1991/p-0d7a28815f6213382ef475ef (context), rva-temporary-unemployment-annual-holiday-closure/p-df07fb666ec144eed12e56c5 (context), rva-temporary-unemployment-annual-holiday-closure/p-19e5256b50b51aca19071ddd (cited), rva-temporary-unemployment-annual-holiday-closure/p-17888de10873ab030c9676ec (context), rva-temporary-unemployment-annual-holiday-closure/p-ad687790dbb8a4d023c4379e (context), rva-temporary-unemployment-annual-holiday-closure/p-512bd9c3e22b6cf653a665d0 (cited), rva-temporary-unemployment-annual-holiday-closure/p-fbdb363ed063f879cc3272ed (context), unemployment-royal-decree-1991/p-d2f1e064e42830a43ce243e0 (context), unemployment-royal-decree-1991/p-87c7db0c17cf41ba5492a5b3 (cited), unemployment-royal-decree-1991/p-f661ed3f874831db8177a53d (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-6189440733cb90049faa1a93 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-9751d0a51633fe1f252ccadd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-6022aee4de900ae6d242bb4b (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-61292c06fad2226bc6f4697f (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-295a6f0470d923c044599f68 (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-4e098df50599688f92a6bead (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-812fe9f7a409deebd81e398c (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0e36fd19f5dd32cc86834555 (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0d48b25fa138422896be386c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5c114f0-b082-438b-b34c-d15747e36503","kind":"obligation","title":"From 1 January 2025 a temporarily unemployed worker claiming benefits under arts. 106, 107 or 108 must meet the control-card duties of art. 71 of the royal decree of 25 November 1991 through the electronic application (art. 71ter, § 4, first paragraph); RVA leaflet E21 (guidance) calls it the eC3.2","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-69425b5636551174b110db5d","quote":"Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-69425b5636551174b110db5d","quote":"Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-69425b5636551174b110db5d","quote":"Zo moet de arbeider o.a. (vóór de aanvang van de arbeid) alle arbeidsprestaties vermelden die hij verricht voor zichzelf of voor een derde, alsook de ziektedagen, de vakantiedagen en de niet-gepresteerde dagen gedekt door loon."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-69425b5636551174b110db5d","quote":"Op het einde van de maand moet de arbeider de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling (HVW,SYNOVA, ACV, ABVV) en de verzending bevestigen."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-1fafe2f78a23b33d5b92142d","quote":"(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e7","sourceId":"rva-temporary-unemployment-annual-holiday-closure","passageId":"p-19e5256b50b51aca19071ddd","quote":"Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen."},{"id":"e8","sourceId":"rva-temporary-unemployment-annual-holiday-closure","passageId":"p-19e5256b50b51aca19071ddd","quote":"Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u verder papieren controlekaarten C3.2A overhandigen aan de werknemers."},{"id":"e9","sourceId":"rva-temporary-unemployment-annual-holiday-closure","passageId":"p-512bd9c3e22b6cf653a665d0","quote":"Laatste update: 15.01.2026"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"de in het eerste lid vermelde verplichtingen altijd naleven, ongeacht of er al of niet een werkelijke schorsing van de arbeidsovereenkomst"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"In afwijking van het vorige lid moet de werknemer die tewerkgesteld wordt door een werkgever die ressorteert onder de bevoegdheid van het paritair comit"},{"id":"e12","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-9751d0a51633fe1f252ccadd","quote":"Publicatie: 16 juli 2024"},{"id":"e13","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-a207500da48dcebe32b0579d","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e14","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e15","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:"},{"id":"e16","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;"},{"id":"e17","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier"},{"id":"e18","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren"},{"id":"e19","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e20","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ce4dbde25e4ffa6388fe6d64","quote":"Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comit"},{"id":"e21","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-812fe9f7a409deebd81e398c","quote":"In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:"},{"id":"e22","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-0e36fd19f5dd32cc86834555","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze."},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De invoer van gegevens via de elektronische toepassing bedoeld in dit artikel wordt voor de toepassing van dit besluit gelijkgesteld met de vermelding van gegevens op de controlekaart."},{"id":"e25","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"door een elektronische bevestiging, ten vroegste de voorlaatste werkdag van de maand waarvoor de bevestiging wordt verricht."},{"id":"e29","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"elektronisch te vervullen, inzonderheid ingevolge technische problemen of ingevolge het feit dat de gebeurtenis plaats vindt na de bevestiging"},{"id":"e30","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"stelt hij het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk in kennis van de arbeid door middel van een email-bericht, een telefonisch contact"},{"id":"e31","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"voor de aanvang van de activiteit bedoeld in artikel 45, hiervan melding maken op zijn controlekaart met onuitwisbare inkt;"},{"id":"e32","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter."},{"id":"e33","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"(4)<KB 2024-07-09/07, art. 1, 326; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"A temporarily unemployed worker claiming benefits under arts. 106, 107 or 108 of the royal decree of 25 November 1991, in any sector (construction workers are named in leaflet E21, which is written for construction).","evidenceIds":["e5","e1"]},"action":{"text":"Legislation: under art. 71ter, § 4, first paragraph, of the royal decree of 25 November 1991 (as replaced by the royal decree of 9 July 2024, in force 1 January 2025) the worker must meet the duties of art. 71 through an electronic application whose rules are set under the Act of 24 February 2003. Guidance (RVA leaflet E21, INSTRUCTION, not law) calls the application the electronic control card eC3.2 and says its use is compulsory from 1 January 2025.","evidenceIds":["e5","e6","e13","e1"]},"conditions":[{"text":"Legislation: art. 71ter, § 4, second paragraph, applies §§ 2 and 3 to this worker except § 2, second paragraph; data entered in the application count as entries on the control card. The consequences are held in their own records: the month-end electronic confirmation in lk-b7d28f99-a30a-4e86-8c76-54406e0d40ae, the notice where electronic entry is impossible in lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143, and the exclusion of the personnel-register exemption in lk-738beed9-6f69-4973-aead-9f81d02d25f7.","evidenceIds":["e23","e24","e25","e29","e30","e31"]},{"text":"Guidance (E21, not law) describes the entries: before starting, all work for oneself or a third party, and also sickness days, holiday days and non-worked days covered by wages; at the end of the month the worker sends the eC3.2 to the payment institution and confirms the sending. E21 words the start as 'from the first unemployment day'; the decree's start rules are in art. 71 (fourth paragraph; for construction the fifth paragraph, held in lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f). E21 also says the worker can no longer use paper cards C3.2A and the employer may no longer hand them out; the decree words the employer side as the end of a duty ('niet langer toe gehouden'), held in lk-883daa5c-0f92-4225-83fb-106cb0ba43e2. Recorded as guidance wording only.","evidenceIds":["e3","e4","e1","e10","e11","e2","e7","e18"]}],"exceptions":[{"text":"Legislation: items 1° and 5° of art. 71, first paragraph (holding the control card and showing it on demand) do not apply to a worker who uses the electronic application of art. 71ter (art. 71, third paragraph).","evidenceIds":["e32"]},{"text":"Legislation: art. 6 of the royal decree of 9 July 2024, which introduced this wording, does not apply to employers and workers of the joint committee for sheltered workshops, social workshops and custom-work undertakings. Guidance (RVA employer page on annual-holiday closure, updated 15 January 2026) words this as: employers under joint committee 327 may still hand out paper control cards C3.2A. The same exclusion is stated in lk-883daa5c-0f92-4225-83fb-106cb0ba43e2.","evidenceIds":["e20","e8","e9"]}],"timing":[{"text":"From 1 January 2025 (royal decree of 9 July 2024, art. 7, § 1; Justel footnote to art. 71ter). The expired transitional paper-card regime of art. 7, §§ 2 to 4 (until 30 June 2025, at the latest 31 December 2025) and the end of the employer's paper-card duty (the ministerial decree of 9 July 2024 repealed arts. 83 to 86bis of the ministerial decree of 26 November 1991 from the same date) are held in lk-883daa5c-0f92-4225-83fb-106cb0ba43e2.","evidenceIds":["e14","e6","e12","e15","e16","e17","e19","e21","e22"]}],"limitations":["INSTRUCTION source: RVA/ONEM employer information leaflet E21 on temporary unemployment for economic reasons in construction (archived page, update of 18 March 2025). It is administrative guidance describing RVA practice, not legislation; the binding text (arts. 71 and 71ter of the royal decree of 25 November 1991 and the royal and ministerial decrees of 9 July 2024) is archived, was read and leads this record (LR5 improvement 2026-12-16).","Verified on 2026-12-08 in the archived unemployment-royal-decree-1991: art. 71ter, § 4 (inserted in 2016, wording replaced by the royal decree of 9 July 2024, in force 1 January 2025 per Justel) makes the electronic application mandatory for temporarily unemployed workers claiming under arts. 106 to 108 (those articles were not re-read). 'eC3.2' is the RVA's name for that application; the decree does not use it. Art. 71 was read in the Opus review of 2026-12-10; see the limitation that starts 'Opus review 2026-12-10'.","Partly answered on 2026-12-08: RVA's employer page on temporary unemployment for annual-holiday closure (rva-temporary-unemployment-annual-holiday-closure, INSTRUCTION, 'Laatste update: 15.01.2026') repeats that paper control cards C3.2A may no longer be handed out since 1 January 2025 and names one exception only: employers under joint committee 327 (sheltered-work companies) may keep handing them out. Construction (PC 124) is not named, so the paper-card C3.2A-bouw procedures described in leaflet E21 appear to be legacy text for construction; that is the agent's reading of guidance, not a statement in legislation. Art. 71ter, § 4 of the royal decree of 25 November 1991 (legislation, wording in force 1 January 2025) requires temporarily unemployed workers to meet their control duties through the electronic application.","For Flie: the worker's eC3.2 is the worker's own declaration to the payment institution; Flie time records must not be presented as completing it.","The current version of leaflet E21 and later RVA updates were not verified; the consolidated decree text read is the Justel text of the royal decree of 25 November 1991 (see the Opus review line below).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: doubt, not corrected. Leaflet E21 says the worker completes the eC3.2 'vanaf de eerste werkloosheidsdag'. RVA's worker leaflet T79 for construction (rva-infoblad-t79-construction, INSTRUCTION, update of 16 June 2026) says the construction worker must complete it always, from the first day of the month, even when not placed in temporary unemployment, and send it only if unemployed. The two guidance texts differ on the start; T79 is newer and specific to construction. E21 itself also names a transition scheme for paper cards until 30 June 2025, now past, next to the joint committee 327 exception.","Opus review 2026-12-10: art. 71 of the royal decree of 25 November 1991 (unemployment-royal-decree-1991, Justel text to 14 October 2026) read. Its fourth paragraph makes a temporarily unemployed worker meet the duties from the day communicated to the RVA as the first day of actual suspension; its fifth paragraph (inserted from 1 July 2009) makes a worker of a PC 124 employer meet them always, whether or not work was suspended. This settles the E21/T79 difference recorded above for construction in favour of T79; E21's start rule is kept only as the leaflet's general wording. The extraction damages 'comité', so the quote stops before it.","Follow-up 2026-12-10: the legal basis is now archived and read: the royal decree of 9 July 2024 (temporary-unemployment-control-card-royal-decree-2024-07-09, arts. 1 to 7) and the ministerial decree of 9 July 2024 (temporary-unemployment-control-card-ministerial-decree-2024-07-09, arts. 1 and 2), both in force 1 January 2025. They confirm the 1 January 2025 start and show a paper-card transition that ended on 30 June 2025 or, if the Minister moved it, at the latest on 31 December 2025 (whether the Minister did so was not checked). The decree words the employer side as the end of a duty ('niet langer toe gehouden') to deliver paper cards; the guidance words it as a prohibition ('niet meer mag afleveren'); a difference in wording, recorded here only. This also explains E21's transition scheme for paper cards until 30 June 2025, now past.","Fable review 2026-12-10: a cross-reference pointed to 'the last limitation', which is no longer the Opus review line since the follow-up of 2026-12-10 was added; it now names that line. Claims unchanged.","LR5 improvement 2026-12-16 (findings run-lr5-opus-w15-85c3-a f1/f2, -b f1): the action led with E21's 'from the first unemployment day' and 'may no longer hand out' while the binding art. 71ter, § 4, and art. 71, fifth paragraph, were in a condition. The action now states the binding rule, the E21 wording is kept as guidance, and the record adds art. 71ter, § 2 (confirmation at the earliest on the penultimate working day, with its exceptions), § 3 (notice where electronic entry is impossible), the exclusion of the personnel-register exemption by § 4, second paragraph, and the art. 71 exemption from holding and showing the card.","LR5 improvement 2026-12-16 (final reviews run-lr5-opus-w15-g4-fa f1/f2 and -fb f1/f2/f3, MERGE): the record duplicated the construction rule of art. 71, fifth paragraph (held in lk-8e536d0f-d8af-4fc5-967d-33b0eea3cd9f and, from leaflets T71/E74, in lk-df01222d-dd0b-40c9-8163-5b6ec12276a2) and restated rules held in lk-b7d28f99, lk-2f718af8, lk-738beed9 and lk-883daa5c. It is narrowed to its unique content, the general rule of art. 71ter, § 4, first paragraph, for every temporarily unemployed claimant, with the art. 71, third-paragraph exemption, the art. 6 exclusion of the 2024 decree and the E21 wording as context; the other claims are now pointers. The unsupported remark that leaflet T79 agrees with the decree is removed. Quotations e26 to e28 (the art. 71ter, § 2, early-confirmation cases, held in lk-b7d28f99) are removed; the other quotations of the earlier wording now support the pointers. Arts. 71 and 71ter re-read in the archived Justel text."],"relationships":[{"type":"DEPENDS_ON","target":"lk-d314cbe7-8df9-4606-bcd1-ac80bf777835","evidenceIds":["e5","e32"],"note":"Art. 71ter, § 4, makes the temporarily unemployed claimant meet 'de verplichtingen voorzien in artikel 71' electronically; the art. 71 duties themselves are stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e33","e6","e14"],"note":"Arts. 71 and 71ter of the royal decree of 25 November 1991 were changed by arts. 1 and 2 of the royal decree of 9 July 2024; art. 7, § 1, of that decree sets this date. Under §§ 2 to 4 the paper card could still be used under conditions until 30 June 2025, or 31 December 2025 at the latest if extended."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0

- inputSha256: `d40ab33749a808af80e658028442f37c144789973fe05899a01dedeb83e808d3`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-6f52595bd97801c2af40b214 (cited), rva-infoblad-e21-construction-economic/p-01cf067b73faa0c2a08d2e3b (cited), rva-infoblad-e21-construction-economic/p-ee2db0e5cc7af81b70ab3567 (context), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), employment-contracts-act-1978/p-d3080e58279770367262458f (cited), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-24ff689884090c6293b2da58 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (context), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-c3624729bfc897cf1b9fdc2a (context), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-e1284fecd2c3c20e13fb78f6 (cited), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-f43e47e11619447b8acc12d6 (cited), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-6ae2e016edb0232bc65faaac (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), rva-infoblad-e21-construction-economic/p-c36f097ca6fb5f13213b3db0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0","kind":"financial","title":"Act of 3 July 1978 art. 51, § 7, third paragraph, with royal decree of 3 May 1999 art. 1: an employer that does not make the monthly electronic communication of the first day of actual economic suspension must pay the normal wage for the days actually suspended (seven days normal wage, then normal wage capped at the unemployment-benefit wage ceiling); if it communicates late, that is after the time limit of art. 1ter of the royal decree of 14 November 2011 (first day of actual suspension or the next working day), only for the period before the communication; RVA E21's limit to the current month and its late-communication start date are guidance","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag niet verstuurt, moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot aan het einde van de lopende maand."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen (beperkt tot de lopende maand) is dat een begrensd loon (*)."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Deze loonsanctie geldt voor elke maand waarin u deze verplichting niet naleeft."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Een voortijdige mededeling wordt gelijkgesteld met geen mededeling. Indien u per vergissing een voortijdige mededeling hebt verstuurd, moet u die annuleren."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e7","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-4d16087473c60ef80c6e9091","quote":"Laatste update : 1.09.2026"},{"id":"e8","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"},{"id":"e9","sourceId":"rva-t66-temporary-unemployment-amount-archive-2025-06-13","passageId":"p-e1284fecd2c3c20e13fb78f6","quote":"Laatste update : 01.02.2025"},{"id":"e10","sourceId":"rva-t66-temporary-unemployment-amount-archive-2025-06-13","passageId":"p-f43e47e11619447b8acc12d6","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand"},{"id":"e11","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e12","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon."},{"id":"e15","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e17","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren"},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-d3080e58279770367262458f","quote":"De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht"},{"id":"e20","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51,"},{"id":"e21","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e22","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e23","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1"},{"id":"e25","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag laattijdig verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag die voorafgaat aan de dag van verzending van de laattijdige mededeling."},{"id":"e26","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"In dergelijk geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan het begin van de tijdelijke werkloosheid aanvaard door de RVA."},{"id":"e27","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen is dat een begrensd loon (*)."},{"id":"e28","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen."},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."}],"actor":{"text":"Employer (including a PC 124 construction employer) that does not make, or makes late, the monthly electronic communication to the RVA of the first day of actual suspension of a manual worker's contract for economic reasons required by art. 51, § 3quater, first paragraph, of the Act.","evidenceIds":["e5","e6"]},"action":{"text":"Must pay the worker the normal wage for the days on which the contract is actually suspended under art. 51; where the communication is made late, this applies only to the period before the communication.","evidenceIds":["e6","e13","e29"]},"conditions":[{"text":"The § 3quater duty: the employer must communicate the first day of actual suspension under art. 51 in each calendar month immediately and electronically to the RVA; the King sets the details and the conditions under which a registered letter or a fax may replace the electronic communication.","evidenceIds":["e5","e19"]},{"text":"Time limit set by the King (royal decree of 14 November 2011, art. 1ter, first paragraph, wording in force from 23 March 2014): the § 3quater communication must be made on the first day of actual suspension for economic reasons in each calendar month or on the working day that follows it, or, if the employer knows for certain that the contract will actually be suspended, at the earliest on the fifth working day before that first day. A communication made after the working day following the first day of actual suspension does not meet the time limit and is, on this record's reading, the late communication to which § 7, third paragraph, applies.","evidenceIds":["e20","e21","e5","e19"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): a premature communication counts as none and must be cancelled if sent by mistake; the decree only permits cancellation (royal decree of 14 November 2011, art. 1ter, third paragraph).","evidenceIds":["e4","e17"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): the wage is due from the first day of actual suspension until the end of the current month.","evidenceIds":["e1"]}],"exceptions":[{"text":"The employer is exempt from the monthly communication if, during the calendar month, a communication was already made for the worker concerned under art. 49, § 2, first paragraph, or art. 50, third paragraph (§ 3quater, last paragraph). On this record's reading, an exempt employer does not fail to comply with § 3quater for that month, so the § 7, third-paragraph wage duty does not arise from the absence of a separate communication; no text says so expressly.","evidenceIds":["e18"]}],"timing":[{"text":"The duty arises for each calendar month in which the first-day communication is not made, as the communication is due in each calendar month; leaflet E21 (guidance) says the same.","evidenceIds":["e5","e3"]},{"text":"§ 3quater and the § 7, third-paragraph sanction were introduced by art. 125 of the Act of 26 March 1999, in force 1 January 1999 per the archived annotation; the current first paragraph of § 3quater (immediate electronic communication, details set by the King) results from art. 12 of the Act of 22 June 2012, in force 1 October 2012 (royal decree of 20 September 2012, art. 7, 1°, per the archived annotation). Art. 1ter of the royal decree of 14 November 2011 was inserted by the royal decree of 20 September 2012 (in force 1 October 2012) and its first paragraph replaced by the royal decree of 3 February 2014 (in force 23 March 2014). The royal decree of 3 May 1999 defining the normal wage is in force from 1 October 1999 (art. 3).","evidenceIds":["e16","e24","e22","e23","e15"]},{"text":"RVA practice for a late communication, guidance only (leaflet E21, INSTRUCTION, update of 18 March 2025; not law): the RVA accepts the temporary unemployment from the working day before the sending, and the leaflet tells the employer to pay wage from the first day of actual suspension up to the day before that accepted start, the first 7 days at normal wage and the following days at a capped wage. The Act's wage duty runs for 'the period before the communication', so the two counts differ by the day before the sending. That difference is conflict 37 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, recorded there as documentation only. The default is the Act's wording; no executable wage-start calculation follows from this record.","evidenceIds":["e25","e26","e27","e29","e21"]}],"quantities":[{"text":"Normal wage for this purpose, as the King defines it (royal decree of 3 May 1999, art. 1): the normal wage under art. 56 of the Act for seven days from the first day of actual suspension, then, for the days actually suspended, the normal wage capped at the ceiling up to which wages count for calculating unemployment benefits.","evidenceIds":["e14","e11","e12"]},{"text":"RVA guidance (leaflet E21, not law): normal wage for the first 7 days, then a capped wage for the remaining unemployment days limited to the current month.","evidenceIds":["e2"]},{"text":"Guidance figures only, not law and not for calculation: RVA sheet T66 gives the wage ceiling for unemployment benefits as EUR 3,571.18 a month (indexed on 1 September 2026; EUR 3,432.38 in its version of 1 February 2025); leaflet E21 gives the capped wage after a late communication as EUR 3,500.99 a month, a figure matching neither T66 version and of unknown source. The binding ceiling is the one used under the unemployment regulations; its authoritative indexed amount was not verified here.","evidenceIds":["e7","e8","e9","e10","e28"]}],"limitations":["Binding text leads: art. 51, § 3quater, first paragraph, and § 7, third paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, Justel consolidated text updated to 15 June 2026; section signs are damaged in the extraction, so quotations stop before them) and art. 1 of the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03). RVA/ONEM leaflet E21 (update of 18 March 2025) and sheet T66 are guidance and are labelled as such.","Law and guidance differ on the end of the wage duty: the Act and the decree speak of the days actually suspended (and, on late compliance, the period before the communication), without a month-end limit; E21 limits it to the current month. The instrument in force is the default; the month limit stays RVA guidance. Comparable conflicts are recorded in open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (rows 36 and 37 for economic unemployment, row 41 for the bad-weather twin); Flie computes no wage, so this is documentation only.","That a premature communication counts as none was found in no law text read (see lk-b87ee22f-7f5d-447c-acac-074a01f82725); E21's instruction to cancel goes beyond art. 1ter, third paragraph, which only permits cancellation.","Where both the notice formalities and the monthly communication are missing, art. 2 of the royal decree of 3 May 1999 (seven plus seven days of normal wage, then the capped wage) applies instead; not claimed here (open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 36).","The capped-wage amount of EUR 3,500.99 gross per month in the archived leaflet is now cited in the guidance quantity of this record (from the merged late-communication record lk-a01e8745-ac82-4101-b703-db2c69ea38d9); the current figure in RVA guidance is EUR 3,571.18 a month from 1 September 2026 (T66).","Follow-up 2026-12-09: legal basis added as evidence: art. 51, § 3quater and § 7, third paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, archived). The Act is read in the archived Justel consolidated text (employment-contracts-act-1978, updated to 15 June 2026); section signs are damaged in the extraction, so quotes start after them. The Act speaks of the days actually suspended under art. 51; the leaflet's limit to the current month, its split into seven days of normal wage and a capped wage, and the treatment of a premature communication as none are not in the Act and remain RVA practice or the King's definition of 'normaal loon', which was not identified or read.","Follow-up 2026-12-10: RVA sheet T66 (rva-infosheet-t66-temporary-unemployment-benefit-amount, guidance, update of 1 September 2026) and its archive copy of 13 June 2025 (rva-t66-temporary-unemployment-amount-archive-2025-06-13, update of 1 February 2025) are now archived and read. They give the wage ceiling for unemployment benefits as EUR 3,571.18 a month (indexed on 1 September 2026) and, in the version of 1 February 2025, EUR 3,432.38 a month; neither gives EUR 3,500.99, whose source stays unknown (register row 36; row 46 compares T66 with the RVA amounts page). All three figures are guidance; the royal decree of 3 May 1999 caps the wage at that ceiling without a euro amount. The King's definition of 'normaal loon' that the earlier follow-up calls unidentified is art. 1 of the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03, Justel, in force 1 October 1999), now cited; it does not limit the capped wage to the current month, which stays the leaflet's statement.","Fable review 2026-12-10: the follow-up said T66 gave EUR 3,432.38 'before that', which would make it the amount right before 1 September 2026; the archive copy only shows it for the version of 1 February 2025, and leaflet E21 of 18 March 2025 gives EUR 3,500.99, so the wording now names the version date. Claims unchanged.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Art. 1ter of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation; the paragraph of § 3quater before its exemption (whether the employer has a training plan under art. 51ter) was inserted by the Act of 27 December 2012 with undetermined entry into force and is not part of this rule, so the exemption is cited as the last paragraph. The art. 1ter communication duty itself is recorded in lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90 and lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35.","LR5 improvement 2026-12-16: two blind Opus final reviews (run-lr5-opus-w14-fin2-fa and -fb, package lp-279d5a49dd053c8e2c4d3930) found that lk-a01e8745-ac82-4101-b703-db2c69ea38d9 (late communication) stated the same art. 51, § 7, third paragraph, rule and normal-wage definition as this record. Merged: this record is the survivor and carries over the duplicate's § 3quater details and art. 1ter time limit with the lateness reading (conditions), the § 3quater exemption (exception), the amendment dates (timing), the E21 late-communication practice with conflict 37 and the E21 figure of EUR 3,500.99 (labelled guidance); quotes re-checked against the archived passages; MERGED_FROM edge added. The merge session run-lr5-opus-w14-surv-fix re-checked e18 to e29 against their passages and marked the consequence of the exemption for the wage duty as a reading, which the earlier draft of this merge stated as fact.","LR5 improvement 2026-12-16: action rebuilt on the binding text after two blind Opus initial reviews (run-lr5-opus-w14-642e-a and -b, package lp-642eaf5b7928a70e789fd36e) found that leaflet E21 led the action although art. 51, § 7, third paragraph, of the Act and art. 1 of the royal decree of 3 May 1999 are archived. Actor and action now rest on the Act, including the late-compliance limit to the period before the communication; the King's definition of normal wage leads the quantities; the month-end limit, 'premature counts as none' and 'must cancel' stay labelled RVA guidance; the earlier limitations that the law was not re-read, that the King's definition was not identified and that later versions were not verified are removed as stale; the follow-up of 9 December 2026 is kept as history, and its statements that the King's definition was not identified and that the seven-day split is not in law are superseded by the follow-up of 10 December 2026 and this improvement."],"relationships":[{"type":"MERGED_FROM","target":"lk-a01e8745-ac82-4101-b703-db2c69ea38d9","evidenceIds":["e6","e13","e21"],"note":"The merged record stated the same art. 51, § 7, third paragraph, rule for a late communication with the same normal-wage definition; its art. 1ter lateness reading, § 3quater exemption, amendment dates and E21 late-communication guidance are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e8","e15","e23","e24"],"note":"The record states the unemployment wage ceiling of EUR 3,571.18, which RVA sheet T66 (guidance) gives as indexed on 1 September 2026; that is the latest start among the parts stated. The binding rule is older: the Royal Decree of 3 May 1999 from 1 October 1999, the current § 3quater wording from 1 October 2012 and art. 1ter of the Royal Decree of 14 November 2011 from 23 March 2014. For earlier periods the rule applied with a lower ceiling."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The wage ceiling of EUR 3,571.18 changes with each indexation; the next date is not archived."},"verifiedOn":"2026-12-24"}}
```

## lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3

- inputSha256: `7948727dd33883c8583b25eff95b44af96c61d76afa7c83f41fbe479fdfed331`
- dependencyDigests: `{}`
- passages: rva-infoblad-e29-construction-bad-weather/p-c9bb41f7d2dc08ffc6be9322 (context), rva-infoblad-e29-construction-bad-weather/p-3885de1362b61c73ddb90346 (cited), rva-infoblad-e29-construction-bad-weather/p-245f33a0fb74531f9c007ba6 (context), unemployment-royal-decree-1991/p-a1ce8706e68be2c9c2d54e9d (context), unemployment-royal-decree-1991/p-7dbdcf88602cf0cecf45196f (cited), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-c9faba6655ada2982482704f (context), unemployment-royal-decree-1991/p-1b00c3cf5b71c9cf9f27a4af (cited), unemployment-royal-decree-1991/p-874426532a6b1fafebd749d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3","kind":"exception","title":"Unemployment royal decree of 25 November 1991, art. 42bis: a full-time or voluntary part-time worker who becomes temporarily unemployed, and certain apprentices put on temporary unemployment, are admitted to unemployment benefits without a waiting period","actor":{"text":"A full-time worker or a voluntary part-time worker who becomes temporarily unemployed (for example on bad-weather temporary unemployment in construction); and an apprentice referred to in art. 27, 2°, c, put on temporary unemployment who follows alternating education, education with restricted compulsory schooling, a recognised part-time training or an alternating training and is no longer subject to compulsory schooling.","evidenceIds":["e3","e4","e6","e5"]},"action":{"text":"Is admitted to the right to unemployment benefits with exemption from the waiting period: by derogation from art. 30 for the full-time worker and from art. 33 for the voluntary part-time worker; the apprentice need not fulfil waiting-period conditions either.","evidenceIds":["e3","e4","e6"]},"conditions":[{"text":"RVA guidance E29 (not law) describes the effect as immediate entitlement without proving a number of salaried or assimilated working days, and says the ordinary entitlement conditions still apply, among them fitness for work and the conditions for a secondary activity; the legal basis of those ordinary conditions was not traced for this record.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 42bis was inserted by the royal decree of 7 July 2022, in force 1 July 2022; its reference to art. 30 is in the wording of the Act of 18 July 2025, art. 113, in force 1 March 2026.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"The waiting period waived for a full-time worker is, under art. 30 as replaced from 1 March 2026, 312 working days in the 36 months immediately before the benefit application.","evidenceIds":["e9"]}],"limitations":["Source: royal decree of 25 November 1991 on unemployment rules, archived Justel consolidated text (unemployment-royal-decree-1991, updated to 14 October 2026; legislation), art. 42bis (p-7dbdcf88602cf0cecf45196f) and art. 30 (p-1b00c3cf5b71c9cf9f27a4af). Passages have no version ID; amendments after the archived copy were not verified. The extraction renders the degree sign as U+FFFD, so quotes stop before it. RVA information sheet E29 (rva-infoblad-e29-construction-bad-weather, archive title: update of 16 June 2026) is guidance (INSTRUCTION) and is kept only for the conditions it describes.","Scope: art. 42bis names full-time workers, voluntary part-time workers and the apprentices of art. 27, 2°, c, described there. Whether other categories (for example an involuntary part-time worker) who become temporarily unemployed are exempt from the waiting period is not stated in art. 42bis and was not established; E29's wording 'workers put on temporary unemployment' is broader than the decree and is guidance. The rules applicable before 1 July 2022 and the wording of art. 30 before 1 March 2026 were not recorded.","Benefit entitlement is a matter between the worker, the payment institution and the RVA, not an employer duty; recorded for context only. Overlap: lk-f5ba7c1a-048e-4168-8beb-e26e3fb1b73e records arts. 30, 33 and 42bis together. Not legal advice; no executable rule; empty collections mean not recorded, not that none exist.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w14-db35-a and -b, package lp-db35dd2f880d411c849b77b4) the record is rebuilt on the binding text: art. 42bis of the unemployment royal decree (archived, read now) leads, and the actor is narrowed from 'every worker put on temporary unemployment' (leaflet E29) to the categories art. 42bis names. Added the entry into force (1 July 2022; reference to art. 30 since 1 March 2026) and the 312-day waiting period of art. 30. The former limitations saying the statutory basis was not read are removed as stale; E29 is kept as guidance for the ordinary conditions."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-3885de1362b61c73ddb90346","quote":"Werknemers die tijdelijk werkloos worden gesteld, zijn vrijgesteld van wachttijd. Dat betekent dat ze onmiddellijk recht hebben op uitkeringen zonder dat ze een bepaald aantal arbeidsdagen in loondienst of daarmee gelijkgestelde dagen hoeven te bewijzen."},{"id":"e2","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-3885de1362b61c73ddb90346","quote":"De gewone vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o.a. arbeidsgeschiktheid en de voorwaarden om een nevenactiviteit uit te oefenen)."},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"wordt de voltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"In afwijking van artikel 33 wordt de vrijwillig deeltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"die tijdelijk werkloos wordt gesteld en alternerend onderwijs of onderwijs met beperkt leerplan of een erkende deeltijdse opleiding of een alternerende opleiding volgt zonder nog onderworpen te zijn aan de leerplicht."},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"Moet evenmin wachttijdvoorwaarden vervullen de leerling bedoeld in artikel 27,"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(1)<KB 2022-07-07/01, art. 2, 302; Inwerkingtreding : 01-07-2022>"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-7dbdcf88602cf0cecf45196f","quote":"(2)<W 2025-07-18/06, art. 113, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"moet de voltijdse werknemer een wachttijd doorlopen hebben die 312 arbeidsdagen in de loop van de 36 maanden onmiddellijk voorafgaand aan de uitkeringsaanvraag omvat."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-1b00c3cf5b71c9cf9f27a4af","quote":"(1)<W 2025-07-18/06, art. 98, 329; Inwerkingtreding : 01-03-2026>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e8","e10"],"note":"The latest parts used are arts. 30 and 42bis of the royal decree of 25 November 1991, changed by arts. 98 and 113 of the Programme Act of 18 July 2025 on this date according to the Justel footnote. Art. 42bis itself is older; an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143

- inputSha256: `ac7e9967ef9f6fb00b2cd55cee628cf4d7e956c7a22d2f1c66d89b970cad263c`
- dependencyDigests: `{}`
- passages: rva-infoblad-t71-control-card/p-09cc6711d03d84f8f1c5dbed (context), rva-infoblad-t71-control-card/p-901f6b70612c8d4e60d83a9a (cited), rva-infoblad-t71-control-card/p-38074d0be3c3d69fca97f980 (context), rva-infoblad-e74-control-card-employer/p-7d702eae7a448376e69d28ee (context), rva-infoblad-e74-control-card-employer/p-3600f2adbf32fb875a468d7d (cited), rva-infoblad-e74-control-card-employer/p-a91865fa5b0f3ce508f06b34 (context), rva-infoblad-t71-control-card/p-42714a041a551cf6a4d2ad9b (context), rva-infoblad-t71-control-card/p-fe342e0329a748a4c6f16781 (cited), unemployment-royal-decree-1991/p-84d1dd5a1ed0dfc0fe0f572e (context), unemployment-royal-decree-1991/p-23a1eafc9d2c02dcd0e8482a (cited), unemployment-royal-decree-1991/p-1fafe2f78a23b33d5b92142d (cited), unemployment-royal-decree-1991/p-f09acb3e8a6d4055235f8985 (context), unemployment-royal-decree-1991/p-e37d2cc2907ebd3f76f44b9a (cited), unemployment-royal-decree-1991/p-83bd8bbdc1fb0bc049cb314c (context), unemployment-royal-decree-1991/p-0d7a28815f6213382ef475ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143","kind":"obligation","title":"Unemployment royal decree art. 71ter, §§ 3 and 4: a temporarily unemployed worker who cannot record work on the electronic control card before it starts (technical problems, or an event after the monthly confirmation) immediately informs the unemployment office and the payment institution by e-mail, telephone or in person and receives an acknowledgement; RVA guidance E74 and T71 names the form C3E-Beletsel and applies it to an unexpected recall on the last working day","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-t71-control-card","passageId":"p-901f6b70612c8d4e60d83a9a","quote":"Als u door technische problemen niet meer in staat bent om uw controlekaart op tijd (voor de aanvang van het werk) in te vullen in de loop van de maand, moet u het RVA-kantoor onmiddellijk op de hoogte brengen."},{"id":"e2","sourceId":"rva-infoblad-t71-control-card","passageId":"p-901f6b70612c8d4e60d83a9a","quote":"Dat kan per telefoon, door persoonlijk naar uw werkloosheidsbureau te gaan of door een e-mail te sturen"},{"id":"e3","sourceId":"rva-infoblad-t71-control-card","passageId":"p-901f6b70612c8d4e60d83a9a","quote":"U moet die procedure ook volgen als u op de laatste werkdag van de maand tijdelijk werkloos wegens economische redenen zou zijn, maar uw werkgever u die dag onverwacht oproept om te werken"},{"id":"e4","sourceId":"rva-infoblad-t71-control-card","passageId":"p-901f6b70612c8d4e60d83a9a","quote":"U krijgt een ontvangstbevestiging van die kennisgeving van het RVA-kantoor via de brief C3E Beletsel."},{"id":"e5","sourceId":"rva-infoblad-t71-control-card","passageId":"p-901f6b70612c8d4e60d83a9a","quote":"Als u die kennisgeving doet, wordt u geen administratieve sanctie opgelegd voor het niet correct invullen van uw controlekaart."},{"id":"e6","sourceId":"rva-infoblad-e74-control-card-employer","passageId":"p-3600f2adbf32fb875a468d7d","quote":"Maar de werkgever roept de werknemer toch onverwachts terug om die dag te komen werken;"},{"id":"e7","sourceId":"rva-infoblad-e74-control-card-employer","passageId":"p-3600f2adbf32fb875a468d7d","quote":"Met dit formulier kan de werknemer in geval van een controle bewijzen dat de RVA tijdig werd ingelicht."},{"id":"e8","sourceId":"rva-infoblad-e74-control-card-employer","passageId":"p-3600f2adbf32fb875a468d7d","quote":"De uitbetalingsinstelling ontvangt een kopie van dat formulier."},{"id":"e9","sourceId":"rva-infoblad-t71-control-card","passageId":"p-fe342e0329a748a4c6f16781","quote":"Het is mogelijk dat door een probleem met uw smartphone, uw pc, de eC3.2-app of uw login u uw elektronische controlekaart niet op tijd kunt invullen."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"ingevolge technische problemen of ingevolge het feit dat de gebeurtenis plaats vindt na de bevestiging bedoeld in"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"stelt hij het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk in kennis van de arbeid door middel van een email-bericht, een telefonisch contact"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over."},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"die de aangifte heeft verricht bedoeld in artikel 71ter"},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"In geval de werkloze in de onmogelijkheid is de verplichting bedoeld in artikel 71, eerste lid, "},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-23a1eafc9d2c02dcd0e8482a","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-1fafe2f78a23b33d5b92142d","quote":"(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-e37d2cc2907ebd3f76f44b9a","quote":"(4)<KB 2024-07-09/07, art. 5, 326; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Temporarily unemployed worker who claims benefits under arts. 106, 107 or 108 of the royal decree of 25 November 1991 and must meet the control-card duties of art. 71 through the electronic application (art. 71ter, § 4, in the wording in force from 1 January 2025), and who is unable to record work electronically before it starts as art. 71, first paragraph, 4°, requires, in particular through technical problems or because the event occurs after the monthly confirmation of art. 71ter, § 2. RVA guidance (T71, E74) gives as examples a problem with the smartphone, PC, eC3.2 app or login, and a worker planned on economic unemployment on the last working day of the month whom the employer unexpectedly recalls after the card was confirmed and sent.","evidenceIds":["e16","e14","e15","e10","e17","e9","e3","e6"]},"action":{"text":"Immediately informs both the unemployment office and the payment institution of the work by e-mail, telephone or in person; the unemployment office gives the worker an acknowledgement of the notice (art. 71ter, § 3, first paragraph, applied to the temporarily unemployed by § 4).","evidenceIds":["e15","e10","e11","e12","e14"]},"conditions":[{"text":"Art. 154 of the decree: its exclusion from benefits for not complying with the control-card duties does not apply to an unemployed person who made the notice of art. 71ter, § 3, first and second paragraphs.","evidenceIds":["e13"]},{"text":"RVA guidance T71 and E74, not law: the leaflets tell the worker to inform the RVA office (by telephone, in person or by e-mail through the contact form), say the acknowledgement is the letter C3E-Beletsel (E74: C3-Beletsel) of which the payment institution receives a copy, and that with it the worker can prove in a control that the RVA was informed in time and receives no administrative sanction for the incorrect card. The decree itself names the payment institution as a second addressee of the worker's notice, so informing only the RVA office does not by itself meet art. 71ter, § 3.","evidenceIds":["e1","e2","e4","e5","e7","e8"]}],"timing":[{"text":"Immediately ('onmiddellijk'); the underlying duty is to record the work before it starts.","evidenceIds":["e11","e1"]}],"limitations":["Research packages rq-74eb24a3836ee4c80f7b0b9b7ac675a6 (p-fe342e0329a748a4c6f16781, p-901f6b70612c8d4e60d83a9a) and rq-a41d08681495226b11ae9a4798e8adb6 (p-3600f2adbf32fb875a468d7d).","Binding source: royal decree of 25 November 1991 on unemployment rules, archived Justel consolidated text (unemployment-royal-decree-1991); art. 71ter inserted by the royal decree of 23 August 2014 from 20 September 2014, § 4 and the wording of § 3 as amended by the royal decree of 9 July 2024 from 1 January 2025. The transitional paper-card arrangement of that 2024 decree (art. 7, until 30 June 2025, at the latest 31 December 2025) has ended. Amendments after the archived copy were not verified. The extraction renders section and degree signs as U+FFFD, so quotes stop before them.","Guidance sources: RVA/ONEM worker information sheet T71 and employer information sheet E74 on the electronic control card eC3.2 (last update 1 July 2026); administrative guidance, not legislation. The form names are not in the decree: T71 writes \"C3E Beletsel\" and E74 \"C3-Beletsel\" for the same acknowledgement. The recall example is the leaflets' application of the decree's 'event after the confirmation' case.","A separate telephone route for a general eC3.2 outage (T71 p-38074d0be3c3d69fca97f980, outside the package) was read but not proposed. Art. 71ter, § 3, second paragraph (another event preventing benefits after the confirmation) is a separate notice not stated here.","For Flie: when an office user recalls a worker planned on economic unemployment for the last working day of a month, Flie could show an optional, company-enabled reminder that the worker may need to notify the unemployment office and the payment institution; Flie must not contact the RVA or the payment institution.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w15-7a37-a and -b, package lp-7a37b6bf131c4338a8877791) the action now follows art. 71ter, §§ 3 and 4 (both addressees, the unemployment office and the payment institution), the guidance on the RVA office, the C3E-Beletsel form and the payment-institution copy is a labelled guidance condition, and the 2025 wording of § 4 is cited (e15 to e17 added).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e17","e18"],"note":"The latest parts used are arts. 71ter and 154 of the royal decree of 25 November 1991, changed by arts. 2 and 5 of the royal decree of 9 July 2024 according to the Justel footnote. Until the end of 2025 at the latest, the paper card could still be used under transitional conditions. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-985397d7-adcd-46e0-9be8-75e76514e407

- inputSha256: `48274a7553e4d8be02f6e0ed9c0e9e0cbffcad6002a05e05795e67c9af866b20`
- dependencyDigests: `{"lk-6bc0cfd3-b35e-4f77-9326-6882973de31a": "5cbc759b50bee82d25e40a0cbffd01641b3c710fa13fcb4ae8133df5194c0351", "lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2": "b694ba39048ab35dce2d3e684adb23702b06390c20035a266fb1e792068e8cee"}`
- passages: rva-temporary-unemployment-wage-ceiling-t66/p-d0fca17e46a8bd6893b0ead5 (context), rva-temporary-unemployment-wage-ceiling-t66/p-a42cb8f40f594f94bb255e67 (cited), rva-temporary-unemployment-wage-ceiling-t66/p-77a5d4c15cc277916d26ea88 (context), unemployment-royal-decree-1991/p-57916093eae115780a5115b5 (context), unemployment-royal-decree-1991/p-812e7d89a3f267fa8b08755e (cited), unemployment-royal-decree-1991/p-cdc7f3fe174462c882a20fe2 (context), unemployment-royal-decree-1991/p-109c529bb8b4abe95b4dc4da (context), unemployment-royal-decree-1991/p-4119770423d9dea987d8737e (cited), unemployment-royal-decree-1991/p-52a91765ccd37ac7ec2641ff (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-985397d7-adcd-46e0-9be8-75e76514e407","kind":"financial","title":"RVA T66 guidance (not law) on the temporary-unemployment wage basis: the allowance is based on the last wage of the current work cycle and in principle kept while the worker stays with the same employer, with T66's revision cases compared with the decree; the binding rule (royal decree of 25 November 1991, art. 118, § 3, with its 45+ exception) is held in lk-f51fb8cb and the art. 133, § 1, 4° application cases in lk-6bc0cfd3","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"il est tenu compte de la dernière rémunération perçue durant le cycle de travail en cours."},{"id":"e2","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"il est tenu compte d’un montant de 3571,18 € au maximum par mois (montant indexé au 01.09.2026)."},{"id":"e3","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"Aussi longtemps que vous restez occupé auprès du même employeur, le montant de votre allocation reste en principe maintenu."},{"id":"e4","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"changez d'employeur;"},{"id":"e5","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"êtes à nouveau en chômage temporaire et que vous n'avez pas été mis en chômage temporaire plus de 36 mois;"},{"id":"e6","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"souhaitez percevoir une allocation plus élevée parce que vous avez obtenu une augmentation salariale chez votre employeur actuel."},{"id":"e7","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"le premier jour de chômage temporaire qui survient entre le 1er octobre d’une année et le 30 septembre de l’année suivante."},{"id":"e9","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-a42cb8f40f594f94bb255e67","quote":"Si vous vous trouvez dans les 2 premières situations, vous devez introduire une nouvelle demande d’allocations"},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"In geval van tijdelijke werkloosheid blijft het gemiddeld dagloon dat bij de aanvang van de tijdelijke werkloosheid in aanmerking werd genomen behouden als berekeningsbasis voor latere periodes van tijdelijke werkloosheid."},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"Het bedrag wordt evenwel herzien indien de tijdelijk werkloze overeenkomstig artikel 133,"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"bij de eerste dag van tijdelijke werkloosheid gelegen na een onderbreking van het genot van de uitkeringen als tijdelijk werkloze gedurende ten minste 36 kalendermaanden;"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"bij de eerste dag tijdelijke werkloosheid, waarvoor hij uitkeringen wenst te bekomen na de indiensttreding bij een nieuwe werkgever;"},{"id":"e19","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;"},{"id":"e20","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"},{"id":"e21","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"Het voorgaande lid is evenwel niet van toepassing wanneer navermelde voorwaarden gelijktijdig vervuld zijn :"},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"het betreft een werknemer die het werk heeft hervat na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting;"},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"het loon dat voorheen als berekeningsbasis gold, is hoger dan het laatste loon;"},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-812e7d89a3f267fa8b08755e","quote":"het betreft geen uitkeringsaanvraag volgend op een vrijwillige vermindering van de wekelijkse arbeidsduur."},{"id":"e25","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering"},{"id":"e26","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"bij de eerste dag tijdelijke werkloosheid waarvoor hij uitkeringen wenst te bekomen na iedere wijziging van de factor Q of van de factor S, bedoeld in artikel 99;"},{"id":"e27","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"bij de eerste dag tijdelijke werkloosheid gelegen in elke periode van 1 oktober tot 30 september van het daarop volgende jaar, indien de werknemer een hogere uitkering wenst te bekomen;"},{"id":"e28","sourceId":"unemployment-royal-decree-1991","passageId":"p-4119770423d9dea987d8737e","quote":"wordt ambtshalve door de uitbetalingsinstelling ingediend"}],"actor":{"text":"Full-time worker (or assimilated or voluntary part-time worker) receiving temporary-unemployment benefits.","evidenceIds":["e1"]},"action":{"text":"Guidance (RVA leaflet T66, not law): the allowance is calculated on the last wage received in the current work cycle, capped at EUR 3,571.18 a month (indexed on 1 September 2026; the ceiling and its other guidance figures are held in lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2), and is in principle kept as long as the worker stays employed by the same employer. This is how the RVA describes the binding rule of art. 118, § 3, of the royal decree of 25 November 1991 (the average daily wage taken at the start of temporary unemployment remains the basis for later periods and is revised when an application is required under art. 133, § 1, 4°), which is held in lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2.","evidenceIds":["e1","e2","e20","e3","e13","e14"]},"conditions":[{"text":"Guidance (RVA leaflet T66, not law): the amount is reviewed when the worker changes employer, is again temporarily unemployed 'after more than 36 months without temporary unemployment', after a change in contractual working time, or to take account of a wage increase; in the first two cases the worker files a new application, in the last two the payment institution acts of its own motion. The decree's cases (art. 133, § 1, 4°, a) to d), with ex officio filing for b) and d)) are held in lk-6bc0cfd3-b35e-4f77-9326-6882973de31a. The leaflet's 36-month wording differs from the decree, which counts an interruption of at least 36 calendar months in the receipt of temporary-unemployment benefits; the decree governs. Flie calculates nothing, so this difference is recorded as documentation only.","evidenceIds":["e4","e5","e6","e9","e19","e15"]}],"exceptions":[{"text":"Guidance (T66, not law) words the exception of art. 118, § 3, third paragraph (held in lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2), as a choice of the more favourable allowance for a worker aged at least 45 at the resumption of work; the decree requires three conditions at the same time (work resumed after 30 June 2000 at age 45 or more, previous basis higher than the last wage, no voluntary reduction of weekly working time).","evidenceIds":["e25","e21","e22","e23","e24"]}],"timing":[{"text":"Guidance (T66): the payment institution checks of its own motion whether a higher allowance is due from the first day of temporary unemployment between 1 October and 30 September of the following year; the decree's case is art. 133, § 1, 4°, d) (held in lk-6bc0cfd3-b35e-4f77-9326-6882973de31a).","evidenceIds":["e7","e27"]}],"limitations":["Research package rq-68a7c4110bd34d95671d22794ad5825d (p-a42cb8f40f594f94bb255e67).","Source type: RVA/ONEM worker information sheet T66 on the amount of the temporary-unemployment allowance, with the wage ceiling indexed on 1 September 2026; administrative guidance, not legislation.","9 December 2026 follow-up: the two guidance amounts are the same statutory ceiling at two index ranks, not a conflict. Art. 111 gives ceiling C as EUR 75.8270 per day; by the reviewer's own arithmetic with the art. 113 multiplier and 26 days a month, rank 29 gives 75.8270 x 1.7758 x 26 = EUR 3,500.99 (French E21, update of 18 March 2025, p-9b345f81300b0cb985097822 and p-2c0b81fbb35060fa11a4ff60) and rank 30 gives 75.8270 x 1.8114 x 26 = EUR 3,571.18 (T66, from 1 September 2026). The 26-day conversion and the index ranks are the reviewer's calculation, not quoted text; the date each pivot index was reached was not read in an official index notice.","9 December 2026, later saved texts (corrected by the LR5 improvement of 2026-12-16): the 36-month boundary was read in art. 133, § 1, 4°, a) and art. 118, § 3 of the royal decree (cited): an interruption of at least 36 calendar months in the receipt of temporary-unemployment benefits. The Dutch T66 leaflet (rva-infosheet-t66-temporary-unemployment-benefit-amount, updated 1 September 2026; guidance, not law) words the case as being temporarily unemployed again after more than 36 months without temporary unemployment; that is not the decree's wording (more than instead of at least; months without temporary unemployment instead of an interruption in the receipt of benefits), and the decree governs. The French T66 sentence ('n'avez pas été mis en chômage temporaire plus de 36 mois') is unclear. The Dutch leaflet gives the same monthly ceiling of EUR 3,571.18 indexed on 1 September 2026; it gives no daily amounts.","9 December 2026, archived texts: the RVA amounts page (rva-temporary-unemployment-amounts, guidance, not law) is saved and gives daily maxima of EUR 82.33 (60%) and EUR 89.06 (65%) from 1 September 2026. By the reviewer's own arithmetic, 60% and 65% of one twenty-sixth of the monthly ceiling of EUR 3,571.18 would be EUR 82.41 and EUR 89.28; the page's maxima are slightly lower and no saved text explains the difference (the rounding and wage-bracket rules of the unemployment decree were not analysed). Both figures are RVA guidance; neither is chosen. The page gives no monthly wage ceiling and no date for the earlier index rank.","For Flie: no calculation; allowance amounts are determined by the RVA and the payment institution.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16 (findings run-lr5-opus-w15-85c3-a f1/f2/f3, -b f1/f2/f3): the binding art. 118, § 3, now leads the action; the art. 118, § 3, third-paragraph exception (45+ resumption) and the art. 114, § 7, apprentice amount are added with the T66 wording as guidance; the review triggers are stated in the words of art. 133, § 1, 4°, a) to d), and the claim that T66 'says the same in clear words' is withdrawn; the art. 114, § 6, version date (1 March 2026) is added. The daily amounts table is kept as context in this record rather than split, because it only illustrates the effect of the cap; the binding rates and minimums are in lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2, which states the same art. 118, § 3, rule and exception and should be read with this record.","LR5 improvement 2026-12-16 (final review run-lr5-opus-w15-g3-fb f1/f2, MERGE; -fa f1/f2): the binding rule of art. 118, § 3, and its 45+ exception were also owned by lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2, which states them as a condition and an exception, and the art. 133, § 1, 4° cases by lk-6bc0cfd3-b35e-4f77-9326-6882973de31a. The record is narrowed to its unique content, the T66 guidance on the wage basis and its comparison with the decree, with DEPENDS_ON edges to both records. The art. 114, § 7 apprentice item (a benefit-amount rule held in lk-08b87e97 and lk-f51fb8cb) is removed, and the ceiling quantities (EUR 3,571.18 a month from T66, ceiling C of art. 111 and the RVA daily table, all held in lk-f51fb8cb) are moved out; the earlier index-rank limitations are kept as history. Quotations e8, e10 to e12, e17, e18, e29 and e30, which supported only those removed claims, are removed. Arts. 118, § 3, and 133, § 1, 4°, re-read in the archived Justel text."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f51fb8cb-46f0-4f20-ba4f-22104c9002f2","evidenceIds":["e13","e14","e21"],"note":"The binding rule of art. 118, § 3 (wage basis kept, revised on an art. 133, § 1, 4° application) and its third-paragraph exception are stated in the target; this record holds only the T66 description of them."},{"type":"DEPENDS_ON","target":"lk-6bc0cfd3-b35e-4f77-9326-6882973de31a","evidenceIds":["e15","e16","e26","e27","e28"],"note":"The application cases of art. 133, § 1, 4°, a) to d), that trigger the revision, with ex officio filing, are stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e2"],"note":"The monthly ceiling of EUR 3,571.18 in RVA leaflet T66 is indexed on 1 September 2026; that amount sets the date. The leaflet is guidance and has no start date of its own. The rules it describes are older: art. 118, § 3, since 1 January 2018 and art. 133 since 26 June 2024. Before this date the same method applied with another ceiling."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-201ed82d-2455-4c3a-9763-5589611885b2

- inputSha256: `a9dc124b317c4849e7bc92b07616fb08a973ef1bb70178e6fc23190d48009a9b`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-7e59cdb8e9dc781b0ef1c2bf (context), social-penal-code-2010/p-8e32747f3e3f6c9302f61dd5 (cited), social-penal-code-2010/p-9e4b5916c26f7e22be69899c (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-201ed82d-2455-4c3a-9763-5589611885b2","kind":"obligation","title":"Social Penal Code, art. 19: social inspectors ensure that the means they use are appropriate and necessary for supervision","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-8e32747f3e3f6c9302f61dd5","quote":"Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te\nzorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de\nbepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten\nwaarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de\nbepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Ensure, when using the powers of the chapter, that the means they use are appropriate and necessary for the supervision of compliance.","evidenceIds":["e1"]},"conditions":[{"text":"The supervision concerns the Social Penal Code, the Acts named in Book 2 of the Code, the other Acts that they supervise, and the implementing decrees.","evidenceIds":["e1"]}],"limitations":["Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-889141c4-031c-4b4e-a276-286d1299c1e1; this record states only the principle of proportionality (art. 19).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-889141c4-031c-4b4e-a276-286d1299c1e1","evidenceIds":["e1"],"note":"Atomic successor: the principle of proportionality (art. 19)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e2"],"note":"Art. 19 of the Social Penal Code shows no amendment mark in the archived consolidation, so its wording starts with the Code itself, on 1 July 2011 according to the Justel header. The same power may have existed earlier in another Act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2fc8b258-c123-478e-8e65-a65da50c824e

- inputSha256: `8a321dab568810538ee8f1121376535488c1e0424c0580a11a1a0d0db124bda8`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a77c8e3271f616da56914c55 (context), social-penal-code-2010/p-87bd590fedb882b5dcb8ad75 (cited), social-penal-code-2010/p-14e19e4fa305f7ce6439158d (context), social-penal-code-2010/p-15673ff26b9dec068acb87b7 (context), social-penal-code-2010/p-1d011a9824134d693136fb56 (cited), social-penal-code-2010/p-66cb644169763ff6b3575d7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2fc8b258-c123-478e-8e65-a65da50c824e","kind":"reference","title":"Social Penal Code, art. 39, § 1: social inspectors may make findings with images and may use lawful images of third parties","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-87bd590fedb882b5dcb8ad75","quote":"§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1\nongeacht het technisch hulpmiddel of de drager ervan]1."},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-87bd590fedb882b5dcb8ad75","quote":"Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal\nrechtmatig hebben gemaakt of verkregen."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-1d011a9824134d693136fb56","quote":"(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May make findings by making images, whatever the technical means or carrier, and may also use images of third parties.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Images of third parties may be used only if those persons made or obtained them lawfully.","evidenceIds":["e2"]}],"timing":[{"text":"The current wording of art. 39 includes changes from 1 July 2024 according to the publisher.","evidenceIds":["e3"]}],"limitations":["Images in inhabited rooms and the value as evidence follow §§ 2 and 3.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","This concerns the inspection services. It creates no duty or right for a company that uses Flie.","Split on 23 December 2026 from lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5; this record states only images by inspectors and by third parties (art. 39, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5","evidenceIds":["e1"],"note":"Atomic successor: images by inspectors and by third parties (art. 39, § 1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e3"],"note":"Start of the current wording of art. 39 of the Social Penal Code, amended by art. 23 of the Act of 15 May 2024, according to Justel. The rule on images of third parties shows no amendment mark and is older. An earlier wording applied from 1 July 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-360e8c70-bb26-4032-b9ab-c765572483aa

- inputSha256: `f62c8a28dfe2737f724052841a6e5034a34116835a5582b4e437e5f561ef024c`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-7e5e295e69f8604d06978951 (context), social-penal-code-2010/p-e1fdb8648d43005aefa4b8c1 (cited), social-penal-code-2010/p-ac363ed9af0e03996bd29793 (cited), social-penal-code-2010/p-524633bdeaddcac3d434997f (cited), social-penal-code-2010/p-9ef0043927d3f7c727093a05 (cited), social-penal-code-2010/p-af1e4ee61fa5e68faa6b8c3c (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (context), programme-act-2006-12-27/p-65b7ad063f5d0db8646f82b7 (cited), programme-act-2006-12-27/p-8b6a4a42c1f6f347364582ca (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (cited), social-criminal-law-amendment-act-2026-03-16/p-234ba989cb0cc89c608d26d7 (cited), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0dae10462ccb2b0a3afa26ed (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-00f773a032c2b6193c2246fb (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-2d97319f38c895d12f3f6b4c (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), social-criminal-law-amendment-act-2026-03-16/p-621b43109fb78ab91e91603b (context), social-criminal-law-amendment-act-2026-03-16/p-8e1f8f4f0c2455479839cf89 (cited), social-criminal-law-amendment-act-2026-03-16/p-7cf06b95c45c28833e9e9114 (context), limosa-trainees-act-2013-11-11/p-83ad9f25bc8520b71280633d (context), limosa-trainees-act-2013-11-11/p-cc4f4db8d34368ff74f1a662 (cited), limosa-trainees-act-2013-11-11/p-0c2949054e5580e3964ee3b8 (context), limosa-trainees-act-2013-11-11/p-bbd8cffdf2a533225d752d53 (cited), limosa-trainees-act-2013-11-11/p-feadb1c9ce4a0198e7e06eca (context), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-7f6ed655a6ff0835a3969c7e (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), social-criminal-law-amendment-act-2026-03-16/p-3bfbe3fe8b109295ddffa6c5 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-360e8c70-bb26-4032-b9ab-c765572483aa","kind":"prohibition","title":"Social Penal Code art. 182 § 1, 1° (Programme Act (I) 2006 art. 156): an employer, appointee or agent that makes no Limosa declaration to RSZ before a posted employee starts work in Belgium commits a level 4 offence, fine multiplied per employee","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-e1fdb8648d43005aefa4b8c1","quote":"Art. 182. Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-ac363ed9af0e03996bd29793","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft :"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-ac363ed9af0e03996bd29793","quote":"1° de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met hoofdstuk VIII van titel IV van de\nprogrammawet (I) van 27 december 2006"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-ac363ed9af0e03996bd29793","quote":"geen melding bij de Rijksdienst voor\nsociale zekerheid heeft gedaan voorafgaand aan de tewerkstelling van een werknemer gedetacheerd op het\nBelgisch grondgebied"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-524633bdeaddcac3d434997f","quote":"Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken\nwerknemers"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-524633bdeaddcac3d434997f","quote":"Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106\nen 107 uitspreken.]4"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-9ef0043927d3f7c727093a05","quote":"(4)<W 2026-03-16/16, art. 44, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-65b7ad063f5d0db8646f82b7","quote":"De inbreuken op de bepalingen van dit hoofdstuk en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-f4811a4c5cfef356930d93b3","quote":"een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-f4811a4c5cfef356930d93b3","quote":"een administratieve geldboete van 2400 tot 28.000 euro."},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e20","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e21","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e22","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e23","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e24","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit "},{"id":"e25","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e26","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-00f773a032c2b6193c2246fb","quote":"Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken."},{"id":"e27","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"39, 40, 42, 43, 45, 1"},{"id":"e28","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-8e1f8f4f0c2455479839cf89","quote":"Publicatie: 1 april 2026"},{"id":"e29","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-cc4f4db8d34368ff74f1a662","quote":"Art. 11. In artikel 182, "},{"id":"e30","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-cc4f4db8d34368ff74f1a662","quote":"worden de woorden \", stagiairs of zelfstandige stagiairs\" opgeheven."},{"id":"e31","sourceId":"limosa-trainees-act-2013-11-11","passageId":"p-bbd8cffdf2a533225d752d53","quote":"Art. 13. Deze wet heeft uitwerking met ingang van 1 juli 2013."},{"id":"e32","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:"},{"id":"e33","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de"},{"id":"e34","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000"},{"id":"e35","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het"},{"id":"e36","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"dubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e37","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e38","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>"},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e40","sourceId":"subcontracting-act-2024-05-15","passageId":"p-ea19893cef3279d9efdff27b","quote":"Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:"},{"id":"e41","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e42","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-234ba989cb0cc89c608d26d7","quote":"worden de woorden \"geldboete van minimum vijfhonderd euro\" vervangen door de woorden \"geldboete van minimum 4000 euro\" en de woorden \"met als maximum tweeduizend euro\" vervangen door de woorden \"met als maximum 16.000 euro\"."},{"id":"e43","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"The employer of a posted employee, its appointee or agent.","evidenceIds":["e3"]},"action":{"text":"Is punishable with a level 4 sanction for not declaring to RSZ, in breach of chapter VIII of title IV of the Programme Act (I) of 27 December 2006 and its implementing decrees, before the employment of an employee posted to Belgian territory starts, according to the detailed rules set by the King (§ 1, 1°).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The failure is measured against chapter VIII of title IV of the Programme Act (I) of 27 December 2006 and its implementing decrees (Programme Act art. 156).","evidenceIds":["e3","e13"]},{"text":"The court may also impose the penalties of arts. 106 and 107 for the § 1 infringements.","evidenceIds":["e8"]}],"timing":[{"text":"§ 1, 1° carries no amendment marker in the archived consolidation; its start date is not stated in the passages cited here and is not claimed.","evidenceIds":["e3","e4"]},{"text":"Corrected: the judge's power to add the penalties of arts. 106 and 107 (§ 1, last paragraph) comes from art. 44 of the Act of 16 March 2026, published on 1 April 2026. Art. 64 of that Act, as published, lists the articles that enter into force with the new Criminal Code (1 September 2026) and does not list art. 44, so art. 44 follows the ordinary commencement after publication; the Act states no date for it. Justel's footnote in the consolidated Code gives 1 September 2026 (e10); that is Justel's annotation, not the Act.","evidenceIds":["e8","e10","e26","e27","e17","e28"]},{"text":"The level 4 amounts stated here are those of art. 101 as replaced by art. 21 of the Act of 16 March 2026, which art. 64 puts into force with Books I and II of the new Criminal Code, on 1 September 2026. For offences before that date the earlier art. 101 (Act of 15 May 2024) gave level 4 as imprisonment of six months to three years and a criminal fine of EUR 600 to 7,000, or one of those alone, or an administrative fine of EUR 300 to 3,500, before surcharge.","evidenceIds":["e14","e17","e18","e19","e20","e24","e25"]},{"text":"History: art. 11 of the Act of 11 November 2013, with effect from 1 July 2013 (art. 13), deleted the former § 1, 2° and 3° (posted trainees) and the trainee words of the multiplication sentence; the present § 1, 2° and 3° on road-transport drivers were inserted later and are not claimed here.","evidenceIds":["e29","e30","e31"]},{"text":"Art. 101/1 was inserted by art. 46 of the Act of 15 May 2024, whose art. 138 puts it into force on the day the Act introducing Book 1 of the Criminal Code enters into force, 1 September 2026 (art. 38 of that Act as amended by the Act of 30 March 2026); art. 22 of the Act of 16 March 2026 replaced EUR 500 and EUR 2,000 by EUR 4,000 and EUR 16,000, and art. 64 of that Act lists art. 22 among the articles in force on that same day. Justel's footnote gives 8 April 2026 for the insertion; that annotation does not match art. 138 read with the postponed Book 1 date and is kept as documentation only. On this reading the EUR 500 and EUR 2,000 wording never applied.","evidenceIds":["e38","e39","e40","e41","e42","e17","e18","e19","e20"]}],"quantities":[{"text":"Level 4: among other alternatives, a criminal fine of EUR 4,800 to 56,000 or an administrative fine of EUR 2,400 to 28,000 (art. 101 as in force from 1 September 2026); the fine is multiplied by the number of employees concerned. For an offence committed by a legal person the criminal fine is set by art. 101/1 instead (next claim); the administrative fine is the same for natural and legal persons.","evidenceIds":["e2","e7","e11","e12","e15","e16"]},{"text":"Criminal fine for a legal person at level 4 from 1 September 2026 (art. 101/1): a minimum of EUR 4,000 multiplied by the number of months of the minimum custodial sentence, but not lower than the minimum fine set for the offence, and a maximum of EUR 16,000 multiplied by the number of months of the maximum custodial sentence, but not lower than double the maximum fine set for the offence. With the level 4 imprisonment of six months to three years (art. 101), this reads arithmetically as EUR 24,000 to 576,000 before surcharge decimes and before the multiplication per worker; the Code does not state these figures.","evidenceIds":["e32","e33","e34","e35","e36","e37"]},{"text":"Surcharge decimes come on top of these amounts, for administrative fines too (art. 102). From 1 September 2026 the Act of 5 March 1952 increases fines by '2,5 opdecimes' (art. 2 of the Act of 16 March 2026, listed in art. 64); read arithmetically this is a factor 1.25, a reading the law does not state. Earlier surcharge periods are recorded in lk-7cf34716-000a-41f7-89d3-638e066372a6.","evidenceIds":["e21","e22","e23","e18"]}],"limitations":["Split in LR5 from lk-39faef93-3381-4c7b-913d-b8d620f0baeb via lk-576886d9-cf63-4480-ae23-9ce3b7f0d55a; passages p-e1fdb8648d43005aefa4b8c1, p-ac363ed9af0e03996bd29793 and p-524633bdeaddcac3d434997f (art. 182 § 1), p-9ef0043927d3f7c727093a05 (footnotes), p-65b7ad063f5d0db8646f82b7 (Programme Act art. 156) and the passages of arts. 101, 102 and of the amending Acts cited in the evidence.","The offence only arises where a declaration is required. The Limosa royal decree of 20 March 2007 excludes several groups of posted employees from the declaration (art. 1, 1° to 5°: lk-64f26606-534d-467d-889d-16e7930340c6; art. 1, 6° to 11°: lk-db4954ee-adcb-4656-8f32-ac88461f90aa, lk-786ab072-8171-4272-bf4e-8106442c01e2, lk-bd7305a1-96c5-4380-895b-321d7df9fb50, lk-764a947b-a2d4-448a-a4e0-ca8996395773, lk-f897c7b0-ec38-459a-af7c-00d106f98f0e, lk-012e47c6-9be7-45fc-bcbc-938479d488f8); the declaration duty is recorded in lk-a322e43e-741e-4047-87ae-9f13d4d84f86 and the client's sanction in lk-538b2bc3-781a-4a02-b451-c88c7e40ad35 (art. 183).","The § 2 offence of the posted self-employed person is recorded in lk-7f738cbc-ab0f-4cb5-8546-3f273c6abc9f. Art. 182, § 1, 2° and 3° (posting declarations of road-transport drivers under the Posting Act 2002, art. 7/1/2) are not claimed here; see lk-77edb521-139f-45c3-bff5-2ade20cb3cca for the road-transport principal. Arts. 106 and 107 (operating and professional bans) are recorded in lk-3c20644c-a97a-4c94-93d6-cb7966e9621f and were not re-read.","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived (social-penal-code-2010), page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026, read in the consolidated Code (passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a) and in the amending Act of 16 March 2026 (art. 21). The surcharge decimes are now recorded as a quantity claim; art. 103 caps a multiplied fine at 100 times the maximum. Whether a criminal or administrative route is taken is decided by the prosecutor and the administration, not modelled here; how an offence that continues across 1 September 2026 is treated is not stated in the texts read.","Arts. 110/1 and 115/1 (intent as aggravating factor for level 4 offences; from 1 February 2026 a fine floor of half the level 4 maximum) are recorded in lk-9635572e-12a1-4bf8-bc25-4dc94c96966e and not repeated here.","For Flie: Flie does not make Limosa declarations; a Belgian construction company is usually the client, not the declaring employer, so this matters as context for the L-1 check.","LR5 improvement 2026-12-16: split from the compound record lk-39faef93-3381-4c7b-913d-b8d620f0baeb after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states art. 182 § 1, 1° and 4° (the employer's missing Limosa declaration or extension declaration), level 4, with the amounts before and from 1 September 2026. Quotations re-checked against the archived texts. The original keeps its text and history.","LR5 improvement 2026-12-16: after the final review run-lr5-opus-w13-ac87-fa (package lp-42e0168952fe127838a1326f) the legal-person criminal fine of Social Penal Code art. 101/1 (inserted by the Act of 15 May 2024, amended by art. 22 of the Act of 16 March 2026, both from 1 September 2026) was added as a quantity with its commencement; the art. 101 criminal fine range now points to it. Not checked: how art. 101/1 combines with the multiplication per worker and the art. 103 cap of 100 times the maximum fine, and with the Book I Criminal Code rules on legal persons (art. 101/3 equates level 4 with Criminal Code level 3).","LR5 improvement 2026-12-16: split from lk-576886d9-cf63-4480-ae23-9ce3b7f0d55a after a blind final review (run-lr5-opus-w13-fin2a-fb, package lp-9a917b593ba7e04a101f096e) found it joined two offences of art. 182 § 1 with different triggers and histories; this record states § 1, 1° (no declaration before the posted employee starts work) only, with the shared multiplication per employee, the arts. 106-107 paragraph and the level 4 amounts. The § 1, 4° offence (no new declaration on extension, from 1 July 2024) is the sibling successor lk-8684cd8d-38b4-495e-b402-3198394edfeb. The citation of Justel's 1 September 2026 footnote for art. 44 now points to e10, not e12.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-576886d9-cf63-4480-ae23-9ce3b7f0d55a","evidenceIds":["e3"],"note":"Atomic successor: Social Penal Code art. 182 § 1, 1° (missing prior Limosa declaration)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e14","e17","e18","e19","e43"],"note":"Start of the latest amounts that this record states: the level 4 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. Justel gives the same date for the added power to impose the penalties of arts. 106 and 107 (art. 44 of that Act); under the Act as published that part may have started earlier, in April 2026. The offence itself is older; its own start is not stated in the record. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-44dd32de-289f-4fc3-8d23-1192991b1eb6

- inputSha256: `0da0a4eaa1f4d5b80e56699c82a067a87850aedfc6cb55e61d0b7d5ccbddd500`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-b7ea3f7df8b65fd48581e85b (context), social-penal-code-2010/p-b26ee2f13237428cbb3bc235 (cited), social-penal-code-2010/p-7259d61187c678bb189301f8 (cited), social-penal-code-2010/p-e28083e4864339b59fe43dac (context), social-penal-code-2010/p-82ed5ec555cd77f3c576b183 (cited), social-penal-code-2010/p-b15169ea56955cad0bea9079 (context), social-penal-code-2010/p-7dcf95969f68b56caaf0f8d0 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (cited), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-7f6ed655a6ff0835a3969c7e (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), social-criminal-law-amendment-act-2026-03-16/p-234ba989cb0cc89c608d26d7 (cited), social-criminal-law-amendment-act-2026-03-16/p-3bfbe3fe8b109295ddffa6c5 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44dd32de-289f-4fc3-8d23-1192991b1eb6","kind":"prohibition","title":"Social Penal Code art. 175/1 § 7: a principal is punished at level 4 when its contractor (outside subcontracting) or a direct or indirect subcontractor after its contractor (within subcontracting) commits a § 2 infringement, if it knew beforehand that illegally staying third-country nationals are employed; fine multiplied per worker","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"§ 7. Met een sanctie van niveau 4 wordt bestraft:"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"1° de opdrachtgever, buiten het kader van een onderaanneming, wanneer zijn aannemer één van de in"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"paragraaf 2 bedoelde inbreuken pleegt, indien de opdrachtgever voorafgaand aan de door hem gepleegde"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"inbreuk, op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"2° de opdrachtgever, binnen het kader van een onderaanneming, wanneer de na zijn aannemer rechtstreeks"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"of onrechtstreeks komende onderaannemer een in paragraaf 2 bedoelde inbreuk pleegt, indien de"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-b26ee2f13237428cbb3bc235","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"§ 2. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"1° niet vooraf nagegaan heeft of deze over een geldige verblijfsvergunning of een andere geldige machtiging"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"2° niet ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van zijn verblijfsvergunning"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"3° geen aangifte heeft gedaan van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"is dat de werkgever wist dat dit document een vervalsing was."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"(1)<Ingevoegd bij W 2018-05-09/10, art. 4, 034; Inwerkingtreding : 24-12-2018>"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e20","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e22","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e23","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit "},{"id":"e24","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e25","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:"},{"id":"e26","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de"},{"id":"e27","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000"},{"id":"e28","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het"},{"id":"e29","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"dubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e30","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e31","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>"},{"id":"e32","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e33","sourceId":"subcontracting-act-2024-05-15","passageId":"p-ea19893cef3279d9efdff27b","quote":"Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:"},{"id":"e34","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e35","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-234ba989cb0cc89c608d26d7","quote":"worden de woorden \"geldboete van minimum vijfhonderd euro\" vervangen door de woorden \"geldboete van minimum 4000 euro\" en de woorden \"met als maximum tweeduizend euro\" vervangen door de woorden \"met als maximum 16.000 euro\"."},{"id":"e36","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"The principal (opdrachtgever), outside subcontracting (1°) or within subcontracting (2°).","evidenceIds":["e1","e2","e5"]},"action":{"text":"Is punished with a level 4 sanction when its contractor (1°), or a subcontractor coming directly or indirectly after its contractor (2°), commits an infringement referred to in § 2, if, before the infringement it committed, the principal knew that that contractor or subcontractor employs one or more illegally staying third-country nationals; the notification of art. 49/2 can be proof of that knowledge.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The § 2 infringements are those of an employer, its appointee or agent who, contrary to the Act of 9 May 2018, when employing a third-country national did not check beforehand that the national holds a valid residence permit or other authorisation to stay, did not keep a copy or the data of it available for the inspection services for at least the duration of the employment, or did not declare the start and end of the employment; where the document shown is forged, the § 2 sanction applies only if it is proven that the employer knew of the forgery.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Article 175/1 was inserted by the Act of 9 May 2018, in force 24 December 2018.","evidenceIds":["e15"]},{"text":"Level 4 amounts: art. 101 was replaced by art. 21 of the Act of 16 March 2026, which art. 64 of that Act puts into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, 1 September 2026 (art. 38 of the Book I introduction Act as amended by art. 252 of the Act of 30 March 2026). Immediately before that date, art. 101 as replaced by the Act of 15 May 2024 gave level 4 as imprisonment of six months to three years and a criminal fine of EUR 600 to 7,000, or one of those alone, or an administrative fine of EUR 300 to 3,500, before surcharge; earlier versions are not restated.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24"]},{"text":"Art. 101/1 was inserted by art. 46 of the Act of 15 May 2024, whose art. 138 puts it into force on the day the Act introducing Book 1 of the Criminal Code enters into force, 1 September 2026 (art. 38 of that Act as amended by the Act of 30 March 2026); art. 22 of the Act of 16 March 2026 replaced EUR 500 and EUR 2,000 by EUR 4,000 and EUR 16,000, and art. 64 of that Act lists art. 22 among the articles in force on that same day. Justel's footnote gives 8 April 2026 for the insertion; that annotation does not match art. 138 read with the postponed Book 1 date and is kept as documentation only. On this reading the EUR 500 and EUR 2,000 wording never applied.","evidenceIds":["e31","e32","e33","e34","e35","e19","e20","e21","e22"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e9"]},{"text":"Level 4 from 1 September 2026: among other alternatives, a criminal fine of EUR 4,800 to 56,000 or an administrative fine of EUR 2,400 to 28,000 (art. 101), before surcharge decimes. For an offence committed by a legal person the criminal fine is set by art. 101/1 instead (next claim); the administrative fine is the same for natural and legal persons.","evidenceIds":["e16","e17"]},{"text":"Criminal fine for a legal person at level 4 from 1 September 2026 (art. 101/1): a minimum of EUR 4,000 multiplied by the number of months of the minimum custodial sentence, but not lower than the minimum fine set for the offence, and a maximum of EUR 16,000 multiplied by the number of months of the maximum custodial sentence, but not lower than double the maximum fine set for the offence. With the level 4 imprisonment of six months to three years (art. 101), this reads arithmetically as EUR 24,000 to 576,000 before surcharge decimes and before the multiplication per worker; the Code does not state these figures.","evidenceIds":["e25","e26","e27","e28","e29","e30"]}],"limitations":["Split in LR5 from lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7; passages p-b26ee2f13237428cbb3bc235 (§ 7), p-82ed5ec555cd77f3c576b183 (§ 2), p-7259d61187c678bb189301f8 (insertion footnote), sanction levels p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a.","§ 7, 1° and 2° are kept together: one actor (the principal), one trigger (a § 2 infringement further down its chain known beforehand) and one sanction; they differ only in whether the infringer is its contractor or a later subcontractor. § 7 has no written-declaration exemption. § 5 is in lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705 and § 6 in lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63.","For a construction company acting as client this is the provision that makes it liable for its contractor's chain, but only on prior knowledge.","The Act of 9 May 2018 is not archived; the Social Penal Code (art. 16) does not define principal (opdrachtgever), contractor, intermediate contractor or subcontracting chain, so their meaning for art. 175/1 is not established here. The notification of art. 49/2 was not re-read. Arts. 175/1 §§ 5 to 7 were not amended by the Act of 16 March 2026 (its art. 40 amends § 8 only).","Surcharge decimes come on top of the fines, for administrative fines too (art. 102); the surcharge periods are recorded in lk-39faef93-3381-4c7b-913d-b8d620f0baeb's successors and lk-7cf34716-000a-41f7-89d3-638e066372a6. Arts. 110/1 and 115/1 (intent as aggravating factor for level 4 offences and, from 1 February 2026, a fine floor of half the level 4 maximum) are recorded in lk-9635572e-12a1-4bf8-bc25-4dc94c96966e; arts. 106 and 107 in lk-3c20644c-a97a-4c94-93d6-cb7966e9621f. Not repeated here.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Flie relevance: liability here turns on what the principal knew beforehand about its contractor or a later subcontractor; Flie must not infer or record such knowledge on its own, and it must not store residence permits unless the company decides so for a defined purpose.","LR5 improvement 2026-12-16: split from the compound record lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7 after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states the § 7 liability of the principal for its contractor or a later subcontractor, subject to prior knowledge. Quotations re-checked against the archived texts. The original keeps its text and history.","LR5 improvement 2026-12-16: after the final review run-lr5-opus-w13-ac87-fa (package lp-42e0168952fe127838a1326f) the legal-person criminal fine of Social Penal Code art. 101/1 (inserted by the Act of 15 May 2024, amended by art. 22 of the Act of 16 March 2026, both from 1 September 2026) was added as a quantity with its commencement; the art. 101 criminal fine range now points to it. Not checked: how art. 101/1 combines with the multiplication per worker and the art. 103 cap of 100 times the maximum fine, and with the Book I Criminal Code rules on legal persons (art. 101/3 equates level 4 with Criminal Code level 3).","LR5 improvement 2026-12-16: the Flie relevance note, copied from the § 5 record and referring to a written declaration that this paragraph does not provide, was replaced by one that fits the prior-knowledge condition (final review run-lr5-opus-w13-ac87-fa, f2).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7","evidenceIds":["e1"],"note":"Atomic successor: art. 175/1 § 7 (principal)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e18","e19","e20","e21","e36"],"note":"Start of the latest amounts that this record states: the level 4 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The offence of art. 175/1, § 7, itself applies since 24 December 2018. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f

- inputSha256: `8c1abce3a9eccabf7a69a4cf5af95bc3b6955b436bf8097e9a2bb52b6af88c95`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-4353836d43fedffa3eba085d (context), social-penal-code-2010/p-f09fd321a6eb0d18622cb78b (cited), social-penal-code-2010/p-ca5c3a6c23dd9864bf223f67 (cited), social-penal-code-2010/p-cdd63c81e2a442560113aab4 (cited), social-penal-code-2010/p-11a2dc6dbc9b1fd65e6ddeee (cited), social-penal-code-2010/p-625f20fd330ce7c43e7d963f (cited), social-penal-code-2010/p-713da5a7a92f16fee0278c0a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f","kind":"exception","title":"Social Penal Code, art. 100/16: the right to rectification can be postponed, limited or excluded during social inspections","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-f09fd321a6eb0d18622cb78b","quote":"om de doelstellingen van algemeen belang van de sociale\nzekerheid te waarborgen, kan het recht op rectificatie worden uitgesteld, beperkt of uitgesloten"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-f09fd321a6eb0d18622cb78b","quote":"De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de\nopvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de\nprocedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle\nof een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de\nvoormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek,\nde voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te\nschenden."},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"§ 3. Bij ontvangst van een verzoek tot rectificatie bevestigt de functionaris voor de gegevensbescherming van\nde verwerkingsverantwoordelijke de ontvangst hiervan."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of\njuridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de\nGegevensbeschermingsautoriteit."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over\nde mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te\nstellen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,\neerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene\npas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in\nvoorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de\nrechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de\nbevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de\nbetrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het\nonderzoek.]1"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het doel van het\nonderzoek dat of van de controle die de weigering of beperking van rectificatie rechtvaardigt."},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"kan achterwege worden gelaten wanneer de verstrekking daarvan één\nvan de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen."},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere\nweigering of beperking van zijn recht op rectificatie alsook van de redenen voor deze weigering of beperking."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-11a2dc6dbc9b1fd65e6ddeee","quote":"kan die termijn indien nodig met nog eens twee maanden worden\nverlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek\nin kennis van deze verlenging en van de redenen voor het uitstel."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-cdd63c81e2a442560113aab4","quote":"De duur van de voorbereidende werkzaamheden, bedoeld in paragraaf 2, tweede lid, gedurende dewelke artikel\n16 van de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één\njaar vanaf de ontvangst van het verzoek dat is ingediend met toepassing van dit artikel 16."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"(1)<Ingevoegd bij W 2018-09-05/01, art. 65, 030; Inwerkingtreding : 10-09-2018>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-625f20fd330ce7c43e7d963f","quote":"(2)<W 2023-05-13/17, art. 35, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-ca5c3a6c23dd9864bf223f67","quote":"met een maximale bewaartermijn die [2 vijf jaar]2\nna de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen\ndie voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag\noverschrijden."}],"actor":{"text":"The social inspection services and the other services listed in § 1, as controllers of the personal data.","evidenceIds":["e1"]},"action":{"text":"May postpone, limit or exclude the right to rectification of art. 16 of the General Data Protection Regulation, to safeguard the general-interest objectives of social security.","evidenceIds":["e1"]},"conditions":[{"text":"The processing serves the preparation, organisation, management and follow-up of investigations by these services, including procedures for an administrative fine or sanction.","evidenceIds":["e2"]},{"text":"The derogation applies while the person is under control or investigation or related preparatory work, and while the listed services handle the documents to bring proceedings.","evidenceIds":["e3"]},{"text":"It applies only insofar as using the right would harm the control, the investigation or the preparatory work, or threatens to breach the secrecy of the criminal investigation or the safety of persons.","evidenceIds":["e4"]},{"text":"The data protection officer of the controller confirms receipt of the request, gives the factual or legal reasons, keeps them available for the Data Protection Authority, and informs the person of the possibility of a complaint to that Authority and an appeal to a court.","evidenceIds":["e5","e6","e7"]},{"text":"The exception is lifted at once after the control or investigation is closed, except in the two cases of transfer below.","evidenceIds":["e8"]},{"text":"If the file goes to the judicial authorities, the rights are restored only after their authorisation or after the judicial phase has ended and, where applicable, after the service for administrative fines has decided. Information gathered on the instructions of the judicial authorities may be disclosed only with their express authorisation.","evidenceIds":["e9","e10"]},{"text":"If the file goes to the administration or institution that decides on the findings, the rights are restored only after that decision.","evidenceIds":["e11"]}],"exceptions":[{"text":"The derogation does not cover data unrelated to the subject of the investigation or control that justifies it.","evidenceIds":["e12"]},{"text":"The information about a refusal or limitation may be omitted if giving it would undermine one of the objectives named in § 1, second paragraph.","evidenceIds":["e13"]}],"timing":[{"text":"The data protection officer informs the person in writing of a refusal or limitation and its reasons, without delay and at the latest one month after receipt of the request. That period can be extended by two months where needed; the controller informs the person of the extension and its reasons within one month after receipt.","evidenceIds":["e14","e15"]},{"text":"The preparatory work during which the right is not applied may last at most one year from receipt of the request. This limit is stated for the preparatory work only.","evidenceIds":["e16"]},{"text":"Inserted from 10 September 2018 and amended from 22 June 2023 according to the publisher.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Data resulting from the derogation are kept no longer than necessary and at most five years after the final end of the proceedings and appeals. Exceptions apply to archiving, research and statistics.","evidenceIds":["e19"]}],"limitations":["Art. 23 of the General Data Protection Regulation sets its own requirements for such restrictions, including necessity and proportionality. They were not examined for this record, and whether a restriction is justified in a given case is UNKNOWN.","These rules apply to the inspection services as controllers. They do not allow an employer to refuse a request of a worker.","Read in the archived Justel consolidation of the Social Penal Code, PDF dated 10 September 2026, with amendments published up to 1 June 2026. The Gazette texts of the amending Acts, the French and German texts and later amendments were not read.","Split on 23 December 2026 from lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b; this record states only the right to rectification (art. 100/16).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4a3c132-b95d-4e32-809f-4f9f4746d40b","evidenceIds":["e1"],"note":"Atomic successor: the right to rectification (art. 100/16)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-22","evidenceIds":["e18"],"note":"Start of the current wording of art. 100/16 of the Social Penal Code, amended by art. 35 of the Act of 13 May 2023, according to Justel; the five-year limit for keeping data is part of that change. The article itself was inserted on 10 September 2018, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705

- inputSha256: `30e896f847e81205ac85008b0c917df539d4ef6cc08243ccb84909c131a53905`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-c4cf88d6c1847ef827d3c09a (context), social-penal-code-2010/p-7318c7c430fc47838fdbad75 (cited), social-penal-code-2010/p-b7ea3f7df8b65fd48581e85b (context), social-penal-code-2010/p-e28083e4864339b59fe43dac (context), social-penal-code-2010/p-82ed5ec555cd77f3c576b183 (cited), social-penal-code-2010/p-b15169ea56955cad0bea9079 (context), social-penal-code-2010/p-b26ee2f13237428cbb3bc235 (context), social-penal-code-2010/p-7259d61187c678bb189301f8 (cited), social-penal-code-2010/p-7dcf95969f68b56caaf0f8d0 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (cited), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-7f6ed655a6ff0835a3969c7e (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), social-criminal-law-amendment-act-2026-03-16/p-234ba989cb0cc89c608d26d7 (cited), social-criminal-law-amendment-act-2026-03-16/p-3bfbe3fe8b109295ddffa6c5 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705","kind":"prohibition","title":"Social Penal Code art. 175/1 § 5: a contractor outside a subcontracting chain, or an intermediate contractor within one, is punished at level 4 when its direct subcontractor commits a § 2 infringement (employing a third-country national without the residence checks or declarations), unless it holds the subcontractor's written declaration and did not know beforehand; fine multiplied per worker","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"§ 5. Met een sanctie van niveau 4 wordt bestraft de aannemer, buiten het kader van een keten van"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"onderaannemers, of de intermediaire aannemer, in het kader van dergelijke keten, wanneer hun rechtstreekse"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"onderaannemer een in paragraaf 2 bedoelde inbreuk pleegt."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met een sanctie"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"van niveau 4, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-7318c7c430fc47838fdbad75","quote":"De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"§ 2. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"1° niet vooraf nagegaan heeft of deze over een geldige verblijfsvergunning of een andere geldige machtiging"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"2° niet ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van zijn verblijfsvergunning"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"3° geen aangifte heeft gedaan van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-82ed5ec555cd77f3c576b183","quote":"is dat de werkgever wist dat dit document een vervalsing was."},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-7259d61187c678bb189301f8","quote":"(1)<Ingevoegd bij W 2018-05-09/10, art. 4, 034; Inwerkingtreding : 24-12-2018>"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e20","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e22","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e23","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit "},{"id":"e24","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e25","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:"},{"id":"e26","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de"},{"id":"e27","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000"},{"id":"e28","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het"},{"id":"e29","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"dubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e30","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e31","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>"},{"id":"e32","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e33","sourceId":"subcontracting-act-2024-05-15","passageId":"p-ea19893cef3279d9efdff27b","quote":"Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:"},{"id":"e34","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e35","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-234ba989cb0cc89c608d26d7","quote":"worden de woorden \"geldboete van minimum vijfhonderd euro\" vervangen door de woorden \"geldboete van minimum 4000 euro\" en de woorden \"met als maximum tweeduizend euro\" vervangen door de woorden \"met als maximum 16.000 euro\"."},{"id":"e36","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."}],"actor":{"text":"A contractor outside a subcontracting chain, or an intermediate contractor within one.","evidenceIds":["e1","e2"]},"action":{"text":"Is punished with a level 4 sanction when its direct subcontractor commits an infringement referred to in § 2 of the article.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The § 2 infringements are those of an employer, its appointee or agent who, contrary to the Act of 9 May 2018, when employing a third-country national did not check beforehand that the national holds a valid residence permit or other authorisation to stay, did not keep a copy or the data of it available for the inspection services for at least the duration of the employment, or did not declare the start and end of the employment; where the document shown is forged, the § 2 sanction applies only if it is proven that the employer knew of the forgery.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Even when it holds the written declaration, the contractor is punished at level 4 if, before the infringement, it knew that its direct subcontractor employs one or more illegally staying third-country nationals; the notification of article 49/2 can be proof of that knowledge.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Not punished at level 4 if it holds a written declaration in which the direct subcontractor confirms that it does not and will not employ illegally staying third-country nationals.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Article 175/1 was inserted by the Act of 9 May 2018, in force 24 December 2018.","evidenceIds":["e15"]},{"text":"Level 4 amounts: art. 101 was replaced by art. 21 of the Act of 16 March 2026, which art. 64 of that Act puts into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, 1 September 2026 (art. 38 of the Book I introduction Act as amended by art. 252 of the Act of 30 March 2026). Immediately before that date, art. 101 as replaced by the Act of 15 May 2024 gave level 4 as imprisonment of six months to three years and a criminal fine of EUR 600 to 7,000, or one of those alone, or an administrative fine of EUR 300 to 3,500, before surcharge; earlier versions are not restated.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24"]},{"text":"Art. 101/1 was inserted by art. 46 of the Act of 15 May 2024, whose art. 138 puts it into force on the day the Act introducing Book 1 of the Criminal Code enters into force, 1 September 2026 (art. 38 of that Act as amended by the Act of 30 March 2026); art. 22 of the Act of 16 March 2026 replaced EUR 500 and EUR 2,000 by EUR 4,000 and EUR 16,000, and art. 64 of that Act lists art. 22 among the articles in force on that same day. Justel's footnote gives 8 April 2026 for the insertion; that annotation does not match art. 138 read with the postponed Book 1 date and is kept as documentation only. On this reading the EUR 500 and EUR 2,000 wording never applied.","evidenceIds":["e31","e32","e33","e34","e35","e19","e20","e21","e22"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned.","evidenceIds":["e9"]},{"text":"Level 4 from 1 September 2026: among other alternatives, a criminal fine of EUR 4,800 to 56,000 or an administrative fine of EUR 2,400 to 28,000 (art. 101), before surcharge decimes. For an offence committed by a legal person the criminal fine is set by art. 101/1 instead (next claim); the administrative fine is the same for natural and legal persons.","evidenceIds":["e16","e17"]},{"text":"Criminal fine for a legal person at level 4 from 1 September 2026 (art. 101/1): a minimum of EUR 4,000 multiplied by the number of months of the minimum custodial sentence, but not lower than the minimum fine set for the offence, and a maximum of EUR 16,000 multiplied by the number of months of the maximum custodial sentence, but not lower than double the maximum fine set for the offence. With the level 4 imprisonment of six months to three years (art. 101), this reads arithmetically as EUR 24,000 to 576,000 before surcharge decimes and before the multiplication per worker; the Code does not state these figures.","evidenceIds":["e25","e26","e27","e28","e29","e30"]}],"limitations":["Split in LR5 from lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7; passages p-7318c7c430fc47838fdbad75 (§ 5), p-82ed5ec555cd77f3c576b183 (§ 2), p-7259d61187c678bb189301f8 (insertion footnote), sanction levels p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a.","The liability of the main and intermediate contractor for an indirect subcontractor (§ 6) is in lk-d18cfc2f-c4d5-4811-938d-a38e7ae7cd63 and that of the principal (§ 7) in lk-44dd32de-289f-4fc3-8d23-1192991b1eb6; the § 8 confiscation rule in lk-08d5c510-3240-4c45-9283-a1fc1e33abac.","The Act of 9 May 2018 is not archived; the Social Penal Code (art. 16) does not define principal (opdrachtgever), contractor, intermediate contractor or subcontracting chain, so their meaning for art. 175/1 is not established here. The notification of art. 49/2 was not re-read. Arts. 175/1 §§ 5 to 7 were not amended by the Act of 16 March 2026 (its art. 40 amends § 8 only).","Surcharge decimes come on top of the fines, for administrative fines too (art. 102); the surcharge periods are recorded in lk-39faef93-3381-4c7b-913d-b8d620f0baeb's successors and lk-7cf34716-000a-41f7-89d3-638e066372a6. Arts. 110/1 and 115/1 (intent as aggravating factor for level 4 offences and, from 1 February 2026, a fine floor of half the level 4 maximum) are recorded in lk-9635572e-12a1-4bf8-bc25-4dc94c96966e; arts. 106 and 107 in lk-3c20644c-a97a-4c94-93d6-cb7966e9621f. Not repeated here.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Flie relevance: Flie could let an office user record that a subcontractor's written declaration is on file; it must not judge its validity, and it must not store residence permits unless the company decides so for a defined purpose.","LR5 improvement 2026-12-16: split from the compound record lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7 after two blind Opus initial reviews (run-lr5-opus-w13-ac87-a and -b, package lp-ac87e7a8fd757165955bd25c) found it joined separate rules; this record states the § 5 liability of a contractor or intermediate contractor for its direct subcontractor, with the written-declaration exemption and the knowledge counter-exception. Quotations re-checked against the archived texts. The original keeps its text and history.","LR5 improvement 2026-12-16: after the final review run-lr5-opus-w13-ac87-fa (package lp-42e0168952fe127838a1326f) the legal-person criminal fine of Social Penal Code art. 101/1 (inserted by the Act of 15 May 2024, amended by art. 22 of the Act of 16 March 2026, both from 1 September 2026) was added as a quantity with its commencement; the art. 101 criminal fine range now points to it. Not checked: how art. 101/1 combines with the multiplication per worker and the art. 103 cap of 100 times the maximum fine, and with the Book I Criminal Code rules on legal persons (art. 101/3 equates level 4 with Criminal Code level 3).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4bde2fc1-593a-466c-8eb6-6e8ba4f6f8b7","evidenceIds":["e1"],"note":"Atomic successor: art. 175/1 § 5 (contractor and intermediate contractor, direct subcontractor)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e18","e19","e20","e21","e36"],"note":"Start of the latest amounts that this record states: the level 4 fines of art. 101 of the Social Penal Code, replaced by art. 21 of the Act of 16 March 2026. Art. 64 of that Act makes it start with the Acts introducing Books I and II of the Criminal Code, and arts. 38 and 119 of those Acts set 1 September 2026. The offence of art. 175/1, § 5, itself applies since 24 December 2018. The lower amounts stated for earlier periods ended before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### regulation-987-2009 p-98e81908aeb0b5d2cc78e013 (context by lk-09695e3d-577d-4202-abe7-f8eab2559607)

```text
Artikel 95
Overgangstermijn voor uitwisseling van elektronische gegevens
1. Aan iedere lidstaat kan voor de elektronische uitwisseling van gegevens in de zin van artikel 4, lid 2, van de toepassingsverordening, een overgangsperiode worden toegestaan.
Deze overgangstermijnen bedragen ten hoogste 24 maanden te rekenen vanaf de datum waarop de toepassingsverordening in werking treedt.
Indien de aanleg van de nodige communautaire infrastructuur (het systeem voor de elektronische uitwisseling van gegevens betreffende sociale zekerheid — EESSI) evenwel aanzienlijke vertraging oploopt ten opzichte van de inwerkingtreding van de toepassingsverordening, kan de Administratieve Commissie besluiten deze perioden op passende wijze te verlengen.
2. Ter wille van de noodzakelijke gegevensuitwisseling met het oog op de toepassing van de basisverordening en de toepassingsverordening, worden de praktische regelingen voor eventuele in lid 1 bedoelde noodzakelijke overgangstermijnen vastgesteld door de Administratieve Commissie.
```

### regulation-987-2009 p-028f40dfd592b6be383566e4 (cited by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 96
Intrekking
1. Verordening (EEG) nr. 574/72 wordt met ingang van 1 mei 2010 ingetrokken.
Verordening (EEG) nr. 574/72 blijft evenwel van kracht en behoudt haar rechtsgevolgen voor de toepassing van:
a)
Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen (6), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
b)
Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland (7), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
c)
de Overeenkomst betreffende de Europese Economische Ruimte (8), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen (9), alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 574/72, zulks zolang deze overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 574/72 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen (10), en meer in het algemeen in alle andere handelingen van de Gemeenschap, moeten worden gelezen als verwijzingen naar de toepassingsverordening.
```

### regulation-987-2009 p-b578b7262175ca22893f0d3e (cited by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 97
Bekendmaking en inwerkingtreding
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie en treedt in werking op 1 mei 2010.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 16 september 2009.
Voor het Europees Parlement
De voorzitter
J. BUZEK
Voor de Raad
De voorzitster
C. MALMSTRÖM
(1) PB L 166 van 30.4.2004, blz. 1.
(2) PB C 324 van 30.12.2006, blz. 59.
(3) Advies van het Europees Parlement van 9 juli 2008 (nog niet bekendgemaakt in het Publicatieblad), gemeenschappelijk standpunt van de Raad van 17 december 2008 (PB C 38 E van 17.2.2009, blz. 26) en standpunt van het Europees Parlement van 22 april 2009. Besluit van de Raad van 27 juli 2009.
(4) PB L 150 van 10.6.2008, blz. 28.
(5) PB L 74 van 27.3.1972, blz. 1.
(6) PB L 124 van 20.5.2003, blz. 1.
(7) PB L 160 van 20.6.1985, blz. 7.
(8) PB L 1 van 3.1.1994, blz. 1.
(9) PB L 114 van 30.4.2002, blz. 6.
```

### regulation-987-2009 p-8d5425b180f77fa04e981c41 (context by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
(10) PB L 209 van 25.7.1998, blz. 46.
BIJLAGE 1
Van kracht gebleven toepassingsbepalingen van bilaterale overeenkomsten, en nieuwe bilaterale uitvoeringsovereenkomsten
(bedoeld in artikel 8, lid 1, en artikel 9, lid 2, van de toepassingsverordening)
BELGIË — DENEMARKEN
Briefwisseling van 8 mei 2006 en 21 juni 2006 betreffende de overeenkomst inzake de vergoeding van het werkelijke bedrag van de prestatie die is verleend aan de gezinsleden van een in België verzekerde persoon die al dan niet in loondienst werkzaam is, in het geval dat het gezinslid in Denemarken verblijft, en aan in België verzekerde, maar in Denemarken verblijvende gepensioneerden en/of hun gezinsleden
BELGIË — DUITSLAND
Akkoord van 29 januari 1969 betreffende de inning en terugvordering van socialezekerheidsbijdragen
BELGIË — IERLAND
Briefwisseling van 19 mei 1981 en 28 juli 1981 betreffende artikel 36, lid 3, en artikel 70, lid 3, van Verordening (EEG) nr. 1408/71 (wederzijds afzien van vergoeding van de kosten van verstrekkingen en werkloosheidsuitkeringen uit hoofde van de hoofdstukken 1 en 6 van titel III van Verordening (EEG) nr. 1408/71) en artikel 105, lid 2, van Verordening (EEG) nr. 574/72 (wederzijds afzien van vergoeding van de kosten van administratieve en medische controles)
BELGIË — SPANJE
Overeenkomst van 25 mei 1999 over de vergoeding van de uitgaven voor verstrekkingen die verleend zijn overeenkomstig de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72
BELGIË — FRANKRIJK
a)
Akkoord van 4 juli 1984 inzake de geneeskundige controles van in het ene land verblijvende en in het andere land tewerkgestelde grensarbeiders
b)
Overeenkomst van 14 mei 1976 betreffende het afzien van vergoeding van de kosten van administratieve en medische controle, gesloten op grond van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
c)
Akkoord van 3 oktober 1977 ter uitvoering van artikel 92 van Verordening (EEG) nr. 1408/71 (inning van socialezekerheidspremies)
d)
```

### regulation-2026-2359 p-8bd48f146e30ee87d600803c (cited by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
artikel 96 wordt als volgt gewijzigd:
a)
in lid 1, tweede alinea, wordt de aanhef vervangen door:
“Met uitzondering van artikel 107 blijft Verordening (EEG) nr. 574/72 evenwel van kracht en behoudt zij haar rechtsgevolgen voor de toepassing van:”
;
b)
het volgende lid wordt ingevoegd:
“1 bis. Voor de toepassing van de in lid 1 van dit artikel bedoelde wetgeving zijn de regels inzake de omrekening van valuta onderworpen aan artikel 90.”
;
52)
```

### regulation-2026-2359 p-03652d63c24e17e44ded7747 (cited by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
artikel 97 wordt vervangen door:
“Artikel 97
Datum van inwerkingtreding en toepassing
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie. Ze treedt in werking op 1 mei 2010.
Niettegenstaande de eerste alinea, gelden de volgende datums van toepassing:
1)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf die datum:
a)
```

### regulation-2026-2359 p-03efcfb653f1483a0a809f93 (context by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
artikel 1, lid 2;
b)
```

### regulation-2026-2359 p-3eba7a516d8ad24555e2dd47 (cited by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Publicatieblad
van de Europese Unie
NL
L-serie
2026/2359
27.10.2026
VERORDENING (EU) 2026/2359 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 oktober 2026
tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004
(Voor de EER en Zwitserland relevante tekst)
HET EUROPEES PARLEMENT EN DE RAAD VAN DE EUROPESE UNIE,
Gezien het Verdrag betreffende de werking van de Europese Unie, en met name artikel 48,
Gezien het voorstel van de Europese Commissie,
Na toezending van het ontwerp van wetgevingshandeling aan de nationale parlementen,
Gezien het advies van het Europees Economisch en Sociaal Comité (1),
Gezien het advies van het Comité van de Regio’s (2),
Handelend volgens de gewone wetgevingsprocedure (3),
Overwegende hetgeen volgt:
(1)
Met ingang van 1 mei 2010 is op basis van de Verordeningen (EG) nr. 883/2004 (4) en (EG) nr. 987/2009 (5) van het Europees Parlement en de Raad een gemoderniseerd stelsel voor de coördinatie van de sociale zekerheid van toepassing geworden.
```

### regulation-2026-2359 p-5f855b04f36f14c23623f72a (context by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35; excerpt; retrieve the complete passage with source.passages)

```text
(2)
De Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 zijn gewijzigd bij Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad (6), met name op het gebied van de vaststelling van de toepasselijke wetgeving en werkloosheidsuitkeringen, en om technische aanpassingen aan te brengen in de verwijzingen naar nationale wetgeving in de bijlagen bij Verordening (EG) nr. 883/2004.
(3)
Uit evaluaties en discussies in de Administratieve Commissie voor de coördinatie van de socialezekerheidsstelsels (de “Administratieve Commissie”) is naar voren gekomen dat het moderniseringsproces op het gebied van prestaties bij langdurige zorg, werkloosheidsuitkeringen en gezinsbijslagen moet worden voortgezet om de regels met betrekking tot die prestaties eerlijker, duidelijker en gemakkelijker toepasbaar te maken door middel van uitwisseling van ervaringen en uitwisseling van goede administratieve praktijken. Om dergelijke uitwisselingen te vergemakkelijken, moet het gebruik van nieuwe technologieën ook worden bevorderd.
(4)
Het blijft van essentieel belang dat de coördinatieregels gelijke tred houden met de veranderende juridische en maatschappelijke context waarin zij functioneren, en wel door het burgers gemakkelijker te maken hun rechten uit te oefenen en tegelijk te zorgen voor juridische duidelijkheid, een eerlijke en billijke verdeling van de financiële lasten tussen de organen van de betrokken lidstaten, administratieve eenvoud en uitvoerbaarheid van de regels.
(5)
Prestaties bij langdurige zorg zijn tot dusver niet expliciet opgenomen in de materiële werkingssfeer van Verordening (EG) nr. 883/2004, maar worden in beginsel gecoördineerd overeenkomstig de regels die gelden voor prestaties bij ziekte, wat heeft geleid tot rechtsonzekerheid voor zowel de organen als de personen die aanspraak maken op prestaties bij langdurige zorg. Er moet binnen die verordening een stabiel juridisch kader worden ontwikkeld dat passend is voor prestaties bij langdurige zorg, waarbij de coördinatie als prestaties bij ziekte als algemene regel behouden blijft, met inbegrip van een duidelijke definitie en een lijst van dergelijke prestaties.
(6)
Op het gebied van werkloosheidsuitkeringen moeten de regels voor de samentelling van tijdvakken van verzekering door alle lidstaten op dezelfde wijze worden toegepast.
(7)
Om er zeker van te zijn dat er een reële band bestaat tussen de werkloze en de arbeidsmarkt van de lidstaat die de werkloosheidsuitkering toekent, moet voor de regels inzake de samentelling van tijdvakken met het oog op de toekenning van het recht op een werkloosheidsuitkering, met uitzondering van volledig werkloze grensoverschrijdende werknemers als bedoeld in artikel 65, leden 2, 3 en 5, van Verordening (EG) nr. 883/2004, de voorwaarde gelden dat de verzekerde laatstelijk een ononderbroken tijdvak van ten minste één maand verzekerd is geweest, werkzaamheden in loondienst of anders dan in loondienst heeft verricht in die lidstaat, en aldus gedurende een vooraf bepaald tijdvak heeft bijgedragen aan de financiering van de werkloosheidsregeling van die lidstaat. Indien een dergelijk tijdvak niet in de lidstaat van meest recente verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst is vervuld, moet de vorige lidstaat waar die persoon een tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld, bevoegd worden, mits de persoon een ononderbroken tijdvak van ten minste één maand in die lidstaat heeft vervuld. Inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat van laatste verzekering moet hetzelfde effect hebben als inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat waar de werkloze persoon voorheen verzekerd was. Indien de persoon het vereiste tijdvak in geen van die lidstaten heeft vervuld, moet de lidstaat van meest recente verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst bevoegd worden.
(8)
Teneinde werklozen die naar een andere lidstaat verhuizen meer mogelijkheden te geven om naar werk te zoeken, betere kansen te bieden om te herintegreren op de arbeidsmarkt en om discrepanties tussen gevraagde en aangeboden vaardigheden, over de grenzen heen, aan te pakken, moeten de lidstaten kunnen besluiten de periode waarin werkloosheidsuitkeringen kunnen worden meegenomen, te verlengen tot het einde van de periode waarin de persoon recht heeft op een uitkering.
(9)
Werklozen die tijdens hun meest recente werkzaamheden in een andere dan de bevoegde lidstaat woonden en die in die andere lidstaat blijven wonen of daarnaar terugkeren, moeten een uitkering ontvangen overeenkomstig de wetgeving van de bevoegde lidstaat, mits zij in de lidstaat van hun meest recente werkzaamheden ononderbroken tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste 22 weken hebben vervuld (het “tijdvak van aansluiting”, ook wel “affiliatieperiode” genoemd). Voor de berekening van het tijdvak van aansluiting mogen alleen ononderbroken tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst die uit hoofde van de wetgeving van de bevoegde lidstaat zijn vervuld, in aanmerking worden genomen. Afhankelijk van de voltooiing van het tijdvak van aansluiting is het aan de bevoegde lidstaat om te beoordelen of de persoon voldoet aan de in de nationale wetgeving van die lidstaat vastgelegde voorwaarden voor het recht op een werkloosheidsuitkering, alsof hij of zij in die lidstaat woonde. De persoon moet voldoen aan de verplichtingen die zijn vastgelegd in de toepasselijke wetgeving van de bevoegde lidstaat. Indien de persoon besluit zich ter beschikking te stellen van de diensten voor arbeidsvoorziening van een andere lidstaat om daar werk te zoeken, moet hij of zij voldoen aan de voorwaarden in de wetgeving van die andere lidstaat en zich onderwerpen aan de 
[... 2364 more characters]
```

### regulation-2026-2359 p-bcf8c9f9d9ee50354c493b2f (context by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
artikel 64 in de versie die in werking treedt op 1 november 2026, is van toepassing vanaf 1 januari 2027.
Niettegenstaande de punten 1) en 2) van de tweede alinea van dit artikel met betrekking tot personen voor wie, gedurende hun laatste werkzaamheden in loondienst of werkzaamheden anders dan in loondienst, Luxemburg de bevoegde lidstaat was, zijn de artikelen 56 en 70 en bijlage 5, in de versie die van kracht was vóór 1 november 2026, van toepassing tot en met 2 november 2031. Gedurende die periode is artikel 56 bis niet van toepassing op Luxemburg.
Luxemburg kan de Commissie ervan in kennis stellen dat het noodzakelijk is de in de derde alinea bedoelde termijn te verlengen tot en met 2 november 2033. Een dergelijke kennisgeving van verlenging wordt binnen een redelijke termijn vóór het einde van de in de derde alinea bedoelde termijn gedaan. De kennisgeving wordt bekendgemaakt in het Publicatieblad van de Europese Unie.”
;
53)
de bijlagen bij Verordening (EG) nr. 987/2009 worden gewijzigd overeenkomstig bijlage II bij deze verordening.
```

### regulation-2026-2359 p-f30b80ea110fc729dcc4e466 (cited by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 3
Inwerkingtreding en datum van toepassing
Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 7 oktober 2026.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
T. BYRNE
(1) PB C 345 van 13.10.2017, blz. 85.
(2) PB C 342 van 12.10.2017, blz. 65.
(3) Standpunt van het Europees Parlement van 7 juli 2026 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 28 september 2026.
(4) Verordening (EG) nr. 883/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 166 van 30.4.2004, blz. 1, ELI: http://data.europa.eu/eli/reg/2004/883/oj).
(5) Verordening (EG) nr. 987/2009 van het Europees Parlement en de Raad van 16 september 2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels (PB L 284 van 30.10.2009, blz. 1, ELI: http://data.europa.eu/eli/reg/2009/987/oj).
(6) Verordening (EU) nr. 465/2012 van het Europees Parlement en de Raad van 22 mei 2012 tot wijziging van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels en Verordening (EG) nr. 987/2009 tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 (PB L 149 van 8.6.2012, blz. 4, ELI: http://data.europa.eu/eli/reg/2012/465/oj).
(7) Arrest van het Hof van Justitie van 13 juni 2014, Wiering, C-347/12, ECLI:EU:C:2014:300.
(8) PB L 123 van 12.5.2016, blz. 1, ELI: http://data.europa.eu/eli/agree_interinstit/2016/512/oj.
(9) Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) (PB L 119 van 4.5.2016, blz. 1, ELI: http://data.europa.eu/eli/reg/2016/679/oj).
```

### regulation-2026-2359 p-705b0bf70ec5b9cf8ac465e8 (context by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
(10) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13, ELI: http://data.europa.eu/eli/reg/2011/182/oj).
(11) Richtlijn 2008/55/EG van de Raad van 26 mei 2008 betreffende de wederzijdse bijstand inzake de invordering van schuldvorderingen die voortvloeien uit bepaalde bijdragen, rechten en belastingen, alsmede uit andere maatregelen (PB L 150 van 10.6.2008, blz. 28, ELI: http://data.europa.eu/eli/dir/2008/55/oj).
(12) Richtlijn 2010/24/EU van de Raad van 16 maart 2010 betreffende de wederzijdse bijstand inzake de invordering van schuldvorderingen die voortvloeien uit belastingen, rechten en andere maatregelen (PB L 84 van 31.3.2010, blz. 1, ELI: http://data.europa.eu/eli/dir/2010/24/oj).
(13) Het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland is sinds 31 januari 2020 geen lidstaat meer. Op grond van het Akkoord inzake de terugtrekking van het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland uit de Europese Unie en de Europese Gemeenschap voor Atoomenergie blijven de Verordeningen (EG) nr. 883/2004 en (EG) nr. 987/2009 van toepassing op en in het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland met betrekking tot de in de artikelen 30, 32 en 33 van dat akkoord bedoelde personen.
(14) Verordening (EG) nr. 45/2001 van het Europees Parlement en de Raad van 18 december 2000 betreffende de bescherming van natuurlĳke personen in verband met de verwerking van persoonsgegevens door de communautaire instellingen en organen en betreffende het vrĳe verkeer van die gegevens (PB L 8 van 12.1.2001, blz. 1, ELI: http://data.europa.eu/eli/reg/2001/45/oj).
BIJLAGE I
Wijzigingen van de bijlagen bij Verordening (EG) nr. 883/2004
De bijlagen bij Verordening (EG) nr. 883/2004 worden als volgt gewijzigd:
1)
bijlage I wordt als volgt gewijzigd:
a)
deel I wordt als volgt gewijzigd:
i)
de volgende rubriek wordt ingevoegd na de rubriek “BULGARIJE”:
“TSJECHIË
Voorschotten op onderhoudsverplichtingen volgens de Wet inzake voorschotten op onderhoudsverplichtingen (nr. 588/2020 Coll.)”;
ii)
de rubriek “ESTLAND” wordt vervangen door:
“ESTLAND
Onderhoudsverplichtingen uit hoofde van de Wet gezinsbijslagen van 1 januari 2017”;
```

### regulation-2026-2359 p-5fe1896c3c753b9515b4eb55 (context by lk-09695e3d-577d-4202-abe7-f8eab2559607)

```text
artikel 93 wordt vervangen door:
“Artikel 93
Overgangsbepalingen
De artikelen 87, 87 bis en 87 ter van de basisverordening zijn van toepassing op de onder de toepassingsverordening vallende situaties.”
;
50)
het volgende artikel wordt ingevoegd:
“Artikel 94 bis
Overgangsbepalingen betreffende werkloosheidsuitkeringen
1. De artikelen 56 en 70 en bijlage 5, in de versie die van kracht was vóór 1 november 2026, blijven van toepassing op werkloosheidsuitkeringen waarvoor aanvragen zijn ingediend vóór de relevante datums van toepassing zoals vastgesteld in artikel 97, tweede alinea, punt 2), en derde en vierde alinea.
2. Artikel 73, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op de vereffening van schuldvorderingen die is gestart vóór 2 november 2028.
3. Titel IV, hoofdstuk III, afdeling 3, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op verzoeken en betwistingen die zijn ingediend vóór 2 november 2028.”
;
51)
```

### regulation-2026-2359 p-1c90f872fc4fbe130f1544c3 (context by lk-09695e3d-577d-4202-abe7-f8eab2559607)

```text
artikel 89, lid 3;
o)
artikelen 92, 93 en 94 bis;
p)
```

### regulation-2026-2359 p-622834784ce283d907f058a7 (cited by lk-09695e3d-577d-4202-abe7-f8eab2559607)

```text
artikel 96, leden 1 en 1 bis;
q)
bijlage 1;
2)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:
a)
```

### regulation-2026-2359 p-9f47d9262e892844887f5fe9 (context by lk-09695e3d-577d-4202-abe7-f8eab2559607, lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
artikel 5, leden 2 tot en met 5;
b)
```

### regulation-987-2009 p-7e80022cbe5140351ed85eed (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
in het geval van tijdvakken die in gedeelten worden uitgedrukt, worden deze omgerekend naar de volgende kleinere gehele eenheid, door toepassing van de punten b) en c). Gedeelten van jaren worden omgerekend in maanden, tenzij de betrokken regeling is gebaseerd op kwartalen;
e)
indien de omrekening op grond van dit lid leidt tot een gedeelte van een eenheid, wordt het resultaat afgerond naar de volgende hogere gehele eenheid.
2. De toepassing van lid 1 mag er niet toe leiden dat de som van de tijdvakken die gedurende één kalenderjaar zijn vervuld, een totaal oplevert van meer dan de in de laatste kolom van de tabel in lid 1, onder b), vermelde dagen, dan tweeënvijftig weken, dan twaalf maanden of dan vier kwartalen.
Indien de om te rekenen tijdvakken overeenkomen met het maximale aantal tijdvakken per jaar op grond van de wetgeving van de lidstaat waar zij zijn vervuld, mag de toepassing van lid 1 in één kalenderjaar niet leiden tot tijdvakken die korter zijn dan het eventuele maximale aantal tijdvakken per jaar waarin de betrokken wetgeving voorziet.
3. De omrekening wordt uitgevoerd, hetzij in een enkele operatie die betrekking heeft op alle tijdvakken die als een geheel zijn meegedeeld, hetzij voor elk jaar indien de tijdvakken op jaarbasis zijn meegedeeld.
4. Wanneer een orgaan tijdvakken in dagen meedeelt, geeft het tegelijkertijd aan of de toegepaste regeling is gebaseerd op vijf, zes of zeven dagen.
TITEL II
VASTSTELLING VAN DE TOEPASSELIJKE WETGEVING
```

### regulation-987-2009 p-36d2b74a6f81793c8514ba77 (cited by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 14
Verduidelijkingen bij de artikelen 12 en 13 van de basisverordening
1. Voor de toepassing van artikel 12, lid 1, van de basisverordening slaat degene „die werkzaamheden in loondienst verricht in een lidstaat voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door deze werkgever naar een andere lidstaat wordt gedetacheerd” ook op een persoon die is aangeworven met het oog op detachering naar een andere lidstaat, op voorwaarde dat de betrokkene, onmiddellijk voor het begin van zijn werkzaamheden in loondienst, reeds onderworpen is aan de wetgeving van de lidstaat waar zijn werkgever gevestigd is.
2. Voor de toepassing van artikel 12, lid 1, van de basisverordening hebben de woorden „die daar zijn werkzaamheden normaliter verricht” betrekking op een werkgever die normaliter op het grondgebied van de lidstaat waar hij is gevestigd substantiële werkzaamheden verricht die verder gaan dan louter intern beheer. Dit wordt vastgesteld aan de hand van alle criteria die de door de werkgever uitgevoerde werkzaamheden kenmerken. De ter zake dienende criteria moeten zijn toegesneden op de specifieke kenmerken van elke werkgever en de ware aard van de werkzaamheden.
3. Voor de toepassing van artikel 12, lid 2, van de basisverordening is degene „die werkzaamheden anders dan in loondienst pleegt te verrichten” iemand die normaliter substantiële werkzaamheden verricht op het grondgebied van de lidstaat waar hij is gevestigd. Met name moet hij zijn werkzaamheden reeds enige tijd hebben uitgeoefend voor de datum waarop hij een beroep wenst te doen op dat artikel en, gedurende iedere periode van tijdelijke werkzaamheden in een andere lidstaat, in de lidstaat waar hij is gevestigd de nodige voorwaarden blijven vervullen voor de uitoefening van zijn werkzaamheden zodat hij hiermee kan doorgaan na zijn terugkeer.
4. Voor de toepassing van artikel 12, lid 2, van de basisverordening is het criterium om te bepalen of de werkzaamheden anders dan in loondienst die een persoon in een andere lidstaat gaat uitoefenen, „van gelijke aard” zijn als de werkzaamheden die hij normaliter anders dan in loondienst verricht, de feitelijke aard van de werkzaamheid en niet het feit dat deze werkzaamheden eventueel door deze andere lidstaat als werkzaamheden in loondienst of anders dan in loondienst worden betiteld.
5. Voor de toepassing van artikel 13, lid 1, van de basisverordening wordt onder degene die „in twee of meer lidstaten werkzaamheden in loondienst pleegt te verrichten” met name verstaan, iemand die
a)
terwijl hij een werkzaamheid in een andere lidstaat voortzet, gelijktijdig een andere afzonderlijke werkzaamheid uitoefent op het grondgebied van één of meer andere lidstaten, ongeacht de duur en de aard van deze afzonderlijke werkzaamheid;
b)
permanent in twee of meer lidstaten elkaar afwisselende werkzaamheden uitoefent, met uitzondering van marginale werkzaamheden, ongeacht de frequentie of het al dan niet regelmatige karakter van de afwisseling.
6. Voor de toepassing van artikel 13, lid 2, van de basisverordening wordt onder degene die „in twee of meer lidstaten werkzaamheden anders dan in loondienst pleegt te verrichten” met name verstaan, iemand die gelijktijdig of afwisselend op het grondgebied van twee of meer lidstaten een of meer afzonderlijke werkzaamheden anders dan in loondienst uitoefent, ongeacht de aard van deze anders dan in loondienst verrichte werkzaamheden.
7. Ten behoeve van het onderscheid tussen de in de leden 5 en 6 bedoelde werkzaamheden en de in artikel 12, leden 1 en 2, van de basisverordening bedoelde gevallen, is de duur van de werkzaamheid in een of meer lidstaten (of zij permanent, dan wel ad hoc of tijdelijk van aard is) doorslaggevend. Daartoe wordt een algemene beoordeling verricht van alle relevante feiten, waaronder met name, met betrekking tot een persoon in loondienst, de in de arbeidsovereenkomst bepaalde arbeidsplaats.
8. Voor de toepassing van artikel 13, leden 1 en 2, van de basisverordening betekent een „substantieel gedeelte van de werkzaamheden die in loondienst of anders dan in loondienst” in een lidstaat worden verricht dat een kwantitatief substantieel deel van alle werkzaamheden in loondienst of anders dan in loondienst daar wordt verricht, zonder dat het hierbij noodzakelijkerwijs om het grootste deel van deze werkzaamheden hoeft te gaan.
De beoordeling of een substantieel gedeelte van de werkzaamheden in een lidstaat wordt verricht, gebeurt mede op grond van de volgende indicatieve criteria:
a)
in geval van een werkzaamheid in loondienst, de arbeidstijd en/of de bezoldiging, en
b)
in geval van een werkzaamheid anders dan in loondienst, de omzet, de arbeidstijd, het aantal verleende diensten en/of het inkomen.
In het kader van een algemene beoordeling geldt een aandeel van minder dan 25 % voor de bovengenoemde criteria als indicatie dat een substantieel gedeelte van de werkzaamheden niet in de betrokken lidstaat wordt verricht.
```

### regulation-987-2009 p-14da2dcabc8480d9c6486e45 (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
9. Voor de toepassing van artikel 13, lid 2, onder b), van de basisverordening wordt het „centrum van belangen” van anders dan in loondienst verrichte werkzaamheden van een persoon bepaald aan de hand van alle elementen waaruit zijn beroepswerkzaamheden bestaan, met name de vaste en blijvende plaats van waaruit hij zijn werkzaamheden verricht, de gebruikelijke aard of de duur van de uitgeoefende werkzaamheden, het aantal verleende diensten, alsmede de intentie van de betrokkene zoals die uit alle omstandigheden blijkt.
10. Voor de vaststelling van de toepasselijke wetgeving op grond van de leden 8 en 9, houden de betrokken organen rekening met de verwachte situatie in de volgende twaalf kalendermaanden.
11. Degene die zijn werkzaamheid in loondienst in twee of meer lidstaten voor rekening van een buiten het grondgebied van de Unie gevestigde werkgever verricht en in een lidstaat woont zonder daar een substantiële werkzaamheid te verrichten, valt onder de wetgeving van de lidstaat van de woonplaats.
```

### regulation-987-2009-consolidated-2018-01-01 p-b3ecd9cff82655642e8d4f6e (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
VASTSTELLING VAN DE TOEPASSELIJKE WETGEVING
```

### regulation-987-2009-consolidated-2018-01-01 p-6b97a8d0a93e89297d428f9f (cited by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 14
Verduidelijkingen bij de artikelen 12 en 13 van de basisverordening
1. Voor de toepassing van artikel 12, lid 1, van de basisverordening slaat degene „die werkzaamheden in loondienst verricht in een lidstaat voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door deze werkgever naar een andere lidstaat wordt gedetacheerd” ook op een persoon die is aangeworven met het oog op detachering naar een andere lidstaat, op voorwaarde dat de betrokkene, onmiddellijk voor het begin van zijn werkzaamheden in loondienst, reeds onderworpen is aan de wetgeving van de lidstaat waar zijn werkgever gevestigd is.
2. Voor de toepassing van artikel 12, lid 1, van de basisverordening hebben de woorden „die daar zijn werkzaamheden normaliter verricht” betrekking op een werkgever die normaliter op het grondgebied van de lidstaat waar hij is gevestigd substantiële werkzaamheden verricht die verder gaan dan louter intern beheer. Dit wordt vastgesteld aan de hand van alle criteria die de door de werkgever uitgevoerde werkzaamheden kenmerken. De ter zake dienende criteria moeten zijn toegesneden op de specifieke kenmerken van elke werkgever en de ware aard van de werkzaamheden.
3. Voor de toepassing van artikel 12, lid 2, van de basisverordening is degene „die werkzaamheden anders dan in loondienst pleegt te verrichten” iemand die normaliter substantiële werkzaamheden verricht op het grondgebied van de lidstaat waar hij is gevestigd. Met name moet hij zijn werkzaamheden reeds enige tijd hebben uitgeoefend voor de datum waarop hij een beroep wenst te doen op dat artikel en, gedurende iedere periode van tijdelijke werkzaamheden in een andere lidstaat, in de lidstaat waar hij is gevestigd de nodige voorwaarden blijven vervullen voor de uitoefening van zijn werkzaamheden zodat hij hiermee kan doorgaan na zijn terugkeer.
4. Voor de toepassing van artikel 12, lid 2, van de basisverordening is het criterium om te bepalen of de werkzaamheden anders dan in loondienst die een persoon in een andere lidstaat gaat uitoefenen, „van gelijke aard” zijn als de werkzaamheden die hij normaliter anders dan in loondienst verricht, de feitelijke aard van de werkzaamheid en niet het feit dat deze werkzaamheden eventueel door deze andere lidstaat als werkzaamheden in loondienst of anders dan in loondienst worden betiteld.
▼M2
5. Voor de toepassing van artikel 13, lid 1, van de basisverordening wordt onder degene die „in twee of meer lidstaten werkzaamheden in loondienst pleegt te verrichten” verstaan, iemand die gelijktijdig of afwisselend, voor dezelfde onderneming of werkgever of voor verschillende ondernemingen of werkgevers, op het grondgebied van twee of meer lidstaten één of meer afzonderlijke werkzaamheden uitoefent.
▼M2
5 bis. Voor de toepassing van titel II van de basisverordening wordt onder „zetel of domicilie” verstaan, de zetel of domicilie waar de voornaamste beslissingen betreffende de onderneming worden genomen en waar de centrale bestuurstaken ervan worden uitgeoefend.
Voor de toepassing van artikel 13, lid 1, van de basisverordening vallen leden van het cockpit- of het cabinepersoneel die in loondienst en met betrekking tot luchtpassagiers of luchtvrachtvervoer diensten plegen te verrichten in twee of meer lidstaten onder de wetgeving van de lidstaat waar hun thuisbasis, zoals omschreven in bijlage III bij Verordening (EEG) nr. 3922/91 van de Raad van 16 december 1991 inzake de harmonisatie van technische voorschriften en administratieve procedures op het gebied van de burgerluchtvaart ( 1 ), gelegen is.
5 ter. Voor de vaststelling van de toepasselijke wetgeving op grond van artikel 13 van de basisverordening worden marginale werkzaamheden buiten beschouwing gelaten. Artikel 16 van de uitvoeringsverordening is op alle onder dit artikel bedoelde gevallen van toepassing.
▼B
6. Voor de toepassing van artikel 13, lid 2, van de basisverordening wordt onder degene die „in twee of meer lidstaten werkzaamheden anders dan in loondienst pleegt te verrichten” met name verstaan, iemand die gelijktijdig of afwisselend op het grondgebied van twee of meer lidstaten een of meer afzonderlijke werkzaamheden anders dan in loondienst uitoefent, ongeacht de aard van deze anders dan in loondienst verrichte werkzaamheden.
7. Ten behoeve van het onderscheid tussen de in de leden 5 en 6 bedoelde werkzaamheden en de in artikel 12, leden 1 en 2, van de basisverordening bedoelde gevallen, is de duur van de werkzaamheid in een of meer lidstaten (of zij permanent, dan wel ad hoc of tijdelijk van aard is) doorslaggevend. Daartoe wordt een algemene beoordeling verricht van alle relevante feiten, waaronder met name, met betrekking tot een persoon in loondienst, de in de arbeidsovereenkomst bepaalde arbeidsplaats.
8. Voor de toepassing van artikel 13, leden 1 en 2, van de basisverordening betekent een „substantieel gedeelte van de werkzaamheden die in loondienst of anders dan in loondienst” in een lidstaat worden verricht dat een kwantitatief substantieel deel van alle werkzaamheden in loondienst of anders dan in loondienst daar wordt verricht, zonder dat het hierbij noodzakelijkerwijs om het grootste deel van deze werkzaamheden hoeft te gaan.
De beoordeling of een substantieel gedeelte van de werkzaamheden in een lidstaat wordt verricht, gebeurt mede op grond van de volgende indicatieve criteria:
a) in geval van een werkzaamheid in loondienst, de arbeidstijd en/of de bezoldiging, en
b) in geval van een werkzaamheid anders dan in loondienst, de omzet, de arbeidstijd, het aantal verleende diensten en/of het inkomen.
In het kader van een algemene beoordeling geldt een aandeel van minder dan 25 % voor de bovengenoemde criteria als indicatie dat een substantieel gedeelte van de werkzaamheden niet in de betrokken lidstaat wordt verricht.
```

### regulation-987-2009-consolidated-2018-01-01 p-e79babf6a7260bc65ec7014f (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
9. Voor de toepassing van artikel 13, lid 2, onder b), van de basisverordening wordt het „centrum van belangen” van anders dan in loondienst verrichte werkzaamheden van een persoon bepaald aan de hand van alle elementen waaruit zijn beroepswerkzaamheden bestaan, met name de vaste en blijvende plaats van waaruit hij zijn werkzaamheden verricht, de gebruikelijke aard of de duur van de uitgeoefende werkzaamheden, het aantal verleende diensten, alsmede de intentie van de betrokkene zoals die uit alle omstandigheden blijkt.
10. Voor de vaststelling van de toepasselijke wetgeving op grond van de leden 8 en 9, houden de betrokken organen rekening met de verwachte situatie in de volgende twaalf kalendermaanden.
11. Degene die zijn werkzaamheid in loondienst in twee of meer lidstaten voor rekening van een buiten het grondgebied van de Unie gevestigde werkgever verricht en in een lidstaat woont zonder daar een substantiële werkzaamheid te verrichten, valt onder de wetgeving van de lidstaat van de woonplaats.
```

### regulation-883-2004 p-582f62f6ce19353abb0938bb (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
v) worden onder „tijdvakken van wonen” verstaan de tijdvakken die als zodanig worden omschreven of aangemerkt ingevolge de wetgeving waaronder zij zijn vervuld, of geacht worden te zijn vervuld;
▼M1
v bis) onder „verstrekkingen” wordt verstaan:
i) in de zin van titel III, hoofdstuk 1 (prestaties bij ziekte en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen): verstrekkingen waarin voorzien wordt door de wetgeving van een lidstaat en welke bedoeld zijn om de kosten van medische verzorging en de met deze verzorging verbonden producten en diensten te verstrekken, beschikbaar te stellen, rechtstreeks te betalen of terug te betalen. Daartoe behoren verstrekkingen bij langdurige zorg;
ii) in de zin van titel III, hoofdstuk 2 (arbeidsongevallen en beroepsziekten): alle verstrekkingen in verband met arbeidsongevallen en beroepsziekten zoals die worden omschreven onder punt i) hierboven en waarin wordt voorzien uit hoofde van de regelingen van de lidstaten voor arbeidsongevallen en beroepsziekten;
▼C1
w) omvat de term „pensioen” tevens renten, als afkoopsom uitgekeerde bedragen die in de plaats daarvan kunnen treden en terugstortingen van premies of bijdragen, alsmede, behoudens het bepaalde in titel III, verhogingen in verband met aanpassing aan het loon- of prijsniveau of aanvullende uitkeringen;
x) worden onder „uitkeringen bij vervroegde uittreding” verstaan: alle uitkeringen, met uitzondering van een werkloosheidsuitkering en een vervroegde ouderdomsuitkering, die vanaf een bepaalde leeftijd worden verstrekt aan de werknemer die zijn beroepsactiviteiten heeft verminderd, beëindigd of opgeschort, tot de leeftijd waarop hij recht heeft op een ouderdomspensioen of een vervroegd ouderdomspensioen en waaraan niet de voorwaarde verbonden is dat de rechthebbende zich ter beschikking stelt van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat; onder een „vervroegde ouderdomsprestatie” wordt verstaan een prestatie die wordt verstrekt voordat de leeftijd is bereikt die normaliter geldt voor het recht op pensioen en die bij het bereiken van die leeftijd wordt doorbetaald of door een andere ouderdomsprestatie wordt vervangen;
y) wordt onder „overlijdensuitkering” verstaan een bedrag ineens dat bij overlijden wordt uitgekeerd, met uitzondering van de onder w) bedoelde bedragen die als afkoopsom worden uitgekeerd;
z) worden onder „gezinsbijslagen” verstaan alle verstrekkingen en uitkeringen ter tegemoetkoming van de gezinslasten, met uitzondering van voorschotten op onderhoudsbijdragen, en de in bijlage I vermelde bijzondere uitkeringen bij geboorte of adoptie.
```

### regulation-883-2004 p-47420abef75c7c4b302d1bed (cited by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 2
Personele werkingssfeer
1. Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden.
2. Tevens is deze verordening van toepassing op de nabestaanden van de personen op wie de wetgeving van een of meer lidstaten van toepassing is geweest, ongeacht de nationaliteit van die personen, indien hun nabestaanden onderdanen van één van de lidstaten, staatlozen of vluchtelingen zijn die in één van de lidstaten wonen.
```

### regulation-883-2004 p-929d2bd098fc7acfa2684f06 (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 3
Materiële werkingssfeer
1. Deze verordening is van toepassing op alle wetgeving betreffende de volgende takken van sociale zekerheid:
a) prestaties bij ziekte;
b) moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen;
c) uitkeringen bij invaliditeit;
d) uitkeringen bij ouderdom;
e) uitkeringen aan nabestaanden;
f) prestaties bij arbeidsongevallen en beroepsziekten;
g) uitkeringen bij overlijden;
h) uitkeringen bij werkloosheid;
i) uitkeringen bij vervroegde uittreding;
j) gezinsbijslagen.
2. Tenzij in bijlage XI anders is bepaald, deze verordening van toepassing op de algemene en bijzondere stelsels van sociale zekerheid, al dan niet op premie- of bijdragebetaling berustend, alsmede op de stelsels betreffende de verplichtingen van een werkgever of een reder.
3. Deze verordening is tevens van toepassing op bijzondere, niet op premie- of bijdragebetaling berustende prestaties, als bedoeld in artikel 70.
4. Titel III laat de wettelijke voorschriften van een lidstaat met betrekking tot de verplichtingen van de reder onverlet.
▼M1
5. Deze verordening is niet van toepassing op:
a) sociale en medische bijstand of
b) prestaties in verband waarmee een lidstaat de aansprakelijkheid voor aan personen toegebrachte schade op zich neemt en voorziet in schadeloosstelling, zoals voor slachtoffers van oorlogshandelingen en militair optreden of de gevolgen daarvan, slachtoffers van criminaliteit, moord of terreurdaden, slachtoffers van schade die hun door overheidsdienaren in functie werd toegebracht, of slachtoffers die om politieke of religieuze redenen of omwille van hun afstamming nadeel werd berokkend.
```

### regulation-883-2004 p-104fc250d549b287976c612f (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7)

```text
Artikel 11
Algemene regels
1. Degenen op wie deze verordening van toepassing is, zijn slechts aan de wetgeving van één lidstaat onderworpen. Welke die wetgeving is, wordt overeenkomstig deze titel vastgesteld.
2. Voor de toepassing van deze titel worden de personen die een uitkering ontvangen omdat of als gevolg van het feit dat zij een werkzaamheid uitvoeren in loondienst of een werkzaamheid anders dan in loondienst, beschouwd als personen die die werkzaamheid verrichten. Deze regel geldt niet voor uitkeringen bij invaliditeit, ouderdom of aan nabestaanden, prestaties in verband met arbeidsongevallen en beroepsziekten, of prestaties bij ziekte voor behandeling voor onbepaalde tijd.
3. Behoudens de artikelen 12 tot en met 16:
a) geldt voor degene die werkzaamheden al dan niet in loondienst verricht in een lidstaat, de wetgeving van die lidstaat;
b) geldt voor ambtenaren de wetgeving van de lidstaat waaronder de dienst waarbij zij werkzaam zijn, ressorteert;
c) geldt voor degene die een werkloosheidsuitkering ontvangt overeenkomstig artikel 65 volgens de wetgeving van de lidstaat van zijn woonplaats, de wetgeving van die lidstaat;
d) geldt voor degene die wordt opgeroepen of opnieuw wordt opgeroepen voor militaire dienst of vervangende burgerdienst in een lidstaat, de wetgeving van die lidstaat;
e) geldt voor eenieder op wie de bepalingen van de onderdelen a) tot en met d) niet van toepassing zijn, de wetgeving van de lidstaat van zijn woonplaats, onverminderd andere bepalingen van deze verordening die hem prestaties garanderen krachtens de wetgeving van een of meer andere lidstaten.
4. Voor de toepassing van deze titel worden al dan niet in loondienst verrichte werkzaamheden die normaliter plaatsvinden aan boord van een zeeschip dat onder de vlag van een lidstaat vaart, beschouwd als werkzaamheden die worden verricht in die lidstaat. Niettemin geldt voor degene die werkzaamheden in loondienst verricht aan boord van een zeeschip dat onder de vlag van een lidstaat vaart en voor die werkzaamheden wordt betaald door een onderneming of een persoon die zijn zetel of domicilie in een andere lidstaat heeft, de wetgeving van laatstgenoemde lidstaat, indien hij zijn woonplaats in die lidstaat heeft. De onderneming of de persoon die het loon betaalt, wordt voor de toepassing van genoemde wetgeving als werkgever aangemerkt.
▼M3
5. Werkzaamheden van een lid van het cockpit- of het cabinepersoneel dat met betrekking tot luchtpassagiers of luchtvrachtvervoer diensten verricht, worden beschouwd als werkzaamheden die worden verricht in de lidstaat waar het lid zijn thuisbasis heeft zoals omschreven in bijlage III bij Verordening (EEG) nr. 3922/91.
▼C1
```

### regulation-883-2004 p-aa0b61fbb52c8888be5777f8 (cited by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 12
Bijzondere regels
▼M3
1. Degene die werkzaamheden in loondienst verricht in een lidstaat voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door deze werkgever wordt gedetacheerd om voor zijn rekening werkzaamheden in een andere lidstaat te verrichten, blijft onderworpen aan de wetgeving van de eerstbedoelde lidstaat, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de betrokkene niet wordt uitgezonden om een andere gedetacheerde persoon te vervangen.
▼C1
2. Op degene die in een lidstaat werkzaamheden anders dan in loondienst pleegt te verrichten en werkzaamheden van gelijke aard in een andere lidstaat gaat verrichten, blijft de wetgeving van eerstbedoelde lidstaat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan vierentwintig maanden bedraagt.
```

### regulation-883-2004 p-6ac6661fe02f41f701c7f4d5 (cited by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 13
Verrichten van werkzaamheden in twee of meer lidstaten
▼M3
1. Op degene die in twee of meer lidstaten werkzaamheden in loondienst pleegt te verrichten, is van toepassing:
a) de wetgeving van de lidstaat waar hij woont, indien hij aldaar een substantieel gedeelte van zijn werkzaamheden verricht, of
b) indien hij niet een substantieel gedeelte van zijn werkzaamheden verricht in de lidstaat waar hij woont:
i) de wetgeving van de lidstaat waar de zetel of het domicilie van de onderneming of de werkgever zich bevindt, indien hij in dienst is van één onderneming of werkgever, of
ii) de wetgeving van de lidstaat waar de zetel of het domicilie van de ondernemingen of de werkgevers zich bevindt, indien hij in dienst is van twee of meer ondernemingen of werkgevers die hun zetel of domicilie in slechts één lidstaat hebben, of
iii) de wetgeving van de lidstaat waar de zetel of het domicilie van de onderneming of de werkgever zich bevindt, niet zijnde de lidstaat waar hij woont, indien hij in dienst is van twee of meer ondernemingen of werkgevers die hun zetel of domicilie hebben in twee lidstaten, waarvan één de lidstaat is waar de betrokkene woont, of
iv) de wetgeving van de lidstaat waar hij woont, indien hij in dienst is van twee of meer ondernemingen of werkgevers, waarvan ten minste twee hun zetel of domicilie in verschillende lidstaten hebben, niet zijnde de lidstaat waar de betrokkene woont.
▼C1
2. Op degene die in twee of meer lidstaten werkzaamheden anders dan in loondienst pleegt te verrichten, is van toepassing:
a) de wetgeving van de lidstaat waar hij woont, indien hij aldaar een substantieel gedeelte van zijn werkzaamheden verricht,
of
b) de wetgeving van de lidstaat waar zich het centrum van belangen van zijn werkzaamheden bevindt, indien hij niet woont in een van de lidstaten waar hij een substantieel gedeelte van zijn werkzaamheden verricht.
3. Op degene die in verschillende lidstaten werkzaamheden in loondienst en werkzaamheden anders dan in loondienst pleegt te verrichten, is de wetgeving van toepassing van de lidstaat waar hij werkzaamheden in loondienst verricht of, indien hij dergelijke werkzaamheden verricht in twee of meer lidstaten, de overeenkomstig lid 1 vastgestelde wetgeving.
4. Op degene die werkzaam is als ambtenaar in een lidstaat en al dan niet in loondienst een werkzaamheid verricht in een of meer andere lidstaten is de wetgeving van toepassing van de lidstaat waaronder de dienst ressorteert waarbij hij werkzaam is.
5. De in de leden 1 tot en met 4 bedoelde personen worden voor de toepassing van de overeenkomstig deze bepalingen vastgestelde wetgeving beschouwd alsof zij de bedoelde werkzaamheden volledig verrichtten in de betrokken lidstaat en daar al hun inkomsten verkregen.
```

### regulation-2026-2359 p-0058c39a454565d0ed93ac6c (cited by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
artikel 14, leden 1, 1 bis, 3, 5 bis, 10 en 12;
c)
```

### regulation-2026-2359 p-968fa0415d14dd04dbba8acd (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7, lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
artikel 15;
d)
```

### regulation-2026-2359 p-7478eac879f9585eb29ffa0d (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7)

```text
artikel 11 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Voor de toepassing van deze titel worden personen die een uitkering ontvangen vanwege of als gevolg van het feit dat zij werkzaamheden, al dan niet in loondienst, verrichten, beschouwd als personen die die werkzaamheden verrichten. Die regel geldt niet voor invaliditeits-, ouderdoms- of nabestaandenpensioenen, uitkeringen bij arbeidsongevallen of beroepsziekten, of uitkeringen bij langdurige zorg die aan de zorgbehoevende worden verstrekt.”
;
b)
lid 5 wordt vervangen door:
“5. Werkzaamheden van een lid van het cockpit- of het cabinepersoneel dat met betrekking tot luchtpassagiers of luchtvrachtvervoer diensten verricht, worden beschouwd als werkzaamheden die worden verricht in de lidstaat waar het lid zijn thuisbasis heeft zoals omschreven in subdeel FTL van bijlage III bij Verordening (EU) nr. 965/2012.”
;
14)
```

### regulation-2026-2359 p-05c42a6d7b67f3a66b58ab11 (cited by lk-986c69ac-3c83-4957-8216-c064250dc5c7)

```text
artikel 12 wordt vervangen door:
“Artikel 12
Bijzondere regels
1. Op een persoon die in een lidstaat werkzaamheden in loondienst verricht voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door die werkgever wordt uitgezonden om voor zijn rekening werkzaamheden in een andere lidstaat te verrichten, blijft de wetgeving van de eerstbedoelde lidstaat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de persoon niet een andere eerder op grond van dit lid uitgezonden persoon in loondienst of een in lid 2 bedoelde persoon die werkzaamheden anders dan in loondienst verricht, vervangt.
2. Op een persoon die normaliter in een lidstaat werkzaamheden anders dan in loondienst verricht en werkzaamheden van soortgelijke aard in een andere lidstaat gaat verrichten, blijft de wetgeving van de eerste lidstaat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de persoon geen andere eerder op grond van lid 1 uitgezonden persoon in loondienst of een in dit lid bedoelde persoon die werkzaamheden anders dan in loondienst verricht, vervangt.
3. Indien een in lid 1 bedoelde persoon in loondienst of een in lid 2 bedoelde persoon die werkzaamheden anders dan in loondienst verricht, het werk of de werkzaamheden niet afmaakt in de andere lidstaat en vervangen wordt door een andere persoon, blijft de wetgeving van de lidstaat vanwaar de andere persoon is uitgezonden of waarin hij of zij normaliter werkzaamheden anders dan in loondienst verricht, op de andere persoon van toepassing, mits de totale duur van het werk of de werkzaamheden die door alle betrokken personen in de andere lidstaat zijn verricht, niet meer dan 24 maanden bedraagt en er aan de andere in lid 1 of lid 2 vastgestelde voorwaarden is voldaan.”
;
15)
in artikel 13 wordt lid 5 vervangen door:
“4 bis. Op de persoon die werkzaamheden in loondienst of anders dan in loondienst verricht in de ene lidstaat en tegelijkertijd een werkloosheidsuitkering van een andere lidstaat ontvangt, is de wetgeving van toepassing van de lidstaat die de werkloosheidsuitkering betaalt.
5. De in de leden 1 tot en met 4 bis bedoelde personen worden voor de toepassing van de overeenkomstig die bepalingen vastgestelde wetgeving beschouwd alsof zij al hun werkzaamheden in loondienst of anders dan in loondienst in de betrokken lidstaat verrichtten en al hun inkomsten aldaar verkregen.”
;
16)
in titel III wordt de titel van hoofdstuk 1 vervangen door:
“Prestaties bij ziekte, langdurige zorg, en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen”
;
17)
in artikel 19 wordt lid 1 vervangen door:
“1. Tenzij anders bepaald op grond van lid 2, hebben een verzekerde en zijn of haar gezinsleden die verblijven in een andere lidstaat dan de bevoegde lidstaat, recht op de verstrekkingen die tijdens het verblijf noodzakelijk worden op medische gronden of vanwege de noodzaak van langdurige zorg, met inachtneming van de aard van de verstrekkingen en de verwachte duur van het verblijf. In die verstrekkingen wordt namens het bevoegde orgaan door het orgaan van de lidstaat van de verblijfplaats voorzien, overeenkomstig de bepalingen van de wetgeving van die lidstaat, alsof de betrokkene uit hoofde van die wetgeving verzekerd was.”
;
```

### regulation-2026-2359 p-bf6124462938c9af618f3c2a (context by lk-986c69ac-3c83-4957-8216-c064250dc5c7)

```text
18)
in artikel 20 wordt lid 1 vervangen door:
“1. Tenzij in deze verordening anders is bepaald, moet een verzekerde die naar een andere lidstaat reist met het oogmerk gedurende het verblijf verstrekkingen zoals bedoeld in artikel 1, punt v bis), i), te ontvangen, daarvoor toestemming van het bevoegde orgaan vragen.”
;
19)
```

### regulation-883-2004 p-5b99923963b30b8d530ff1fa (context by lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
Artikel 14
Vrijwillige of vrijwillig voortgezette verzekering
1. De artikelen 11 tot en met 13 zijn niet van toepassing op vrijwillige of vrijwillig voortgezette verzekering, tenzij voor één van de in artikel 3, lid 1, bedoelde takken van sociale zekerheid in een lidstaat slechts een stelsel van vrijwillige verzekering bestaat.
2. Wanneer de betrokkene krachtens de wetgeving van een lidstaat in die lidstaat verplicht verzekerd is, kan hij in een andere lidstaat niet deelnemen aan een stelsel van vrijwillige of vrijwillig voortgezette verzekering. In alle overige gevallen waar voor een bepaalde tak van sociale zekerheid de keuze bestaat tussen verschillende stelsels van vrijwillige of vrijwillig voortgezette verzekering, wordt de betrokkene alleen toegelaten tot het stelsel dat hij heeft gekozen.
3. Wat invaliditeits-, ouderdoms- en nabestaandenuitkeringen betreft, kan de betrokkene evenwel worden toegelaten tot de vrijwillige of vrijwillig voortgezette verzekering van een lidstaat, zelfs indien hij verplicht verzekerd is krachtens de wetgeving van een andere lidstaat, voorzover hij op een bepaald ogenblik tijdens zijn loopbaan onderworpen is geweest aan de wetgeving van de eerstbedoelde lidstaat op grond van of ten gevolge van een al dan niet in loondienst verrichte werkzaamheid, wanneer deze gelijktijdige aansluiting krachtens de wetgeving van de eerste lidstaat uitdrukkelijk of stilzwijgend wordt toegelaten.
▼M1
4. Indien op grond van de wetgeving van een lidstaat de toegang tot een vrijwillige of vrijwillig voortgezette verzekering afhankelijk is van het wonen in die lidstaat of van eerdere al dan niet in loondienst verrichte werkzaamheden, is artikel 5, onder b), uitsluitend van toepassing op personen die op enig moment in het verleden onderworpen zijn geweest aan de wetgeving van die lidstaat omdat zij daar al dan niet in loondienst werkzaamheden hebben verricht.
▼C1
```

### regulation-987-2009-consolidated-2018-01-01 p-cf8e30b6a6f68ad424299697 (cited by lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
02009R0987 — NL — 01.01.2018 — 007.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EG) Nr. 987/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 september 2009
tot vaststelling van de wijze van toepassing van Verordening (EG) nr. 883/2004 betreffende de coördinatie van de socialezekerheidsstelsels
(Voor de EER en Zwitserland relevante tekst)
(PB L 284 van 30.10.2009, blz. 1)
Gewĳzigd bĳ:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) Nr. 1244/2010 VAN DE COMMISSIE van 9 december 2010
L 338
35
22.12.2010
►M2
VERORDENING (EU) Nr. 465/2012 VAN HET EUROPEES PARLEMENT EN DE RAAD van 22 mei 2012
```

### regulation-987-2009-consolidated-2018-01-01 p-1de7dd49017a82ab24f308d1 (context by lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35)

```text
L 149
4
8.6.2012
►M3
VERORDENING (EU) Nr. 1224/2012 VAN DE COMMISSIE van 18 december 2012
L 349
45
19.12.2012
►M4
VERORDENING (EU) Nr. 1372/2013 VAN DE COMMISSIE van 19 december 2013
L 346
27
20.12.2013
►M5
VERORDENING (EU) Nr. 1368/2014 VAN DE COMMISSIE van 17 december 2014
L 366
15
20.12.2014
►M6
VERORDENING (EU) 2017/492 VAN DE COMMISSIE van 21 maart 2017
```

### rva-infoblad-e21-construction-economic p-01cf067b73faa0c2a08d2e3b (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Voortijdige mededeling of geen mededelingvan de 1ste effectieve werkloosheidsdag?
Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag niet verstuurt, moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot aan het einde van de lopende maand. Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen (beperkt tot de lopende maand) is dat een begrensd loon (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Deze loonsanctie geldt voor elke maand waarin u deze verplichting niet naleeft.
Een voortijdige mededeling wordt gelijkgesteld met geen mededeling. Indien u per vergissing een voortijdige mededeling hebt verstuurd, moet u die annuleren. Een mededeling wordt beschouwd als voortijdig indien ze meer dan 5 werkdagen vóór de eerste effectieve werkloosheidsdag plaatsvindt (zie hierboven ‘Wanneer moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag gebeuren?’).
```

### rva-infoblad-e21-construction-economic p-ee2db0e5cc7af81b70ab3567 (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-7807b663-3b08-4768-997a-bc91aacc326b, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Geen voorafgaandelijke mededeling en geen mededeling van de 1ste effectieve werkloosheidsdag?
Indien u de voorziene werkloosheid niet meedeelt en u de 1ste effectieve werkloosheidsdag niet of voortijdig meedeelt, moet u:
voor de eerste 7 dagen (niet beperkt tot de lopende maand): het normale loon betalen;
voor de volgende 7 dagen (niet beperkt tot de lopende maand): het normale loon betalen;
voor de rest van de maand: het begrensd loon betalen (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Voorbeeld: u stelt een arbeider tijdelijk werkloos vanaf maandag 01.10. Er is geen mededeling gedaan aan de RVA van de voorziene werkloosheid én geen mededeling van de eerste effectieve werkloosheidsdag. Van maandag 01.10 tot en met zondag 14.10 moet u het normale loon betalen (7 dagen loon voor het ontbreken van de mededeling van de voorziene werkloosheid én 7 dagen loon voor het ontbreken van de mededeling van de eerste effectieve werkloosheidsdag). Vanaf 15.10 tot het einde van de maand moet u het begrensd loon betalen.
```

### rva-infoblad-e21-construction-economic p-f54da206ca9853b954ccb77b (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-7807b663-3b08-4768-997a-bc91aacc326b)

```text
Hebben de arbeiders recht op uitkeringen tijdelijke werkloosheid?
Werknemers die vanaf 01.07.2022 tijdelijk werkloos worden gesteld wegens economische oorzaken, hebben onmiddellijk recht op uitkeringen en moeten niet voldoen aan toelaatbaarheidsvoorwaarden. Dat betekent dat de ze, afhankelijk van hun leeftijd, tijdens een bepaalde periode (referteperiode) die de uitkeringsaanvraag onmiddellijk voorafgaat, niet een bepaald aantal arbeidsdagen in loondienst (wachttijd) moeten bewijzen.
Voor meer info, zie het infoblad werknemers T32 “Heeft u recht op uitkeringen tijdelijke werkloosheid?”
De gebruikelijke vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o. a. arbeidsgeschikt zijn, de voorwaarden voor de uitoefening van een nevenactiviteit ...).
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen v��r het verstrijken van de bij of krachtens � 1, � 2, eerste lid en � 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (� 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
� 7. De werkgever die zich niet gedraagt naar de bepalingen van �� 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van � 1, � 2, eerste lid, en � 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-24ff689884090c6293b2da58 (context by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering bij tijdelijke werkloosheid?
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-4d16087473c60ef80c6e9091 (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Inhoud van deze pagina
T66
Laatste update : 1.09.2026
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-96f2fd1f660ca49c6a139648 (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026). Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32).
Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen.
Als u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Als u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-524144880a6043c368bc9a6a (context by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-c3624729bfc897cf1b9fdc2a (context by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering bij tijdelijke werkloosheid?
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-e1284fecd2c3c20e13fb78f6 (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Inhoud van deze pagina
T66
Laatste update : 01.02.2025
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-f43e47e11619447b8acc12d6 (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand. Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32). Dit infoblad kunt u krijgen bij uw uitbetalingsinstelling of bij het werkloosheidsbureau van de RVA of downloaden van de website www.rva.be). Indien u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling (de vakbond of de Hulpkas voor werkloosheidsuitkeringen) nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Indien u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-6ae2e016edb0232bc65faaac (context by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-ad04da36f1ab1ed76026bcbd (context by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (cited by lk-10bfa891-38fc-45d1-8197-ad9b8544843e, lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### rva-infoblad-e21-construction-economic p-63c7ca546754f59b2ac35c1c (context by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e)

```text
Wat moet u doen als er arbeiders worden aangeworven tijdens een lopende regeling van tijdelijke werkloosheid?
Als de voorafgaandelijke mededeling aan de RVA nominatief was, moet u de arbeider op tijd informeren en tijdig een nieuwe mededeling aan de RVA versturen.
Indien de mededeling niet nominatief was, dan geldt deze ook voor de nieuwe arbeiders in de afdeling waarvoor een regeling van tijdelijke werkloosheid lopende is en moet u geen nieuwe mededeling aan de RVA versturen. De arbeider moet evenwel binnen de vereiste termijn worden verwittigd (zie hierboven 'De kennisgeving van de voorziene werkloosheid aan de arbeiders').
```

### rva-infoblad-e21-construction-economic p-2a01b3700fdaa97870e42bb3 (cited by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e)

```text
Wat moet u doen als u het aantal dagen werkloosheid wil verhogen?
Indien u binnen een aangekondigde regeling het aantal werkloosheidsdagen wenst te verhogen of wenst over te gaan van een regeling van gedeeltelijke arbeid naar volledige schorsing, dan moet u daarvan aan alle partijen (behalve aan de ondernemingsraad) een nieuwe kennisgeving/mededeling doen.
Opgelet: Bij een verhoging van het aantal werkloosheidsdagen, moet u steeds de einddatum respecteren zoals opgegeven in de oorspronkelijke mededeling.
Voorbeeld: u heeft een regeling van grote schorsing aangekondigd voor 13 weken. Vanaf de 12de week wenst u over te gaan tot een regeling van volledige schorsing. U moet daarvoor tijdig een nieuwe mededeling versturen aan het werkloosheidsbureau van de RVA. U kan die regeling maar aanvragen voor 2 weken aangezien de 14de week een verplichte werkweek is.
Enkel indien u een einde maakt aan de mededeling, vervalt de einddatum en kan u een volledig nieuwe regeling laten ingaan (zie volgend punt).
```

### rva-infoblad-e21-construction-economic p-37d9747fe69ddd0976ce9f89 (context by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e)

```text
Hoe kunt u een einde maken aan een regeling?
U kunt uw arbeiders altijd terugroepen. De wetgeving bepaalt niet hoe de terugroeping gebeurt. De modaliteiten inzake terugroeping worden dus op ondernemingsvlak geregeld. De terugroeping moet niet aan de RVA worden meegedeeld, maar zal wel blijken uit de controlekaart (waarop de werknemer de gewerkte dagen schrapt) en uit de ASR scenario 5.
Voor de berekening van de duur van de schorsing, blijft u evenwel gebonden aan de einddatum zoals opgegeven in de voorafgaandelijke mededeling. Daaruit volgt dat, wanneer de maximumduur bereikt is, u verplicht bent eerst een volledige arbeidsweek in te voeren vooraleer u een nieuwe regeling kunt laten ingaan.
Voorbeeld: u voorziet een volledige schorsing van 4 weken. In de loop van de tweede week heeft u onverwacht een nieuwe werf en roept u uw arbeiders terug. De vijfde week blijft een verplichte werkweek, ook al hebben de arbeiders het werk vanaf de tweede week hervat. Een eventuele nieuwe regeling kan pas ingaan na die verplichte werkweek.
U kan dit vermijden door een einde te maken aan een lopende regeling. Dat is slechts mogelijk als u:
daarvan kennisgeving doet aan de werknemers en aan het werkloosheidsbureau van de RVA (door uw initiële mededeling te wijzigen door de einddatum te vervroegen). Daarvoor is geen termijn voorzien, maar zij moet wel de werkhervatting voorafgaan
én
ten minste 7 dagen vóór het verstrijken van de maximumduur van 4 weken of 3 maanden de regeling van volledige arbeid opnieuw invoert.
Voorbeeld: u voorziet een volledige schorsing van 4 weken. In de loop van de tweede week heeft u onverwacht een nieuwe werf. U doet mededeling aan de arbeiders en aan het werkloosheidsbureau van de RVA dat u een einde maakt aan de lopende regeling en dat de arbeiders het werk vanaf week 2 hervatten. Er wordt geen rekening meer gehouden met die mededeling en u kunt later, indien er werkgebrek is, een nieuwe regeling aanvragen.
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (context by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (cited by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (context by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

### pc124-economic-unemployment-royal-decree-2010 p-7a3402840c7199f4b1e01110 (context by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 5. Met toepassing van artikel 51, § 1, vijfde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten vermeldt de in artikel 2 bedoelde kennisgeving de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, de datum waarop deze schorsing of deze regeling van gedeeltelijke arbeid een einde zal nemen, alsook de data waarop de werklieden werkloos zullen zijn.
```

### pc124-economic-unemployment-royal-decree-2010 p-68f45fba816c17bac0bfe17e (cited by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 6. Dit besluit treedt in werking op 3 september 2010.
```

### pc124-economic-unemployment-royal-decree-2010 p-4acfbb25dc46a4c863219571 (context by lk-4e3d8b9b-0aa4-4be8-9410-f202f464bc0e, lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 30 juli 2010.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### rva-infoblad-e21-construction-economic p-8e365ffeb9fcee294e3099d9 (context by lk-7807b663-3b08-4768-997a-bc91aacc326b)

```text
Wat indien u werknemers tijdelijk werkloos stelt terwijl er geen sprake is van een geldige schorsing van de uitvoering van hun arbeidsovereenkomst op grond van werkgebrek wegens economische oorzaken?
In dergelijk geval bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst.
U moet in dergelijk geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA.
U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen.
Deze werkwijze is van toepassing op de ten onrechte betaalde uitkeringen die betrekking hebben op de periode vanaf 1 juli 2022.
```

### unemployment-royal-decree-1991 p-a1ce8706e68be2c9c2d54e9d (context by lk-7807b663-3b08-4768-997a-bc91aacc326b, lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
Art. 42.[1 De werknemer die opnieuw uitkeringen aanvraagt als volledig werkloze, is vrijgesteld van de wachttijd en kan opnieuw toegelaten worden tot het stelsel waarin hij laatst werd vergoed, indien hij een uitkeringsaanvraag verricht tijdens de periode waarin hij recht op uitkeringen heeft in toepassing van artikel 63, § 2, of artikel 114, in voorkomend geval verlengd in toepassing van artikel 63, § 3, of artikel 116, §§ 1 en 2.]1
----------
(1)<W 2025-07-18/06, art. 112, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-7dbdcf88602cf0cecf45196f (cited by lk-7807b663-3b08-4768-997a-bc91aacc326b, lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
Art. 42bis.[1 In afwijking [2 van artikel 30]2 wordt de voltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd. In afwijking van artikel 33 wordt de vrijwillig deeltijdse werknemer die tijdelijk werkloze wordt, toegelaten tot het recht op werkloosheidsuitkeringen met vrijstelling van wachttijd.
Moet evenmin wachttijdvoorwaarden vervullen de leerling bedoeld in artikel 27, 2°, c, die tijdelijk werkloos wordt gesteld en alternerend onderwijs of onderwijs met beperkt leerplan of een erkende deeltijdse opleiding of een alternerende opleiding volgt zonder nog onderworpen te zijn aan de leerplicht.]1
----------
(1)<KB 2022-07-07/01, art. 2, 302; Inwerkingtreding : 01-07-2022>
(2)<W 2025-07-18/06, art. 113, 329; Inwerkingtreding : 01-03-2026>
Afdeling 3. - Vreemde en staatloze werknemers.
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-7807b663-3b08-4768-997a-bc91aacc326b, lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-dd58af1c800a99713784ece4 (context by lk-7807b663-3b08-4768-997a-bc91aacc326b)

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
Dossiernummer : 1991112550
Naar boven
Naar boven
```

### unemployment-royal-decree-1991 p-d7eaf4da05e9ae92efb99919 (cited by lk-7807b663-3b08-4768-997a-bc91aacc326b)

```text
Titel
1991013192
25 NOVEMBER 1991. - Koninklijk besluit houdende de werkloosheidsreglementering. (NOTA : Raadpleging van vroegere versies vanaf 10-06-1992 en tekstbijwerking tot 14-10-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 31 december 1991
Nummer: 1991013192
bladzijde: 29888
Dossiernummer: 1991-11-25/50
Inwerkingtreding : 1 juni 1992
Erratum :Publicatie van 13 maart 1992, nummer 1992012137, bladzijde 5356, Errata
Deze tekst heeft de volgende teksten gewijzigd:
1984012515 1984012516 1986012529 1989012036 1989012186 1963122002 1991013192
334 gearchiveerde versies
469 uitvoeringbesluiten
```

### unemployment-royal-decree-1991 p-82c473858e35f16dc6c103e9 (context by lk-7807b663-3b08-4768-997a-bc91aacc326b)

```text
Inhoudstafel
TITEL I. - Organisatie en werking van de Rijksdienst voor Arbeidsvoorziening en de uitbetalingsinstellingen.
HOOFDSTUK I. - De Rijksdienst voor Arbeidsvoorziening.
Afdeling 1. - Begripsomschrijvingen.
```

### rva-infoblad-e21-construction-economic p-8fc32d3a07b756e99463e99a (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Wanneer een ASR scenario 5 verrichten?
Na het einde van de maand en op eigen initiatief, verricht u een ASR scenario 5.
```

### rva-infoblad-e21-construction-economic p-8eb4836635779f3cbf047c73 (cited by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Wie verricht de ASR scenario 5 voor werknemers uitzendkrachten?
Wanneer het gaat om uitzendkrachten, moet de ASR altijd verricht worden worden door het uitzendkantoor, met vermelding van uw KBO-nummer.
```

### rva-infoblad-e21-construction-economic p-0c32fb329a34283647e0ab8c (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Hoe en waarom een ASR scenario 5 verrichten?
U verricht de elektronische aangifte via de portaalsite van de sociale zekerheid (http://www.socialsecurity.be > Onderneming> Sociale risico's > ASR > werkloosheid > scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden') of via batch en u overhandigt een print van de elektronische aangifte aan de arbeider.
Meer informatie over het invullen van de factor Q en S en het theoretisch gemiddeld brutoloon, vindt u in het infoblad voor werkgevers nr. E14 ‘Het formulier C4 - werkloosheidsbewijs’.
U vermeldt het aantal uren dat de arbeider tijdelijk werkloos is gesteld samen met de gepaste code naargelang van de aard van tijdelijke werkloosheid.
Aan de hand van de controlekaart C 3.2A en de ASR scenario 5, kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop de arbeider recht heeft.
```

### rva-infoblad-e21-construction-economic p-a42a60bcfe9dbc152f0f14db (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Wat moet de arbeider doen ?
De werknemer houdt ter informatie de afdruk bij van de elektronische aangifte die u hebt overhandigd en contacteert zo snel mogelijk zijn uitbetalingsinstelling (ABVV, SYNOVA, ACV, HVW) om een kaart C3.2-werknemer (aanvraag om uitkeringen tijdelijke werkloosheid) in te vullen.
De uitbetalingsinstelling zal de ASR scenario 2 ophalen.
Voorbeelden:
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 16 juni. De uitkeringsaanvraag moet op het werkloosheidsbureau toekomen ten laatste op 31 augustus.
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 1 september. De uitkeringsaanvraag moet ten laatste op 30 november toekomen op het werkloosheidsbureau.
De arbeider wordt voor het eerst tijdelijk werkloos gesteld op 31 september. De uitkeringsaanvraag moet ook ten laatste op 30 november toekomen op het werkloosheidsbureau.
```

### rva-infoblad-e21-construction-economic p-c9607fbe840456fc2f8e159e (cited by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Welke formaliteiten moet u vervullen TIJDENS de periode van tijdelijke werkloosheid?
Voor zover nog van toepassing is, overhandig een nieuwe controlekaart aan de arbeiders voor het begin van elke maand (zie hierboven 'Maandelijkse afgifte van een controlekaart C3.2A-bouw aan de arbeiders');
Deel aan de RVA de eerste effectieve werkloosheidsdag mee van elke maand voor elke arbeider (zie hierboven 'Mededeling van de eerste effectieve werkloosheidsdag aan de RVA') ;
Dien maandelijks na het einde van de maand een elektronische aangifte in (ASR scenario 5) voor de werkloos gestelde arbeiders;
Als de contractuele arbeidsduur wijzigt (de factor Q of S), verricht u een ASR scenario 2 (zie hierboven Elektronische aangifte - ASR scenario 2 ‘Aangifte vaststellen recht op tijdelijke werkloosheid en schorsing bedienden’).
Indien u een arbeider aanwerft wanneer er al een regeling van tijdelijke werkloosheid lopende is, moet u de arbeider op tijd informeren en, desgevallend, op tijd een nieuwe mededeling sturen naar de RVA;
In geval van stijging van het aantal werkloosheidsdagen of overgang van een regeling van gedeeltelijke arbeid naar volledige schorsing, moet u een nieuwe kennisgeving / mededeling doen aan alle partijen (behalve aan de ondernemingsraad);
Indien u een lopende regeling wil stopzetten, informeert u de arbeiders en het werkloosheidsbureau van de RVA daarvan en voert u gedurende minstens 7 dagen vóór het verstrijken van de maximumduur van 4 weken of 3 maanden opnieuw de volledige arbeidsregeling in.
De formaliteiten die nog niet werden uitgelegd worden hieronder nader besproken.
```

### rva-infoblad-e21-construction-economic p-196dc0018b5d52c865b674d1 (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Maandelijkse elektronische aangifte - ASR scenario 5 'Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden'
```

### unemployment-royal-decree-1991 p-0b9ae8025705010d443c2273 (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Art. 136.De werkloze dateert en ondertekent zijn verklaringen onder de vermelding: "Ik bevestig op mijn eer dat deze aangifte echt en volledig is".
Indien hij niet kan tekenen, worden zijn verklaringen opgetekend door de gemachtigde van zijn uitbetalingsinstelling die de stukken samen met een getuige ondertekent. De werkloze zet een kruisje in de plaats van zijn handtekening.
[2 Ter uitvoering van artikel 9, tweede lid, van het Handvest bezorgt de uitbetalingsinstelling aan de werkloze die, ofwel zich persoonlijk aanmeldt voor de indiening van een uitkeringsaanvraag of voor de aangifte van een wijzigende gebeurtenis, ofwel in toepassing van artikel 138bis, § 2, stukken overmaakt door middel van een elektronische techniek, een ontvangstbewijs, in de vorm van een papieren formulier of van een elektronisch bericht, waarvan de inhoud door de Rijksdienst wordt goedgekeurd. Dit ontvangstbewijs vermeldt :
1° de stukken die hij heeft ingediend of die hij ter plaatse heeft ondertekend;
2° de toepasselijke indieningsprocedure en -termijnen;
3° de termijn waarbinnen de controlekaart en de verantwoordingsstukken ingediend moeten worden of waarbinnen de elektronische bevestiging bedoeld in artikel 71ter, § 2, moet gebeuren, ten einde de uitkering voor een beschouwde maand te bekomen.]2
De uitbetalingsinstelling moet evenwel geen ontvangstbewijs afgeven indien de aangifte geschiedt op een formulier waarvan de werkloze een dubbel ontvangt.) <KB 1999-04-30/32, art. 6, 083; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2014-08-23/08, art. 3, 234; Inwerkingtreding : 20-09-2014>
(2)<KB 2017-01-20/13, art. 1, 258; Inwerkingtreding : 08-02-2017>
```

### unemployment-royal-decree-1991 p-03f9c371ff57b0670446cdde (cited by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Art. 137.§ 1. De werkgever overhandigt uit eigen beweging:
1° (een "werkloosheidsbewijs", aan de werknemer wiens arbeidsovereenkomst, niet bedoeld in artikel 79, § 4, een einde heeft genomen, uiterlijk de laatste arbeidsdag;) <KB 1999-06-13/48, art. 5, 085; Inwerkingtreding : 01-01-2000>
2° (aan de werknemer wiens arbeidsprestaties tijdelijk verminderd of geschorst zijn in toepassing van de artikelen 26, 28, 1°, 49, [3 50, 51 of 77/4]3 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten of van artikel 5 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
c) in de gevallen (bedoeld in artikel 133, § 1, 4°, a), b) en c) [8 ...]8 een tweede exemplaar van het " bewijs van tijdelijke werkloosheid ", vermeldend de gegevens vereist voor de uitkeringsaanvraag;) <KB 2004-06-22/31, art. 10, 1°, 134; Inwerkingtreding : 01-01-2004> <KB 2006-09-24/46, art. 3, a), 157; Inwerkingtreding : 01-10-2006>
3° (en "prestatiestaat" aan de werknemer die het in § 2, 1° vermelde "werkloosheidsbewijs voor de inactiviteitsuren" heeft gevraagd en gerichtigd is op uitkerringen na het verstrijken van iedere maand.) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993>
4° [4 aan de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, het "bewijs van aanvang van een tewerkstelling met activeringsuitkeringen", bij de aanvang van de tewerkstelling; dit document bevat eveneens de verklaring van de werkgever bedoeld in artikel 152quater, § 7";] (Erratum, zie B.St. 30-03-2017, p. 42699);]4
5°[4 aan de werknemer bedoeld in 4°, het "activeringsvergoedingsbewijs", na het verstrijken van elke kalendermaand. Dit bewijs vervangt de controlekaart voor de toepassing van artikel 160;]4
6° [9 aan de werknemer bedoeld in artikel 71bis, § 5, een "prestatiestaat", na het verstrijken van elke kalendermaand.]9
7° (...) <KB 2004-06-22/31, art. 10, 2°, 134; Inwerkingtreding : 01-01-2004>
[5 In afwijking van het eerste lid, 1°, is de werkgever er niet toe gehouden het "werkloosheidsbewijs" te overhandigen aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen en een nieuwe arbeidsovereenkomst wordt gesloten bij dezelfde werkgever, zonder dat er een onderbreking is tussen de twee arbeidsovereenkomsten.
Voor de toepassing van het tweede lid wordt verstaan onder "ononderbroken opeenvolgende deeltijdse tewerkstellingen", een deeltijdse tewerkstelling op basis van meerdere arbeidsovereenkomsten bij dezelfde werkgever, die slechts worden onderbroken door een weekend, een feestdag of een compenserende rustdag en waarbij de factor S bedoeld in artikel 99, eerste lid, 2°, identiek is voor elk van deze arbeidsovereenkomsten.]5
§ 2. De werkgever overhandigt op verzoek van de werknemer:
1° (een "werkloosheidsbewijs voor de inactiviteitsuren", aan (...) de deeltijdse werknemer [2 ...]2 wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt en bij iedere verlaging van de overeengekomen arbeidsduur;) <KB 1993-05-25/30, art. 17, 021; Inwerkingtreding : 01-03-1993> <KB 1995-11-22/31, art. 43, 051; Inwerkingtreding : 01-01-1996>
2° een "arbeidsbewijs" betreffende de tewerkstellingsperiode;
[6 2°bis in de situatie bedoeld in § 1, tweede lid, een "werkloosheidsbewijs" aan de werknemer wiens arbeidsovereenkomst een einde heeft genomen, wanneer hij is tewerkgesteld in het kader van ononderbroken opeenvolgende deeltijdse tewerkstellingen zoals bedoeld in § 1, derde lid.]6
3° (aan de werknemer [8 ...]8 wiens werkloosheid het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out :
a) [11 ...]11
b) een " bewijs van tijdelijke werkloosheid " vermeldend de uren van werkloosheid, na het verstrijken van de maand;
```

### unemployment-royal-decree-1991 p-fa5594792b199fce636e992f (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
c) [8 in de gevallen bedoeld in artikel 133, § 1, 4°, a), b) en c), voor de maand waarin de werkloosheid ingevolge staking of lock-out een aanvang kent, een tweede exemplaar van het "bewijs van tijdelijke werkloosheid", vermeldend de gegevens vereist voor de uitkeringsaanvraag;]8
(4° een "bewijs van jeugdvakantie" aan de jonge werknemer bedoeld (in artikel 78bis, § 1), die aanspraak maakt op de jeugdvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de jongere in het vakantiejaar voor het eerst jeugdvakantiedagen neemt;) <KB 2001-06-13/31, art. 9, 096; Inwerkingtreding : 01-01-2001> <AR 2007-01-24/32, art. 7, 160; Inwerkingtreding : 01-01-2007>
(5° een "bewijs van seniorvakantie" aan de werknemer bedoeld in artikel 78bis, § 2, die aanspraak maakt op de seniorvakantie-uitkering; het bewijs wordt in dubbel afgeleverd de maand waarin de werknemer in het vakantiejaar voor het eerst seniorvakantiedagen neemt.) <AR 2007-01-24/32, art. 6, 160; Inwerkingtreding : 01-01-2007>
§ 3. [11 ...]11
[3 Voor de leerling bedoeld in artikel 27, 2°, c, dient de werkgever de formaliteiten na te leven inzake aangifte van de tijdelijke werkloosheid, toepasbaar in geval van schorsing van de arbeidsovereenkomst.]3
(§ 4. [11 ...]11
[3 § 5. Voor de toepassing van de vorige paragrafen alsook voor de toepassing van de uitvoeringsbepalingen genomen krachtens de vorige paragrafen, wordt de leerling bedoeld in artikel 27, 2°, c, van wie de overeenkomst wordt geschorst omwille van gelijkaardige redenen als deze voorzien in deze bepalingen, gelijkgesteld met een werknemer.]3
[8 § 6. De werkgever is er toe gehouden de tijdelijke werkloosheid die het rechtstreekse of onrechtstreekse gevolg is van een staking of een lock-out, mee te delen aan de Rijksdienst.
De mededeling vermeldt inzonderheid de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werknemer die werkloos is zonder loon ten gevolge van een staking of een lock-out en die overeenkomstig § 2, 3°, de werkgever verzocht heeft een controleformulier te ontvangen;
3° de eerste dag, niet gedekt door loon, waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt als rechtstreeks of onrechtstreeks gevolg van een staking of een lock-out;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de omschrijving en de aard van de staking of lock-out;
6° het feit of de werknemer behoort tot de stakende eenheid en tewerkgesteld is in de stakende eenheid;
7° in voorkomend geval, de omstandigheden waardoor het voor de werknemer onmogelijk is om de arbeidsovereenkomst uit te voeren.
De mededeling wordt verricht op elektronische wijze, gebruik makend van het daartoe door het beheerscomité vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling gebeurt door het invullen van een elektronisch formulier, dat beschikbaar wordt gesteld via het in het vorig lid bedoelde elektronisch adres, en waarvan de inhoud door het beheerscomité wordt vastgesteld of, vanaf het tijdstip waarop het beheerscomité deze techniek voorziet, door transmissie van de betreffende gegevens via een gegevensbestand.
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
In afwijking van het derde lid, kan de mededeling gebeuren bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
```

### unemployment-royal-decree-1991 p-6cd4076fd47c97fcff5be809 (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Art. 138. De Minister bepaalt na advies van het beheerscomité:
1° de stukken die als uitkeringsaanvraag gelden;
2° welke stukken het dossier inzonderheid moet bevatten om volledig te zijn;
3° wat moet worden verstaan onder een onderbreking van het genot van de uitkeringen bedoeld in artikel 133, § 1, 2°;
4° de wijze waarop en de termijnen waarbinnen de stukken bedoeld in de artikelen 133 tot 135 door de werkloze aan de uitbetalingsinstelling, en door deze aan het werkloosheidsbureau worden bezorgd.
Het beheerscomité bepaalt (...) de inhoud en het model van de stukken bedoeld in de artikelen 133 tot 137. <KB 2003-03-12/42, art. 17, 126; Inwerkingtreding : 01-01-2003>
(Voor de toepassing van artikel 11bis van het Handvest worden de procedure en de termijnen bepaald krachtens het eerste lid, 1°, 2° en 4°, in samenlezing met de artikelen 145 en 167, §§ 3 en 4, en met de bepalingen opgenomen in of uitgevaardigd krachtens artikel 147 van onderhavig besluit, geacht minstens gelijkwaardige waarborgen te bieden voor de werkloze. De voormelde procedure en termijnen treden dus in de plaats van deze vermeld in de artikelen 10 en 11 van het Handvest.) <KB 1999-04-30/33, art. 1, 080; Inwerkingtreding : 01-01-1997>
```

### unemployment-royal-decree-1991 p-b5bba7cf68e41e6eaae4606b (cited by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Art. 138bis.[1 § 1. De werkgever, zijn aangestelde of lasthebber moet op de wijze en binnen de voorwaarden bepaald door de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid, de gegevens, vermeld op de documenten bedoeld in [4 artikel 137, § § 1 en 2]4, en op de prestatiestaat bedoeld in artikel 163, derde lid, door middel van een elektronische techniek overmaken.
De verplichting voorzien in het eerste lid geldt evenwel niet voor :
1° [4 ...]4
2° het "werkloosheidsbewijs" bedoeld in artikel 137, § 1, eerste lid, 1°;
3° het "arbeidsbewijs" bedoeld in artikel 137, § 2, 2°;
[3 4° het loonboek bedoeld in artikel 137, § 1, eerste lid, 6°.]3
In toepassing van artikel 4, § 2, vierde lid, van de voormelde wet van 24 februari 2003 bezorgt de werkgever, zijn aangestelde of lasthebber onmiddellijk aan de sociaal verzekerde een afschrift van de in het eerste lid bedoelde elektronische mededelingen. Dit afschrift is in een voor de sociaal verzekerde begrijpelijke taal opgesteld.
§ 2. De werkloze kan, op de wijze en binnen de voorwaarden bepaald door de in § 1 vermelde wet van 24 februari 2003 en door artikel 138, eerste lid, 4°, de stukken bedoeld in artikel 138, eerste lid, 1° en 2°, en die uitsluitend een persoonlijke verklaring van de werkloze bevatten, door middel van een elektronische techniek overmaken.
De toepassing van de elektronische techniek stelt de werkloze niet vrij van de eventuele verplichting om bijkomende papieren verantwoordingsstukken in te dienen.]1
----------
(1)<KB 2017-01-20/13, art. 2, 258; Inwerkingtreding : 08-02-2017>
(2)<KB 2017-10-22/06, art. 3, 271; Inwerkingtreding : 18-04-2017>
(3)<KB 2019-05-02/16, art. 3, 285; Inwerkingtreding : 01-05-2018>
(4)<KB 2024-07-09/07, art. 4, 326; Inwerkingtreding : 01-01-2025>
Afdeling 2. - Toezicht.
```

### unemployment-royal-decree-1991 p-557ab57ebb49a58375857ce3 (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Art. 139.Het werkloosheidsbureau kan alle verklaringen en stukken, door de werkloze ingediend, nazien.
Het kan alle nodige onderzoekingen en navorsingen doen, inzonderheid bij de gemeentebesturen en bij de werkgevers.
Het kan ook op elk ogenblik nagaan of de werknemer voldoet aan alle vereisten om op uitkering aanspraak te maken.
[1 De onderzoekingen die aanleiding geven tot het uitoefenen van de bevoegdheden voorzien door het Sociaal Strafwetboek kunnen alleen worden verricht door de ambtenaren aangewezen krachtens het koninklijk besluit van 9 juli 1990 tot aanwijzing van de ambtenaren belast met het toezicht op de naleving van de wetgeving betreffende de toekenning van werkloosheidsuitkeringen en de daarmee gelijkgestelde uitkeringen en overeenkomstig de bepalingen van het Sociaal Strafwetboek.]1
----------
(1)<W 2025-07-18/06, art. 184, 329; Inwerkingtreding : 01-03-2026>
```

### temporary-work-act-1987 p-eddad8ff3baf7756a324d0fa (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### temporary-work-act-1987 p-0bd06f56040565c07efd725f (cited by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1� uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2� arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3� uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van ��n of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987 p-e04a92885deedab6ceea2b3f (cited by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Art. 8.[1 � 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2�, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
� 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
� 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1� [2 ...]2
2� het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3� de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2�;
4� het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
� 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17� en 18�, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### rva-infoblad-e21-construction-economic p-1a2f32fae52d9407e3dc0b94 (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
artikel 51 van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten.
Voor meer algemene informatie over tijdelijke werkloosheid werkgebrek wegens economische oorzaken, kunt u het infoblad E22 'Tijdelijke werkloosheid - werkgebrek op grond van economische oorzaken voor arbeiders' raadplegen.
```

### rva-infoblad-e21-construction-economic p-cbed162168a88bd458e9c8fd (cited by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
Welke werknemers kunt u tijdelijk werkloos stellen?
Tijdelijke werkloosheid werkgebrek wegens economische oorzaken kan ingevoerd worden:
voor arbeiders;
voor uitzendarbeiders, aangeworven ter vervanging van arbeiders die arbeidsongeschikt zijn;
voor leerlingen arbeiders die een alternerende opleiding volgen beoogd in artikel 1bis van het KB van 28.11.1969 tot uitvoering van de wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders (met name de leerlingen met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap).
```

### rva-infoblad-e21-construction-economic p-1227ba34fd1e606b27a14da0 (context by lk-b6cf08f4-43aa-470e-bfcb-1f7b1e256f67)

```text
In welk geval kunt u een beroep doen op tijdelijke werkloosheid?
U kunt een regeling van tijdelijke werkloosheid ingevolge werkgebrek invoeren indien u het bestaande arbeidsritme in uw onderneming
tijdelijk en
ingevolge economische factoren niet kunt handhaven.
```

### rva-infoblad-e21-construction-economic p-bf0ce8c0a6c523babea1b035 (context by lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Zijn er uitzonderingen voor de elektronische verzending van de mededeling?
U kunt de elektronische mededeling vervangen door ofwel:
een mededeling die aangetekend per post wordt verstuurd;
door een fax naar het werkloosheidsbureau van de RVA van de plaats waar de exploitatiezetel van de onderneming is gevestigd.
Dat is enkel mogelijk in de volgende 3 gevallen:
Eerste mededeling:
U verricht voor het eerst een mededeling tijdelijke werkloosheid of u verricht opnieuw een mededeling tijdelijke werkloosheid na een periode van onderbreking van 24 maanden (berekend van datum tot datum).
Bij ontvangst van uw mededeling per aangetekend schrijven of per fax, zal het werkloosheidsbureau u een brief sturen met de informatie over de verplichting om de mededeling elektronisch te verrichten en over de uitzonderingen op dit principe, zodat u zich bij een volgende mededeling kunt aanpassen.
Ontbreken van de nodige informaticamiddelen:
U beschikt niet over de nodige informaticamiddelen om een elektronische mededeling te verrichten en u hebt een vrijstelling van elektronische mededeling gekregen van de directeur van het werkloosheidsbureau van de RVA.
U kunt die vrijstelling aanvragen met een gewone brief gericht aan de dienst Tijdelijke Werkloosheid van het werkloosheidsbureau van de RVA van de plaats waar uw onderneming is gevestigd.
De aanvraag om vrijstelling bevat de volgende verklaring op eer: 'Ik bevestig op eer dat ik niet over de nodige informaticamiddelen beschik voor het verzenden van een elektronische mededeling aangezien … (u vermeldt de redenen, bv. ‘…ik niet over een internetverbinding beschik)’). Ik vraag dan ook een vrijstelling van het elektronisch verrichten van mijn mededelingen tijdelijke werkloosheid vanaf DD/MM/JJ, en dat voor een periode van 24 maanden, berekend van datum tot datum. ».
De vrijstelling wordt toegekend voor een periode van 24 maanden en kan opnieuw worden toegekend mits de indiening van een nieuwe aanvraag.
Technische problemen:
U kunt de mededeling niet elektronisch verrichten omwille van technische problemen (tijdelijk probleem met de internetverbinding, computerpanne ...).
In dat geval vermeldt u in de aangetekende zending of in de fax die de mededeling bevat met welk technisch probleem u geconfronteerd wordt.
Indien de mededeling via een aangetekende brief gebeurt, moet zij ook de naam van de werkgever, zijn adres en zijn ondernemingsnummer vermelden.
```

### rva-infoblad-e21-construction-economic p-7619c959bde67eeaddd0ebd8 (cited by lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Welke vermeldingen moet de voorafgaandelijke mededeling aan de RVA bevatten?
De mededeling aan de RVA moet dezelfde inlichtingen bevatten als de kennisgeving aan de werknemers, met uitzonderingvan de data waarop de arbeiders werkloos zullen zijn (enkel het voorziene schorsingsregime moet vermeld worden). De mededeling moet eveneens de economische oorzaken vermelden die de volledige schorsing of het stelsel van gedeeltelijke arbeid rechtvaardigen.
Indien de kennisgeving via een aangetekende brief gebeurt, moet ook uw naam als werkgever, uw adres en uw ondernemingsnummer vermeld worden.
```

### rva-infoblad-e21-construction-economic p-b1b9b58a23986f8d2ddf0415 (context by lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Kunt u een periode van collectieve sluiting van de onderneming uitsluiten in de mededeling?
Ja, u kunt een periode van collectieve sluiting van de onderneming wegens jaarlijkse vakantie of wegens inhaalrust uitdrukkelijk uitsluiten in uw mededeling, op voorwaarde dat de totale duur van de voorziene regeling (gelegen vóór en na de periode van de sluiting) de toegelaten maximumduur niet overschrijdt.
Voorbeeld: u kunt een mededeling volledige schorsing voor 7 weken doen met 3 weken collectieve sluiting. In de rubriek ‘opmerkingen’ van de elektronische mededeling vermeldt u de begin- en de einddatum van de periode van collectieve sluiting.
```

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (context by lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### employment-contracts-act-1978 p-3a219d4181e6e7494907924a (cited by lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 30quinquies. [1 De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken zoals bepaald in de artikelen 51 en 77/1 tot 77/8 van deze wet.
Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden.
In geval van niet naleving van het tweede lid is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed dat normaal wordt uitgevoerd door deze werknemer.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-0106a7dc2c31f62a0b3d9246 (context by lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 30sexies. [1 � 1. Onverminderd artikel 30quater, heeft de werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand en die naar aanleiding van een plaatsing in het kader van een langdurige pleegzorg een minderjarig kind in zijn gezin onthaalt, met het oog op de zorg voor dit kind, eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken pleegouderverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.
De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
Indien het pleeggezin bestaat uit twee personen, die beiden zijn aangesteld als pleegouder van het kind, worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis, � 4, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.
De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag of dat tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag.
De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg.
� 2. Om het recht op pleegouderverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
De Koning kan een ander aanknopingspunt bepalen voor de aanvang van de termijn van twaalf maanden als bedoeld in het eerste lid.
� 3. Tijdens het pleegouderverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het pleegouderverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 4. De werknemer die gebruik wenst te maken van het recht op pleegouderverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden.
De werknemer dient, uiterlijk op het ogenblik waarop het pleegouderverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan.
� 5. De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof.
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (cited by lk-baae53e4-1eac-4833-81f8-6f51550debff, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (cited by lk-baae53e4-1eac-4833-81f8-6f51550debff, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-communications-royal-decree-2011 p-4898a6b9595ce88a1bdb7642 (context by lk-baae53e4-1eac-4833-81f8-6f51550debff)

```text
Art. 3.§ 1. De mededelingen op elektronische wijze bedoeld in artikel 2, eerste lid, mogen worden vervangen door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, in de hierna vermelde gevallen :
1° het betreft de eerste mededeling ingevolge een schorsing van de uitvoering van de arbeidsovereenkomst. Voor de toepassing van deze voorwaarde wordt geen rekening gehouden met de mededelingen die werden verstuurd buiten de periode van 24 maanden, gerekend van datum tot datum, voorafgaand aan het tijdstip van de nieuwe mededeling, noch met de mededeling bedoeld in 2°;
2° de mededeling gebeurt in een periode van vrijstelling van mededeling op elektronische wijze, toegekend door de directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is. De directeur kent de vrijstelling toe voor een periode van 24 maanden indien de werkgever aantoont dat hij niet over de nodige geïnformatiseerde middelen beschikt om een mededeling op elektronische wijze te verzenden. Mits indiening van een nieuwe aanvraag kan het voordeel van deze bepaling opnieuw worden toegekend;
3° de mededeling kan ingevolge technische problemen, waarvan het bewijs wordt toegevoegd in het ter post aangetekend schrijven betreffende de mededeling, niet via elektronische weg worden verricht.
Onverminderd de gegevens die krachtens de artikelen 49, 50 en 51 van de voornoemde wet van 3 juli 1978 moeten meegedeeld worden, moet de mededeling bij een ter post aangetekende brief melding maken van de naam van de werkgever, zijn adres en zijn ondernemingsnummer.
§ 2. Voor de toepassing van § 1 [1 ...]1 wordt een faxbericht gelijkgesteld met een ter post aangetekende brief.
----------
(1)<KB 2012-09-20/23, art. 5, 002; Inwerkingtreding : 01-10-2012>
```

### rva-infoblad-e21-construction-economic p-325027296c072703d614ed98 (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Controlekaart tijdelijke werkloosheid
```

### rva-infoblad-e21-construction-economic p-69425b5636551174b110db5d (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Principe
Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen.
Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen.
Vanaf de eerste werkloosheidsdag moet de werknemer de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende. Zo moet de arbeider o.a. (vóór de aanvang van de arbeid) alle arbeidsprestaties vermelden die hij verricht voor zichzelf of voor een derde, alsook de ziektedagen, de vakantiedagen en de niet-gepresteerde dagen gedekt door loon.
Op het einde van de maand moet de arbeider de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling (HVW,SYNOVA, ACV, ABVV) en de verzending bevestigen.
Voor meer uitleg over de elektronische controlekaart, zie het infoblad E74 (“De elektronische controlekaart eC3.2”).
```

### rva-infoblad-e21-construction-economic p-49882846ac00eaedca2f03d0 (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Uitzondering
In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:
Indien u gebruik maakt van de overgangsregeling, zoals uitgelegd in het infoblad E2/T2 - Overgangsregeling, kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren.
Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers. Indien u een maatwerkbedrijf bent en verder gebruik maakt van de papieren controlekaart C3.2A, kunt u voor uw doelgroepwerknemers aan de RVA een afwijking vragen op de reglementaire procedure voor het bijhouden van de papieren controlekaart C3.2A-tijdelijke werkloosheid. U kunt deze afwijking aanvragen door gebruik te maken van het formulier Aanvraag-Afwijking-C3.2A-Maatwerkbedrijf.
```

### unemployment-royal-decree-1991 p-84d1dd5a1ed0dfc0fe0f572e (context by lk-d5c114f0-b082-438b-b34c-d15747e36503, lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
(5)<KB 2022-07-30/10, art. 7, 305; Inwerkingtreding : 01-10-2022>
```

### unemployment-royal-decree-1991 p-23a1eafc9d2c02dcd0e8482a (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503, lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Art. 71ter.[1 § 1. De volledig werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 100 of 103 kan de verplichtingen voorzien in artikel 71, naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De volledig werkloze die opteert voor deze elektronische techniek, dient deze keuze elektronisch via de daartoe door de Rijksdienst ter beschikking gestelde toepassing te bevestigen. Door deze keuze kunnen de verplichtingen bedoeld in artikel 71, eerste lid, enkel nog elektronisch worden voldaan.
[2 De keuze geldt voor onbepaalde duur en kan door de [4 volledig]4 werkloze tijdelijk, voor de lopende en de volgende maand, of volledig worden herroepen via een gemotiveerde verklaring die ingediend wordt bij de uitbetalingsinstelling en die door haar ingediend wordt bij het werkloosheidsbureau. [4 ...]4]2
[2 De volledige herroeping heeft uitwerking vanaf de eerste dag van de maand volgend op de ontvangst van de verklaring door het werkloosheidsbureau.]2
§ 2. De invoer van gegevens via de elektronische toepassing bedoeld in dit artikel wordt voor de toepassing van dit besluit gelijkgesteld met de vermelding van gegevens op de controlekaart.
Een inschrijving door een werkgever in het personeelsregister, uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat, stelt de werkloze vrij van de verplichting voorzien in artikel 71, eerste lid, 4°.
De werkloze voldoet aan de verplichting van artikel 71, eerste lid, 6°, door een elektronische bevestiging, ten vroegste de voorlaatste werkdag van de maand waarvoor de bevestiging wordt verricht.
De in toepassing van het vorige lid bevestigde gegevens worden gelijkgesteld met de gegevens van een controlekaart voor de toepassing van de artikelen 160, § 1, derde lid, 161, eerste lid, en de verificatieprocedure voorzien in de artikelen 164 en volgende.
De toepassing van de elektronische techniek stelt de werkloze niet vrij van de eventuele verplichting om een papieren verantwoordingsstuk betreffende de beschouwde maand in te dienen, inzonderheid het aanwezigheidsattest betreffende het volgen van een opleiding, het verblijfsbewijs bedoeld in artikel 66bis en het prestatieformulier bedoeld in artikel 79.
De bevestiging vóór de voorlaatste werkdag van de maand is evenwel toegelaten:
1° vanaf de voorlaatste werkdag voorafgaand aan de datum waarop het beheerscomité overeenkomstig artikel 161, vierde lid, de betaling van uitkeringen vóór het einde van de maand heeft toegelaten;
2° indien uit de door de werkloze ingevoerde gegevens blijkt dat hij geen aanspraak meer maakt op uitkeringen voor de periode van de beschouwde maand, volgend op de bevestiging.
Voor de toepassing van deze paragraaf worden alle dagen van de week, met uitzondering van de zaterdagen, de zondagen en de feestdagen, als werkdagen beschouwd.
§ 3. In geval de werkloze in de onmogelijkheid is de verplichting bedoeld in artikel 71, eerste lid, 4°, elektronisch te vervullen, inzonderheid ingevolge technische problemen of ingevolge het feit dat de gebeurtenis plaats vindt na de bevestiging bedoeld in § 2, stelt hij het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk in kennis van de arbeid door middel van een email-bericht, een telefonisch contact [4 ...]4 of een persoonlijke aanmelding. Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over.
Indien er een andere gebeurtenis die de vergoedbaarheid verhindert, dan deze bedoeld in het vorige lid, plaats vindt na de bevestiging bedoeld in § 2, stelt de werkloze het werkloosheidsbureau en zijn uitbetalingsinstelling onmiddellijk hiervan in kennis door middel van een email-bericht, een telefonisch contact [4 ...]4 of een persoonlijke aanmelding. Het werkloosheidsbureau maakt aan de werkloze een ontvangstbewijs van de melding over.
[2 ...]2.]1
[2 § 4. [4 De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.]4]2
----------
(1)<Ingevoegd bij KB 2014-08-23/08, art. 2, 234; Inwerkingtreding : 20-09-2014>
```

### unemployment-royal-decree-1991 p-1fafe2f78a23b33d5b92142d (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503, lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
(2)<KB 2016-07-12/03, art. 2, 254; Inwerkingtreding : 01-08-2016>
(3)<KB 2022-12-11/03, art. 1, 308; Inwerkingtreding : 26-12-2022>
(4)<KB 2024-07-09/07, art. 2, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-0d7a28815f6213382ef475ef (context by lk-d5c114f0-b082-438b-b34c-d15747e36503, lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Art. 72.
<Opgeheven bij KB 2020-05-13/09, art. 1, 296; Inwerkingtreding : 01-07-2020>
Afdeling 7. - Bijzondere regelingen.
```

### rva-temporary-unemployment-annual-holiday-closure p-df07fb666ec144eed12e56c5 (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Controlekaart tijdelijke werkloosheid
```

### rva-temporary-unemployment-annual-holiday-closure p-19e5256b50b51aca19071ddd (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Elektronische controlekaart
Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen.
Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen.
De werknemer moet voor alle dagen waarop de onderneming gesloten is wegens jaarlijkse vakantie, de letter “V” zetten op zijn elektronische controlekaart eC3.2, ongeacht of deze dagen gedekt zijn door vakantiegeld of niet.
Op het einde van de maand moet de werknemer de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling (ABVV, ACV, HVW, SYNOVA) en de verzending bevestigen.
Voor meer uitleg over de elektronische controlekaart, zie het infoblad T71 (“De elektronische controlekaart eC3.2.
Uitzondering
Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u verder papieren controlekaarten C3.2A overhandigen aan de werknemers.
Indien u een maatwerkbedrijf bent en verder gebruik maakt van de papieren controlekaart C3.2A, kunt u voor uw doelgroepwerknemers bovendien aan de RVA een afwijking vragen op de reglementaire procedure voor het bijhouden van de papieren controlekaart C3.2A-tijdelijke werkloosheid. U kunt deze afwijking aanvragen door gebruik te maken van het formulier Aanvraag-Afwijking-C3.2A-Maatwerkbedrijf.
De volgende regels zijn dan van toepassing:
U overhandigt aan de werknemers die onvoldoende vakantiedagen of, ten gevolge van een recente indiensttreding, onvoldoende inhaalrustdagen verworven hebben, een controlekaart C3.2A. Dit moet gebeuren vóór de aanvang van de sluitingsperiode.
Indien de sluiting ingevolge jaarlijkse vakantie de volgende maand doorloopt, levert u ook voor deze maand een controlekaart C3.2A af.
De controlekaarten C3.2A zijn genummerd en kunnen niet worden afgedrukt. U kunt gratis blanco exemplaren van de controlekaart C3.2A bekomen bij de dienst Economaat van het werkloosheidsbureau van de RVA.
De werknemer moet zijn controlekaart op het einde van de maand indienen bij zijn uitbetalingsinstelling (ABVV, ACV, HVW, SYNOVA).
```

### rva-temporary-unemployment-annual-holiday-closure p-17888de10873ab030c9676ec (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
ASR 2 (aangifte vaststellen recht tijdelijke werkloosheid)
```

### rva-temporary-unemployment-annual-holiday-closure p-ad687790dbb8a4d023c4379e (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Inhoud van deze pagina
```

### rva-temporary-unemployment-annual-holiday-closure p-512bd9c3e22b6cf653a665d0 (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Online diensten
Aangifte halftijds werkloosheid met bedrijfstoeslag Aangifte einde arbeidsovereenkomst of van werkloosheid met bedrijfstoelag / Arbeidsbewijs
E23
Laatste update: 15.01.2026
Snelle toegang
```

### rva-temporary-unemployment-annual-holiday-closure p-fbdb363ed063f879cc3272ed (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Tijdelijke werkloosheid – Sluiting ingevolge jaarlijkse vakantie
Dit infoblad beschrijft de voorwaarden en de formaliteiten die moeten worden vervuld voor het invoeren van een regeling van tijdelijke werkloosheid wegens collectieve sluiting.
De schorsing van de arbeidsovereenkomst wegens sluiting van de onderneming ingevolge jaarlijkse vakantie is voorzien in artikel 28 van de wet van 3.07.1978 op de arbeidsovereenkomsten.
Wanneer de onderneming gesloten is ingevolge jaarlijkse vakantie, kunnen de werknemers die onvoldoende vakantiedagen hebben om de volledige periode van sluiting te overbruggen, een uitkering ontvangen van de RVA indien zij aan de toekenningsvoorwaarden voldoen.
De schorsing van de arbeidsovereenkomst wegens sluiting van de onderneming ingevolge inhaalrust, is niet voorzien in de wet op de arbeidsovereenkomsten.
In dergelijk geval kunnen de werknemers slechts uitkeringen ontvangen van de RVA indien de oorzaak van het niet-verwerven van volledige inhaalrust te wijten is aan een indiensttreding in de loop van het jaar.
```

### unemployment-royal-decree-1991 p-d2f1e064e42830a43ce243e0 (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 70.[1 De werkloze die geen gevolg heeft gegeven aan een oproeping van het werkloosheidsbureau of aan een uitnodiging om thuis te wachten op het bezoek van een controleur, zoals bepaald in de artikelen 140 of 141, wordt uitgesloten van het recht op uitkeringen.
De beslissing genomen in toepassing van het eerste lid heeft uitwerking vanaf de dag van de afwezigheid.
In afwachting van de beslissing bedoeld in het tweede lid, beveelt de directeur van het bevoegde werkloosheidsbureau de schorsing van de uitbetaling vanaf:
1° de in het tweede lid bedoelde dag, indien de kennisgeving aan de uitbetalingsinstelling gelegen is in de loop van de maand waarin deze dag gelegen is en vóór de derde werkdag die voorafgaat aan de theoretische betaaldatum;
2° de eerste dag van de maand die volgt op de kennisgeving aan de uitbetalingsinstelling, indien deze kennisgeving zich situeert tijdens de laatste drie werkdagen die voorafgaan aan de theoretische betaaldatum;
3° de eerste dag van de maand van de kennisgeving aan de uitbetalingsinstelling, indien deze kennisgeving gelegen is buiten de maand waarin de in het tweede lid bedoelde dag voorkwam en vóór de derde werkdag die voorafgaat aan de theoretische betaaldatum.
Voor de toepassing van dit artikel geldt het volgende:
1° de termijn van drie werkdagen omvat alle dagen behalve de zaterdagen, zondagen, feestdagen en hun vervangingsdagen;
2° de theoretische betaaldatum is de eerste kalenderdag van de maand die volgt op de maand van de kennisgeving van de beslissing. In voorkomend geval wordt deze dag vervangen door de dag waarop de vervroegde betaling is toegelaten in toepassing van artikel 161, vierde lid.
De uitsluiting houdt op de dag waarop:
1° hetzij de werkloze zich aanmeldt op het werkloosheidsbureau;
2° hetzij de werkloze een uitkeringsaanvraag indient na een onderbreking van zijn uitkeringen gedurende ten minste vier weken, ten gevolge van een werkhervatting als loontrekkende of een vergoede periode van arbeidsongeschiktheid.]1
----------
(1)<W 2025-07-18/06, art. 144, 329; Inwerkingtreding : 01-03-2026>
Afdeling 6. - Aangifte en controle van werkloosheidsperiodes.
```

### unemployment-royal-decree-1991 p-87c7db0c17cf41ba5492a5b3 (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 71.Om uitkeringen te kunnen genieten moet de werknemer:
1° in het bezit zijn van een controlekaart vanaf de eerste effectieve werkloosheidsdag van de maand tot de laatste dag van de maand en deze bij zich bewaren;
2° (...) <KB 2006-03-05/36, art. 7, 145; Inwerkingtreding : 15-12-2005>
3° zijn controlekaart invullen met onuitwisbare inkt overeenkomstig de richtlijnen verstrekt door de Rijksdienst;
4° voor de aanvang van de activiteit bedoeld in artikel 45, hiervan melding maken op zijn controlekaart met onuitwisbare inkt;
5° zijn controlekaart onmiddellijk voorleggen bij elke vordering door een daartoe bevoegd persoon;
6° zijn controlekaart ondertekenen en aan zijn uitbetalingsinstelling overmaken.
(De Minister bepaalt na advies van het beheerscomité de uitvoeringsmodaliteiten van de bepalingen van het voorgaande lid.) <KB 2006-03-05/36, art. 7, 145; Inwerkingtreding : 15-12-2005>
[4 De bepalingen van het eerste lid, 1° en 5°, zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter.]4
[3 De werknemer die tijdelijk werkloos wordt gesteld ingevolge een schorsing van de arbeidsovereenkomst krachtens de artikelen 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet de in het eerste lid vermelde [4 toepasselijke]4 verplichtingen in ieder geval naleven vanaf de dag die overeenkomstig het koninklijk besluit van 14 november 2011 tot uitvoering van de artikelen 49, 50 en 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de mededelingen aan de Rijksdienst voor Arbeidsvoorziening betreft, aan de Rijksdienst werd medegedeeld als de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst en waarvan hij in toepassing van artikel 2, vierde lid, van voormeld koninklijk besluit van 14 november 2011 wordt ingelicht.]3
[1 In afwijking van het vorige lid moet de werknemer die tewerkgesteld wordt door een werkgever die ressorteert onder de bevoegdheid van het paritair comité voor het bouwbedrijf, de in het eerste lid vermelde verplichtingen altijd naleven, ongeacht of er al of niet een werkelijke schorsing van de arbeidsovereenkomst, zoals bedoeld in [2 de artikelen 49, 50, 51 of 77/4]2 van de voormelde wet van 3 juli 1978 heeft plaatsgegrepen.]1
[4 ...]4
[2 De bepalingen van het [4 vierde en vijfde]4 lid zijn eveneens van toepassing op de leerling van wie de leerovereenkomst wordt geschorst in dezelfde gevallen en onder dezelfde voorwaarden als deze bedoeld in de wetsartikelen, vermeld in het [4 vierde en vijfde]4 lid.]2
----------
(1)<KB 2009-05-31/05, art. 1, 183; Inwerkingtreding : 01-07-2009>
(2)<KB 2014-07-01/09, art. 9, 237; Inwerkingtreding : 01-07-2015>
(3)<KB 2016-07-12/03, art. 1, 254; Inwerkingtreding : 01-08-2016>
(4)<KB 2024-07-09/07, art. 1, 326; Inwerkingtreding : 01-01-2025>
```

### unemployment-royal-decree-1991 p-f661ed3f874831db8177a53d (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 71bis.<Ingevoegd bij KB 2007-07-13/40, art. 1; Inwerkingtreding : 01-10-2007> § 1. [1 [2 Artikel 71 is niet van toepassing op de volledig werkloze die de leeftijd van 60 jaar heeft bereikt in de beschouwde maand.]2
In afwijking van het eerste lid, blijft evenwel onderworpen aan artikel 71, eerste lid, 1° en 3° tot 6°, de werkloze die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, voor zover hij deze procedure verkiest in plaats van de procedure vermeld in het eerste lid.
[5 ...]5]1
§ 2. De werkloze, die in toepassing van § 1, eerste lid, niet in het bezit is van een controlekaart, moet aan zijn uitbetalingsinstelling de uitoefening meedelen van elke activiteit bedoeld in artikel 45 [1 ...]1 . Deze mededeling moet schriftelijk gebeuren vóór de aanvang van deze activiteit. De werkloze moet een bewijs van deze aangifte bij zich houden tot op de laatste dag van de maand die volgt op de maand tijdens dewelke de activiteit is begonnen en dit bewijs onmiddellijk voorleggen bij iedere vordering door een hiertoe gemachtigd persoon, bedoeld in artikel 139, vierde lid.
De werkloze die in toepassing van § 1, eerste lid, niet in het bezit is van een controlekaart, moet zijn uitbetalingsinstelling eveneens, vóór de laatste werkdag van elke maand tijdens dewelke de gebeurtenis zich voordoet, meedelen, dat hij dagen gedekt door vakantiegeld uitput, elke periode van verblijf in het buitenland die niet is gedekt door een vrijstelling van de toepassing van artikel 66, alsook elk ander beletsel voor de vergoedbaarheid.
De aangifte voorzien in het eerste en tweede lid wordt, voor de toepassing van artikel 153, beschouwd als een verplichte aangifte in de zin van dit artikel.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-6189440733cb90049faa1a93 (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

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
Dossiernummer : 2024070907
Naar boven
Naar boven
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-9751d0a51633fe1f252ccadd (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Titel
2024203552
9 JULI 2024. - Koninklijk besluit tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 16 juli 2024
Nummer: 2024203552
bladzijde: 85499
Dossiernummer: 2024-07-09/07
Inwerkingtreding : 1 januari 2025
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-6022aee4de900ae6d242bb4b (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Inhoudstafel
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-61292c06fad2226bc6f4697f (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Artikel 1. In artikel 71 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, gewijzigd bij de koninklijk besluiten van 3 mei 1999, 6 februari 2003, 5 maart 2006, 31 mei 2009, 1 juli 2014 en 12 juli 2016, worden de volgende wijzigingen aangebracht:
1° tussen het tweede en het derde lid wordt een nieuw lid ingevoegd, dat luidt als volgt:
"De bepalingen van het eerste lid, 1° en 5°, zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter.";
2° in het derde lid, dat het vierde lid wordt, wordt tussen de woorden "vermelde" en "verplichtingen" het woord "toepasselijke" ingevoegd;
3° het vijfde lid wordt opgeheven;
4° in het zesde lid worden de woorden "derde en vierde" telkens vervangen door de woorden "vierde en vijfde".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 7. § 1. Dit besluit treedt in werking op 1 januari 2025.
§ 2. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° de werknemer is tewerkgesteld bij een werkgever die bij het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening, bevoegd voor de plaats waar de maatschappelijke zetel van de onderneming is gevestigd, door middel van een formulier, waarvan de inhoud door deze Rijksdienst wordt bepaald, een gemotiveerde aanvraag heeft ingediend om in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te laten vervullen door het gebruik van een papieren controlekaart;
2° de in 1° bedoelde aanvraag moet op het werkloosheidsbureau toekomen uiterlijk de eerste dag gelegen na 31 december 2024 waarop de uitvoering van een arbeidsovereenkomst van een door de werkgever tewerkgestelde werknemer wordt geschorst in toepassing van de artikelen 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de werkgever heeft de werknemers van het verrichten van deze aanvraag ingelicht.
De directeur van het werkloosheidsbureau beoordeelt de aanvraag, inzonderheid rekening houdend met het door de werkgever leveren van voldoende inspanningen in de begeleiding van de werknemers in het gebruik van de toepassing om de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 op elektronische wijze te vervullen.
De aanvraag kan worden toegestaan voor de maand waarin zich de eerste dag van tijdelijke werkloosheid bevindt en de twee daaropvolgende maanden en is hernieuwbaar na een nieuwe aanvraag door de werkgever.
§ 3. In afwijking van paragraaf 1 blijven na de inwerkingtreding van onderhavig besluit de artikelen 71, 71ter, 137, 138bis en 154 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vóór de inwerkingtreding van onderhavig besluit, van toepassing op de werkgevers en de werknemers voor de tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:
1° De werknemer heeft aan de werkgever door middel van een tegen ontvangstbewijs te overhandigen of aangetekend te versturen formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, te kennen gegeven dat hij in geval van tijdelijke werkloosheid de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 wenst te vervullen door het gebruik van een papieren controlekaart;
2° Uiterlijk op de dertigste dag van de maand volgend op de maand waarin de werknemer na 31 december 2024 voor het eerst tijdelijk werkloos werd gesteld, deelt de werknemer met een formulier, waarvan de inhoud door de Rijksdienst voor Arbeidsvoorziening wordt bepaald, aan zijn uitbetalingsinstelling en aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening bevoegd voor zijn woonplaats mee dat hij aan zijn werkgever te kennen heeft gegeven in geval van tijdelijke werkloosheid voor het vervullen van de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 gebruik te willen maken van een papieren controlekaart;
3° De werknemer heeft in toepassing van artikel 71ter, § 1, tweede lid, het voormelde koninklijk besluit van 25 november 1991 als tijdelijk werkloze nog geen keuze gemaakt voor het gebruik van een elektronische techniek.
Indien de voormelde voorwaarden zijn vervuld, wordt aan de werknemer toegestaan om voor de maand waarin de eerste dag van tijdelijke werkloosheid na 31 december 2024 is gelegen en de twee daaropvolgende maanden de verplichtingen voorzien in artikel 71 van het voormelde koninklijk besluit van 25 november 1991 te vervullen door middel van een papieren controlekaart.
De werknemer die zijn werkgever daarvan in kennis heeft gesteld kan uiterlijk op de dertigste dag van de maand volgend op de maand waarin hij na afloop van de periode van toelating voor het eerst tijdelijk werkloos werd gesteld onder dezelfde modaliteiten een aanvraag tot verlenging van de toelating indienen.
Indien de voorwaarden vermeld in het eerste lid, 1° tot 3°, niet zijn vervuld en voor zover paragraaf 2 niet van toepassing is, deelt de Rijksdienst voor Arbeidsvoorziening aan de werknemer en aan de werkgever mee dat deze laatste er vanaf de maand volgend op deze mededeling in geval van tijdelijke werkloosheid niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren.
§ 4. De Minister kan, op eensluidend advies van het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-295a6f0470d923c044599f68 (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 5. In artikel 154, vijfde lid, van hetzelfde besluit, vervangen bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij het koninklijk besluit van 12 juli 2016, worden de woorden "de tijdelijk werkloze, bedoeld in artikel 71, vierde lid, die nog niet in het bezit is van een vervangende controlekaart aangezien de aangifte niet gepaard ging met een persoonlijke aanmelding en op" geschrapt.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-4e098df50599688f92a6bead (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Tekst
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-812fe9f7a409deebd81e398c (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Artikel 1. In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:
1° artikel 83, gewijzigd bij het ministerieel besluit van 4 januari 2005;
2° artikel 84, gewijzigd bij de ministeriële besluiten van 6 februari 2003 en van 4 januari 2005;
3° artikel 85, gewijzigd bij het ministerieel besluit van 4 januari 2005;
4° artikel 86;
5° artikel 86bis, ingevoegd bij het ministerieel besluit van 3 mei 1999 en gewijzigd bij het ministerieel besluit van 12 juli 2016.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0e36fd19f5dd32cc86834555 (cited by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2025.
In afwijking van het eerste lid, blijven de artikelen 83 tot 86bis van voormeld ministerieel besluit van 26 november 1991, zoals van toepassing voor de inwerkingtreding van onderhavig besluit, van toepassing indien, in toepassing van de artikelen 6 of 7, § § 2 of 3, van het koninklijk besluit van 9 juli 2024 tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen, artikel 137 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing voor de inwerkingtreding van voormeld koninklijk besluit 9 juli 2024, van toepassing blijft.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0d48b25fa138422896be386c (context by lk-d5c114f0-b082-438b-b34c-d15747e36503)

```text
Handtekening
Brussel, 9 juli 2024.
De Minister van Werk,
P-Y. DERMAGNE
```

### rva-infoblad-e21-construction-economic p-6f52595bd97801c2af40b214 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Laattijdige mededeling van de 1ste effectieve werkloosheidsdag?
Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag laattijdig verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag die voorafgaat aan de dag van verzending van de laattijdige mededeling.
In dergelijk geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan het begin van de tijdelijke werkloosheid aanvaard door de RVA.
Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen is dat een begrensd loon (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Voorbeeld: u verstuurt op vrijdag 28 februari een mededeling voor een eerste effectieve werkloosheidsdag op maandag 24 februari. Deze mededeling is laattijdig. De RVA aanvaardt de tijdelijke werkloosheid vanaf donderdag 27 februari en u moet loon betalen van maandag 24 februari tot en met woensdag 26 februari.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Tekst
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### rva-infoblad-e21-construction-economic p-c36f097ca6fb5f13213b3db0 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Laattijdige mededeling van de 1ste effectieve werkloosheidsdag (en tijdige voorafgaandelijke mededeling) of geen mededeling van de 1ste effectieve werkloosheidsdag?
```

### rva-infoblad-e29-construction-bad-weather p-c9bb41f7d2dc08ffc6be9322 (context by lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
Inschrijving als werkzoekende bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling vanaf 01.03.2026
Volgens de huidige reglementering zijn werknemers vrijgesteld van de inschrijving als werkzoekende.
Vanaf 01.03.2026 moeten ze zich na 3 maanden tijdelijke werkloosheid inschrijven als werkzoekende bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling (VDAB, Actiris, Forem of ADG)
Een periode van volledige werkhervatting tijdens 2 opeenvolgende weken doet een nieuwe periode van 3 maanden starten.
```

### rva-infoblad-e29-construction-bad-weather p-3885de1362b61c73ddb90346 (cited by lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
Recht op uitkeringen als tijdelijk werkloze
Werknemers die tijdelijk werkloos worden gesteld, zijn vrijgesteld van wachttijd. Dat betekent dat ze onmiddellijk recht hebben op uitkeringen zonder dat ze een bepaald aantal arbeidsdagen in loondienst of daarmee gelijkgestelde dagen hoeven te bewijzen. De gewone vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o.a. arbeidsgeschiktheid en de voorwaarden om een nevenactiviteit uit te oefenen).
```

### rva-infoblad-e29-construction-bad-weather p-245f33a0fb74531f9c007ba6 (context by lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
Bedrag van de uitkering
In geval van tijdelijke werkloosheid (behalve voor tijdelijke werkloosheid wegens overmacht) krijgen de werknemers een bedrag dat gelijk is aan 60% van hun begrensd gemiddeld loon.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Leerlingen bedoeld in artikel 1bis van het KB van 28.11.1969 ontvangen een forfaitair bedrag.
Meer informatie over het bedrag van de uitkering tijdelijke werkloosheid en het recht op een supplement vindt u in infoblad T66.
```

### unemployment-royal-decree-1991 p-c9faba6655ada2982482704f (context by lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
2° de werknemer die de integratieuitkering geniet bedoeld in artikel 131quater en tewerkgesteld is in een deeltijdse arbeidsregeling, behalve indien hij, op het tijdstip van de indiensttreding, uitkeringen geniet als vrijwillig deeltijdse werknemer;
3° de werknemer die de herinschakelingsuitkering geniet bedoeld in artikel 131quinquies en tewerkgesteld is in een deeltijdse arbeidsregeling, behalve indien hij op het tijdstip van de indiensttreding uitkeringen geniet als vrijwillig deeltijdse werknemer;
4° (opgeheven) <KB 2001-12-19/39, art. 19, 104; Inwerkingtreding : 01-01-2002, met beperkingen>
§ 4. (Wordt geacht een vrijwillig deeltijdse werknemer te zijn de werknemer die geen voltijdse werknemer is in de zin van artikel 28 en niet voldoet aan de voorwaarden van de (§§ 2 of 2bis) van onderhavig artikel. <KB 1995-11-22/31, art. 2, 051; Inwerkingtreding : 01-01-1996>
§ 5. (De werknemer die in toepassing van § 2 of § 2bis de hoedanigheid heeft bekomen van deeltijdse werknemer met behoud van rechten wordt voor de toepassing van artikel 42 geacht een uitkering te hebben genoten de dag dat hij in deze deeltijdse arbeidsregeling getreden is.) <KB 1995-04-07/75, art. 1, 050; Inwerkingtreding : 18-05-1995>
----------
(1)<KB 2014-07-08/13, art. 1, 233; Inwerkingtreding : 01-01-2015>
(2)<W 2025-07-18/06, art. 97, 329; Inwerkingtreding : 01-03-2026>
(3)<W 2026-05-18/10, art. 6, 333; Inwerkingtreding : 01-03-2026>
HOOFDSTUK II. - Toelaatbaarheidsvoorwaarden.
Afdeling 1. - Wachttijd.
Onderafdeling 1. - Arbeid in loondienst.
```

### unemployment-royal-decree-1991 p-1b00c3cf5b71c9cf9f27a4af (cited by lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
Art. 30.[1 Om toegelaten te worden tot het recht op werkloosheidsuitkeringen moet de voltijdse werknemer een wachttijd doorlopen hebben die 312 arbeidsdagen in de loop van de 36 maanden onmiddellijk voorafgaand aan de uitkeringsaanvraag omvat.
Voor het bepalen van het vereiste aantal arbeidsdagen wordt geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen die een eerdere toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33 voorafgaan.
De in het eerste lid bedoelde referteperiode wordt verlengd met het aantal dagen dat begrepen is in de periode:
1° waarvoor de werknemer een uitkering heeft ontvangen ingevolge de Belgische wetgeving inzake de ziekte- of invaliditeitsverzekering, de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar en van het werk en beroepsziekten of krachtens een andere regeling inzake sociale zekerheid, een prestatie wegens een arbeidsongeschiktheid of een invaliditeit heeft genoten. De dagen bedoeld in artikel 38, § 1, eerste lid, 6°, verlengen de referteperiode evenwel niet;
2° van de uitoefening gedurende een periode van ten minste drie maanden van een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt, voor zover voor die periode geen uitkeringen werden toegekend en voor zover de in deze periode gelegen dagen niet als arbeidsdagen of gelijkgestelde dagen in aanmerking kunnen worden genomen. Die verlenging mag niet meer dan vijftien jaar bedragen;
3° waarvoor aan de werknemer die zijn beroepsloopbaan onderbreekt of zijn arbeidsprestaties vermindert het genot van onderbrekingsuitkeringen werd toegekend;
4° van voorlopige hechtenis of vrijheidsberoving tijdens een periode van tewerkstelling of tijdens een periode van volledige werkloosheid.]1
----------
(1)<W 2025-07-18/06, art. 98, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-874426532a6b1fafebd749d5 (context by lk-0d025ab7-e37b-42cc-904a-a2aba105cfc3)

```text
Art. 31.
<Opgeheven bij W 2025-07-18/06, art. 99, 329; Inwerkingtreding : 01-03-2026>
```

### rva-infoblad-t71-control-card p-09cc6711d03d84f8f1c5dbed (context by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Tijdelijke terugkeer naar de papieren procedure
Als u niet langer in staat bent om uw controlekaart in te vullen (bijvoorbeeld als u uw smartphone kwijt bent, als uw itsme-account is geblokkeerd) kunt u een tijdelijke herroeping aanvragen om tijdelijk terug te keren naar de papieren procedure.
Om dat te doen, moet u een formulier C3E-Herroeping indienen bij het RVA-kantoor via uw uitbetalingsinstelling en daarbij de reden vermelden waarom u tijdelijk de elektronische controlekaart niet meer kan gebruiken.
Als het werkloosheidsbureau uw aanvraag tot tijdelijke herroeping aanvaardt, zal het u daarover informeren en u een papieren controlekaart C3.2A bezorgen voor de lopende maand en de volgende maand. Uw werkgever is niet verplicht om die papieren controlekaarten in het validatieboek in te voeren.
De werkgever wordt daar door de RVA schriftelijk van in kennis gesteld.
Vanaf de eerste dag van de tweede maand na die aanvraag moet u uw controlekaart eC3.2 opnieuw elektronisch invullen en verzenden.
```

### rva-infoblad-t71-control-card p-901f6b70612c8d4e60d83a9a (cited by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Kennisgeving van een beletsel
Als u door technische problemen niet meer in staat bent om uw controlekaart op tijd (voor de aanvang van het werk) in te vullen in de loop van de maand, moet u het RVA-kantoor onmiddellijk op de hoogte brengen. Dat kan per telefoon, door persoonlijk naar uw werkloosheidsbureau te gaan of door een e-mail te sturen (mogelijk via het contactformulier beschikbaar op de website van de RVA).
U moet die procedure ook volgen als u op de laatste werkdag van de maand tijdelijk werkloos wegens economische redenen zou zijn, maar uw werkgever u die dag onverwacht oproept om te werken, ook al hebt u uw elektronische controlekaart al bevestigd en naar uw uitbetalinginstelling gestuurd.
U krijgt een ontvangstbevestiging van die kennisgeving van het RVA-kantoor via de brief C3E Beletsel. Een kopie van dat formulier wordt verzonden naar uw uitbetalingsinstelling.
Bij een controle kan u met dat formulier bewijzen dat u de RVA op tijd hebt verwittigd.
Als u die kennisgeving doet, wordt u geen administratieve sanctie opgelegd voor het niet correct invullen van uw controlekaart.
```

### rva-infoblad-t71-control-card p-38074d0be3c3d69fca97f980 (context by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Melding van uw arbeidsdag bij een algemeen technisch probleem met eC3.2.
Bij een algemeen technisch probleem met de app eC3.2 Tijdelijke Werkloosheid, kunt u uw arbeidsdag alsnog melden aan de RVA door te bellen naar 02 515 44 44.
Let op: die optie is alleen beschikbaar tijdens een algemene storing en gebruikt u dus niet bij individuele problemen.
Duidelijke uitleg over de stappen vindt u in onze instructievideo of in de flyer.
De RVA
Over de RVA
De RVA en de maatschappij
Partners
Overheidsopdrachten
Pers
International
Woordenlijst
Klokkenluiders
Snelle toegang
Hervorming van de werkloosheidsreglementering
BreakAtWork
RVATech
Online diensten
Interactieve statistieken
Jaarverslag RVA
```

### rva-infoblad-e74-control-card-employer p-7d702eae7a448376e69d28ee (context by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Tijdelijke onmogelijkheid om de elektronische controlekaart te gebruiken
Voorbeeld:
Jef heeft zijn smartphone verloren en heeft geen toegang tot de elektronische toepassing omdat zijn itsme-account is geblokkeerd.
In dat geval moet Jef via zijn uitbetalingsinstelling bij de RVA een formulier C3E-Herroeping indienen waarop hij de reden vermeldt waarom hij de elektronische controlekaart tijdelijk niet kan gebruiken.
Als de RVA de tijdelijke herroeping aanvaardt, kan de werknemer voor de lopende maand en de volgende maand een papieren controlekaart C3.2A gebruiken.
De werkgever hoeft geen validatieboek bij te houden.
```

### rva-infoblad-e74-control-card-employer p-3600f2adbf32fb875a468d7d (cited by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Onmogelijkheid om de elektronische controlekaart in te vullen zonder het gebruik ervan in te trekken
Voorbeelden:
Op de laatste werkdag van de maand was er economische werkloosheid voorzien, en de werknemer heeft de elektronische controlekaart al bevestigd en verstuurd naar de uitbetalingsinstelling. Maar de werkgever roept de werknemer toch onverwachts terug om die dag te komen werken;
De werknemer kan door technische problemen niet in de loop van de maand vóór de start van het werk daarvan melding maken op de elektronische controlekaart.
De werknemer moet het RVA-kantoor daarvan onmiddellijk op de hoogte brengen via het contactformulier op de website van de RVA, aan de telefoon of via een persoonlijke aanmelding bij het kantoor. De werknemer ontvangt van het RVA-kantoor een ontvangstmelding van de melding via het formulier C3-Beletsel.
Met dit formulier kan de werknemer in geval van een controle bewijzen dat de RVA tijdig werd ingelicht.
Als de werknemer die procedure volgt, zal die dus geen administratieve sanctie krijgen voor het niet correct invullen van de controlekaart.
De uitbetalingsinstelling ontvangt een kopie van dat formulier.
```

### rva-infoblad-e74-control-card-employer p-a91865fa5b0f3ce508f06b34 (context by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Gerelateerde inhoud
Tijdelijke werkloosheid - Maatwerkbedrijven (PC 327)
Tijdelijke werkloosheid – bouwsector - werkgebrek op grond van economische oorzaken voor arbeiders
Tijdelijke werkloosheid - werkgebrek op grond van economische oorzaken voor arbeiders
Tijdelijke werkloosheid - sluiting ingevolge jaarlijkse vakantie
Tijdelijke werkloosheid - overmacht
Tijdelijke werkloosheid als gevolg van een staking of lock-out (sociale actie)
Tijdelijke werkloosheid - slecht weer
Tijdelijke werkloosheid - technische stoornis
Tijdelijke werkloosheid - procedure
Tijdelijke werkloosheid - bouwsector – slecht weer
Wat zijn uw verplichtingen als tijdelijk werkloze?
Aan welke regeling bent u onderworpen als u tijdelijk werkloos wordt in de bouwsector?
Schorsing bedienden ingevolge werkgebrek voor ondernemingen in moeilijkheden
```

### rva-infoblad-t71-control-card p-42714a041a551cf6a4d2ad9b (context by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Niet-verzonden kaarten bekijken
Om niet-verzonden controlekaarten te bekijken, moet u teruggaan naar het beginscherm voor uw werkgever(s) of terugkeren naar dat scherm met de pijl terug.
Kies de werkgever voor wie u uw niet-verzonden kaart wilt bekijken en kies vervolgens de gewenste maand.
```

### rva-infoblad-t71-control-card p-fe342e0329a748a4c6f16781 (cited by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Wat moet u doen als u uw kaart eC3.2 niet kunt invullen?
Het is mogelijk dat door een probleem met uw smartphone, uw pc, de eC3.2-app of uw login u uw elektronische controlekaart niet op tijd kunt invullen.
U kunt dan tijdelijk het gebruik van de ec3.2 herroepen of de RVA informeren over het beletsel dat u hebt ondervonden.
```

### unemployment-royal-decree-1991 p-f09acb3e8a6d4055235f8985 (context by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Art. 153.<KB 2000-06-29/32, art. 7, 089; Inwerkingtreding : 01-08-2000> [2 De werkloze kan van de uitkeringen uitgesloten worden gedurende ten minste 4 weken en ten hoogste 13 weken indien hij onverschuldigde uitkeringen heeft of kan ontvangen doordat hij:]2
1° een onjuiste of onvolledige verklaring heeft afgelegd;
2° een verplichte verklaring, anders dan deze bedoeld in artikel 134, § 3, niet of te laat heeft afgelegd.
[2 De werkloze kan van de uitkeringen uitgesloten worden gedurende ten minste 4 weken en ten hoogste 13 weken indien bij de toepassing van artikel 139/1 blijkt dat hij gehandeld heeft met het oogmerk onverschuldigde uitkeringen te ontvangen.]2
[3 In afwijking van het eerste lid bedraagt de minimumduur evenwel 8 weken indien de toepassing van dit lid het gevolg is van een onjuiste of onvolledige verklaring of van het niet of het te laat afleggen van een verplichte verklaring, aangaande de gezinstoestand bedoeld in artikel 110.]3
Bij herhaling mag de duur van de uitsluiting niet minder bedragen dan het dubbele van de vorige sanctie, zonder 26 weken te overschrijden.
----------
(1) niet meer in nederlandse
(2)<KB 2016-09-11/03, art. 11, 255; Inwerkingtreding : 01-10-2016>
(3)<KB 2018-01-18/19, art. 5, 276; Inwerkingtreding : 19-02-2018>
```

### unemployment-royal-decree-1991 p-e37d2cc2907ebd3f76f44b9a (cited by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Art. 154.[2 De werkloze die onverschuldigde uitkeringen heeft of kan ontvangen, kan van de uitkeringen uitgesloten worden gedurende ten minste 4 weken en ten hoogste 26 weken, doordat hij :]2
1° zich niet gedragen heeft naar de bepalingen van artikel 71, eerste lid, 3° of 4° [1 of van 71ter, § 2]1;
2° zich niet gedragen heeft naar de bepalingen van artikel 71, eerste lid, 5°, voor zover hij op het ogenblik van de vordering een activiteit verricht bedoeld in artikel 45.
Bij herhaling mag de duur van de uitsluiting niet minder bedragen dan het dubbele van de vorige sanctie, zonder tweeënvijftig weken te overschrijden.
(De duur van de uitsluiting wordt bepaald op ten minste 27 weken en ten hoogste 52 weken wanneer de werkloze bovendien :
1° hetzij arbeidt voor een werkgever terwijl hij weet of moet weten, inzonderheid omdat hij van deze werkgever nooit sociale documenten heeft ontvangen, dat de werkgever zijn tewerkstelling niet of niet tijdig heeft meegedeeld aan de instelling die belast is met de inning van de socialezekerheidsbijdragen;
2° hetzij arbeidt voor een werkgever terwijl de schorsing van de uitvoering van zijn arbeidsovereenkomst is meegedeeld zoals voorzien door of krachtens de artikelen 49, 50 of 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en de verplichtingen van het eerste lid niet naleeft ten einde te kwader trouw uitkeringen te verkrijgen waarop hij geen recht heeft;
3° hetzij arbeidt voor een werkgever als deeltijdse werknemer en de verplichtingen van het eerste lid niet naleeft ten einde te kwader trouw uitkeringen te verkrijgen waarop hij geen recht heeft;
4° hetzij arbeidt voor zichzelf terwijl die arbeid een specifiek professioneel karakter heeft, ofwel door het voeren van reclame om cliënteel te winnen, ofwel door het aanbieden van bijzonder voordelige prijsvoorwaarden, ofwel door zijn omvang en zijn technische aard, ofwel door zijn frequentie, ofwel door het aanwenden van materialen of van werktuigen die doorgaans niet gebruikt worden voor een activiteit die als hobby wordt verricht.
Bij herhaling verliest hij het recht op uitkeringen. De uitsluiting houdt eerst op wanneer de werkloze opnieuw voldoet aan de toelaatbaarheidsvereisten gesteld door de [5 artikelen 30 en 33]5.) <KB 2006-08-22/41, art. 1, 155; Inwerkingtreding : 01-10-2006>
[1 De vorige leden zijn niet toepasselijk op [4 ...]4 [3 de werkloze]3 die de aangifte heeft verricht bedoeld in artikel 71ter, § 3, eerste en tweede lid.]1
----------
(1)<KB 2014-08-23/08, art. 4, 234; Inwerkingtreding : 20-09-2014>
(2)<KB 2014-12-30/06, art. 17, 235; Inwerkingtreding : 01-01-2015>
(3)<KB 2016-07-12/03, art. 4, 254; Inwerkingtreding : 01-08-2016>
(4)<KB 2024-07-09/07, art. 5, 326; Inwerkingtreding : 01-01-2025>
(5)<W 2025-07-18/06, art. 186, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-83bd8bbdc1fb0bc049cb314c (context by lk-2f718af8-aa3b-4e1c-ac90-876c22c4c143)

```text
Art. 155.<KB 2000-06-29/32, art. 9, 089; Inwerkingtreding : 01-08-2000> Kan van het genot van de uitkeringen uitgesloten worden gedurende (ten minste 27 weken en ten hoogste 52 weken), de werkloze die gebruik maakt van : <KB 2006-08-22/41, art. 2, 155; Inwerkingtreding : 01-10-2006>
1° onjuiste stukken teneinde te kwader trouw uitkeringen te verkrijgen waarop hij geen recht heeft;
2° een vals stempelmerk.
[1 Kan van het genot van de uitkeringen uitgesloten worden gedurende ten minste 27 weken en ten hoogste 52 weken, de werkloze die gebruik maakt van onjuiste stukken ten einde te kwader trouw een onverschuldigd voordeel te bekomen met betrekking tot de toepassing van de werkloosheidsreglementering.]1
Bij herhaling verliest hij het recht op uitkeringen. De uitsluiting houdt eerst op wanneer de werkloze opnieuw voldoet aan de toelaatbaarheidsvoorwaarden gesteld door de [2 artikelen 30 en 33]2.
[2 Voor de toepassing van het derde lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen die voorafgaan aan de gebeurtenis die tot de toepassing van het derde lid aanleiding gaf.]2
----------
(1)<KB 2014-12-30/06, art. 18, 235; Inwerkingtreding : 01-01-2015>
(2)<W 2025-07-18/06, art. 187, 329; Inwerkingtreding : 01-03-2026>
```

### rva-temporary-unemployment-wage-ceiling-t66 p-d0fca17e46a8bd6893b0ead5 (context by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Contenu de cette page
T66
Dernière mise à jour : 1.09.2026
```

### rva-temporary-unemployment-wage-ceiling-t66 p-a42cb8f40f594f94bb255e67 (cited by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Sur la base de quelle rémunération votre allocation est-elle calculée ?
Si vous êtes travailleur à temps plein, travailleur à temps partiel assimilé à un temps plein ou travailleur à temps partiel volontaire, il est tenu compte de la dernière rémunération perçue durant le cycle de travail en cours. La rémunération qui est prise en considération est toutefois plafonnée : il est tenu compte d’un montant de 3571,18 € au maximum par mois (montant indexé au 01.09.2026).
Si vous gagnez plus, votre allocation sera calculée sur la base de cette rémunération plafonnée.
Si, au moment de la reprise de travail, vous étiez âgé de 45 ans au moins, vous pouvez choisir l'allocation la plus avantageuse (calculée sur la base de la rémunération du cycle de travail en cours ou sur la base de la dernière rémunération à temps plein perçue).
Si vous êtes travailleur à temps partiel avec maintien des droits (avec ou sans allocation complémentaire), il est tenu compte de la dernière rémunération à temps plein que vous perceviez avant de commencer à travailler à temps partiel.
Aussi longtemps que vous restez occupé auprès du même employeur, le montant de votre allocation reste en principe maintenu.
Le montant de votre allocation est toutefois revu si vous :
changez d'employeur;
êtes à nouveau en chômage temporaire et que vous n'avez pas été mis en chômage temporaire plus de 36 mois;
êtes à nouveau chômeur temporaire après un changement de votre durée de travail contractuelle (p.ex. si vous travaillez moins d’heures ou si vous prenez une interruption de carrière ou un crédit-temps);
souhaitez percevoir une allocation plus élevée parce que vous avez obtenu une augmentation salariale chez votre employeur actuel.
Si vous vous trouvez dans les 2 premières situations, vous devez introduire une nouvelle demande d’allocations (pour plus d’informations, lisez la feuille info « Avez-vous droit aux allocations de chômage temporaire ? » n° T32).
Si vous vous trouvez dans les 2 dernières situations, la demande d’allocation est alors introduite d’office par votre organisme de paiement (le syndicat ou la Caisse auxiliaire de paiement des allocations de chômage) et vous ne devez pas vous-même introduire de demande d’allocations.
Dans la dernière situation, votre organisme de paiement vérifiera d’office si vous pouvez prétendre à une allocation plus élevée le premier jour de chômage temporaire qui survient entre le 1er octobre d’une année et le 30 septembre de l’année suivante.
Si vous êtes un apprenti visé à l’article 1bis de l’AR du 28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs (notamment, un apprenti avec un contrat d’alternance en Communauté française et un contrat de formation en alternance en Communauté flamande), le montant de votre allocation est forfaitaire.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-77a5d4c15cc277916d26ea88 (context by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
A combien s’élève votre allocation ?
A partir du 01.01.2024, vous percevez :
pour toutes les formes de chômage temporaire (excepté le chômage temporaire pour force majeure), 60 % de votre rémunération (éventuellement plafonnée);
en cas de chômage temporaire pour force majeure, 65 % de votre rémunération (éventuellement plafonnée).
Ces montants sont octroyés quelle que soit votre situation familiale.
Contrairement aux allocations qui sont payées en cas de chômage complet, les allocations en cas de chômage temporaire ne diminuent pas.
Si vous êtes travailleur à temps partiel avec maintien des droits et avec allocation de garantie de revenus, il est tenu compte de l’allocation de référence sur base de laquelle l’allocation de garantie de revenus est calculée.
```

### unemployment-royal-decree-1991 p-57916093eae115780a5115b5 (context by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Art. 117.
<Opgeheven bij W 2025-07-18/06, art. 173, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-812e7d89a3f267fa8b08755e (cited by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Art. 118.§ 1. [3 In geval van volledige werkloosheid blijft het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen, behouden als berekeningsbasis voor de werkloosheidsuitkering gedurende de gehele duur van de in artikel 114, §§ 1 en 2, voorziene periode waarvoor het recht op uitkeringen wordt verworven.
Deze berekeningsbasis wordt evenwel herzien wanneer de werknemer bij een nieuwe uitkeringsaanvraag in toepassing van artikel 138, eerste lid, 3°, opnieuw tot het recht op uitkeringen wordt toegelaten in toepassing van artikel 30 of 33.]3
Het voorgaande lid is evenwel niet van toepassing wanneer de werknemer een nieuwe uitkeringsaanvraag indient na een periode van onderbreking van de werkloosheid:
1° (opgeheven) <KB 2007-12-20/84, art. 1, 171; Inwerkingtreding : 01-02-2008>
2° (opgeheven) <KB 2007-12-20/84, art. 1, 171; Inwerkingtreding : 01-02-2008>
3° (opgeheven) <KB 2007-12-20/84, art. 1, 171; Inwerkingtreding : 01-02-2008>
(4° tijdens dewelke hij de hoedanigheid had van deeltijdse werknemer met behoud van rechten.) <KB 1993-05-25/30, art. 14, 021; Inwerkingtreding : 01-03-1993>
(5° indien het een werknemer betreft die het werk heeft hervat na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, en voor zover het loon dat voorheen als berekeningsbasis gold, hoger is dan het laatste loon.) <KB 2000-07-09/32, art. 3, 090; Inwerkingtreding : 01-07-2000>
6° [3 ...]3
§ 2. In afwijking van § 1 wordt de berekeningsbasis bovendien herzien:
1° (voor de werknemer bedoeld in artikel 28, § 3, bij elke wijziging van de conventionele loonschaal die op hem van toepassing is en telkens hij onder de toepassing van een andere loonschaal valt;) <KB 2009-01-11/36, art. 5, 178; Inwerkingtreding : 01-01-2009>
2° voor de werknemer waarvoor de bijdragen voor de sociale zekerheid, sector werkloosheid, ingehouden worden op een forfaitair dagloon, ter gelegenheid van elke uitkeringsaanvraag volgend op een werkhervatting gedurende ten minste vier weken.
§ 3. (In geval van tijdelijke werkloosheid blijft het gemiddeld dagloon dat bij de aanvang van de tijdelijke werkloosheid in aanmerking werd genomen behouden als berekeningsbasis voor latere periodes van tijdelijke werkloosheid.
[2 Het bedrag wordt evenwel herzien indien de tijdelijk werkloze overeenkomstig artikel 133, § 1, 4°, een uitkeringsaanvraag moet indienen.]2
Het voorgaande lid is evenwel niet van toepassing wanneer navermelde voorwaarden gelijktijdig vervuld zijn :
1° het betreft een werknemer die het werk heeft hervat na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting;
2° het loon dat voorheen als berekeningsbasis gold, is hoger dan het laatste loon;
3° het betreft geen uitkeringsaanvraag volgend op een vrijwillige vermindering van de wekelijkse arbeidsduur.) <KB 2006-09-24/46, art. 1, 157; Inwerkingtreding : 01-10-2006>
----------
(1)<KB 2016-09-11/03, art. 7, 255; Inwerkingtreding : 01-10-2016>
```

### unemployment-royal-decree-1991 p-cdc7f3fe174462c882a20fe2 (context by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
(2)<KB 2017-06-14/11, art. 1, 263; Inwerkingtreding : 01-01-2018>
(3)<W 2025-07-18/06, art. 174, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-109c529bb8b4abe95b4dc4da (context by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Art. 132. De werkloze kiest vrij zijn uitbetalingsinstelling.
De Minister bepaalt, na advies van het beheercomité, de voorwaarden en modaliteiten om van een uitbetalingsinstelling naar een andere over te gaan en de datum vanaf dewelke de overgang uitwerking heeft.
```

### unemployment-royal-decree-1991 p-4119770423d9dea987d8737e (cited by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
Art. 133.§ 1. Een dossier bevattende een uitkeringsaanvraag en alle stukken welke de directeur nodig heeft om over het recht op uitkeringen te beslissen en het bedrag ervan te bepalen, moet bij de uitbetalingsinstelling ingediend worden door:
1° De werkloze die voor het eerst uitkeringen wenst te bekomen;
2° de volledig werkloze na een onderbreking van het genot van de uitkeringen;
3° [5 de deeltijdse werknemer met behoud van rechten en de deeltijdse werknemer bedoeld in artikel 104, § 1bis :
a) wanneer een arbeidsovereenkomst voor deeltijdse arbeid gesloten wordt of later, wanneer hij uitkeringen wenst te verkrijgen;
b) bij het einde van de periode van ononderbroken opeenvolgende deeltijdse tewerkstellingen, zoals bedoeld in artikel 137, § 1, derde lid;]5
4° (de tijdelijk werkloze :
a) bij de eerste dag tijdelijke werkloosheid [6 ...]6, waarvoor hij uitkeringen wenst te bekomen en bij de eerste dag van tijdelijke werkloosheid gelegen na een onderbreking van het genot van de uitkeringen als tijdelijk werkloze gedurende ten minste 36 kalendermaanden;
b) bij de eerste dag tijdelijke werkloosheid waarvoor hij uitkeringen wenst te bekomen na iedere wijziging van de factor Q of van de factor S, bedoeld in artikel 99; [11 de aanvraag die uitsluitend valt onder toepassing van deze littera, en in voorkomend geval onder de toepassing van littera d), wordt ambtshalve door de uitbetalingsinstelling ingediend;]11
c) bij de eerste dag tijdelijke werkloosheid, waarvoor hij uitkeringen wenst te bekomen na de indiensttreding bij een nieuwe werkgever;
d) bij de eerste dag tijdelijke werkloosheid gelegen in elke periode van 1 oktober tot 30 september van het daarop volgende jaar, indien de werknemer een hogere uitkering wenst te bekomen; de aanvraag die uitsluitend valt onder de toepassing van deze littera [11 , en in voorkomend geval onder de toepassing van littera b),]11 wordt ambtshalve door de uitbetalingsinstelling ingediend;) <KB 2006-09-24/46, art. 2, 157; Inwerkingtreding : 01-10-2006>
[6 e) [9 ...]9]6
5° [8 ...]8
6° de werkloze die verhuist, wanneer de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <KB 2003-02-06/37, art. 5, 122; Inwerkingtreding : 01-04-2003>
7° de werkloze die het voorwerp uitmaakte van een beslissing inzake ontzegging, uitsluiting of schorsing van het recht op uitkeringen en die opnieuw uitkeringen wenst te bekomen;
8° (de werknemer bedoeld in artikel 28, § 3, 1° en 3°, de erkende zeevisser bedoeld in artikel 28, § 3, 4 ° en de havenarbeider, ter gelegenheid van elke uitbetaling van uitkeringen.) <KB 1995-03-14/32, art. 3, 044; Inwerkingtreding : 01-04-1995>
9° [2 de jonge werknemer die de jeugdvakantie-uitkering bedoeld in artikel 78bis, § 1, aanvraagt. Het dossier moet op het werkloosheidsbureau aankomen uiterlijk op het einde van de tweede maand volgend op het vakantiejaar;]2
(9°bis [2 de werknemer die de seniorvakantie-uitkering bedoeld in artikel 78bis, § 2, aanvraagt. Het dossier moet op het werkloosheidsbureau aankomen uiterlijk op het einde van de tweede maand volgend op het vakantiejaar;]2
10° [4 de werknemer die tewerkgesteld wordt in een tewerkstelling met activeringsuitkeringen bedoeld in artikel 152quater, bij de aanvang van de tewerkstelling;]4
11° [4 ...]4;
```

### unemployment-royal-decree-1991 p-52a91765ccd37ac7ec2641ff (context by lk-985397d7-adcd-46e0-9be8-75e76514e407)

```text
12° [4 ...]4;
13° (de werknemer die de kinderopvangtoeslag bedoeld in artikel 131septies /1 aanvraagt; dit dossier bevat een kopie van de arbeidsovereenkomst of een bewijs van aansluiting bij een sociaal verzekeringsfonds voor zelfstandigen.) <KB 2009-01-15/37, art. 5, 179; Inwerkingtreding : 01-02-2009; zie ook art. 7>
[1 14° [12 ...]12]1
[2 15° [12 ...]12]2
[10 16° de werknemer bedoeld in artikel 27, 21°, die voor het eerst de toepassing van hoofdstuk XII vraagt en telkens hij de vernieuwing ervan aanvraagt of die de toepassing vraagt van hoofdstuk XII op grond van artikel 184, § 1 of § 2;
17° de werkloze die voor het eerst vraagt om de uitkering bedoeld in artikel 114bis te ontvangen.]10
§ 2. Het dossier bedoeld in § 1 moet inzonderheid een aangifte van de persoonlijke en familiale toestand bevatten indien:
1° de werkloze voor het eerst uitkeringen wenst te bekomen [7 en de werkloze voor het eerst uitkeringen als volledig werkloze wenst te bekomen]7;
2° het genot van de uitkeringen onderbroken werd gedurende meer dan één jaar;
3° de werkloze zijn overgang vraagt van een uitbetalingsinstelling naar een andere;
4° de werkloze verhuist, wanneer de gemeente van de nieuwe (hoofdverblijfplaats) onder een ander werkloosheidsbureau ressorteert; <KB 2003-02-06/37, art. 5, 122; Inwerkingtreding : 01-04-2003>
5° er zich een wijzigende gebeurtenis heeft voorgedaan in de persoonlijke of familiale toestand van de werkloze die van invloed is op het recht op uitkeringen of op het bedrag ervan;
[7 6° de werkloze opnieuw uitkeringen als volledig werkloze aanvraagt na een onderbreking van het genot van de uitkeringen waarbij hij voor minstens één kalendermaand geen aanspraak op uitkeringen als volledig werkloze heeft gemaakt, indien de uitbetalingsinstelling in de periode van onderbreking, tijdens een maand waarin geen aanspraak op uitkeringen als volledig werkloze werd gemaakt, een wijzigingsbericht zoals bedoeld in artikel 24, § 2, 5°, van het Rijksregister of de Kruispuntbankregisters heeft ontvangen. Deze bepaling is niet van toepassing indien de uitbetalingsinstelling naar aanleiding van de ontvangst van het wijzigingsbericht bedoeld in artikel 24, § 2, 5°, in toepassing van artikel 134ter een indiening bij het werkloosheidsbureau heeft verricht;]7
[10 7° de werkloze die voor het eerst vraagt om de uitkering bedoeld in artikel 114bis te ontvangen.]10
----------
(1)<KB 2010-04-19/04, art. 3, 190; Inwerkingtreding : 01-05-2010>
(2)<KB 2012-09-06/02, art. 5, 207; Inwerkingtreding : 01-11-2012>
(3)<KB 2013-06-07/03, art. 11, 216; Inwerkingtreding : 01-07-2013>
(4)<KB 2015-07-17/06, art. 8, 242; Inwerkingtreding : 01-08-2015>
(5)<KB 2014-08-31/13, art. 1, 244; Inwerkingtreding : 01-01-2016>
```

### social-penal-code-2010 p-7e59cdb8e9dc781b0ef1c2bf (context by lk-201ed82d-2455-4c3a-9763-5589611885b2)

```text
Art. 18. Finaliteitsbeginsel
De sociaal inspecteurs oefenen de in dit hoofdstuk bedoelde bevoegdheden uit met het oog op het toezicht op
de naleving van de bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de
andere wetten waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede met het oog op het
toezicht op de naleving van de bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-8e32747f3e3f6c9302f61dd5 (cited by lk-201ed82d-2455-4c3a-9763-5589611885b2)

```text
Art. 19. Proportionaliteitsbeginsel
Bij de uitoefening van de in dit hoofdstuk bedoelde bevoegdheden dienen de sociaal inspecteurs er voor te
zorgen dat de middelen die zij aanwenden passend en noodzakelijk zijn voor het toezicht op de naleving van de
bepalingen van dit Wetboek, van de wetten bedoeld in Boek 2 van dit Wetboek en van de andere wetten
waarvoor zij belast zijn met het toezicht op de naleving ervan, alsmede voor het toezicht op de naleving van de
bepalingen van de uitvoeringsbesluiten van dit Wetboek en van voormelde wetten.
```

### social-penal-code-2010 p-9e4b5916c26f7e22be69899c (context by lk-201ed82d-2455-4c3a-9763-5589611885b2)

```text
Art. 20.Legitimatiebewijs
De sociaal inspecteurs oefenen hun opdrachten uit voorzien van het legitimatiebewijs van hun ambt.
De sociaal inspecteurs moeten hun legitimatiebewijs steeds voorleggen.
De Koning bepaalt het model van dit legitimatiebewijs.
[1 Wanneer de sociaal inspecteurs optreden met het oog op het opsporen en vaststellen van inbreuken op de
antidiscriminatiewetgeving en zijn uitvoeringsbesluiten, zoals bedoeld in artikel 42/1 van dit Wetboek, dient het
legitimatiebewijs niet voorgelegd te worden, noch dienen ze hun hoedanigheid mede te delen.]1
----------
(1)<W 2018-01-15/02, art. 33, 026; Inwerkingtreding : 01-04-2018>
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-201ed82d-2455-4c3a-9763-5589611885b2)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-201ed82d-2455-4c3a-9763-5589611885b2)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### social-penal-code-2010 p-a77c8e3271f616da56914c55 (context by lk-2fc8b258-c123-478e-8e65-a65da50c824e)

```text
Art. 39.Vaststellingen door beeldmateriaal
```

### social-penal-code-2010 p-87bd590fedb882b5dcb8ad75 (cited by lk-2fc8b258-c123-478e-8e65-a65da50c824e)

```text
§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1
ongeacht het technisch hulpmiddel of de drager ervan]1.
Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal
rechtmatig hebben gemaakt of verkregen.
```

### social-penal-code-2010 p-14e19e4fa305f7ce6439158d (context by lk-2fc8b258-c123-478e-8e65-a65da50c824e)

```text
§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken
van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe
beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur
aan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in
```

### social-penal-code-2010 p-15673ff26b9dec068acb87b7 (context by lk-2fc8b258-c123-478e-8e65-a65da50c824e)

```text
artikel 24, § 2.
Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de
vaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering
van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen.
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (cited by lk-2fc8b258-c123-478e-8e65-a65da50c824e)

```text
§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan
Pagina 24 van 130 Copyright Belgisch S taatsblad 10-09-2026
door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan
de hierna vermelde voorwaarden :
1° de vaststellingen moeten het voorwerp uitmaken van een proces-verbaal tot vaststelling van een inbreuk
door middel van beeldmateriaal, dat naast de in artikel 64 vermelde gegevens ook nog de volgende gegevens
moet bevatten :
- de identiteit van de ambtenaar die het beeldmateriaal heeft gemaakt;
- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is
gemaakt;
- de volledige identificatie van het technisch hulpmiddel waarmee het beeldmateriaal is gemaakt;
- een beschrijving van wat op dat beeldmateriaal is te zien, alsmede het verband met de vastgestelde inbreuk;
- wanneer het gaat om een detailopname, een aanduiding op het beeldmateriaal waaruit de schaal blijkt;
[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;
[1 - wanneer er meerdere beelden of meerdere dragers zijn, een nummering van dit beelden of deze dragers,
die eveneens moet voorkomen in de ermee overeenstemmende beschrijving, in het proces-verbaal, van wat op
de beelden is te zien]1;
2° [1 ...]1
----------
(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (context by lk-2fc8b258-c123-478e-8e65-a65da50c824e)

```text
Art. 40. De bevoegdheid maatregelen te bevelen
De sociaal inspecteurs mogen :
1° bevelen dat de documenten die moeten worden aangeplakt ingevolge de wetgevingen waarop zij toezicht
uitoefenen, daadwerkelijk aangeplakt worden en blijven, binnen een termijn die zij bepalen of zonder uitstel;
2° indien ze zulks nodig achten in het belang van de rechthebbenden van de sociale zekerheid of van hen die er
aanspraak op maken, opdracht geven aan de instellingen van sociale zekerheid om aan voormelde personen,
binnen de termijn die ze vaststellen, de sociale gegevens van persoonlijke aard mee te delen die op hen
betrekking hebben of om, eveneens binnen de termijn die ze vaststellen, de onjuiste, onvolledige, onnauwkeurige
of overbodige sociale gegevens die ze bewaren, te verbeteren, uit te wissen of niet te gebruiken.
```

### social-penal-code-2010 p-7e5e295e69f8604d06978951 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
§ 2. Met een sanctie van niveau 2 wordt bestraft, de werkgever die ressorteert onder het paritair comité voor
de uitzendarbeid en die een gelegenheidswerknemer tewerkstelt bij een gebruiker die ressorteert onder het
paritair comité voor het hotelbedrijf, zijn aangestelde of zijn lasthebber, die, in strijd met het koninklijk besluit van
5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38
van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van
de wettelijke pensioenstelsels, het ondernemingsnummer en het paritair comité van de gebruiker niet vermeld
heeft.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Wanneer de inbreuk [2 opzettelijk]2 is gepleegd, kan de rechter bovendien de straffen bepaald [3 in de artikelen
106, 107 en 107/1/1]3 uitspreken.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 30, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2026-03-16/16, art. 43, 073; Inwerkingtreding : 11-04-2026>
(3)<W 2026-05-30/01, art. 134, 075; Inwerkingtreding : 01-07-2026>
```

### social-penal-code-2010 p-e1fdb8648d43005aefa4b8c1 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 182. Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen
```

### social-penal-code-2010 p-ac363ed9af0e03996bd29793 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft :
1° de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met hoofdstuk VIII van titel IV van de
programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan, geen melding bij de Rijksdienst voor
sociale zekerheid heeft gedaan voorafgaand aan de tewerkstelling van een werknemer gedetacheerd op het
Belgisch grondgebied volgens de nadere regels bepaald door de Koning;
2° [2 de werkgever, gevestigd in een lidstaat van de Europese Unie of gevestigd in het Verenigd Koninkrijk, die,
in strijd met artikel 7/1/2, § 1, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en
tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan,
voorafgaand aan de tewerkstelling van een bestuurder op het Belgisch grondgebied in het kader van activiteiten
Pagina 101 van 130 Copyright Belgisch S taatsblad 10-09-2026
in de sector van het wegvervoer, geen detacheringsverklaring heeft ingediend bij de door de Koning aangewezen
ambtenaren, door middel van het meertalig standaardformulier van de openbare interface die is verbonden met
het bij Verordening (EU) nr. 1024/2012 ingestelde informatiesysteem voor de interne markt]2;
3° [2 de werkgever, die gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd
Koninkrijk is, en die, in strijd met artikel 7/1/2, § 2, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en
tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan,
voorafgaand aan de tewerkstelling van een bestuurder op het Belgisch grondgebied in het kader van activiteiten
in de sector van het wegvervoer, geen detacheringsverklaring heeft ingediend bij de door de Koning aangewezen
ambtenaren]2;
[3 4° de werkgever, zijn aangestelde of zijn lasthebber die, vóór het einde van de aangegeven duur, geen
```

### social-penal-code-2010 p-524633bdeaddcac3d434997f (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
nieuwe melding bij de Rijksdienst voor sociale zekerheid gedaan heeft wanneer de detachering langer duurt dan
de oorspronkelijk aangegeven duur.]3
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers [2 of bestuurders]2 [1 ...]1 .
[4 Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106
en 107 uitspreken.]4
```

### social-penal-code-2010 p-9ef0043927d3f7c727093a05 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft, de gedetacheerde zelfstandige die, in strijd met hoofdstuk VIII
van titel IV van de voormelde wet van 27 december 2006 en de uitvoeringsbesluiten ervan, geen melding bij het
Rijksinstituut voor de sociale verzekeringen der zelfstandigen heeft gedaan voorafgaand aan de uitoefening van
een beroepsactiviteit als gedetacheerd zelfstandige op het Belgisch grondgebied volgens de door de Koning
bepaalde nadere regels.
----------
(1)<W 2013-11-11/03, art. 11, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2022-06-19/01, art. 29, 054; Inwerkingtreding : 11-07-2022>
(3)<W 2024-05-15/19, art. 95, 068; Inwerkingtreding : 01-07-2024>
(4)<W 2026-03-16/16, art. 44, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-af1e4ee61fa5e68faa6b8c3c (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 183.Verplichtingen van de eindgebruikers of opdrachtgevers
Met een sanctie van niveau 3 wordt bestraft :
1° iedere persoon, bij wie of voor wie door gedetacheerde werknemers [1 ...]1, rechtstreeks of via
onderaanneming, werkzaamheden verricht worden, in strijd met hoofdstuk VIII van titel IV van de
programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan, die voorafgaand aan het begin van
de tewerkstelling van deze personen, via elektronische weg en volgens de nadere regels bepaald door de Koning,
geen melding heeft gedaan van de identiteitsgegevens van de personen die niet in de mogelijkheid zijn een
ontvangstbewijs voor te leggen, aan de Rijksdienst voor sociale zekerheid;
2° iedere persoon, bij wie of voor wie door gedetacheerde zelfstandigen [1 ...]1 , rechtstreeks of via
onderaanneming, werkzaamheden verricht worden, in strijd met hoofdstuk VIII van titel IV van de voormelde wet
van 27 december 2006 en de uitvoeringsbesluiten ervan, die voorafgaand aan het begin van de tewerkstelling
van deze personen, via elektronische weg en volgens de nadere regels bepaald door de Koning, geen melding
heeft gedaan van de identiteitsgegevens van de personen die niet in de mogelijkheid zijn een ontvangstbewijs
voor te leggen, aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
Voor de in het eerste lid bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers [1 of zelfstandigen]1 .
----------
(1)<W 2013-11-11/03, art. 12, 011; Inwerkingtreding : 01-07-2013>
Afdeling 1/1.[1 - Niet-aangegeven arbeid in hoofde van de werknemer]1
----------
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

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

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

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

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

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

### programme-act-2006-12-27 p-2609d9a6aa28741b18f1bf4b (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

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

### programme-act-2006-12-27 p-65b7ad063f5d0db8646f82b7 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 156. [1 De inbreuken op de bepalingen van dit hoofdstuk en op de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 103, 011; Inwerkingtreding : 01-07-2011>
```

### programme-act-2006-12-27 p-8b6a4a42c1f6f347364582ca (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 157. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 55�, 011; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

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

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-criminal-law-amendment-act-2026-03-16 p-234ba989cb0cc89c608d26d7 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 22. In artikel 101/1 van hetzelfde Wetboek, ingevoegd bij de wet van 15 mei 2024, worden de woorden "geldboete van minimum vijfhonderd euro" vervangen door de woorden "geldboete van minimum 4000 euro" en de woorden "met als maximum tweeduizend euro" vervangen door de woorden "met als maximum 16.000 euro".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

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

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0dae10462ccb2b0a3afa26ed (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 43. In artikel 181/1, § 1, derde lid en § 2, derde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-00f773a032c2b6193c2246fb (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 44. Artikel 182, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 15 mei 2024, wordt aangevuld met een lid, luidende:
"Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-2d97319f38c895d12f3f6b4c (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 45. In artikel 183/1 van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016 en gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° het wordt aangevuld met een lid, luidende:
"De inbreuk bedoeld in het eerste lid wordt niet bestraft wanneer ze door een slachtoffer van mensenhandel gepleegd is als direct gevolg van zijn uitbuiting.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0bb23cd1cacfc6600a04d000 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-da6e4b6519e4f893e2a7c741 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 16 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Justitie,
A. VERLINDEN
De Minister van Socialefraudebestrijding,
R. BEENDERS
De minister van Zelfstandigen,
E. SIMONET
Met 's Lands zegel gezegeld :
De Minister van Justitie,
A. VERLINDEN
_______
Nota
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-058b79be5daa37c466aee68e (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
(1) Kamer van volksvertegenwoordigers
(www.dekamer.be)
Stukken : 56-1373
Integraal Verslag : 10 maart 2026
```

### social-criminal-law-amendment-act-2026-03-16 p-621b43109fb78ab91e91603b (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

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
Dossiernummer : 2026031616
Naar boven
Naar boven
```

### social-criminal-law-amendment-act-2026-03-16 p-8e1f8f4f0c2455479839cf89 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Titel
2026002190
16 MAART 2026. - Wet tot wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, van het Sociaal Strafwetboek en van verscheidene bepalingen van het sociaal strafrecht
Bron: Justitie
Publicatie: 1 april 2026
Nummer: 2026002190
bladzijde: 19627
Dossiernummer: 2026-03-16/16
Inwerkingtreding : 1 september 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2005009650 2010009590 2022043127 2024202750 1996012650 2010A09589
```

### social-criminal-law-amendment-act-2026-03-16 p-7cf06b95c45c28833e9e9114 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### limosa-trainees-act-2013-11-11 p-83ad9f25bc8520b71280633d (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 10. In artikel 116, paragraaf 6, van hetzelfde Wetboek worden de woorden ",zelfstandigen of zelfstandige stagiairs" vervangen door de woorden "of zelfstandigen".
```

### limosa-trainees-act-2013-11-11 p-cc4f4db8d34368ff74f1a662 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 11. In artikel 182, § 1, van hetzelfde Wetboek worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de 2° en 3° opgeheven;
2° in het tweede lid worden de woorden ", stagiairs of zelfstandige stagiairs" opgeheven.
```

### limosa-trainees-act-2013-11-11 p-0c2949054e5580e3964ee3b8 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Art. 12. In artikel 183 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, worden de woorden "en gedetacheerde stagiairs" opgeheven;
2° in het eerste lid, 2°, worden de woorden "en gedetacheerde zelfstandige stagiairs" opgeheven;
3° in het tweede lid, worden de woorden ", stagiairs, zelfstandigen of zelfstandige stagiairs" vervangen door de woorden "of zelfstandigen".
HOOFDSTUK 4. - Slotbepaling
```

### limosa-trainees-act-2013-11-11 p-bbd8cffdf2a533225d752d53 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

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

### limosa-trainees-act-2013-11-11 p-feadb1c9ce4a0198e7e06eca (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa)

```text
Parlementaire werkzaamheden
Kamer van voklsvertegenwoordigers. - Stuk : 53K2952. - Senaat. - Stuk : (5-2291). (Erratum,B.St. 19-05-2014,p. 39884)
```

### social-penal-code-2010 p-adddcd9d69ae5f908379cd55 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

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

### subcontracting-act-2024-05-15 p-7f6ed655a6ff0835a3969c7e (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 47. Artikel 105 van hetzelfde Wetboek wordt vervangen als volgt:
"De administratieve geldboete kan alleen aan de overtreder worden opgelegd, zelfs indien de inbreuk is begaan door een aangestelde of een lasthebber, behalve als de overtreder kan aantonen dat hij geen fout heeft begaan, omdat hij naar zijn vermogen alle maatregelen heeft genomen om te verhinderen dat het materieel element van de inbreuk zich voordoet.
De administratieve beslissing tot schuldigverklaring kan slechts worden genomen ten aanzien van de overtreder, zelfs indien de inbreuk is begaan door een aangestelde of een lasthebber, behalve als de overtreder kan aantonen dat hij geen fout heeft begaan, omdat hij naar zijn vermogen alle maatregelen heeft genomen om te verhinderen dat het materiële element van de inbreuk zich voordoet.".
```

### subcontracting-act-2024-05-15 p-34adafa647783ac63b78aaa4 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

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

### subcontracting-act-2024-05-15 p-1ae8874e7bd71226e0701f79 (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek.
HOOFDSTUK 10. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### subcontracting-act-2024-05-15 p-cb1643e119db2f18ea0fb3c0 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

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

### social-criminal-law-amendment-act-2026-03-16 p-3bfbe3fe8b109295ddffa6c5 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 23. In boek 1, titel 6, hoofdstuk 1, van hetzelfde Wetboek, wordt een artikel 101/2 ingevoegd, luidende:
"Art. 101/2. De vervangende straffen bij niet-uitvoering van de probatiestraffen en werkstraffen
Wanneer de rechter een probatiestraf of een werkstraf van niveau 2 of 3 uitspreekt, legt hij een geldboete van minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten hoogste zes maanden op.
Wanneer hij een probatiestraf of een werkstraf van niveau 4 uitspreekt, legt de rechter een geldboete van minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten hoogste één jaar op.
Deze vervangende straffen kunnen worden toegepast in geval van de niet-uitvoering van de probatiestraf of van de werkstraf.".
```

### criminal-code-book-2-introduction-act-2024-02-29 p-14a936265b358b337e8dfd43 (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 118.
<Opgeheven bij W 2026-03-16/08, art. 126, 006; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Inwerkingtredingsbepaling
```

### criminal-code-book-2-introduction-act-2024-02-29 p-ce2ef0664a868b7435acb04e (cited by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1.
----------
(1)<W 2026-03-30/01, art. 253, 004; Inwerkingtreding : 03-04-2026>
```

### criminal-code-book-2-introduction-act-2024-02-29 p-9bc665e10ac9ddfedf6f95ac (context by lk-360e8c70-bb26-4032-b9ab-c765572483aa, lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3518 (2023-2024) Integraal verslag: 22 februari 2024
```

### social-penal-code-2010 p-b7ea3f7df8b65fd48581e85b (context by lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
§ 6. Met een sanctie van niveau 4 worden bestraft de hoofdaannemer en intermediaire aannemer, in het kader
Pagina 95 van 130 Copyright Belgisch S taatsblad 10-09-2026
van een keten van onderaannemers, wanneer hun onrechtstreekse onderaannemer een in paragraaf 2 bedoelde
inbreuk pleegt, indien zij, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun
onrechtstreekse onderaannemer een of meerdere illegaal verblijvende onderdanen van derde landen tewerkstelt.
Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde kennisgeving zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-b26ee2f13237428cbb3bc235 (cited by lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
§ 7. Met een sanctie van niveau 4 wordt bestraft:
1° de opdrachtgever, buiten het kader van een onderaanneming, wanneer zijn aannemer één van de in
paragraaf 2 bedoelde inbreuken pleegt, indien de opdrachtgever voorafgaand aan de door hem gepleegde
inbreuk, op de hoogte is van het feit dat zijn aannemer een of meerdere illegaal verblijvende onderdanen van
derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde kennisgeving zijn.
2° de opdrachtgever, binnen het kader van een onderaanneming, wanneer de na zijn aannemer rechtstreeks
of onrechtstreeks komende onderaannemer een in paragraaf 2 bedoelde inbreuk pleegt, indien de
opdrachtgever voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn
aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meerdere illegaal verblijvende
onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2 bedoelde
kennisgeving zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-7259d61187c678bb189301f8 (cited by lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
§ 8. In afwijking van [2 artikel 53, § 2, eerste lid, 1° en 2°, van het Strafwetboek kan de verbeurdverklaring]2,
die wordt opgelegd door de rechter, eveneens worden toegepast op de roerende goederen en op de
onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een
inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van deze inbreuk, zelfs
wanneer deze goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij W 2018-05-09/10, art. 4, 034; Inwerkingtreding : 24-12-2018>
(2)<W 2026-03-16/16, art. 40, 073; Inwerkingtreding : 11-04-2026>
Afdeling 2. - Uitzendarbeid
```

### social-penal-code-2010 p-e28083e4864339b59fe43dac (context by lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 9 mei 2018 betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke
verblijfssituatie bevinden, arbeid doen of laten verrichten door een buitenlandse onderdaan die niet is toegelaten
of gemachtigd tot een verblijf van meer dan drie maanden of tot vestiging in België.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-82ed5ec555cd77f3c576b183 (cited by lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
§ 2. Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 9 mei 2018 betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke
verblijfssituatie bevinden, op het ogenblik van de tewerkstelling van een onderdaan van een derde land:
1° niet vooraf nagegaan heeft of deze over een geldige verblijfsvergunning of een andere geldige machtiging
tot verblijf beschikt;
2° niet ten minste voor de duur van de tewerkstelling een afschrift of de gegevens van zijn verblijfsvergunning
of van zijn andere machtiging tot verblijf beschikbaar gehouden heeft voor de bevoegde inspectiediensten;
3° geen aangifte heeft gedaan van de aanvang en de beëindiging van zijn tewerkstelling overeenkomstig de
wettelijke en reglementaire bepalingen.
In het geval dat de verblijfsvergunning of de andere machtiging tot verblijf die door de buitenlandse onderdaan
wordt voorgelegd een vervalsing is, is de in het eerste lid bedoelde sanctie van toepassing wanneer het bewezen
is dat de werkgever wist dat dit document een vervalsing was.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-b15169ea56955cad0bea9079 (context by lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
§ 3. Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 9 mei 2018 betreffende de tewerkstelling van buitenlandse onderdanen die zich in een specifieke
verblijfssituatie bevinden:
1° een buitenlandse onderdaan arbeid heeft doen of laten verrichten van wie de verblijfsvergunning of de
machtiging tot verblijf expliciet vermeldt dat de houder van die vergunning of die machtiging niet de machtiging
heeft om te werken;
2° een buitenlandse onderdaan arbeid heeft doen of laten verrichten van wie de verblijfsvergunning of de
machtiging tot verblijf expliciet vermeldt dat de houder van die vergunning of die machtiging enkel de machtiging
heeft om te werken onder bepaalde voorwaarden of binnen bepaalde grenzen, als deze voorwaarden of grenzen
niet worden nageleefd;
3° een buitenlandse onderdaan arbeid heeft doen of laten verrichten van wie de verblijfsvergunning of de
machtiging tot verblijf die hem machtigt om te werken werd ingetrokken.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-7dcf95969f68b56caaf0f8d0 (context by lk-44dd32de-289f-4fc3-8d23-1192991b1eb6, lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
Art. 176.Uitzendarbeid
```

### social-penal-code-2010 p-4353836d43fedffa3eba085d (context by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 63, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 34, 060; Inwerkingtreding : 22-06-2023>
Afdeling 3. [1 - Het recht op rectificatie.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 64, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-f09fd321a6eb0d18622cb78b (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
Art. 100/16.[2 Het recht op rectificatie]2
[1 § 1. In afwijking van artikel 16 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op rectificatie worden uitgesteld, beperkt of uitgesloten voor wat betreft
verwerkingen van persoonsgegevens waarvan hetzij de sociale inspectiediensten bedoeld in het Sociaal
Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en
88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010
houdende bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de administratieve geldboeten of de
Pagina 56 van 130 Copyright Belgisch S taatsblad 10-09-2026
Directie van het epv en het eDossier van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal
Overleg]2, hetzij de Dienst administratieve geldboeten of de Directie eerlijke concurrentie van het Rijksinstituut
voor sociale verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de controle van de sociale
verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor administratieve controle of de Dienst voor
geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte- en invaliditeitsverzekeringen, hetzij de
Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-ca5c3a6c23dd9864bf223f67 (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
bevoegde diensten, tot doel hebben.
Onverminderd de bewaring noodzakelijk voor de verwerking met het oog op archivering in het algemeen
belang, wetenschappelijk of historisch onderzoek of statistische doeleinden bedoeld in artikel 89 van verordening
(EU) 2016/679 van 27 april 2016 van het Europees Parlement en de Raad betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van
die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming), worden de
persoonsgegevens die voortkomen uit de in het eerste lid bedoelde afwijking niet langer bewaard dan
noodzakelijk voor de doeleinden waarvoor zij worden verwerkt, met een maximale bewaartermijn die [2 vijf jaar]2
na de definitieve beëindiging van de rechterlijke, administratieve en buitengerechtelijke procedures en beroepen
die voortvloeien uit de beperking van de rechten van de betrokkene bedoeld in het eerste lid niet mag
overschrijden. [2 Deze gegevens kunnen bewaard blijven na anonimisering of minstens pseudonimisering indien
anonimisering niet voldoet voor de beoogde finaliteit van statistische doelstellingen en wetenschappelijk of
historisch onderzoek. De gepseudonimiseerde gegevens kunnen slechts bewaard blijven zolang doeleinden van
wetenschappelijk of historisch onderzoek of statistiek daartoe nopen.]2
```

### social-penal-code-2010 p-cdd63c81e2a442560113aab4 (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
§ 2. Deze afwijking geldt gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle
of een onderzoek of de daarmee verband houdende voorbereidende werkzaamheden uitgevoerd door de
voormelde inspectiediensten in het kader van de uitvoering van hun wettelijke opdrachten alsook gedurende de
periode waarin [2 de Directie van de administratieve geldboeten of de Directie van het epv en het eDossier van de
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2, de Dienst administratieve geldboeten of
de Directie eerlijke concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, de
inspectiedienst voor de controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor
administratieve controle of de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte-
en invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de stukken afkomstig van de
sociale inspectiediensten behandelt om de vervolgingen hieromtrent in te stellen.
Deze afwijking geldt voor zover de toepassing van dit recht nadelig zou zijn voor de controle, het onderzoek,
de voorbereidende werkzaamheden of het geheim van het strafonderzoek of de veiligheid van personen dreigt te
schenden.
De duur van de voorbereidende werkzaamheden, bedoeld in paragraaf 2, tweede lid, gedurende dewelke artikel
16 van de algemene verordening gegevensbescherming niet van toepassing is, mag niet meer bedragen dan één
jaar vanaf de ontvangst van het verzoek dat is ingediend met toepassing van dit artikel 16.
De beperking bedoeld in § 1, eerste lid, heeft geen betrekking op de gegevens die losstaan van het doel van het
onderzoek dat of van de controle die de weigering of beperking van rectificatie rechtvaardigt.
```

### social-penal-code-2010 p-11a2dc6dbc9b1fd65e6ddeee (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
§ 3. Bij ontvangst van een verzoek tot rectificatie bevestigt de functionaris voor de gegevensbescherming van
de verwerkingsverantwoordelijke de ontvangst hiervan.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke informeert de betrokkene
schriftelijk, onverwijld, en in ieder geval binnen één maand na de ontvangst van het verzoek, over iedere
weigering of beperking van zijn recht op rectificatie alsook van de redenen voor deze weigering of beperking. Die
informatie over de weigering of beperking kan achterwege worden gelaten wanneer de verstrekking daarvan één
van de doelstellingen genoemd in § 1, tweede lid, zou ondermijnen. Afhankelijk van de complexiteit van de
verzoeken en van het aantal verzoeken kan die termijn indien nodig met nog eens twee maanden worden
verlengd. De verwerkingsverantwoordelijke stelt de betrokkene binnen één maand na ontvangst van het verzoek
in kennis van deze verlenging en van de redenen voor het uitstel.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke licht de betrokkene in over
de mogelijkheid om klacht in te dienen bij de Gegevensbeschermingsautoriteit en om een beroep in rechte in te
stellen.
De functionaris voor gegevensbescherming van de verwerkingsverantwoordelijke vermeldt de feitelijke of
juridische redenen waarop zijn beslissing steunt. Deze inlichtingen worden ter beschikking gesteld van de
Gegevensbeschermingsautoriteit.
Wanneer één van de voormelde inspectiediensten gebruik heeft gemaakt van de uitzondering bepaald bij § 1,
eerste lid, en met uitzondering van de situaties bedoeld in het zesde en zevende lid van paragraaf 3, wordt de
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
```

### social-penal-code-2010 p-625f20fd330ce7c43e7d963f (cited by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Pagina 57 van 130 Copyright Belgisch S taatsblad 10-09-2026
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten van de
betrokkene pas hersteld nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het
onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 65, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 35, 060; Inwerkingtreding : 22-06-2023>
Afdeling 4. [1 - Het recht op beperking van de verwerking.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 66, 030; Inwerkingtreding : 10-09-2018>
```

### social-penal-code-2010 p-713da5a7a92f16fee0278c0a (context by lk-47e5f1d1-961f-4368-ba82-e7910eb1ec7f)

```text
Art. 100/17.[2 Uitstel, beperking of uitsluiting van het recht op beperking van de verwerking]2
[1 § 1. In afwijking van artikel 18 van verordening (EU) 2016/679 van 27 april 2016 van het Europees Parlement
en de Raad betreffende de bescherming van natuurlijke personen in verband met de verwerking van
persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG
(algemene verordening gegevensbescherming), om de doelstellingen van algemeen belang van de sociale
zekerheid te waarborgen, kan het recht op beperking van de verwerking worden uitgesteld, beperkt of
uitgesloten, voor wat betreft verwerkingen van persoonsgegevens waarvan hetzij de sociale inspectiediensten
bedoeld in het Sociaal Strafwetboek en in het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16,
13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van
de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, hetzij [2 de Directie van de
administratieve geldboeten of de Directie van het epv en het eDossier van de Federale Overheidsdienst
Werkgelegenheid, Arbeid en Sociaal Overleg]2, hetzij de Dienst administratieve geldboeten of de Directie eerlijke
concurrentie van het Rijksinstituut voor sociale verzekeringen der zelfstandigen, hetzij de inspectiedienst voor de
controle van de sociale verzekeringsfondsen voor zelfstandigen, hetzij de Dienst voor administratieve controle of
de Dienst voor geneeskundige evaluatie en controle van het Rijksinstituut voor ziekte- en
invaliditeitsverzekeringen, hetzij de Sociale Inlichtingen- en Opsporingsdienst de verwerkingsverantwoordelijke
zijn.
De in het eerste lid bedoelde verwerkingen zijn deze die de voorbereiding, de organisatie, het beheer en de
opvolging van de door de in het eerste lid bedoelde diensten gevoerde onderzoeken, met inbegrip van de
procedures voor de eventuele toepassing van een administratieve geldboete of administratieve sanctie door de
```

### social-penal-code-2010 p-c4cf88d6c1847ef827d3c09a (context by lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
§ 4. Met een sanctie van niveau 4 wordt bestraft, eenieder die, in strijd met de wet van 9 mei 2018 betreffende
de tewerkstelling van buitenlandse onderdanen die zich in een specifieke verblijfssituatie bevinden:
1° een buitenlandse onderdaan België heeft laten binnenkomen om er te worden tewerkgesteld of daartoe
heeft bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldig document dat hem machtigt om
te werken en met uitzondering van de buitenlandse onderdaan voor wie de werkgever een machtiging kan
verkrijgen na diens aankomst in België om er te worden tewerkgesteld;
2° een buitenlandse onderdaan heeft beloofd, tegen betaling van een vergoeding in welke voor ook, hetzij een
betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen met het
oog op diens tewerkstelling in België;
3° van een buitenlandse onderdaan een vergoeding in welke vorm ook heeft geëist of aangenomen, hetzij om
voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te
vervullen met het oog op diens tewerkstelling in België;
4° als tussenpersoon is opgetreden tussen een buitenlandse onderdaan en een werkgever of de autoriteiten
die zijn belast met de toepassing van de bepalingen van de voormelde wet van 9 mei 2018 of van de
uitvoeringsbesluiten ervan, of nog tussen een werkgever en diezelfde autoriteiten, waarbij daden zijn gesteld die
hetzij die buitenlandse onderdaan, hetzij de werkgever, hetzij de genoemde autoriteiten kunnen misleiden.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-7318c7c430fc47838fdbad75 (cited by lk-4b18ce0b-0b31-4d8a-9ede-9b15e819a705)

```text
§ 5. Met een sanctie van niveau 4 wordt bestraft de aannemer, buiten het kader van een keten van
onderaannemers, of de intermediaire aannemer, in het kader van dergelijke keten, wanneer hun rechtstreekse
onderaannemer een in paragraaf 2 bedoelde inbreuk pleegt.
In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft met een sanctie
van niveau 4, indien zij in het bezit zijn van een schriftelijke verklaring waarin hun rechtstreekse onderaannemer
bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen.
In afwijking van het tweede lid worden de aannemer en de intermediaire aannemer die in het bezit zijn van de
schriftelijke verklaring bestraft met een sanctie van niveau 4, indien zij, voorafgaand aan de inbreuk bedoeld in
het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meerdere illegaal
verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de in artikel 49/2
bedoelde kennisgeving zijn.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
```

