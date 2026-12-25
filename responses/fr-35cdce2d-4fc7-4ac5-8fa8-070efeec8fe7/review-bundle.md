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
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.2,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-87d865ed-0a45-47f6-a9d7-33fd0e817353

- inputSha256: `59a230002927c1d70f6852f1ee6052927e99acb8672a61d6830ba90bacf6126c`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-13c26cfb7d8e0e8960474c7f (context), regulation-883-2004/p-60f0698ffd2944d0e88f6e44 (cited), regulation-883-2004/p-3ba9a3fc7521a5a4a06e0629 (context), regulation-883-2004/p-03977fbbe2e325369a91e424 (context), regulation-883-2004/p-ac15830d76dc2fd49eb069c9 (cited), regulation-883-2004/p-798648cdda0877be132ed77a (context), regulation-2026-2359/p-7478eac879f9585eb29ffa0d (context), regulation-2026-2359/p-05c42a6d7b67f3a66b58ab11 (cited), regulation-2026-2359/p-bf6124462938c9af618f3c2a (context), regulation-2026-2359/p-e4003bfbf7dedbde7acb2087 (context), regulation-2026-2359/p-89b8f846dd7351a78b7854d0 (cited), regulation-2026-2359/p-034fb49fbb5afc681e00ff96 (context), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-2026-2359/p-f79dbe8d64d8b761e4481bfa (context), regulation-2026-2359/p-f880cffeacdecf33a0ece6be (cited), regulation-2026-2359/p-07113991e8f55ed504360849 (cited), regulation-2026-2359/p-4071660e424aba3682771012 (context), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-87d865ed-0a45-47f6-a9d7-33fd0e817353","kind":"obligation","title":"Regulation (EC) 883/2004 art. 19 (art. 19(1) as worded until 1 November 2028): an insured person and family members staying in a member state other than the competent state are entitled to the benefits in kind that become medically necessary during the stay, taking into account the nature of the benefits and the expected length of the stay, provided by the institution of the place of stay for the competent institution's account; benefits on the Administrative Commission's list only if agreed in advance with the care provider; from 2 November 2028 art. 19(1) also covers benefits needed because of long-term care","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"relationships":[{"type":"SPLIT_FROM","target":"lk-cff172e2-abb3-4b0d-b08c-8d51a9719f61","evidenceIds":["e1"],"note":"Atomic successor: art. 19 (benefits in kind during a stay outside the competent state)."}],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-60f0698ffd2944d0e88f6e44","quote":"hebben een verzekerde en zijn gezinsleden die verblijven in een andere lidstaat dan de bevoegde lidstaat, recht op de verstrekkingen welke tijdens het verblijf medisch noodzakelijk worden, met inachtneming van de aard van de verstrekkingen en de verwachte duur van het verblijf."},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-60f0698ffd2944d0e88f6e44","quote":"De verstrekkingen worden voor rekening van het bevoegde orgaan verstrekt door het orgaan van de verblijfplaats"},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-60f0698ffd2944d0e88f6e44","quote":"op voorwaarde dat dit vooraf is overeengekomen tussen de betrokkene en het orgaan dat de zorg verstrekt."},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-ac15830d76dc2fd49eb069c9","quote":"wordt onder „verzekerde”, ten aanzien van de onder titel III, hoofdstukken 1 en 3, vallende takken van sociale zekerheid, verstaan iedere persoon die voldoet aan de voorwaarden die voor het recht op prestaties worden gesteld door de wetgeving van de uit hoofde van titel II bevoegde lidstaat"},{"id":"e5","sourceId":"regulation-2026-2359","passageId":"p-05c42a6d7b67f3a66b58ab11","quote":"recht op de verstrekkingen die tijdens het verblijf noodzakelijk worden op medische gronden of vanwege de noodzaak van langdurige zorg"},{"id":"e6","sourceId":"regulation-2026-2359","passageId":"p-89b8f846dd7351a78b7854d0","quote":"artikel 19, lid 1;"},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Aan de in artikel 91, derde alinea, van deze verordening of in artikel 97, tweede alinea, van de toepassingsverordening bedoelde bepalingen kunnen geen rechten worden ontleend vóór de daarin bedoelde relevante datums van toepassing."},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;"},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"5. Titel III, hoofdstuk 1, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op prestaties bij langdurige zorg waarvoor de aanvragen werden ingediend vóór 2 november 2028."},{"id":"e11","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e12","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"a) prestaties bij ziekte;"},{"id":"e13","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"5. Deze verordening is niet van toepassing op:"},{"id":"e14","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"a) sociale en medische bijstand of"},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-f880cffeacdecf33a0ece6be","quote":"prestaties bij ziekte en langdurige zorg;"},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-07113991e8f55ed504360849","quote":"artikel 3, lid 1, punt a);"},{"id":"e17","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e18","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e21","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e22","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."}],"actor":{"text":"An insured person (art. 1(c)), for example a worker posted or travelling to a site in another member state, and that person's family members, while staying in a member state other than the competent state; the institution of the place of stay provides the benefits for the account of the competent institution.","evidenceIds":["e4","e1","e2"]},"action":{"text":"These persons are entitled to the benefits in kind that become medically necessary during the stay, taking into account the nature of the benefits and the expected length of the stay; the institution of the place of stay provides them for the competent institution's account under the legislation it applies, as if the persons were insured under it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: the Regulation applies to nationals of a member state, stateless persons and refugees residing in a member state who are or have been subject to the legislation of one or more member states, and to their family members and survivors (art. 2(1)); Title III, chapter 1 (sickness benefits) applies to legislation on sickness benefits (art. 3(1)(a)); from 2 November 2028 art. 3(1)(a) reads 'sickness and long-term care benefits' (Regulation (EU) 2026/2359, new art. 91, third paragraph, point 2(b)). It does not apply to social and medical assistance or to benefits for which a member state assumes liability for damage to persons, such as for victims of war, crime or terror (art. 3(5)).","evidenceIds":["e11","e12","e13","e14","e15","e16"]},{"text":"Art. 19(2): benefits on a list drawn up by the Administrative Commission, which for practical reasons are provided during a stay in another member state, are provided only if this has been agreed in advance between the person concerned and the institution providing the care.","evidenceIds":["e3"]}],"timing":[{"text":"The Regulation applies from the entry into force of the implementing Regulation (EC) No 987/2009, which is 1 May 2010 (art. 91 of Regulation 883/2004 and art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026, under its art. 3); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates for the provisions that regulation amends.","evidenceIds":["e17","e18","e19","e20","e21","e22"]},{"text":"From 2 November 2028 (Regulation (EU) 2026/2359; new art. 91, third paragraph, point 2(g)) art. 19(1) reads: benefits in kind that become necessary during the stay on medical grounds or because of the need for long-term care. No rights can be derived from that wording before 2 November 2028 (new art. 87 ter(1), applicable from 1 November 2026), and chapter 1 in its version before 1 November 2026 keeps applying to long-term care benefits claimed before 2 November 2028 (art. 87 ter(5)).","evidenceIds":["e5","e6","e10","e7","e8","e9"]}],"limitations":["Real articles: Regulation (EC) 883/2004, title III, chapter 1, section 1 (insured persons and their family members other than pensioners), arts. 17-22; this record covers one of them. Regulation (EC) 987/2009 arts. 22-31 (procedure, European Health Insurance Card, authorisation forms) were not read for this record.","Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019). The archived copy itself states it is for information only and not legally binding; only the Official Journal texts are authentic. Checked 8 December 2026 against the EUR-Lex consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01): the only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359), in force 1 November 2026, most of whose changes apply only from 2 November 2028 under the new art. 91. That 2026 consolidation already prints the wording applying from 2 November 2028 (for example art. 12) without marking it as not yet applicable, so the 2019 consolidation remains the cited wording for today, apart from the provisions the new art. 91 applies from 1 November 2026 (among them arts. 11(5), 86 and 87 bis(2)). It is an EU regulation, directly applicable in Belgium; no collective agreement or guidance is involved.","Regulation (EU) 2026/2359 was searched for amendments of arts. 18-21: it replaces only art. 19(1) and art. 20(1) (from 2 November 2028), renames chapter 1 to include long-term care and amends Annex III (from 1 November 2026); amendments of arts. 18 and 21 were not found. Under the new art. 87 ter(1) no rights can be derived from the 2028 provisions before that date, and under art. 87 ter(5) chapter 1 in its version before 1 November 2026 keeps applying to long-term care benefits claimed before 2 November 2028.","For Flie: background only; these are rights of the worker against social security institutions, not employer duties. Flie should not store health data for this purpose.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Travel for the purpose of receiving treatment is governed by art. 20 (prior authorisation), see lk-f527677e-ecec-4094-9425-aa5b5fbc3cc0; the Administrative Commission's list under art. 19(2) is not archived.","The record states an entitlement; the schema has no entitlement kind, so 'obligation' is used for the institutions' duty to provide the benefits.","LR5 improvement 2026-12-16: successor of lk-cff172e2-abb3-4b0d-b08c-8d51a9719f61, split because that record was compound; this record keeps art. 19 (stay outside the competent state) with its own 2 November 2028 timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e17","e18","e20"],"note":"Regulation 883/2004 applies from the entry into force of Regulation 987/2009, 1 May 2010 (art. 91; art. 97 of Regulation 987/2009); the new art. 91 repeats that date. The archived consolidation shows no amendment of art. 19. Some quoted words of art. 3(5) come from Regulation (EC) No 988/2009, published on 30 October 2009, before this date; that regulation is not archived. The transitional rules of art. 87 ter mentioned under timing apply only from 1 November 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e9","e6"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 19(1) from 2 November 2028 (new art. 91, third paragraph, point 2(g)). The new wording keeps the right and adds long-term care. Art. 19(2), stated as a condition, is not replaced and goes on with the new art. 19(1)."},"verifiedOn":"2026-12-24"}}
```

## lk-915bfbdd-c2bf-4426-9433-6a039a8537da

- inputSha256: `bb8f83b6a3b82dd10cdd4577287a01699514e4df1d2e2eb8d9f003194006d4e4`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-9590f995ea69b53d327c22f1 (context), regulation-883-2004/p-69966260bb26725fd303a380 (cited), regulation-883-2004/p-ff869b55c86cbeb816e5eeac (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-2026-2359/p-f79dbe8d64d8b761e4481bfa (context), regulation-2026-2359/p-f880cffeacdecf33a0ece6be (cited), regulation-2026-2359/p-7478eac879f9585eb29ffa0d (context), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-2026-2359/p-07113991e8f55ed504360849 (cited), regulation-2026-2359/p-4071660e424aba3682771012 (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-915bfbdd-c2bf-4426-9433-6a039a8537da","kind":"reference","title":"Regulation (EC) 883/2004 art. 87(8) (historical; ended at the latest on 1 May 2020): a person whose applicable legislation under Regulation 883/2004 differed from that under Title II of Regulation (EEC) 1408/71 stayed under the latter while the situation continued, for at most ten years from 1 May 2010, unless he or she applied to switch","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-69966260bb26725fd303a380","quote":"Indien een persoon op grond van deze verordening is onderworpen aan de wetgeving van een andere lidstaat dan die waaraan die persoon op grond van titel II van Verordening (EEG) nr. 1408/71 onderworpen is"},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-69966260bb26725fd303a380","quote":"blijft de betrokkene onderworpen aan deze wetgeving zolang de desbetreffende situatie voortduurt, maar in elk geval niet langer dan 10 jaar te rekenen vanaf de toepassingsdatum van deze verordening, tenzij hij een aanvraag indient om onderworpen te worden aan de wetgeving die op grond van deze verordening van toepassing is."},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-69966260bb26725fd303a380","quote":"Indien de aanvraag binnen een termijn van drie maanden vanaf de toepassingsdatum van deze verordening wordt ingediend bij het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van deze verordening van toepassing is, is deze wetgeving op betrokkene van toepassing vanaf de toepassingsdatum van deze verordening."},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-69966260bb26725fd303a380","quote":"Indien de aanvraag wordt ingediend nadat deze termijn verstreken is, is genoemde wetgeving op betrokkene van toepassing vanaf de eerste dag van de volgende maand."},{"id":"e5","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"Deze verordening is van toepassing op alle wetgeving betreffende de volgende takken van sociale zekerheid:"},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"sociale en medische bijstand of"},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-f880cffeacdecf33a0ece6be","quote":"prestaties bij ziekte en langdurige zorg"},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-07113991e8f55ed504360849","quote":"artikel 3, lid 1, punt a);"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e11","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e12","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."}],"actor":{"text":"Persons who, under Regulation 883/2004, became subject to the legislation of a Member State other than the one whose legislation applied to them under Title II of Regulation (EEC) No 1408/71, and the competent institution of the Member State whose legislation applies under Regulation 883/2004.","evidenceIds":["e1","e3"]},"action":{"text":"Such a person remained subject to the legislation applicable under Title II of Regulation 1408/71 for as long as the relevant situation continued, and in any case for no longer than ten years from the date of application of Regulation 883/2004, unless he or she requested to become subject to the legislation applicable under Regulation 883/2004.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope of Regulation 883/2004: personal scope (art. 2(1)) covers nationals of a Member State, stateless persons and refugees residing in a Member State who are or have been subject to the legislation of one or more Member States, and their family members and survivors; material scope (art. 3(1)) covers all legislation on the listed branches of social security (sickness, maternity and equivalent paternity, invalidity, old-age, survivors', accidents at work and occupational diseases, death grants, unemployment, pre-retirement and family benefits); it does not apply to social and medical assistance or to the victim-compensation benefits listed in art. 3(5). From 2 November 2028 art. 3(1)(a) reads 'sickness and long-term care benefits' (Regulation (EU) 2026/2359, new art. 91, third paragraph, point 2(b)).","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"Request: a request lodged within three months of the date of application of Regulation 883/2004 with the competent institution of the Member State whose legislation applies under that Regulation made that legislation applicable from the date of application; a request lodged after that period made it applicable from the first day of the following month.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Regulation 883/2004 applies from the entry into force of the implementing Regulation (EC) No 987/2009, 1 May 2010 (art. 91 of Regulation 883/2004; art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates only for the provisions that regulation amends. Art. 87 of Regulation 883/2004 is not amended by Regulation (EU) 2026/2359.","evidenceIds":["e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Transitional period of at most ten years from the date of application of Regulation 883/2004 (1 May 2010).","evidenceIds":["e2","e11","e12"]},{"text":"Request window of three months from the date of application for a request to take effect from that date.","evidenceIds":["e3"]}],"limitations":["Research package rq-88058a0a5cc71bd15dc6451998020cd1. Art. 87(8) of Regulation 883/2004 (passage p-69966260bb26725fd303a380). The general temporal rules of art. 87(1)-(2) are in lk-e6964f6c-ac29-48a6-90cb-ec67852c1369; the separate transitional rule of art. 87 bis(1) for Regulation (EU) No 465/2012 is in lk-68ae7e96-ad0d-4484-aea9-de08f7c7fa6d; the new transitional period of art. 87 ter(4) (changes applying from 2 November 2028) belongs to the proposition on the application dates of Regulation (EU) 2026/2359 (lk-ba6ce528-898f-464f-9596-ec8a8c87ef41).","Historical: the end date of the ten-year period (1 May 2020) is derived from the date of application, not stated in the text; the transitional period has ended and no longer applies to current situations. Title II of Regulation (EEC) No 1408/71 is not archived here and is not stated.","Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019, regulation-883-2004); the archived copy states it is for information only and that only the Official Journal texts are authentic. The only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026), most of whose changes apply only from 2 November 2028 under the new art. 91. The archived consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01) already prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition, collective agreement or guidance is involved.","For Flie: historical; no current behaviour.","LR5 improvement 2026-12-16: split from lk-ebad491e-7dbe-44f6-a6c5-5e1332613565, which joined two independently amendable transitional rules; this successor states only art. 87(8) with its request procedure.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebad491e-7dbe-44f6-a6c5-5e1332613565","evidenceIds":["e1","e2"],"note":"Atomic successor for art. 87(8), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e11","e12","e14"],"note":"Regulation 883/2004 applies from the entry into force of Regulation 987/2009, 1 May 2010 (art. 91; art. 97 of Regulation 987/2009); the new art. 91 repeats that date. Some quoted words of arts. 3(5) and 87(8) come from Regulation (EC) No 988/2009, published on 30 October 2009, before this date; that regulation is not archived."},"applicationUntil":{"status":"KNOWN","value":"2020-05-01","evidenceIds":["e2","e11","e12","e14"],"note":"Exclusive end, calculated: at most ten years counted from the date of application, 1 May 2010. The text gives no calendar date; counted differently, 1 May 2020 itself could still be included. For a person whose situation changed, or who asked for it, the period ended earlier."},"verifiedOn":"2026-12-24"}}
```

## lk-a4a19770-d05e-44f3-8790-c314dec5cebe

- inputSha256: `9330c18de440f43074c662a87763869e62c8b4fd05535863cdb132f2e81def1b`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-06f6f4e7c6fcd6fcdf1585e4 (context), regulation-883-2004/p-982b17d48e7c0eaa396f3d53 (cited), regulation-883-2004/p-dd1dc295ae6c1ddbd42b21de (cited), regulation-883-2004/p-a50cf297494e61178b0e8cff (context), regulation-883-2004/p-03977fbbe2e325369a91e424 (context), regulation-883-2004/p-ac15830d76dc2fd49eb069c9 (cited), regulation-883-2004/p-798648cdda0877be132ed77a (context), regulation-2026-2359/p-86a7b71f869fdb76fc34b275 (context), regulation-2026-2359/p-17ff80bf562dfcd8e73f753b (cited), regulation-2026-2359/p-a947aef1f48fd79d4c8d9e56 (cited), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-4c5c3c371febfc1f4adbe4da (context), regulation-2026-2359/p-e46b3f486f30f6833307a1cf (cited), regulation-2026-2359/p-9b17d642f62be8ff389e3733 (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-2026-2359/p-e23a302db7edf9755ea9d8bc (cited), regulation-2026-2359/p-2b9459fa2b0852f20809d1a2 (context), regulation-883-2004/p-0c90e60084faaaf1377796fc (cited), regulation-883-2004/p-a55b713b1e9a227bea60fd52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4a19770-d05e-44f3-8790-c314dec5cebe","kind":"obligation","title":"Regulation (EC) 883/2004 art. 65(2), (3) and (5) (wording applying until 1 November 2028): a wholly unemployed person who, during the last activity, resided in a member state other than the competent state and stays in or returns to the state of residence makes himself available to the employment services there, registers as a jobseeker and receives benefits under its legislation, paid by the institution of the place of residence; he may additionally register in the state of last activity; a person who is not a frontier worker and does not return makes himself available in the state whose legislation last applied, and on a later return first receives benefits under art. 64 from that state; from 2 November 2028 the competent state pays as a rule and the state of residence only where no uninterrupted 22-week period was completed solely under the competent state's legislation","jurisdiction":"EU","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb12383d-ec40-4de4-ba39-55bdb01eaeef","evidenceIds":["e1"],"note":"Atomic successor: art. 65(2)-(5) (wholly unemployed persons)."}],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"in die lidstaat blijft wonen of ernaar terugkeert, stelt zich ter beschikking van de arbeidsvoorzieningsdiensten van de lidstaat waar hij woont."},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Onverminderd de toepassing van artikel 64 mag een volledig werkloze zich daarnaast ter beschikking stellen van de arbeidsvoorzieningsdiensten van de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht."},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Een werkloze die geen grensarbeider is en die niet terugkeert naar de lidstaat van zijn woonplaats, stelt zich ter beschikking te stellen van de arbeidsvoorzieningsdiensten van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was."},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"registreert zich als werkzoekende bij de bevoegde diensten voor arbeidsvoorziening van de lidstaat waar hij woont, wordt onderworpen aan de daar georganiseerde controles"},{"id":"e5","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Indien hij zich tevens als werkzoekende wenst in te registreren in de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht, voldoet hij volledig aan de in die lidstaat geldende verplichtingen."},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"heeft recht op uitkering volgens de wetgeving van de lidstaat waar hij woont, alsof hij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst aan die wetgeving onderworpen was."},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-982b17d48e7c0eaa396f3d53","quote":"Een werknemer die geen grensarbeider is, en aan wie uitkering is verleend voor rekening van het bevoegde orgaan van de lidstaat aan welks wetgeving hij het laatst onderworpen was, heeft echter bij zijn terugkeer naar de lidstaat van de woonplaats, eerst recht op uitkering overeenkomstig artikel 64"},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-dd1dc295ae6c1ddbd42b21de","quote":"In afwijking van artikel 65 schrijft de volledig werkloze die als grensarbeider het laatst tijdvakken van verzekering anders dan in loondienst of tijdvakken van anders dan in loondienst verrichte werkzaamheden heeft vervuld"},{"id":"e9","sourceId":"regulation-883-2004","passageId":"p-ac15830d76dc2fd49eb069c9","quote":"wordt onder „grensarbeider” verstaan eenieder die werkzaamheden al dan niet in loondienst verricht in een lidstaat maar die woont in een andere lidstaat, waarnaar hij in beginsel dagelijks of ten minste eenmaal per week terugkeert;"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-17ff80bf562dfcd8e73f753b","quote":"2. In afwijking van lid 1 stelt een volledig werkloze zich ter beschikking van de diensten voor arbeidsvoorziening in de lidstaat van de woonplaats, mits:"},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-17ff80bf562dfcd8e73f753b","quote":"van 22 weken uitsluitend uit hoofde van de wetgeving van de bevoegde lidstaat heeft vervuld"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-17ff80bf562dfcd8e73f753b","quote":"Een persoon die volledig, gedeeltelijk of met tussenpozen werkloos is en die tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, stelt zich ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat"},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-a947aef1f48fd79d4c8d9e56","quote":"artikel 65 bis wordt geschrapt;"},{"id":"e14","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e15","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"h) uitkeringen bij werkloosheid;"},{"id":"e16","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"5. Deze verordening is niet van toepassing op:"},{"id":"e17","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"a) sociale en medische bijstand of"},{"id":"e18","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e19","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e21","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e22","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e23","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e24","sourceId":"regulation-2026-2359","passageId":"p-e46b3f486f30f6833307a1cf","quote":"de artikelen 64 bis, 65 en 65 bis;"},{"id":"e25","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Aan de in artikel 91, derde alinea, van deze verordening of in artikel 97, tweede alinea, van de toepassingsverordening bedoelde bepalingen kunnen geen rechten worden ontleend vóór de daarin bedoelde relevante datums van toepassing."},{"id":"e26","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;"},{"id":"e27","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e28","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"6. Titel III, hoofdstuk 6, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werkloosheidsuitkeringen waarvoor aanvragen werden ingediend vóór de relevante datum van toepassing zoals vastgesteld in artikel 91, derde, vierde en vijfde alinea."},{"id":"e29","sourceId":"regulation-2026-2359","passageId":"p-e23a302db7edf9755ea9d8bc","quote":"zijn de artikelen 65, 65 bis en 86, in de versie die van kracht was vóór 1 november 2026 van toepassing tot en met 2 november 2031."},{"id":"e30","sourceId":"regulation-2026-2359","passageId":"p-e23a302db7edf9755ea9d8bc","quote":"tot en met 2 november 2033"},{"id":"e31","sourceId":"regulation-883-2004","passageId":"p-0c90e60084faaaf1377796fc","quote":"02004R0883 — NL — 31.07.2019 — 008.001"}],"actor":{"text":"A wholly unemployed person who, during the last activity as an employed or self-employed person, resided in a member state other than the competent state: a frontier worker (art. 1(f)) or another worker who resided outside the competent state; the employment services and institutions of the state of residence and of the state of last activity.","evidenceIds":["e1","e9","e3"]},"action":{"text":"If he stays in or returns to the state of residence, he makes himself available to the employment services of that state, registers there as a jobseeker, is subject to its control procedures and meets its conditions, and is entitled to benefits under its legislation as if he had been subject to that legislation during his last activity; the institution of the place of residence pays (art. 65(2), first sentence, (3) and (5)(a)).","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Scope: the Regulation applies to nationals of a member state, stateless persons and refugees residing in a member state who are or have been subject to the legislation of one or more member states, and to their family members and survivors (art. 2(1)); Title III, chapter 6 (unemployment benefits) applies to legislation on unemployment benefits (art. 3(1)(h)). It does not apply to social and medical assistance or to benefits for which a member state assumes liability for damage to persons, such as for victims of war, crime or terror (art. 3(5)).","evidenceIds":["e14","e15","e16","e17"]},{"text":"Without prejudice to art. 64, a wholly unemployed person may in addition make himself available to the employment services of the state of last activity; if he also registers there as a jobseeker, he must fully comply with the obligations of that state (art. 65(2), second sentence, and (3), second sentence).","evidenceIds":["e2","e5"]}],"exceptions":[{"text":"A wholly unemployed person who is not a frontier worker and does not return to the state of residence makes himself available to the employment services of the state whose legislation last applied to him (art. 65(2), third sentence).","evidenceIds":["e3"]},{"text":"A worker who is not a frontier worker and who received benefits for the account of the competent institution of the state whose legislation last applied first receives, on returning to the state of residence, benefits under art. 64 (export of benefits); his right under art. 65(5)(a) is suspended as long as he is entitled to benefits under the legislation to which he was last subject (art. 65(5)(b)).","evidenceIds":["e7"]},{"text":"Art. 65 bis derogates from art. 65 for a wholly unemployed frontier worker who last completed periods of self-employment recognised for unemployment benefit in a state other than the state of residence, where the state of residence has notified that no category of self-employed persons is covered by an unemployment benefit scheme there: he registers and makes himself available in the state of last self-employed activity. Art. 65 bis is deleted from 2 November 2028.","evidenceIds":["e8","e13"]}],"timing":[{"text":"The Regulation applies from the entry into force of the implementing Regulation (EC) No 987/2009, which is 1 May 2010 (art. 91 of Regulation 883/2004 and art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026, under its art. 3); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates for the provisions that regulation amends.","evidenceIds":["e18","e19","e20","e21","e22","e23"]},{"text":"Regulation (EU) 2026/2359 replaces art. 65 and deletes art. 65 bis, applicable from 2 November 2028 (new art. 91, third paragraph, point 2); no rights can be derived from the new wording before that date (art. 87 ter(1), applicable from 1 November 2026), and Title III, chapter 6 in its version before 1 November 2026 keeps applying to unemployment benefit claims filed before the relevant application date (art. 87 ter(6)). For persons for whom Luxembourg was the competent member state during their last activity, the old arts. 65, 65 bis and 86 apply up to and including 2 November 2031, which Luxembourg may extend up to and including 2 November 2033 (new art. 91, fourth and fifth paragraphs).","evidenceIds":["e24","e25","e26","e27","e28","e29","e30"]},{"text":"Under the replaced art. 65(1)-(2), applicable from 2 November 2028, a wholly unemployed person who resided outside the competent state makes himself or herself available to the employment services of the competent state and receives its benefits; by derogation, he or she turns to the state of residence only if, among other conditions, he or she stays in or has returned to that state and has not completed an uninterrupted period of 22 weeks of insurance, employment or self-employment solely under the competent state's legislation.","evidenceIds":["e12","e10","e11"]}],"limitations":["Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019). The archived copy itself states it is for information only and not legally binding; only the Official Journal texts are authentic. Checked 8 December 2026 against the EUR-Lex consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01): the only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359), in force 1 November 2026, most of whose changes apply only from 2 November 2028 under the new art. 91. That 2026 consolidation already prints the wording applying from 2 November 2028 (for example art. 12) without marking it as not yet applicable, so the 2019 consolidation remains the cited wording for today, apart from the provisions the new art. 91 applies from 1 November 2026 (among them arts. 11(5), 86 and 87 bis(2)). It is an EU regulation, directly applicable in Belgium; no collective agreement or guidance is involved.","Regulation (EC) 987/2009 arts. 54-70 (implementing rules for unemployment benefits, including registration and reimbursement between institutions) and Administrative Commission decision U3 on partial unemployment are not archived or were not read for this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish the absence of further conditions or exceptions.","The art. 64 conditions (registration, export period of three months, extendable to six) and the replaced art. 65(3)-(6) are not restated here. The 2026/2359 replacement wording of art. 65(2), second and third subparagraphs (alternative registration in the competent state), is not claimed in detail.","For Flie: background only; these rules decide which institution pays unemployment benefits to a former worker who lived abroad. They create no duty for the employer.","LR5 improvement 2026-12-16: successor of lk-eb12383d-ec40-4de4-ba39-55bdb01eaeef, split because that record was compound; this record keeps art. 65(2)-(5) for wholly unemployed persons, now including the art. 65(2) second sentence and second subparagraph alternatives, art. 65(5)(b) for non-frontier workers and art. 65 bis."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-31","evidenceIds":["e31","e8"],"note":"Date of the archived consolidation of Regulation 883/2004 that prints art. 65 bis, stated here as an exception. Art. 65 bis was added by Regulation (EU) No 465/2012, published on 8 June 2012, whose own start date is not archived, so it applied earlier, probably from 2012. Art. 65(2), (3) and (5) themselves apply from 1 May 2010. The transitional rules of art. 87 ter mentioned under timing apply only from 1 November 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e27","e24","e29","e28"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 65 and deletes art. 65 bis from 2 November 2028 (new art. 91, third paragraph, point 2(m)). Exceptions: for persons for whom Luxembourg was the competent State during their last activity the old wording applies up to and including 2 November 2031 (or 2033 if Luxembourg extends it), and it stays in force for unemployment benefit claims filed before the relevant date (art. 87 ter(6))."},"verifiedOn":"2026-12-24"}}
```

## lk-d43f8c06-7678-4795-9f5e-874566519ead

- inputSha256: `1835d4f8bf283f94374b879e9e5a56b77a19ae224e972739173437a04e961af3`
- dependencyDigests: `{}`
- passages: regulation-883-2004/p-4ceef6b7cb9300d6b2e45deb (context), regulation-883-2004/p-17d41be6ad4707e4204c7a1d (cited), regulation-883-2004/p-0bd5f6669a7e7b28cd140811 (context), regulation-883-2004/p-8179167fad95146863480c64 (context), regulation-883-2004/p-cb0820a190bcc265e9200fe1 (cited), regulation-883-2004/p-fa26442a76c3dac2a4166ca1 (context), regulation-883-2004/p-dd1dc295ae6c1ddbd42b21de (context), regulation-883-2004/p-a50cf297494e61178b0e8cff (cited), regulation-883-2004/p-38b83a31bc8b4c15f8abef73 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (cited), regulation-883-2004/p-55a6f46e3cbab5c871c0016f (context), regulation-2026-2359/p-f79dbe8d64d8b761e4481bfa (context), regulation-2026-2359/p-f880cffeacdecf33a0ece6be (cited), regulation-2026-2359/p-7478eac879f9585eb29ffa0d (context), regulation-2026-2359/p-53052d383bdd498d86d110a6 (context), regulation-2026-2359/p-07113991e8f55ed504360849 (cited), regulation-2026-2359/p-4071660e424aba3682771012 (context), regulation-2026-2359/p-27486a866acba65c82509887 (context), regulation-2026-2359/p-26430a3d7fca4f4ed8277019 (cited), regulation-883-2004/p-d7ea572abd5b675cd7f9026d (context), regulation-883-2004/p-53660ddec1f167ee7169e9b6 (cited), regulation-883-2004/p-3e63b912f51ab4ff9d2c1799 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-022581b920ee3659c8d09a2d (context), regulation-2026-2359/p-b23b03f23fab5ba94763f678 (cited), regulation-2026-2359/p-f497cb4b40d1caa512c1b0ca (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-981bc2a8beeda28a7a3adfda (cited), regulation-2026-2359/p-a0bf645590964f373032c640 (cited), regulation-2026-2359/p-d0fbb15eae4c83b62c105642 (context), regulation-2026-2359/p-f7cbce73a66966ce3ff897c3 (context), regulation-2026-2359/p-8db9202dd6678d2fdebfcb67 (context), regulation-2026-2359/p-4c5c3c371febfc1f4adbe4da (cited), regulation-2026-2359/p-e46b3f486f30f6833307a1cf (context), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d43f8c06-7678-4795-9f5e-874566519ead","kind":"obligation","title":"Regulation (EC) 883/2004 art. 6: unless the Regulation provides otherwise, the competent institution takes account, as far as necessary, of periods of insurance, employment, self-employment or residence completed under another Member State's legislation as if completed under its own; for unemployment benefits subject to art. 61 (condition of art. 61(2) as worded until 1 November 2028, replaced from 2 November 2028), not for pre-retirement benefits (art. 66)","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-883-2004","passageId":"p-17d41be6ad4707e4204c7a1d","quote":"Tenzij in deze verordening anders bepaald, houdt het bevoegde orgaan van een lidstaat waarvan de wetgeving:"},{"id":"e2","sourceId":"regulation-883-2004","passageId":"p-17d41be6ad4707e4204c7a1d","quote":"rekening met de overeenkomstig de wetgeving van een andere lidstaat vervulde tijdvakken van verzekering, van werkzaamheden in loondienst, van werkzaamheden anders dan in loondienst of van wonen, alsof die tijdvakken overeenkomstig de door dat orgaan toegepaste wetgeving zijn vervuld."},{"id":"e3","sourceId":"regulation-883-2004","passageId":"p-17d41be6ad4707e4204c7a1d","quote":"het verkrijgen, het behoud, de duur of het herstel van het recht op prestaties"},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-cb0820a190bcc265e9200fe1","quote":"Behoudens in de in artikel 65, lid 5, onder a), bedoelde gevallen, wordt de toepassing van lid 1 afhankelijk gesteld van de voorwaarde dat de betrokkene laatstelijk, overeenkomstig de wetgeving op grond waarvan de uitkeringen worden aangevraagd, het volgende heeft vervuld:"},{"id":"e5","sourceId":"regulation-883-2004","passageId":"p-cb0820a190bcc265e9200fe1","quote":"houdt, voorzover nodig, rekening met de krachtens de wetgeving van elke andere lidstaat vervulde tijdvakken van verzekering"},{"id":"e6","sourceId":"regulation-883-2004","passageId":"p-a50cf297494e61178b0e8cff","quote":"is artikel 6 niet van toepassing."},{"id":"e7","sourceId":"regulation-883-2004","passageId":"p-a50cf297494e61178b0e8cff","quote":"Indien de toepasselijke wetgeving het recht op uitkeringen bij vervroegde uittreding afhankelijk stelt van de vervulling van tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst"},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e9","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"Deze verordening is van toepassing op alle wetgeving betreffende de volgende takken van sociale zekerheid:"},{"id":"e10","sourceId":"regulation-883-2004","passageId":"p-929d2bd098fc7acfa2684f06","quote":"sociale en medische bijstand of"},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-f880cffeacdecf33a0ece6be","quote":"prestaties bij ziekte en langdurige zorg"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-07113991e8f55ed504360849","quote":"artikel 3, lid 1, punt a);"},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-26430a3d7fca4f4ed8277019","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e14","sourceId":"regulation-883-2004","passageId":"p-53660ddec1f167ee7169e9b6","quote":"Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening."},{"id":"e15","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010."},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"artikel 91 wordt vervangen door:"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-b23b03f23fab5ba94763f678","quote":"Zij is van toepassing vanaf 1 mei 2010."},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-a0bf645590964f373032c640","quote":"ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste één maand heeft vervuld overeenkomstig de wetgeving van de lidstaat uit hoofde waarvan de uitkeringen worden aangevraagd"},{"id":"e21","sourceId":"regulation-2026-2359","passageId":"p-a0bf645590964f373032c640","quote":"heeft die persoon recht op een werkloosheidsuitkering overeenkomstig de wetgeving van de vorige lidstaat"},{"id":"e22","sourceId":"regulation-2026-2359","passageId":"p-a0bf645590964f373032c640","quote":"wordt de lidstaat van laatste verzekering, werkzaamheden in loondienst of werkzaamheden anders dan in loondienst, bevoegd"},{"id":"e23","sourceId":"regulation-2026-2359","passageId":"p-a0bf645590964f373032c640","quote":"Met uitzondering van de in artikel 65, leden 2, 3 en 5, bedoelde volledig werklozen"},{"id":"e24","sourceId":"regulation-2026-2359","passageId":"p-981bc2a8beeda28a7a3adfda","quote":"worden door de bevoegde lidstaat alleen de tijdvakken samengeteld die uit hoofde van de wetgeving van de lidstaat waar zij zijn vervuld, in aanmerking komen voor het verkrijgen en behouden van het recht op een werkloosheidsuitkering"},{"id":"e25","sourceId":"regulation-2026-2359","passageId":"p-4c5c3c371febfc1f4adbe4da","quote":"de artikelen 33 bis, 34, 60 bis, 61, 62 en 63;"},{"id":"e26","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Titel III, hoofdstuk 6, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werkloosheidsuitkeringen waarvoor aanvragen werden ingediend vóór de relevante datum van toepassing zoals vastgesteld in artikel 91, derde, vierde en vijfde alinea."}],"actor":{"text":"The competent institution of a Member State whose legislation makes rights, coverage or insurance conditional on completed periods, and persons covered by Regulation 883/2004.","evidenceIds":["e1","e3"]},"action":{"text":"Where the legislation of a Member State makes the acquisition, retention, duration or recovery of the right to benefits, the coverage by legislation, or the access to or exemption from compulsory, optional continued or voluntary insurance conditional on periods of insurance, employment, self-employment or residence, its competent institution takes account, to the extent necessary, of such periods completed under the legislation of any other Member State as though they had been completed under the legislation it applies.","evidenceIds":["e1","e3","e2"]},"conditions":[{"text":"Scope of Regulation 883/2004: personal scope (art. 2(1)) covers nationals of a Member State, stateless persons and refugees residing in a Member State who are or have been subject to the legislation of one or more Member States, and their family members and survivors; material scope (art. 3(1)) covers all legislation on the listed branches of social security (sickness, maternity and equivalent paternity, invalidity, old-age, survivors', accidents at work and occupational diseases, death grants, unemployment, pre-retirement and family benefits); it does not apply to social and medical assistance or to the victim-compensation benefits listed in art. 3(5). From 2 November 2028 art. 3(1)(a) reads 'sickness and long-term care benefits' (Regulation (EU) 2026/2359, new art. 91, third paragraph, point 2(b)).","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Unemployment benefits (art. 61(2), wording applying until 1 November 2028): except in the cases referred to in art. 65(5)(a), aggregation under art. 61(1) is conditional on the person having most recently completed, under the legislation under which benefits are claimed, periods of insurance, employment or self-employment, as that legislation requires.","evidenceIds":["e5","e4"]}],"exceptions":[{"text":"Applies unless the Regulation provides otherwise.","evidenceIds":["e1"]},{"text":"Art. 6 does not apply where the applicable legislation makes the right to pre-retirement benefits conditional on periods of insurance, employment or self-employment (art. 66).","evidenceIds":["e7","e6"]}],"timing":[{"text":"Regulation 883/2004 applies from the entry into force of the implementing Regulation (EC) No 987/2009, 1 May 2010 (art. 91 of Regulation 883/2004; art. 97 of Regulation 987/2009). Art. 91 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 91 keeps 1 May 2010 as the date of application and sets later application dates only for the provisions that regulation amends.","evidenceIds":["e14","e15","e16","e17","e18","e19"]},{"text":"Arts. 4, 5 and 6 are not amended by Regulation (EU) 2026/2359 (checked against the list of amendments in its art. 1); under the new art. 91 their date of application stays 1 May 2010.","evidenceIds":["e17"]},{"text":"From 2 November 2028 (Regulation (EU) 2026/2359; new art. 91, third paragraph, point 2(k)) a new art. 60 bis limits aggregation for unemployment benefits to periods that would count for unemployment benefit under the legislation of the State where they were completed, and art. 61 is replaced: except for wholly unemployed persons under art. 65(2), (3) and (5), the State of the most recent period applies arts. 6 and 60 bis only if the person last completed an uninterrupted period of at least one month under its legislation; otherwise the previous State where such a one-month period was completed is competent, and failing that the State of last insurance or activity. Chapter 6 of Title III in its wording in force before 1 November 2026 keeps applying to unemployment benefit claims filed before the relevant date of application (art. 87 ter(6)).","evidenceIds":["e24","e23","e20","e21","e22","e25","e13","e26"]}],"limitations":["Research package rq-1f929ca9b7993921d5afe2ce611f07e0. Passage p-17d41be6ad4707e4204c7a1d is art. 6 of Regulation 883/2004; art. 61 (p-cb0820a190bcc265e9200fe1) and art. 66 (p-a50cf297494e61178b0e8cff) are package passages of rq-abb76eeec369750143fc438ba4890e9b, cited for the unemployment and pre-retirement rules. Equal treatment (art. 4) is in lk-dd1f2f65-d412-4ad0-8724-09af4005a2e5 and assimilation (art. 5) in lk-cc2ba0c5-ad52-4e65-9c86-e5fdda5b137b.","Source: EUR-Lex consolidated Dutch text of Regulation (EC) No 883/2004 (CELEX 02004R0883, consolidation of 31.07.2019, regulation-883-2004); the archived copy states it is for information only and that only the Official Journal texts are authentic. The only later amending act is Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026), most of whose changes apply only from 2 November 2028 under the new art. 91. The archived consolidation of 1 November 2026 (regulation-883-2004-consolidated-2026-11-01) already prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition, collective agreement or guidance is involved.","Other chapter-specific aggregation rules (for example for sickness, invalidity and old-age benefits) and the Luxembourg derogation for arts. 65, 65 bis and 86 were not assessed for this record.","For Flie: a worker's earlier insurance or employment in another Member State can count towards Belgian benefit conditions; Flie does not assess benefit rights and should not treat a worker's foreign career as irrelevant in payroll exports.","LR5 improvement 2026-12-16: split from the compound record lk-7c7f1efd-1e66-497b-a94e-923ab02cf187; this record states art. 6 (aggregation) with the unemployment condition of art. 61, the pre-retirement exclusion of art. 66 and the changes applying from 2 November 2028; the art. 61(2) exception now quotes the text (cases of art. 65(5)(a)) instead of the paraphrase about frontier workers. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7c7f1efd-1e66-497b-a94e-923ab02cf187","evidenceIds":["e2","e4","e6"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e14","e15","e17"],"note":"Regulation 883/2004 applies from the entry into force of Regulation 987/2009, 1 May 2010 (art. 91; art. 97 of Regulation 987/2009); the new art. 91 repeats that date. The archived consolidation shows no amendment of arts. 6, 61 and 66. Some quoted words of art. 3(5) come from Regulation (EC) No 988/2009, published on 30 October 2009, before this date; that regulation is not archived. The changes from 2 November 2028 and the transitional rule of art. 87 ter(6), which applies from 1 November 2026, are dated under timing."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for art. 6 in the archived text; Regulation (EU) 2026/2359 does not amend it. Only the condition for unemployment benefits changes: art. 61 is replaced from 2 November 2028, and the record states both wordings with their dates. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-14e72688-266a-47f4-b127-7fffcce29fb2

- inputSha256: `325829df7d9f5785ea10376753270633ee3bfe2956d6196a78318fc84b116c41`
- dependencyDigests: `{}`
- passages: regulation-987-2009/p-14da2dcabc8480d9c6486e45 (context), regulation-987-2009/p-4a66efc6ac14c225e90bf9d0 (cited), regulation-987-2009/p-c63741b394c1e1a7504945bb (cited), regulation-987-2009/p-3f39c81b0c700d7ea8208298 (context), regulation-987-2009/p-369a29ecf9bc817f1de5c816 (cited), regulation-987-2009/p-88d6852cc617fc31e09fdd1d (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-987-2009-consolidated-2018-01-01/p-e79babf6a7260bc65ec7014f (context), regulation-987-2009-consolidated-2018-01-01/p-ee6bec69bc0253d4e5cd211f (cited), regulation-987-2009-consolidated-2018-01-01/p-8fb49c2744268ccbae96b5ff (context), regulation-2026-2359/p-881451f6aa8810f620fa97f9 (context), regulation-2026-2359/p-20014a498a4962589e7f25e8 (cited), regulation-2026-2359/p-6b9eb206359161fa68cb909a (context), regulation-2026-2359/p-0058c39a454565d0ed93ac6c (context), regulation-2026-2359/p-968fa0415d14dd04dbba8acd (cited), regulation-2026-2359/p-68e1067af267b77359006e45 (context), regulation-2026-2359/p-1c90f872fc4fbe130f1544c3 (context), regulation-2026-2359/p-622834784ce283d907f058a7 (cited), regulation-2026-2359/p-9f47d9262e892844887f5fe9 (context), regulation-987-2009/p-8cd099df22692136a0cb592a (context), regulation-987-2009-consolidated-2018-01-01/p-cf8e30b6a6f68ad424299697 (cited), regulation-987-2009-consolidated-2018-01-01/p-1de7dd49017a82ab24f308d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14e72688-266a-47f4-b127-7fffcce29fb2","kind":"obligation","title":"Regulation 987/2009 art. 15(1) (wording applying until 1 November 2028): the employer informs the competent institution of the State whose legislation remains applicable, in advance where possible, when an employee works in another Member State (posting); that institution issues the attestation of the applicable legislation (art. 19(2))","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-4a66efc6ac14c225e90bf9d0","quote":"Indien een persoon zijn werkzaamheid uitoefent in een andere lidstaat dan de op grond van titel II van de basisverordening bevoegde lidstaat, stelt de werkgever"},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-4a66efc6ac14c225e90bf9d0","quote":"indien mogelijk van tevoren, het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing blijft, daarvan in kennis, tenzij anders is bepaald in artikel 16 van de toepassingsverordening"},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-369a29ecf9bc817f1de5c816","quote":"Op verzoek van de betrokkene of de werkgever verstrekt het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van een bepaling van titel II van de basisverordening van toepassing is, een verklaring dat die wetgeving van toepassing is"},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e6","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e10","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-ee6bec69bc0253d4e5cd211f","quote":"Dit orgaan verstrekt de in artikel 19, lid 2, van de uitvoeringsverordening bedoelde verklaring aan de betrokkene"},{"id":"e11","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-ee6bec69bc0253d4e5cd211f","quote":"ter beschikking van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waar de werkzaamheid wordt uitgeoefend"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-20014a498a4962589e7f25e8","quote":"vóór het begin van de werkzaamheden het bevoegde orgaan van de lidstaat waarvan de wetgeving dienovereenkomstig van toepassing is, daarvan in kennis en verzoekt die om de in artikel 19, lid 2, van de toepassingsverordening genoemde verklaring"},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-20014a498a4962589e7f25e8","quote":"Indien die verklaring niet onmiddellijk wordt afgegeven, geeft het een automatische ontvangstbevestiging van het verzoek af"},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-20014a498a4962589e7f25e8","quote":"De leden 1 en 1 bis zijn niet van toepassing op zakenreizen."},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-20014a498a4962589e7f25e8","quote":"met uitzondering van werkzaamheden in de bouwsector zoals gedefinieerd in bijlage 6"},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-968fa0415d14dd04dbba8acd","quote":"artikel 15;"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-622834784ce283d907f058a7","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e18","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"Degene die in twee of meer lidstaten werkzaamheden verricht, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat van woonplaats, daarvan in kennis."},{"id":"e19","sourceId":"regulation-987-2009","passageId":"p-4a66efc6ac14c225e90bf9d0","quote":"in het geval van iemand die geen werkzaamheid in loondienst verricht, de betrokkene zelf"},{"id":"e20","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-cf8e30b6a6f68ad424299697","quote":"02009R0987 — NL — 01.01.2018 — 007.001"}],"actor":{"text":"Employer of an employee who pursues his or her activity in a Member State other than the State competent under Title II of Regulation 883/2004 (in particular a posted worker under art. 12); for a self-employed person, the person concerned.","evidenceIds":["e1","e19"]},"action":{"text":"Informs the competent institution of the Member State whose legislation remains applicable, in advance wherever possible.","evidenceIds":["e2"]},"conditions":[{"text":"The competent institution then issues the attestation referred to in art. 19(2) to the person concerned and makes information on the legislation applicable under art. 11(3)(b) or art. 12 of Regulation 883/2004 available without delay to the institution designated by the State where the activity is pursued (wording as replaced by Regulation (EU) No 465/2012).","evidenceIds":["e10","e11"]},{"text":"Context, art. 19(2): on request of the person or the employer, the competent institution issues an attestation that its legislation applies.","evidenceIds":["e4"]}],"exceptions":[{"text":"Not where art. 16 applies (activity in two or more Member States), where the person notifies the institution of the State of residence instead.","evidenceIds":["e2","e18"]}],"timing":[{"text":"In advance of the activity abroad where possible; applies from 1 May 2010 (art. 97). Art. 97 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates for the provisions that regulation amends.","evidenceIds":["e2","e5","e6","e7","e8","e9"]},{"text":"From 2 November 2028 (Regulation (EU) 2026/2359; new art. 97, second paragraph, point 2(c)) art. 15 is replaced: for a posting under art. 12 of Regulation 883/2004 the employer (or the self-employed person) notifies the competent institution before the activity starts, instead of in advance where possible, and requests the art. 19(2) attestation; if the attestation is not issued immediately, the institution issues an automatic acknowledgement of the request. Business trips are exempt, and so are activities of at most three consecutive working days within 30 consecutive days, except activities in the construction sector as defined in Annex 6 (see the separate proposition on the replaced art. 15).","evidenceIds":["e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-4a66efc6ac14c225e90bf9d0 is art. 15 (paragraphs 2 and 3 on art. 11(3)(d) persons and seafarers not proposed). Art. 19(2) (context passage p-369a29ecf9bc817f1de5c816, not in this package) provides the attestation that the legislation applies, on request of the person or the employer (in practice the portable document A1). The first sentence of art. 15(1) (e1, e2) reads the same in the consolidation of 1 January 2018; its second sentence was replaced by Regulation (EU) No 465/2012 and is quoted from that consolidation (passage p-ee6bec69bc0253d4e5cd211f).","Source: Regulation (EC) No 987/2009 as originally published (OJ L 284 of 30 October 2009, Dutch text; title passage p-09865cf122d02e3395ece789). Art. 97 (context passage p-b578b7262175ca22893f0d3e) originally set entry into force on 1 May 2010. Checked 8 December 2026: the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; according to EUR-Lex the last one before 1 November 2026) is the current wording and lists the amending Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492; the consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) adds Regulation (EU) 2026/2359 (regulation-2026-2359, in force 1 November 2026), which replaces art. 97 with staggered application dates. That 2026 consolidation already prints wording that applies only from 2 November 2028 (for example arts. 14 to 16) without marking it as not yet applicable, so it is not cited here as current law. Regulation 883/2004 is archived in versions consolidated to 31 July 2019 and to 1 November 2026.","EU regulation, directly applicable in every Member State (art. 97); no national transposition or binding royal decree is involved.","Belgian procedures (where a Belgian employer applies for an A1, the Limosa declaration for workers posted to Belgium) are in other sources and were not checked here.","For Flie, relevant to posting abroad and to foreign employers' workers on Belgian sites (A1/posting certificate checks, Limosa context); Flie does not determine applicable legislation and must not present a worker as covered by one State's legislation as a confirmed fact.","For Flie, from 2 November 2028: a Belgian employer's posting for construction work listed in Annex 6 needs the prior notification and A1 request even for one to three days; Flie could show the administrator a warning before such a posting starts, never a block, and must not present the notification as made. Whether the replaced art. 15 applies to postings that started before 2 November 2028 and keep the old art. 12 of Regulation 883/2004 is not stated in the text and was not checked.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e20","e10"],"note":"Date of the archived consolidation of Regulation 987/2009 that prints the quoted second sentence of art. 15(1) (attestation by the institution). That sentence comes from Regulation (EU) No 465/2012, published on 8 June 2012, whose own start date is not archived, so it applied earlier, probably from 2012. The employer's duty to inform the institution applies from 1 May 2010."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e17","e16"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 15 from 2 November 2028 (new art. 97, second paragraph, point 2(c)). For postings the employer must then notify before the start and request the attestation: see lk-50e9b568-8562-4504-98b6-404548468cab."},"verifiedOn":"2026-12-24"}}
```

## lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2

- inputSha256: `cc705cdf1cec7c892d7a5296e913f5a911d7705d2239c003408c84060762b1fd`
- dependencyDigests: `{}`
- passages: regulation-987-2009/p-7e80022cbe5140351ed85eed (context), regulation-987-2009/p-36d2b74a6f81793c8514ba77 (cited), regulation-987-2009/p-14da2dcabc8480d9c6486e45 (context), regulation-987-2009-consolidated-2018-01-01/p-6b97a8d0a93e89297d428f9f (context), regulation-987-2009-consolidated-2018-01-01/p-e79babf6a7260bc65ec7014f (cited), regulation-987-2009-consolidated-2018-01-01/p-ee6bec69bc0253d4e5cd211f (context), regulation-883-2004/p-aa0b61fbb52c8888be5777f8 (context), regulation-883-2004/p-6ac6661fe02f41f701c7f4d5 (cited), regulation-883-2004/p-5b99923963b30b8d530ff1fa (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-e858080c59d2258d79be2c2c (context), regulation-2026-2359/p-881451f6aa8810f620fa97f9 (cited), regulation-2026-2359/p-20014a498a4962589e7f25e8 (context), regulation-2026-2359/p-9f47d9262e892844887f5fe9 (context), regulation-2026-2359/p-0058c39a454565d0ed93ac6c (cited), regulation-2026-2359/p-968fa0415d14dd04dbba8acd (context), regulation-2026-2359/p-1c90f872fc4fbe130f1544c3 (context), regulation-2026-2359/p-622834784ce283d907f058a7 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2","kind":"threshold","title":"Regulation 987/2009 art. 14(8) and (10): a 'substantial part' of the activity in a Member State means a quantitatively substantial part, not necessarily the major part; in an overall assessment a share of less than 25% of working time and/or remuneration (employees) indicates that no substantial part is pursued there, and the institutions take account of the expected situation in the following twelve calendar months (art. 14(10) as worded until 1 November 2028; from 2 November 2028 a determination is also valid for at most 24 months)","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"zonder dat het hierbij noodzakelijkerwijs om het grootste deel van deze werkzaamheden hoeft te gaan"},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"dat een kwantitatief substantieel deel van alle werkzaamheden in loondienst of anders dan in loondienst daar wordt verricht"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"in geval van een werkzaamheid in loondienst, de arbeidstijd en/of de bezoldiging, en"},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"in geval van een werkzaamheid anders dan in loondienst, de omzet, de arbeidstijd, het aantal verleende diensten en/of het inkomen"},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"geldt een aandeel van minder dan 25 % voor de bovengenoemde criteria als indicatie dat een substantieel gedeelte van de werkzaamheden niet in de betrokken lidstaat wordt verricht"},{"id":"e6","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"Voor de toepassing van artikel 13, leden 1 en 2, van de basisverordening betekent een „substantieel gedeelte van de werkzaamheden die in loondienst of anders dan in loondienst” in een lidstaat worden verricht"},{"id":"e7","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-e79babf6a7260bc65ec7014f","quote":"Voor de vaststelling van de toepasselijke wetgeving op grond van de leden 8 en 9, houden de betrokken organen rekening met de verwachte situatie in de volgende twaalf kalendermaanden."},{"id":"e8","sourceId":"regulation-883-2004","passageId":"p-6ac6661fe02f41f701c7f4d5","quote":"de wetgeving van de lidstaat waar hij woont, indien hij aldaar een substantieel gedeelte van zijn werkzaamheden verricht"},{"id":"e9","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e10","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-881451f6aa8810f620fa97f9","quote":"geldt voor ten hoogste 24 maanden, rekening houdend met de verwachte situatie in de volgende twaalf kalendermaanden."},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-881451f6aa8810f620fa97f9","quote":"Na die periode van 24 maanden wordt de toepasselijke wetgeving opnieuw beoordeeld in het licht van de situatie van de betrokkene."},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-0058c39a454565d0ed93ac6c","quote":"artikel 14, leden 1, 1 bis, 3, 5 bis, 10 en 12;"},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-622834784ce283d907f058a7","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"}],"actor":{"text":"The institutions determining the applicable legislation under art. 13(1) and (2) of Regulation 883/2004, for persons who work in two or more Member States, and their employers.","evidenceIds":["e6"]},"action":{"text":"For the purposes of art. 13(1) and (2) of Regulation 883/2004, a 'substantial part of employed or self-employed activity' pursued in a Member State means that a quantitatively substantial part of all the activities of the person is pursued there, without this necessarily being the major part of those activities. The assessment uses indicative criteria and is made in an overall assessment.","evidenceIds":["e6","e2","e1"]},"conditions":[{"text":"Context, Regulation 883/2004 art. 13(1)(a), as printed in the consolidation of 31 July 2019 (art. 13(1) was amended by Regulation (EU) No 465/2012): a person normally employed in two or more Member States is subject to the legislation of the Member State of residence if he or she pursues a substantial part of his or her activity there.","evidenceIds":["e8"]},{"text":"For determinations under art. 14(8) and (9), the institutions concerned take account of the situation projected for the following twelve calendar months (art. 14(10), wording in force until 1 November 2028).","evidenceIds":["e7"]},{"text":"Scope: the paragraph applies for the purposes of art. 13(1) and (2) of Regulation 883/2004 and thus only to persons within the personal scope of that Regulation (art. 2(1)).","evidenceIds":["e6","e9"]}],"timing":[{"text":"Regulation 987/2009 applies from 1 May 2010 (art. 97). Art. 97 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates only for the provisions that regulation amends.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"From 2 November 2028 (Regulation (EU) 2026/2359; new art. 97, second paragraph, point 2(b)) art. 14(10) is replaced: a determination of the applicable legislation under art. 13 of Regulation 883/2004 is valid for at most 24 months, taking into account the expected situation in the following twelve calendar months, and the applicable legislation is then reassessed. Art. 14(8) itself is not amended.","evidenceIds":["e15","e16","e17","e18"]}],"quantities":[{"text":"Indicative criteria: for an employed activity, working time and/or remuneration; for a self-employed activity, turnover, working time, number of services rendered and/or income. In the overall assessment a share of less than 25% in respect of these criteria indicates that a substantial part of the activity is not pursued in the Member State concerned.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-36d2b74a6f81793c8514ba77 is art. 14 of Regulation 987/2009; paragraphs 8 and 10 are stated here. The definition of a person normally working in two or more Member States (art. 14(5), (5 ter), (7)) is in lk-4523c579-7fd7-49f9-8ae5-d8d0946c9c35. The centre of interest for self-employed persons (art. 14(9)) is not stated here.","Source: Regulation (EC) No 987/2009 as published (OJ L 284 of 30 October 2009, Dutch text, regulation-987-2009) and the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; the last one before 1 November 2026), which shows the amendments by Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492. Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026) replaces art. 97 with staggered application dates; the archived consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition is involved.","The 25% figure is an indication within an overall assessment, not a hard threshold. Paragraphs 8 and 10 read the same in the 2009 text and in the consolidation of 1 January 2018 (passages p-6b97a8d0a93e89297d428f9f and p-e79babf6a7260bc65ec7014f).","For Flie: hours per country could be summarised for the administrator as information for the competent institution; Flie must not decide the applicable legislation or treat 25% as a decisive cut-off.","LR5 improvement 2026-12-16: split from the compound record lk-7cefa671-f189-4ecf-8a5a-80f3b3461a59; this record states art. 14(8) with the current art. 14(10) (expected situation in the following twelve calendar months) that the original omitted, and the replacement of art. 14(10) from 2 November 2028. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7cefa671-f189-4ecf-8a5a-80f3b3461a59","evidenceIds":["e2","e1","e3","e5"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e10","e12"],"note":"Art. 97 of Regulation 987/2009: in force on 1 May 2010; the new art. 97 repeats that date. Art. 14(8) and (10) read the same in the 2009 text and in the consolidation of 1 January 2018. Art. 13(1)(a) of Regulation 883/2004 is context only; its quoted wording dates from an amendment published on 8 June 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for art. 14(8) in the archived text; Regulation (EU) 2026/2359 does not amend it. Only art. 14(10) is replaced from 2 November 2028, and the record states both wordings with their dates. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e807063-b79a-4e34-981a-9bfc50510ff7

- inputSha256: `f1edf4d8e41a3e5ef0f2ad41b69171e638b46e7db7eb76783f16c16946fd964b`
- dependencyDigests: `{"lk-0c983594-9785-4a56-a9bb-6df8d6bef4f3": "b8cd92a78be74d943ebb46c1fd9a148b29199f41a1622a8300024a532ca289d5"}`
- passages: regulation-987-2009/p-7e80022cbe5140351ed85eed (context), regulation-987-2009/p-36d2b74a6f81793c8514ba77 (cited), regulation-987-2009/p-14da2dcabc8480d9c6486e45 (context), regulation-883-2004/p-104fc250d549b287976c612f (context), regulation-883-2004/p-aa0b61fbb52c8888be5777f8 (cited), regulation-883-2004/p-6ac6661fe02f41f701c7f4d5 (context), regulation-883-2004/p-582f62f6ce19353abb0938bb (context), regulation-883-2004/p-47420abef75c7c4b302d1bed (cited), regulation-883-2004/p-929d2bd098fc7acfa2684f06 (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-e6f321eac2307a5e851701cd (context), regulation-2026-2359/p-e858080c59d2258d79be2c2c (cited), regulation-2026-2359/p-881451f6aa8810f620fa97f9 (context), regulation-2026-2359/p-9f47d9262e892844887f5fe9 (context), regulation-2026-2359/p-0058c39a454565d0ed93ac6c (cited), regulation-2026-2359/p-968fa0415d14dd04dbba8acd (context), regulation-2026-2359/p-1c90f872fc4fbe130f1544c3 (cited), regulation-2026-2359/p-622834784ce283d907f058a7 (cited), regulation-2026-2359/p-478800d86fa34979142d7b60 (context), regulation-2026-2359/p-5fe1896c3c753b9515b4eb55 (cited), regulation-2026-2359/p-a5555d1da5d80bd40aa46a69 (context), regulation-2026-2359/p-34d0cc58f341e6b29708001f (context), regulation-2026-2359/p-3777ca83369a0e86a1515a9e (cited), regulation-2026-2359/p-e9f2e843faa93704c5ff6cbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e807063-b79a-4e34-981a-9bfc50510ff7","kind":"definition","title":"Regulation 987/2009 art. 14(1) (wording applying until 1 November 2028): for the posting rule of art. 12(1) of Regulation 883/2004, a person recruited with a view to being posted to another Member State also counts as a posted worker, provided that immediately before starting the employment he or she was already subject to the legislation of the Member State where the employer is established","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"Voor de toepassing van artikel 12, lid 1, van de basisverordening slaat degene"},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"ook op een persoon die is aangeworven met het oog op detachering naar een andere lidstaat"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-36d2b74a6f81793c8514ba77","quote":"onmiddellijk voor het begin van zijn werkzaamheden in loondienst, reeds onderworpen is aan de wetgeving van de lidstaat waar zijn werkgever gevestigd is"},{"id":"e4","sourceId":"regulation-883-2004","passageId":"p-aa0b61fbb52c8888be5777f8","quote":"mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de betrokkene niet wordt uitgezonden om een andere gedetacheerde persoon te vervangen"},{"id":"e5","sourceId":"regulation-883-2004","passageId":"p-47420abef75c7c4b302d1bed","quote":"Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden."},{"id":"e6","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e7","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e8","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e9","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-e858080c59d2258d79be2c2c","quote":"voor een periode van ten minste drie maanden onmiddellijk vóór het begin van zijn of haar werkzaamheden in loondienst, reeds onderworpen was aan de wetgeving van de lidstaat waar de werkgever gevestigd is"},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-e858080c59d2258d79be2c2c","quote":"gedurende in totaal 24 maanden werkzaamheden, al dan niet in loondienst, in een andere lidstaat heeft verricht, met onderbrekingen van niet meer dan twee maanden"},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-e858080c59d2258d79be2c2c","quote":"totdat ten minste twee maanden zijn verstreken na het einde van de vorige periode van werkzaamheden daar"},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-e858080c59d2258d79be2c2c","quote":"In specifieke omstandigheden mag op grond van artikel 16, lid 1, van de basisverordening een afwijking worden verleend."},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-0058c39a454565d0ed93ac6c","quote":"artikel 14, leden 1, 1 bis, 3, 5 bis, 10 en 12;"},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-622834784ce283d907f058a7","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-5fe1896c3c753b9515b4eb55","quote":"De artikelen 87, 87 bis en 87 ter van de basisverordening zijn van toepassing op de onder de toepassingsverordening vallende situaties."},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-1c90f872fc4fbe130f1544c3","quote":"artikelen 92, 93 en 94 bis;"},{"id":"e19","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Artikel 12, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werknemers die zijn uitgezonden naar of personen die werkzaamheden anders dan in loondienst verrichten en die vergelijkbare werkzaamheden verrichten in een andere lidstaat vóór 2 november 2028."},{"id":"e20","sourceId":"regulation-2026-2359","passageId":"p-3777ca83369a0e86a1515a9e","quote":"Aan de in artikel 91, derde alinea, van deze verordening of in artikel 97, tweede alinea, van de toepassingsverordening bedoelde bepalingen kunnen geen rechten worden ontleend vóór de daarin bedoelde relevante datums van toepassing."}],"actor":{"text":"Employer established in a Member State that recruits a person with a view to posting him or her to another Member State, and the institutions applying art. 12(1) of Regulation 883/2004.","evidenceIds":["e1","e2"]},"action":{"text":"For the purposes of art. 12(1) of Regulation 883/2004, the words 'a person who pursues an activity as an employed person in a Member State on behalf of an employer which normally carries out its activities there and who is posted by that employer to another Member State' also cover a person recruited with a view to being posted to another Member State.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Condition: immediately before starting the employment, the person was already subject to the legislation of the Member State in which the employer is established.","evidenceIds":["e3"]},{"text":"Scope: the paragraph applies only for the purposes of art. 12(1) of Regulation 883/2004 and thus only to persons within the personal scope of that Regulation (art. 2(1): nationals of a Member State, stateless persons and refugees residing in a Member State who are or have been subject to the legislation of one or more Member States).","evidenceIds":["e1","e5"]},{"text":"Context, Regulation 883/2004 art. 12(1), as printed in the consolidation of 31 July 2019 (art. 12(1) was amended by Regulation (EU) No 465/2012): the posted person stays subject to the sending State's legislation only if the anticipated duration of the work does not exceed 24 months and he or she is not sent to replace another posted person.","evidenceIds":["e4"]}],"timing":[{"text":"Regulation 987/2009 applies from 1 May 2010 (art. 97). Art. 97 was replaced by Regulation (EU) 2026/2359 (published 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates only for the provisions that regulation amends.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"From 2 November 2028 (Regulation (EU) 2026/2359; new art. 97, second paragraph, point 2(b)) art. 14(1) requires that the recruited person was subject to the legislation of the State where the employer is established for at least three months immediately before starting work. A new art. 14(1 bis), applying from the same date, excludes a further application of art. 12(1) or (2) of Regulation 883/2004 to the same State after the person has worked there for 24 months in total (interruptions of at most two months) until at least two months have passed since the end of the previous period of work there; in specific circumstances a derogation may be granted under art. 16(1) of Regulation 883/2004. No rights can be derived from these provisions before 2 November 2028 (art. 87 ter(1) of Regulation 883/2004).","evidenceIds":["e11","e12","e13","e14","e15","e16","e20"]},{"text":"Transitional: new art. 93 of Regulation 987/2009 (applying from 1 November 2026, new art. 97, second paragraph, point 1(o)) makes arts. 87, 87 bis and 87 ter of Regulation 883/2004 apply to situations under the implementing Regulation; under art. 87 ter(4), art. 12 of Regulation 883/2004 in its wording in force before 1 November 2026 keeps applying to employees posted to, and self-employed persons pursuing similar work in, another Member State before 2 November 2028.","evidenceIds":["e17","e18","e19"]}],"limitations":["Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-36d2b74a6f81793c8514ba77 is art. 14 of Regulation 987/2009; only paragraph 1 is stated here. Paragraph 2 (employer normally carrying out substantial activities) is in lk-986c69ac-3c83-4957-8216-c064250dc5c7; paragraphs 5 to 10 are in other propositions. Regulation 883/2004 art. 12 is cited as context only.","Source: Regulation (EC) No 987/2009 as published (OJ L 284 of 30 October 2009, Dutch text, regulation-987-2009) and the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; the last one before 1 November 2026), which shows the amendments by Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492. Regulation (EU) 2026/2359 (regulation-2026-2359, published 27 October 2026, in force 1 November 2026) replaces art. 97 with staggered application dates; the archived consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) prints wording that applies only from 2 November 2028 without marking it, so it is not cited as current law. EU regulation, directly applicable in Belgium; no national transposition is involved.","Art. 14(1) reads the same in the 2009 text and in the consolidation of 1 January 2018. Art. 87 ter(4) keeps the old art. 12 of Regulation 883/2004 for postings started before 2 November 2028, but the archived texts do not state expressly whether art. 14(1) in its wording before 2 November 2028 also keeps applying to such postings; this stays unknown.","For Flie: relevant to recruiting workers in order to post them abroad and to foreign employers' workers on Belgian sites (A1 attestation and Limosa context). Flie does not determine the applicable legislation and must not present a worker as covered by one State's legislation as a confirmed fact.","LR5 improvement 2026-12-16: split from the compound record lk-757e2ca5-bd6a-4c0c-a228-4eec1f89d570; this record states art. 14(1) and its replacement and new art. 14(1 bis) from 2 November 2028, including the derogation under art. 16(1) of Regulation 883/2004 that the original omitted. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-757e2ca5-bd6a-4c0c-a228-4eec1f89d570","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived texts."},{"type":"DEFINES","target":"lk-0c983594-9785-4a56-a9bb-6df8d6bef4f3","evidenceIds":["e1","e2"],"note":"Art. 14(1) of Regulation 987/2009 extends the posted-worker wording of art. 12(1) of Regulation 883/2004 to persons recruited with a view to posting."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e6","e8"],"note":"Art. 97 of Regulation 987/2009: in force on 1 May 2010; the new art. 97 repeats that date. Art. 14(1) reads the same in the 2009 text and in the consolidation of 1 January 2018. Art. 12(1) of Regulation 883/2004 is context only; its quoted wording dates from an amendment published on 8 June 2012. The transitional rules mentioned under timing apply only from 1 November 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e16","e15"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 14(1) from 2 November 2028 (new art. 97, second paragraph, point 2(b)). The text does not say whether the old art. 14(1) still applies to postings that started before that date."},"verifiedOn":"2026-12-24"}}
```

## lk-caac5b82-d939-4477-ad5a-7b805e347ec7

- inputSha256: `30355d069b30dca91f00cb47589de7c4e4f05c61d7ae5f0bfab586fe2d799e67`
- dependencyDigests: `{}`
- passages: regulation-987-2009/p-4a66efc6ac14c225e90bf9d0 (context), regulation-987-2009/p-c63741b394c1e1a7504945bb (cited), regulation-987-2009/p-8cd099df22692136a0cb592a (context), regulation-987-2009/p-028f40dfd592b6be383566e4 (context), regulation-987-2009/p-b578b7262175ca22893f0d3e (cited), regulation-987-2009/p-8d5425b180f77fa04e981c41 (context), regulation-2026-2359/p-8bd48f146e30ee87d600803c (context), regulation-2026-2359/p-03652d63c24e17e44ded7747 (cited), regulation-2026-2359/p-03efcfb653f1483a0a809f93 (context), regulation-2026-2359/p-3eba7a516d8ad24555e2dd47 (cited), regulation-2026-2359/p-5f855b04f36f14c23623f72a (context), regulation-2026-2359/p-bcf8c9f9d9ee50354c493b2f (context), regulation-2026-2359/p-f30b80ea110fc729dcc4e466 (cited), regulation-2026-2359/p-705b0bf70ec5b9cf8ac465e8 (context), regulation-2026-2359/p-20014a498a4962589e7f25e8 (context), regulation-2026-2359/p-6b9eb206359161fa68cb909a (cited), regulation-2026-2359/p-65e8f8652323fe2fd9c739fe (context), regulation-2026-2359/p-968fa0415d14dd04dbba8acd (context), regulation-2026-2359/p-68e1067af267b77359006e45 (cited), regulation-2026-2359/p-82e1e0fe4d4fb27e23e18b7b (context), regulation-2026-2359/p-1c90f872fc4fbe130f1544c3 (context), regulation-2026-2359/p-622834784ce283d907f058a7 (cited), regulation-2026-2359/p-9f47d9262e892844887f5fe9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-caac5b82-d939-4477-ad5a-7b805e347ec7","kind":"obligation","title":"Regulation 987/2009 art. 16 (wording applying until 1 November 2028): a person working in two or more Member States notifies the institution of the State of residence, which determines the applicable legislation provisionally; the determination becomes definitive two months after the institutions concerned were informed, unless contested","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"Degene die in twee of meer lidstaten werkzaamheden verricht, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat van woonplaats, daarvan in kennis."},{"id":"e2","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"Het aangewezen orgaan van de woonplaats stelt onverwijld de op de betrokkene toepasselijke wetgeving vast"},{"id":"e3","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"Deze aanvankelijke vaststelling heeft een voorlopig karakter."},{"id":"e4","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"wordt definitief binnen twee maanden nadat de door de bevoegde autoriteiten van de betrokken lidstaten aangewezen organen ervan in kennis zijn gesteld"},{"id":"e5","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"tenzij ten minste een van de betrokken organen de door de bevoegde autoriteit van de lidstaat van woonplaats aangewezen organen aan het eind van de periode van twee maanden ervan in kennis stelt dat het nog niet met de vaststelling kan instemmen"},{"id":"e6","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"artikel 6 van de toepassingsverordening is van toepassing"},{"id":"e7","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"stelt de betrokkene onverwijld in kennis"},{"id":"e8","sourceId":"regulation-987-2009","passageId":"p-c63741b394c1e1a7504945bb","quote":"Indien de betrokkene nalaat de in lid 1 vermelde informatie te verstrekken, wordt dit artikel toegepast op initiatief van het door de bevoegde autoriteit van de lidstaat van woonplaats aangewezen orgaan"},{"id":"e9","sourceId":"regulation-987-2009","passageId":"p-b578b7262175ca22893f0d3e","quote":"treedt in werking op 1 mei 2010"},{"id":"e10","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"artikel 97 wordt vervangen door:"},{"id":"e11","sourceId":"regulation-2026-2359","passageId":"p-03652d63c24e17e44ded7747","quote":"Ze treedt in werking op 1 mei 2010."},{"id":"e12","sourceId":"regulation-2026-2359","passageId":"p-3eba7a516d8ad24555e2dd47","quote":"27.10.2026"},{"id":"e13","sourceId":"regulation-2026-2359","passageId":"p-f30b80ea110fc729dcc4e466","quote":"Deze verordening treedt in werking op de eerste dag van de maand na de datum van bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e14","sourceId":"regulation-2026-2359","passageId":"p-6b9eb206359161fa68cb909a","quote":"Die informatie kan ook door de werkgever namens de betrokkene worden verstrekt."},{"id":"e15","sourceId":"regulation-2026-2359","passageId":"p-6b9eb206359161fa68cb909a","quote":"Als het aangewezen orgaan van de woonplaats vaststelt dat de wetgeving van een andere lidstaat van toepassing is, is de vaststelling voorlopig"},{"id":"e16","sourceId":"regulation-2026-2359","passageId":"p-6b9eb206359161fa68cb909a","quote":"brengt de betrokkene en zijn of haar werkgever daarvan onverwijld op de hoogte."},{"id":"e17","sourceId":"regulation-2026-2359","passageId":"p-68e1067af267b77359006e45","quote":"artikel 16, leden 1, 2, 3 en 5;"},{"id":"e18","sourceId":"regulation-2026-2359","passageId":"p-622834784ce283d907f058a7","quote":"de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:"}],"actor":{"text":"Person who pursues activities in two or more Member States (art. 13 of Regulation 883/2004).","evidenceIds":["e1"]},"action":{"text":"Notifies the institution designated by the State of residence, which without delay determines the applicable legislation provisionally and informs the institutions of each State where activities are pursued.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Disagreement between institutions is settled by agreement; meanwhile art. 6 (provisional application) applies.","evidenceIds":["e6"]}],"exceptions":[{"text":"If the person does not notify, the institution of the State of residence applies the procedure on its own initiative once it learns of the situation.","evidenceIds":["e8"]}],"timing":[{"text":"The provisional determination becomes definitive two months after the institutions concerned were informed, unless an institution reports by the end of those two months that it cannot yet agree or takes a different view.","evidenceIds":["e4","e5"]},{"text":"The institution of the State whose legislation is declared applicable informs the person without delay; applies from 1 May 2010. Art. 97 was replaced by Regulation (EU) 2026/2359 (published on 27 October 2026, in force on the first day of the following month, 1 November 2026); the new art. 97 keeps entry into force on 1 May 2010 and sets later application dates for the provisions that regulation amends.","evidenceIds":["e7","e9","e10","e11","e12","e13"]},{"text":"From 2 November 2028 (Regulation (EU) 2026/2359; new art. 97, second paragraph, point 2(d)) art. 16(1) to (3) and (5) are replaced: the employer may give the information on the person's behalf; the determination is provisional only where the institution of the State of residence finds another State's legislation applicable; and the person and his or her employer are informed of the determination.","evidenceIds":["e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-4f27bd7e883c740b308cd11bea38a1b8. Passage p-c63741b394c1e1a7504945bb is art. 16 in the original 2009 wording.","Source: Regulation (EC) No 987/2009 as originally published (OJ L 284 of 30 October 2009, Dutch text; title passage p-09865cf122d02e3395ece789). Art. 97 (context passage p-b578b7262175ca22893f0d3e) originally set entry into force on 1 May 2010. Checked 8 December 2026: the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; according to EUR-Lex the last one before 1 November 2026) is the current wording and lists the amending Regulations (EU) No 1244/2010, 465/2012, 1224/2012, 1372/2013, 1368/2014 and 2017/492; the consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) adds Regulation (EU) 2026/2359 (regulation-2026-2359, in force 1 November 2026), which replaces art. 97 with staggered application dates. That 2026 consolidation already prints wording that applies only from 2 November 2028 (for example arts. 14 to 16) without marking it as not yet applicable, so it is not cited here as current law. Regulation 883/2004 is archived in versions consolidated to 31 July 2019 and to 1 November 2026.","EU regulation, directly applicable in every Member State (art. 97); no national transposition or binding royal decree is involved.","Art. 16 reads the same in the 2009 text and in the consolidation of 1 January 2018; until 2 November 2028 art. 16(1) names only the person as notifier, and from that date the employer may notify on the person's behalf (see timing). National procedure was not checked.","For Flie: a worker working regularly in Belgium and another State (for example a frontier worker on Belgian and foreign sites) may have a provisional, not definitive, applicable legislation; show the status as provided by the administrator, not as a Flie conclusion.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e9","e11"],"note":"Art. 97 of Regulation 987/2009: in force on 1 May 2010; the new art. 97 repeats that date. Art. 16 reads the same in the 2009 text and in the consolidation of 1 January 2018."},"applicationUntil":{"status":"KNOWN","value":"2028-11-02","evidenceIds":["e18","e17"],"note":"Exclusive end: the last day is 1 November 2028. Regulation (EU) 2026/2359 replaces art. 16(1) to (3) and (5) from 2 November 2028 (new art. 97, second paragraph, point 2(d)). The worker still has to notify, but the employer may then do so for the worker. Art. 16(4) (agreement between institutions) and (6) (procedure on the institution's own initiative), stated as condition and exception, are not replaced and go on with the new wording."},"verifiedOn":"2026-12-24"}}
```

## lk-dddbc857-1eda-4a2d-b6af-035c8a85a150

- inputSha256: `8f596a20e1a850a65abbe7d2654ed768270c0b121a271e76d04007464cea31d2`
- dependencyDigests: `{}`
- passages: rsz-client-report-about/p-677b5347d45df1aa48182103 (context), rsz-client-report-about/p-5a8996b0c22714f4ce766b53 (cited), rsz-client-report-about/p-3767af5c3abf2bdb193647fd (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dddbc857-1eda-4a2d-b6af-035c8a85a150","kind":"reference","title":"RSZ guidance (not law), for Checkinatwork as it works until 31 December 2026 (legal date; RSZ guidance: until 31 March 2027): the Limosa-1 receipt carries a QR code usable to register construction workers in Checkinatwork","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"rsz-client-report-about","passageId":"p-5a8996b0c22714f4ce766b53","quote":"Sinds 1 maart 2014 bevat het meldingsbewijs L1 een QR-code."},{"id":"e2","sourceId":"rsz-client-report-about","passageId":"p-5a8996b0c22714f4ce766b53","quote":"Daarmee kunt u personen die werken in onroerende staat uitvoeren, op een eenvoudige manier registreren in Checkinatwork."},{"id":"e3","sourceId":"rsz-client-report-about","passageId":"p-5a8996b0c22714f4ce766b53","quote":"Vanaf 14 april 2015 bevat de QR-code ook de belangrijkste gegevens uit de Limosamelding."},{"id":"e4","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e5","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e6","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."}],"actor":{"text":"Per RSZ guidance (INSTRUCTION): a user registering persons who carry out work on immovable property in Checkinatwork.","evidenceIds":["e2"]},"action":{"text":"Per RSZ guidance: the QR code on the L1 receipt can be used to register such persons in Checkinatwork simply.","evidenceIds":["e1","e2"]},"timing":[{"text":"Per RSZ guidance: the L1 receipt contains a QR code since 1 March 2014; since 14 April 2015 the QR code also contains the main data of the Limosa declaration.","evidenceIds":["e1","e3"]},{"text":"This use of the QR code belongs to the registration rules that apply until 31 December 2026: the new rules on arrival and departure registration (Programme Act of 30 May 2026, title 6, chapter 1) start on 1 January 2027 under art. 8 of the royal decree of 16 September 2026. The RSZ portal (guidance) says that the new duty starts only on 1 April 2027. Whether the QR code can still be used after the change is unknown.","evidenceIds":["e4","e5","e6"]}],"limitations":["RSZ web guidance (INSTRUCTION, not law). The accepted means of registration are set by the royal decree of 11 February 2014, as amended in 2026, and by the Programme Act of 30 May 2026. No archived text says whether the L1 QR code is accepted for arrival and departure registration from 2027.","The QR code's data format and how to read it are not documented in this source; Flie must not parse or rely on it without the official specification.","Research proposition only, not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-04-14","evidenceIds":["e3","e1"],"note":"Latest start among the parts stated: since this date the QR code also contains the main data of the Limosa declaration. The QR code itself has been on the receipt since 1 March 2014. Both dates come from the RSZ page (guidance)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e5","e6"],"note":"Exclusive. Legal date on which the new registration rules start. RSZ guidance gives 1 April 2027 instead; the company decides which date it follows."},"verifiedOn":"2026-12-24"}}
```

## lk-3691f42e-f556-40b2-a0a9-1c94070b1e29

- inputSha256: `5ff6617ecae1d2171f4b957d626ef4e7ad18fec45e63eeb440fd35b678b265ef`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-09a5ac69824980da71a847e5 (context), rva-infoblad-e21-construction-economic/p-f19f75b0b9a7b0f32915d0ce (cited), rva-infoblad-e21-construction-economic/p-fd831696a1c73c66baea3c4e (context), rva-infoblad-e21-construction-economic/p-317e39eb9ea6fd7012be9267 (cited), rva-infoblad-e21-construction-economic/p-879fd3386b558db11de6aacb (context), rva-temporary-unemployment-annual-holiday-closure/p-df07fb666ec144eed12e56c5 (context), rva-temporary-unemployment-annual-holiday-closure/p-19e5256b50b51aca19071ddd (cited), rva-temporary-unemployment-annual-holiday-closure/p-17888de10873ab030c9676ec (context), rva-temporary-unemployment-annual-holiday-closure/p-ad687790dbb8a4d023c4379e (context), rva-temporary-unemployment-annual-holiday-closure/p-512bd9c3e22b6cf653a665d0 (cited), rva-temporary-unemployment-annual-holiday-closure/p-fbdb363ed063f879cc3272ed (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-61292c06fad2226bc6f4697f (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-295a6f0470d923c044599f68 (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-4e098df50599688f92a6bead (context), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-812fe9f7a409deebd81e398c (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0e36fd19f5dd32cc86834555 (cited), temporary-unemployment-control-card-ministerial-decree-2024-07-09/p-0d48b25fa138422896be386c (context), unemployment-royal-decree-1991/p-d2f1e064e42830a43ce243e0 (context), unemployment-royal-decree-1991/p-87c7db0c17cf41ba5492a5b3 (cited), unemployment-royal-decree-1991/p-f661ed3f874831db8177a53d (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-5b101acbb74670513a040b8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3691f42e-f556-40b2-a0a9-1c94070b1e29","kind":"obligation","title":"Historical (temporary unemployment before 1 January 2025, or until the end of the 2025 transition at the latest): construction worker's duties on a paper control card C3.2A-bouw (royal decree of 25 November 1991, art. 71, first paragraph and the paragraph on PC 124 workers; RVA E21 guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f19f75b0b9a7b0f32915d0ce","quote":"De arbeider moet altijd in het bezit zijn van de controlekaart gedurende de hele maand en moet ze voorleggen aan een sociaal inspecteur wanneer deze erom verzoekt."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f19f75b0b9a7b0f32915d0ce","quote":"Zo moet hij alle arbeidsprestaties aanduiden (vóór de aanvang van het werk), ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door loon."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f19f75b0b9a7b0f32915d0ce","quote":"Aan het einde van de maand, indien de arbeider tijdelijk werkloos is gesteld, moet hij zijn controlekaart indienen bij zijn uitbetalingsinstelling (HVW, SYNOVA, ACV, ABVV)."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-317e39eb9ea6fd7012be9267","quote":"Als de arbeider doorhalingen heeft aangebracht op zijn controlekaart C3.2A-bouw, mag u hem geen nieuwe kaart afleveren."},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-317e39eb9ea6fd7012be9267","quote":"In principe zijn geschrapte, doorgehaalde, met typex verbeterde, fout of dubbelzinnig ingevulde dagen op de controlekaart niet vergoedbaar. De directeur van het werkloosheidsbureau kan evenwel de dagen vergoedbaar verklaren indien de arbeider te goeder trouw is en het enkel gaat om een materiële vergissing."},{"id":"e6","sourceId":"rva-temporary-unemployment-annual-holiday-closure","passageId":"p-19e5256b50b51aca19071ddd","quote":"Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen."},{"id":"e7","sourceId":"rva-temporary-unemployment-annual-holiday-closure","passageId":"p-19e5256b50b51aca19071ddd","quote":"Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u verder papieren controlekaarten C3.2A overhandigen aan de werknemers."},{"id":"e8","sourceId":"rva-temporary-unemployment-annual-holiday-closure","passageId":"p-512bd9c3e22b6cf653a665d0","quote":"Laatste update: 15.01.2026"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-a207500da48dcebe32b0579d","quote":"De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing"},{"id":"e10","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e11","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025, indien gelijktijdig is voldaan aan de volgende voorwaarden:"},{"id":"e12","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"niet langer toe gehouden is aan de werknemer een papieren controlekaart af te leveren"},{"id":"e13","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e14","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ce4dbde25e4ffa6388fe6d64","quote":"Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comit"},{"id":"e15","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-812fe9f7a409deebd81e398c","quote":"In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:"},{"id":"e16","sourceId":"temporary-unemployment-control-card-ministerial-decree-2024-07-09","passageId":"p-0e36fd19f5dd32cc86834555","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"in het bezit zijn van een controlekaart vanaf de eerste effectieve werkloosheidsdag van de maand tot de laatste dag van de maand en deze bij zich bewaren;"},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn controlekaart invullen met onuitwisbare inkt overeenkomstig de richtlijnen verstrekt door de Rijksdienst;"},{"id":"e19","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"voor de aanvang van de activiteit bedoeld in artikel 45, hiervan melding maken op zijn controlekaart met onuitwisbare inkt;"},{"id":"e20","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn controlekaart onmiddellijk voorleggen bij elke vordering door een daartoe bevoegd persoon;"},{"id":"e21","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn controlekaart ondertekenen en aan zijn uitbetalingsinstelling overmaken."},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"de in het eerste lid vermelde verplichtingen altijd naleven, ongeacht of er al of niet een werkelijke schorsing van de arbeidsovereenkomst"},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter."},{"id":"e24","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"(4)<KB 2024-07-09/07, art. 1, 326; Inwerkingtreding : 01-01-2025>"},{"id":"e25","sourceId":"unemployment-royal-decree-1991","passageId":"p-87c7db0c17cf41ba5492a5b3","quote":"(1)<KB 2009-05-31/05, art. 1, 183; Inwerkingtreding : 01-07-2009>"},{"id":"e26","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-61292c06fad2226bc6f4697f","quote":"in het derde lid, dat het vierde lid wordt"},{"id":"e27","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-61292c06fad2226bc6f4697f","quote":"tussen het tweede en het derde lid wordt een nieuw lid ingevoegd"}],"actor":{"text":"A worker of an employer under the joint committee for construction (PC 124) who, as a temporarily unemployed worker, met the control duties of art. 71 of the royal decree of 25 November 1991 on a paper control card (called C3.2A-bouw in RVA guidance); and, in the guidance only, the employer as regards replacement cards.","evidenceIds":["e17","e22","e1","e4"]},"action":{"text":"Legislation (royal decree of 25 November 1991, art. 71, first paragraph; its items 1° and 3° to 6° carry no amendment marker after 2005): to receive benefits the worker had to hold a control card from the first effective unemployment day of the month to the last day and keep it with him, fill it in with indelible ink following the RVA's instructions, record any activity within art. 45 on it in indelible ink before starting it, show it at once when a competent person asked for it, and sign it and send it to the payment institution. Under the paragraph on PC 124 workers (the fourth until 31 December 2024, the fifth since then) a worker of a PC 124 employer had to meet these duties always, whether or not the contract was actually suspended. Guidance (RVA leaflet E21, INSTRUCTION) describes the same duties for the paper card: carry it all month, show it to a social inspector, record all work before starting it and also sickness, holiday and paid non-worked days, and hand it to the payment institution at month end if placed in unemployment. For temporary unemployment this paper form is historical; see timing.","evidenceIds":["e17","e18","e19","e20","e21","e22","e1","e2","e3","e26","e27"]},"exceptions":[{"text":"Guidance only (E21, historical paper procedure, not a provision of the decree): the employer may not issue a new card because the worker made crossings-out; struck-through, crossed-out, corrected or ambiguously completed days are in principle not compensable, but the director of the unemployment office may declare them compensable where the worker acted in good faith and it is only a material error.","evidenceIds":["e4","e5"]},{"text":"Guidance (RVA employer page on annual-holiday closure, INSTRUCTION, updated 15 January 2026): since 1 January 2025 paper control cards C3.2A are no longer handed out, except by employers under joint committee 327 (custom-work companies); construction is not named. The binding exclusion is art. 6 of the royal decree of 9 July 2024 (see timing).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Legislation: from 1 January 2025 art. 71ter, § 4, of the royal decree of 25 November 1991, as replaced by art. 2 of the royal decree of 9 July 2024, requires a temporarily unemployed worker claiming benefits under arts. 106, 107 or 108 to meet the art. 71 duties through an electronic application, and art. 71 (as amended by art. 1 of the same decree from 1 January 2025) makes items 1° and 5° of its first paragraph (holding and showing the card) inapplicable to a worker who uses that application. The ministerial decree of 9 July 2024 repealed arts. 83 to 86bis of the ministerial decree of 26 November 1991 from the same date. For temporary unemployment the paper-card duties described here therefore apply to periods before 1 January 2025; the current rule is in lk-d5c114f0-b082-438b-b34c-d15747e36503.","evidenceIds":["e9","e10","e23","e24","e15","e16"]},{"text":"Transition (royal decree of 9 July 2024, art. 7, §§ 2 to 4): arts. 71, 71ter, 137, 138bis and 154 of the royal decree of 25 November 1991 as applicable before 1 January 2025 stayed applicable to temporary unemployment until 30 June 2025 only where an employer's reasoned request to use paper cards was granted by the unemployment office or the worker gave the notices of § 3; the Minister could replace 30 June 2025 by a date not later than 31 December 2025 (whether he did is unknown: no such ministerial decision is archived). Where those conditions are not met, the RVA tells worker and employer that the employer is no longer bound to deliver a paper control card. Art. 6 excludes only employers and workers of the joint committee for sheltered, social and custom workshops; construction is not excluded. From 1 January 2026 no paper-card transition can apply to a construction worker.","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["INSTRUCTION source: RVA/ONEM employer information leaflet E21 on temporary unemployment for economic reasons in construction (archived page, update of 18 March 2025). It is administrative guidance describing RVA practice, not legislation. LR5 improvement 2026-12-16: the binding text now leads; art. 71 of the royal decree of 25 November 1991 (Justel consolidated text) and the royal and ministerial decrees of 9 July 2024 were read for this proposition; art. 51 of the Act of 3 July 1978 and the PC 124 royal decree of 30 July 2010 are not needed for the control-card duties and were not re-read.","Partly answered on 2026-12-08: RVA's employer page on temporary unemployment for annual-holiday closure (rva-temporary-unemployment-annual-holiday-closure, INSTRUCTION, 'Laatste update: 15.01.2026') repeats that paper control cards C3.2A may no longer be handed out since 1 January 2025 and names one exception only: employers under joint committee 327 (sheltered-work companies) may keep handing them out. Construction (PC 124) is not named, so the paper-card C3.2A-bouw procedures described in leaflet E21 are legacy text for construction; since 10 December 2026 this is confirmed by legislation (royal decree of 9 July 2024, art. 7), see the exception added then. Art. 71ter, § 4 of the royal decree of 25 November 1991 (legislation, wording in force 1 January 2025) requires temporarily unemployed workers to meet their control duties through the electronic application (see lk-d5c114f0-b082-438b-b34c-d15747e36503).","The current version of leaflet E21 and later RVA updates were not verified. LR5 improvement 2026-12-16: the consolidated decree text of art. 71 was read; it shows no amendment to items 1° and 3° to 6° of the first paragraph after the royal decree of 5 March 2006, so the archived wording is taken to be the wording that applied before 1 January 2025; the content of the paragraph deleted on 1 January 2025 ('[4 ...]4') is not shown and is unknown.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the legal basis is now archived and read: the royal decree of 9 July 2024 (temporary-unemployment-control-card-royal-decree-2024-07-09, arts. 1 to 7) and the ministerial decree of 9 July 2024 (temporary-unemployment-control-card-ministerial-decree-2024-07-09, arts. 1 and 2), both in force 1 January 2025. They confirm the 1 January 2025 start and show a paper-card transition that ended on 30 June 2025 or, if the Minister moved it, at the latest on 31 December 2025 (whether the Minister did so was not checked). The decree words the employer side as the end of a duty ('niet langer toe gehouden') to deliver paper cards; the guidance words it as a prohibition ('niet meer mag afleveren'); a difference in wording, recorded here only. Whether the repealed arts. 83 to 86bis are exactly the paper-card rules for construction was not checked against their former wording; the repeal of art. 137, § 1, 2°, a), of the royal decree is shown in its consolidated text but the former wording was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-01","evidenceIds":["e25","e22"],"note":"Start of the paragraph under which PC 124 workers always had to meet these duties (Justel note under art. 71: royal decree of 31 May 2009, art. 1, not archived). The card duties of the first paragraph are older. The RVA leaflet gives no start date for its practice on replacement cards and corrections."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e9"],"note":"Exclusive. Since this date temporarily unemployed workers use the electronic application (royal decree of 9 July 2024, arts. 2 and 7, § 1). See transitional for the paper cards still allowed in 2025."},"transitional":[{"text":"Under the conditions of art. 7, §§ 2 and 3, of the royal decree of 9 July 2024 the former rules on the paper card stayed applicable to temporary unemployment until 30 June 2025. The Minister could move that date to 31 December 2025 at the latest; whether this happened is unknown.","evidenceIds":["e11","e13"]}],"verifiedOn":"2026-12-24"}}
```

## lk-93840ebb-18f3-471a-9239-648fb316e55e

- inputSha256: `1dcbeea89e04c7e0f8fc321152190d4d9f6e310a26c675ac74950f2840c0efd0`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-ac6a5c83c6e711fb917beb0c (context), rva-infoblad-e21-construction-economic/p-dbe8f50729c751c6e899bbb3 (cited), rva-infoblad-e21-construction-economic/p-87ed820d177a7af60da274bc (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-a207500da48dcebe32b0579d (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ad82bdd618fcca0120e2e2fd (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-88dc21c9f1afd68c8a069119 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-ce4dbde25e4ffa6388fe6d64 (context), temporary-unemployment-control-card-royal-decree-2024-07-09/p-65314ef2051f38a3b72de3a2 (cited), temporary-unemployment-control-card-royal-decree-2024-07-09/p-f02a2257cbb6323fe11f64db (context), rva-infoblad-e21-construction-economic/p-49882846ac00eaedca2f03d0 (cited), rva-infoblad-e21-construction-economic/p-3019e6e016934a4af25ffb6e (cited), rva-infoblad-e21-construction-economic/p-2f273a14f3dcaf03d81b62f5 (context), rva-infoblad-e21-construction-economic/p-69425b5636551174b110db5d (context), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (cited), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (context), rva-infoblad-e74-control-card-employer/p-bc0ab1a17e0a83c65aa94582 (context), rva-infoblad-e74-control-card-employer/p-f237b016298533304eb7da0e (cited), rva-infoblad-e74-control-card-employer/p-4bbc12c9ece54411245580b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93840ebb-18f3-471a-9239-648fb316e55e","kind":"obligation","title":"Historical RVA guidance (E21), not law, for construction employers during the paper-card transition of 2025 (until 30 June 2025): for a new worker using the electronic control card eC3.2, E21 told the employer to state the dummy numbers 1212 (month of hiring) and 1313 (following month) in the DIMONA declaration; whether this is still asked is unknown","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-dbe8f50729c751c6e899bbb3","quote":"Opmerking: indien de werknemer gebruik maakt van een elektronische controlekaart eC3.2, dan vermeldt u in de DIMONA-aangifte voor de maand van indiensttreding en de volgende maand de volgende dummy nummers: nummer 1212 (voor de maand van indiensttreding) en nummer 1313 (voor de daaropvolgende maand)."},{"id":"e2","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-ad82bdd618fcca0120e2e2fd","quote":"paragraaf 4 wordt opgeheven."},{"id":"e3","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"Dit besluit treedt in werking op 1 januari 2025."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-3019e6e016934a4af25ffb6e","quote":"Maandelijks afleveren van een controlekaart C3.2A-bouw aan de arbeiders (alleen onder de twee bovengenoemde uitzonderingen)"},{"id":"e5","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:"},{"id":"e6","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren."},{"id":"e7","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-49882846ac00eaedca2f03d0","quote":"Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers."},{"id":"e8","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"van toepassing op de werkgevers en de werknemers in geval van tijdelijke werkloosheid tot en met 30 juni 2025"},{"id":"e9","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"de in de paragrafen 2 en 3 vermelde datum van 30 juni 2025 vervangen door een datum die niet mag gelegen zijn na 31 december 2025."},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-071a909650e11a48bed6edf4","quote":"de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;"},{"id":"e12","sourceId":"rva-infoblad-e74-control-card-employer","passageId":"p-f237b016298533304eb7da0e","quote":"Voortaan moet de controlekaart tijdelijke werkloosheid elektronisch worden ingevuld."},{"id":"e13","sourceId":"rva-infoblad-e74-control-card-employer","passageId":"p-f237b016298533304eb7da0e","quote":"Laatste update : 1.07.2026"},{"id":"e14","sourceId":"temporary-unemployment-control-card-royal-decree-2024-07-09","passageId":"p-65314ef2051f38a3b72de3a2","quote":"die niet mag gelegen zijn na 31 december 2025."}],"actor":{"text":"Construction (PC 124) employer hiring a manual worker who uses the electronic control card eC3.2, as addressed by RVA leaflet E21 within its section on monthly delivery of paper control cards C3.2A-bouw, which the leaflet limits to its two exceptions: the transition (paper cards until 30 June 2025 at the latest) and PC 327 employers (a joint committee other than PC 124). For a PC 124 employer after the transition, E21 gives no applicable instruction.","evidenceIds":["e1","e4","e5","e6","e7"]},"action":{"text":"Stated in the DIMONA declaration, for the month of hiring and the following month, the dummy numbers 1212 (month of hiring) and 1313 (following month).","evidenceIds":["e1"]},"conditions":[{"text":"E21 places the remark in the section headed 'monthly delivery of a control card C3.2A-bouw to the workers (only under the two above-mentioned exceptions)'; the two exceptions are the transition, under which paper cards could be delivered until 30 June 2025 at the latest, and employers under PC 327 (sheltered-work companies), which may continue indefinitely.","evidenceIds":["e1","e4","e5","e6","e7"]},{"text":"The binding transition: art. 7, § 2 and § 3, of the royal decree of 9 July 2024 keeps arts. 71, 71ter, 137, 138bis and 154 of the unemployment royal decree in their earlier version, on conditions, until 30 June 2025; art. 7, § 4, lets the Minister replace that date with one no later than 31 December 2025. Whether the Minister did so is not shown by an archived text.","evidenceIds":["e8","e9"]},{"text":"The DIMONA royal decree of 5 November 2002, art. 5, 1°, still requires a PC 124 employer to state the numbers of the cards referred to in art. 137, § 4, second paragraph, of the unemployment royal decree; art. 137, § 4, was repealed by art. 3, 4°, of the royal decree of 9 July 2024, in force 1 January 2025. Whether DIMONA still requires card numbers, or these dummy numbers, after the transition is not shown by an archived binding text and is unknown.","evidenceIds":["e10","e11","e2","e3"]}],"timing":[{"text":"For construction employers E21 limits the section with this remark to the transition, until 30 June 2025 at the latest. The binding text let the Minister move that date to 31 December 2025 at the latest. The RVA leaflet E74 of 1 July 2026 says that the card must be completed electronically and names only PC 327 as an exception.","evidenceIds":["e4","e6","e8","e14","e12","e13"]}],"limitations":["Split in LR5 from lk-e632ade7-0feb-42ef-800d-b927f381e9c9; passages: p-dbe8f50729c751c6e899bbb3, p-3019e6e016934a4af25ffb6e and p-49882846ac00eaedca2f03d0 (leaflet E21, guidance), p-ad82bdd618fcca0120e2e2fd and p-65314ef2051f38a3b72de3a2 (royal decree of 9 July 2024, arts. 3 and 7), p-9da2fa795c9dced0061bb348 (DIMONA royal decree 2002, art. 5).","Guidance only: RVA leaflet E21 (rva-infoblad-e21-construction-economic, archived update of 18 March 2025) is administrative guidance (INSTRUCTION), not law. The dummy numbers are an RVA/DIMONA practice; their legal basis was not found and is unknown. The DIMONA royal decree's card-number item for PC 124 employers and its link to the repealed art. 137, § 4, are recorded in lk-e4957e58-817e-4dd6-b01e-abfd13b62785, which leaves open whether the item still applies.","Currency: the archived E21 update (18 March 2025) predates the end of the transition and gives the dummy numbers only inside its paper-card section limited to the transition and PC 327; it does not show that the practice continues for PC 124 employers. The current RSZ/ONSS DIMONA instructions and technical glossary were not checked; the practice after the transition is unknown (possibly historical).","For Flie: Flie does not file DIMONA declarations; this is context for the company or its social secretariat. Never report a DIMONA as accepted without the institution's positive confirmation.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-e632ade7-0feb-42ef-800d-b927f381e9c9","evidenceIds":["e1"],"note":"Atomic successor: the DIMONA dummy-number practice for eC3.2 users (guidance E21)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e3","e4","e5"],"note":"Start of the transition to which E21 limits this section for construction employers (royal decree of 9 July 2024, art. 7). The remark itself may be older; E21 does not date it."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e6","e4","e8"],"note":"Exclusive, from the last day that E21 gives for the transition, 30 June 2025. If the Minister extended the transition, which is not archived, it ended on 31 December 2025 at the latest. Whether DIMONA still asks for these numbers after the transition is unknown."},"verifiedOn":"2026-12-24"}}
```

## lk-82b067c1-a315-410e-8251-29fd9f09288d

- inputSha256: `5a4ec3a26a9500cc67fa3d374684460f363094e5172e9208315929b005b38ef0`
- dependencyDigests: `{}`
- passages: rva-temporary-unemployment-wage-ceiling-t66/p-77a5d4c15cc277916d26ea88 (context), rva-temporary-unemployment-wage-ceiling-t66/p-0a11205bdfa64dbc42859f72 (cited), rva-temporary-unemployment-wage-ceiling-t66/p-21128e7e785526e33b96000b (context), employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (cited), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (context), employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-bcad87965378cd70d1d1d41e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-ab474cfd3cc8fbfc187a0722 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-2278a1d7feb7f14b6f3e023d (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-5d3e6c0d481ab798eb129a96 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-14ee0df5c90e16f0410052f6 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-8fafc9570489895d4a059535 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-66ddfb44c7d0cad29350e9a2 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82b067c1-a315-410e-8251-29fd9f09288d","kind":"reference","title":"RVA leaflet T66 (guidance, not law) on the employer supplements during temporary unemployment, mapped to the Act of 3 July 1978: art. 51, section 8 (manual workers on technical-disruption, bad-weather or economic unemployment, at least EUR 2 a day) and art. 29 (EUR 5 a day, index-linked, any temporary unemployment except force majeure); the binding rules are held in their own records","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Si vous êtes un ouvrier et vous êtes mis en chômage temporaire pour accident technique, intempéries ou manque de travail pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire."},{"id":"e2","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant minimal du supplément s'élève à 2 € par jour de chômage."},{"id":"e3","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge d’un fonds de sécurité d’existence."},{"id":"e4","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"l’article 29 de la loi du 3 juillet 1978 relative aux contrats de travail prévoit que vous avez (*)droit à une indemnité supplémentaire de 5 € (montant de base non indexé) pour chaque jour couvert par une allocation de chômage temporaire"},{"id":"e5","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant de base de 5 € est lié à l'indice-pivot en vigueur au 1er janvier 2024."},{"id":"e6","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Vous avez droit à ce supplément pour tous les types de chômage temporaire, à l’exception du chômage temporaire pour force majeure."},{"id":"e7","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Si votre salaire mensuel brut n’est pas supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du premier jour de chômage"},{"id":"e8","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"vous avez droit à ce supplément à partir du 27e jour de chômage temporaire dans la même année calendrier et auprès du même employeur."},{"id":"e9","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Pour le comptage des jours de chômage temporaire, l’on ne tient pas compte des jours de chômage temporaire pour force majeure."},{"id":"e10","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge du Fonds de sécurité d’existence."},{"id":"e11","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"(*) Exception : Votre employeur ne doit pas payer ce supplément si une CCT garantit un pourcentage du salaire en cas de chômage temporaire"},{"id":"e12","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant minimal du supplément s'élève à 5 € par jour de chômage."},{"id":"e13","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"La Commission des plans d’entreprise peut autoriser une dérogation au montant minimum de 5 €, mais celui-ci ne peut pas être inférieur à 2 € par jour."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e22","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3"},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester"},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e26","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-ab474cfd3cc8fbfc187a0722","quote":"De vergoeding bedoeld in artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten (hierna \"wettelijke vergoeding\" genoemd) wordt uitbetaald door"},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e28","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"betaalt de werkgever de wettelijke vergoeding aan de arbeider."},{"id":"e29","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"De door de werkgever te betalen vergoeding bedraagt minimum 2 EUR per dag tijdelijke werkloosheid."},{"id":"e30","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-5d3e6c0d481ab798eb129a96","quote":"vordert Constructiv van de werkgever, binnen de perken zoals hierna bepaald, de terugbetaling van de bij artikel 13 bedoelde wettelijke vergoedingen"},{"id":"e31","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-5d3e6c0d481ab798eb129a96","quote":"Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);"},{"id":"e32","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-8fafc9570489895d4a059535","quote":"15 EUR/dag vanaf de 36ste tot en met de 44ste dag"},{"id":"e33","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-8fafc9570489895d4a059535","quote":"30 EUR/dag vanaf de 45ste tot en met de 60ste dag."},{"id":"e34","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e37","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>"}],"actor":{"text":"Worker on temporary unemployment, to whom leaflet T66 is addressed; the payment duties it describes fall on the employer under arts. 29 and 51, section 8, of the Act, unless a generally binding agreement charges the subsistence-security fund.","evidenceIds":["e1","e17","e27"]},"action":{"text":"Reference record, stating no rule of its own. The leaflet tells the worker of two supplements on top of the temporary-unemployment benefit, and both match the Act: the supplement of art. 51, section 8 (at least EUR 2 per day not worked, also for arts. 49 and 50) and the additional allowance of art. 29 (EUR 5 per day covered by a temporary-unemployment benefit). The binding rules lead and are held as atomic records: art. 51, section 8, in lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4 and, for joint committee 124, lk-829a947b-1d97-4472-94db-ac9edd53818f; art. 29 in lk-ac81ed72-edfd-432d-9177-a8d669016410 and lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2; the white-collar supplement of art. 77/4, section 7, in lk-5d00c73c-8c45-4903-be37-16048a905d2f.","evidenceIds":["e1","e2","e4","e19","e20","e14"]},"conditions":[{"text":"Art. 51, section 8 (binding): the manual worker is entitled to a supplement of at least EUR 2 per day not worked, also where art. 49 or art. 50 applies; the employer pays it unless a generally binding agreement charges the subsistence-security fund. Leaflet T66 states the same EUR 2 minimum and fund exception for manual workers on technical-disruption, bad-weather or economic unemployment.","evidenceIds":["e19","e20","e27","e1","e2","e3"]},{"text":"Art. 29 (binding, in force from 1 January 2024): every worker entitled to temporary-unemployment benefits, except for force majeure, is entitled to EUR 5 per covered day, linked to the pivot index of 1 January 2024; from the first day where the monthly wage does not exceed EUR 4,000 (adjusted yearly under art. 131), otherwise from the 27th day of temporary unemployment in the same year with the same employer, force-majeure days not counted. Leaflet T66 states the same base amounts and counting, with 'calendar year'.","evidenceIds":["e14","e15","e16","e21","e4","e5","e6","e7","e8","e9"]},{"text":"Joint committee 124, from 1 October 2025 to 30 September 2027 (agreement of 5 February 2026, made generally binding by the royal decree of 22 October 2026): the art. 51, section 8 'statutory indemnity' is paid by the payment institutions named in Constructiv's statutes within the agreement's limits (art. 13); for days of suspension under arts. 49, 50 or 51 for which Constructiv pays neither a frost or construction allowance nor the statutory indemnity, the employer pays it, at least EUR 2 a day (art. 14, c); detail in lk-829a947b-1d97-4472-94db-ac9edd53818f. No archived generally binding agreement was found that charges the art. 29 allowance to the sector fund; this rests on a search of the saved agreement only, so whether any other agreement does so stays unknown.","evidenceIds":["e26","e28","e29","e17","e34"]},{"text":"Joint committee 124, recovery, from 1 October 2025 to 30 September 2027 (agreement of 5 February 2026, art. 15): Constructiv recovers from the employer the statutory indemnities its payment institutions paid where more than 24 days of bad-weather or more than 24 days of economic unemployment (six-day week) were indemnified in the service year, frost periods not counted, and for economic unemployment adds EUR 15 a day from the 36th to the 44th day and EUR 30 a day from the 45th to the 60th day. So in construction the employer may bear the art. 51, section 8 cost even where the fund pays it first.","evidenceIds":["e30","e31","e32","e33","e34"]}],"exceptions":[{"text":"Art. 51, section 8, and art. 29: the employer does not pay where a collective agreement made generally binding by the King charges the payment to the subsistence-security fund (for joint committee 124 see the conditions on arts. 13 to 15 of the agreement of 5 February 2026). Leaflet T66 states the same fund exception for both supplements.","evidenceIds":["e27","e17","e3","e10"]},{"text":"Art. 29 only: the allowance is not due by the employer where the worker is covered by a collective agreement guaranteeing, during temporary unemployment, a wage percentage that gives at least the art. 29 amount. Leaflet T66 states the same exception.","evidenceIds":["e18","e11"]}],"timing":[{"text":"The PC 124 agreement applies from 1 October 2025 to 30 September 2027. Under art. 32 of the Act of 5 December 1968 the royal decree making it generally binding takes effect from the agreement's entry into force but never more than one year before its publication; the publication date (Belgian Official Gazette of 12 November 2026) and the resulting binding date are recorded in lk-829a947b-1d97-4472-94db-ac9edd53818f.","evidenceIds":["e34","e35","e36"]}],"quantities":[{"text":"Art. 51, section 8: at least EUR 2 per day (manual workers). Art. 29: EUR 5 base per day; EUR 4,000 base wage threshold; 27th day. Leaflet T66 adds, for white-collar employees on economic suspension (art. 77/4, section 7; record lk-5d00c73c-8c45-4903-be37-16048a905d2f), a minimum of EUR 5 a day, not below EUR 2 a day with a derogation; that point is guidance here.","evidenceIds":["e19","e14","e15","e12","e13"]},{"text":"The two art. 29 amounts move by different rules in the saved Act. The wage threshold is one of the wage amounts that art. 131 adjusts every year to the index of conventional wages for employees, with effect on 1 January; the FOD WASO notice (guidance, not law) gives EUR 4,284 a month from 1 January 2026. That figure holds only for 2026: a new amount applies from 1 January 2027 and is not archived. The EUR 5 allowance follows the pivot index under art. 29, second paragraph.","evidenceIds":["e22","e23","e24","e25"]}],"limitations":["Research package rq-68a7c4110bd34d95671d22794ad5825d (p-0a11205bdfa64dbc42859f72).","Source type: RVA/ONEM worker information sheet T66 on the amount of the temporary-unemployment allowance, with the wage ceiling indexed on 1 September 2026; administrative guidance, not legislation.","9 December 2026, archived texts: the art. 29 wage threshold is adjusted yearly under art. 131 of the Act of 3 July 1978 (now cited), which the earlier note missed; the FOD WASO notice (fod-waso-employment-contracts-amounts-2026-01-01, guidance, not law) gives EUR 4,284 from 1 January 2026. Related existing proposition lk-86a57bd3-b162-4802-890d-6788f9fc1cbd (Dutch E21) and the French E21 page (p-0ab3c62d798a1b56f188197f) state EUR 4,155 and EUR 5.20 per day from 1 February 2025; that is the 2025 threshold, not a different reading. T66 and art. 29 give only the base amounts. The indexed amount of the EUR 5 allowance on a given date after 1 February 2025, in particular after the indexation of 1 September 2026, is in no saved text: the FOD WASO notice and the RVA amounts page (rva-temporary-unemployment-amounts) do not state it.","9 December 2026, archived texts: arts. 29, 51, § 8 and 131 of the Act of 3 July 1978 were read in the saved consolidated text and are cited; art. 77/4, § 7 (employees) was read as context. For PC 124, the sector CAO of 5 February 2026 was first read in an OCR copy (pc124-cao-2026-02-05-supplementary-unemployment-allowances, existing proposition lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7) and is now confirmed against the Gazette annex of the royal decree of 22 October 2026 (pc124-supplementary-unemployment-cao-binding-2026-10-22, now cited): it organises payment of the art. 51, § 8 indemnity and does not mention art. 29. An empty search does not prove that no other generally binding agreement charges the art. 29 allowance to a fund.","For Flie: supplements are payroll items; Flie can at most count temporary-unemployment days per category as unvalidated company data.","Reference record: each binding rule has its own record (see the action). It was not split, because that would only repeat those records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e22","e21","e34","e37"],"note":"Latest start among the parts stated: the wage threshold of EUR 4,284 (FOD WASO notice, guidance). Art. 29 of the Act applies from 1 January 2024, art. 51, section 8, from 1 January 2012 and the PC 124 agreement from 1 October 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rules of the Act. Two parts do end: the threshold of EUR 4,284 on 31 December 2026 (art. 131) and the PC 124 agreement on 30 September 2027."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### regulation-883-2004 p-13c26cfb7d8e0e8960474c7f (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353)

```text
Artikel 18
Verblijf in de bevoegde lidstaat terwijl de woonplaats in een andere lidstaat ligt — Bijzondere regels voor gezinsleden van grensarbeiders
1. Tenzij anders is bepaald in lid 2, kunnen de in artikel 17 bedoelde verzekerden en hun gezinsleden de verstrekkingen eveneens tijdens een verblijf in de bevoegde lidstaat verkrijgen. De verstrekkingen worden verleend door en voor rekening van het bevoegde orgaan, volgens de door dit orgaan toegepaste wetgeving, alsof de betrokkene in die lidstaat woonde.
▼M1
2. De gezinsleden van een grensarbeider hebben tijdens hun verblijf in de bevoegde lidstaat recht op verstrekkingen.
Wanneer de bevoegde lidstaat wordt vermeld in bijlage III, hebben de gezinsleden van een grensarbeider die in dezelfde lidstaat als de grensarbeider wonen, echter alleen recht op verstrekkingen in de bevoegde lidstaat onder de in artikel 19, lid 1, bepaalde voorwaarden.
▼C1
```

### regulation-883-2004 p-60f0698ffd2944d0e88f6e44 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353)

```text
Artikel 19
Verblijf buiten de bevoegde staat
1. Tenzij anders bepaald in lid 2, hebben een verzekerde en zijn gezinsleden die verblijven in een andere lidstaat dan de bevoegde lidstaat, recht op de verstrekkingen welke tijdens het verblijf medisch noodzakelijk worden, met inachtneming van de aard van de verstrekkingen en de verwachte duur van het verblijf. De verstrekkingen worden voor rekening van het bevoegde orgaan verstrekt door het orgaan van de verblijfplaats, volgens de door dit orgaan toegepaste wetgeving, alsof de betrokkenen krachtens die wetgeving verzekerd waren.
2. De Administratieve Commissie stelt een lijst op van de verstrekkingen die om praktische redenen tijdens een verblijf in een andere lidstaat worden verstrekt op voorwaarde dat dit vooraf is overeengekomen tussen de betrokkene en het orgaan dat de zorg verstrekt.
```

### regulation-883-2004 p-3ba9a3fc7521a5a4a06e0629 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353)

```text
Artikel 20
Reizen met het oogmerk verstrekkingen te ontvangen buiten de woonstaat (of lidstaat van de woonplaats)
1. Tenzij in deze verordening anders bepaald, moet een verzekerde die naar een andere lidstaat reist met het oogmerk gedurende zijn verblijf verstrekkingen te ontvangen, daarvoor toestemming van het bevoegde orgaan vragen.
2. Een verzekerde die van het bevoegde orgaan toestemming heeft gekregen om zich naar een andere lidstaat te begeven met het oogmerk om daar een voor zijn gezondheidstoestand passende behandeling te ondergaan, heeft recht op verstrekkingen die voor rekening van het bevoegde orgaan worden verleend door het orgaan van de verblijfplaats, volgens de door dit orgaan toegepaste wetgeving, alsof hij krachtens die wetgeving verzekerd was. De toestemming mag niet worden geweigerd wanneer de desbetreffende behandeling behoort tot de prestaties waarin de wetgeving van de lidstaat waar de betrokkene woont, voorziet, en die behandeling hem, gelet op zijn gezondheidstoestand van dat moment en het te verwachten ziekteverloop, in laatstbedoelde lidstaat niet kan worden gegeven binnen een termijn die medisch verantwoord is.
3. De leden 1 en 2 zijn van overeenkomstige toepassing op de gezinsleden van een verzekerde.
4. Indien de gezinsleden van een verzekerde wonen in een andere lidstaat dan de lidstaat waar de verzekerde woont, en die andere lidstaat heeft gekozen voor vergoeding op basis van vaste bedragen, worden de kosten van de in lid 2 bedoelde verstrekkingen gedragen door het orgaan van de woonplaats van de gezinsleden. In dat geval wordt voor de toepassing van lid 1 het orgaan van de woonplaats van de gezinsleden als het bevoegde orgaan beschouwd.
```

### regulation-883-2004 p-03977fbbe2e325369a91e424 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
Gerectificeerd bij:
►C1
Rectificatie, PB L 200, 7.6.2004, blz. 1 (nr. 883/2004)
▼B
▼C1
VERORDENING (EG) Nr. 883/2004 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 29 april 2004
betreffende de coördinatie van de socialezekerheidsstelsels
(Voor de EER en Zwitserland relevante tekst)
TITEL I
ALGEMENE BEPALINGEN
```

### regulation-883-2004 p-ac15830d76dc2fd49eb069c9 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
Artikel 1
Definities
Voor de toepassing van deze verordening:
a) worden onder „werkzaamheden in loondienst” verstaan werkzaamheden of daarmee gelijkgestelde situaties die als zodanig worden beschouwd voor de toepassing van de socialezekerheidswetgeving van de lidstaat waar die werkzaamheden worden verricht, of waar die gelijkgestelde situaties zich voordoen;
b) worden onder „werkzaamheden anders dan in loondienst” verstaan werkzaamheden of daarmee gelijkgestelde situaties die als zodanig worden beschouwd voor de toepassing van de socialezekerheidswetgeving van de lidstaat waar die werkzaamheden worden verricht, of waar die gelijkgestelde situaties zich voordoen;
c) wordt onder „verzekerde”, ten aanzien van de onder titel III, hoofdstukken 1 en 3, vallende takken van sociale zekerheid, verstaan iedere persoon die voldoet aan de voorwaarden die voor het recht op prestaties worden gesteld door de wetgeving van de uit hoofde van titel II bevoegde lidstaat, met inachtneming van de bepalingen van deze verordening;
d) wordt onder „ambtenaar” verstaan de persoon die door de lidstaat waaronder de dienst waarbij hij werkzaam is, ressorteert, wordt beschouwd als ambtenaar of daarmee gelijkgestelde persoon;
e) wordt onder „bijzonder stelsel voor ambtenaren” verstaan elk stelsel van sociale zekerheid dat verschilt van het algemeen stelsel van sociale zekerheid dat van toepassing is op werknemers in de betreffende lidstaat en waaraan alle, of bepaalde categorieën van, ambtenaren rechtstreeks onderworpen zijn;
f) wordt onder „grensarbeider” verstaan eenieder die werkzaamheden al dan niet in loondienst verricht in een lidstaat maar die woont in een andere lidstaat, waarnaar hij in beginsel dagelijks of ten minste eenmaal per week terugkeert;
g) heeft de term „vluchteling” de betekenis welke daaraan wordt toegekend in artikel 1 van het op 28 juli 1951 te Genève ondertekende Verdrag betreffende de status van vluchtelingen;
h) heeft de term „staatloze” de betekenis welke daaraan wordt toegekend in artikel 1 van het op 28 september 1954 te New York ondertekende Verdrag betreffende de status van staatlozen;
i) wordt onder „gezinslid” verstaan:
1.
i) eenieder die als gezinslid wordt aangemerkt of erkend of als huisgenoot wordt aangeduid door de wetgeving krachtens welke de prestaties worden verleend;
ii) wat betreft verstrekkingen overeenkomstig titel III, hoofdstuk 1 inzake prestaties bij ziekte, en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen, eenieder die als gezinslid wordt aangemerkt of erkend dan wel als huisgenoot wordt aangemerkt krachtens de wetgeving van de lidstaat waar de betrokkene woont.
2. Indien in de krachtens onderdeel 1 toepasselijke wetgeving van een lidstaat geen onderscheid wordt gemaakt tussen gezinsleden en de overige personen op wie deze wetgeving van toepassing is, worden de echtgeno(o)t(e), de minderjarige kinderen en de meerderjarige kinderen die recht op onderhoud hebben, als gezinsleden beschouwd.
3. Indien een persoon volgens de onderdelen 1 en 2 toepasselijke wetgeving slechts als gezinslid of huisgenoot wordt beschouwd wanneer hij bij de verzekerde of de gepensioneerde inwoont, wordt aan deze voorwaarde geacht te zijn voldaan indien de betrokkene in hoofdzaak op kosten van de verzekerde of de gepensioneerde wordt onderhouden;
j) wordt onder „woonplaats” verstaan de plaats waar een persoon pleegt te wonen;
k) wordt onder „verblijfplaats” verstaan de tijdelijke verblijfplaats;
l) wordt ten aanzien van elke lidstaat onder „wetgeving” verstaan de wetten, regelingen, statutaire bepalingen en alle andere uitvoeringsmaatregelen die betrekking hebben op de in artikel 3, lid 1, bedoelde takken van sociale zekerheid.
```

### regulation-883-2004 p-798648cdda0877be132ed77a (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
Contractuele bepalingen vallen niet onder deze term. Wel blijft de term gelden voor contractuele bepalingen die een verzekeringsplicht instellen die is afgeleid van de in de eerste zin bedoelde wetten of regelingen die bij een besluit van het bevoegde overheidsorgaan algemeen verbindend zijn verklaard, dan wel een ruimere werkingssfeer hebben gekregen, mits de betrokken lidstaat een verklaring in die zin opstelt waarvan hij de voorzitter van het Europees Parlement en de voorzitter van de Raad van de Europese Unie in kennis stelt. Deze verklaring wordt bekendgemaakt in het Publicatieblad van de Europese Unie;
m) wordt ten aanzien van elke lidstaat onder „bevoegde autoriteit” verstaan de minister of ministers, dan wel een andere, vergelijkbare autoriteit, onder wie in de gehele betrokken staat of in een deel daarvan de regelingen inzake sociale zekerheid ressorteren;
n) wordt onder „Administratieve Commissie” verstaan de commissie bedoeld in artikel 71;
▼M9
n bis) wordt onder „Europese Arbeidsautoriteit” het orgaan verstaan dat bij Verordening (EU) 2019/1149 van het Europees Parlement en de Raad ( 1 ) is opgericht en wordt bedoeld in artikel 74 bis;
▼C1
o) wordt onder „toepassingsverordening” verstaan de verordening bedoeld in artikel 89;
p) wordt ten aanzien van elke lidstaat onder „orgaan” verstaan het lichaam dat of de autoriteit die belast is met de uitvoering van de gehele wetgeving of een deel daarvan;
q) wordt onder „bevoegd orgaan” verstaan:
i) het orgaan waarbij de betrokkene is verzekerd op het tijdstip waarop hij om prestaties verzoekt,
of
ii) het orgaan ten opzichte waarvan de betrokkene aanspraak op prestaties heeft of zou hebben, indien hij of een of meer van zijn gezinsleden zouden wonen in de lidstaat waar dit orgaan zich bevindt,
of
iii) het door de bevoegde autoriteit van de betrokken lidstaat aangewezen orgaan,
of
iv) indien het een regeling betreft inzake de verplichtingen van de werkgever ten aanzien van de in artikel 3, lid 1, bedoelde prestaties, de werkgever of de betrokken verzekeraar, dan wel bij ontstentenis van dezen, het lichaam dat of de autoriteit die door de bevoegde autoriteit van de betrokken lidstaat is aangewezen;
r) worden onder „orgaan van de woonplaats” en „orgaan van de verblijfplaats” verstaan, het orgaan dat ter plaatse waar de betrokkene woont, bevoegd is de prestaties te verlenen, respectievelijk het orgaan dat ter plaatse waar de betrokkene verblijft, bevoegd is de prestaties te verlenen, volgens de wetgeving die door dit orgaan wordt toegepast, of, indien een zodanig orgaan niet bestaat, het door de bevoegde autoriteit van de betrokken lidstaat aangewezen orgaan;
s) wordt onder „bevoegde lidstaat” verstaan de lidstaat waar het bevoegde orgaan zich bevindt;
t) worden onder „tijdvakken van verzekering” verstaan de tijdvakken van premie- of bijdragebetaling, van werkzaamheden in loondienst of van anders dan in loondienst verrichte werkzaamheden, die als tijdvakken van verzekering worden omschreven of aangemerkt op grond van de wetgeving waaronder zij zijn vervuld, of geacht worden te zijn vervuld, alsmede alle met deze tijdvakken gelijkgestelde tijdvakken, voorzover zij door die wetgeving als gelijkgesteld met tijdvakken van verzekering zijn erkend;
u) worden onder „tijdvakken van werkzaamheden in loondienst” en „tijdvakken van anders dan in loondienst verrichte werkzaamheden” verstaan de tijdvakken die als zodanig worden omschreven of aangemerkt op grond van de wetgeving waaronder zij zijn vervuld, alsmede alle met deze tijdvakken gelijkgestelde tijdvakken, voorzover zij door die wetgeving als gelijkgesteld met tijdvakken van werkzaamheden in loondienst of met tijdvakken van anders dan in loondienst verrichte werkzaamheden zijn erkend;
```

### regulation-2026-2359 p-7478eac879f9585eb29ffa0d (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-d43f8c06-7678-4795-9f5e-874566519ead)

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

### regulation-2026-2359 p-05c42a6d7b67f3a66b58ab11 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353)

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

### regulation-2026-2359 p-bf6124462938c9af618f3c2a (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353)

```text
18)
in artikel 20 wordt lid 1 vervangen door:
“1. Tenzij in deze verordening anders is bepaald, moet een verzekerde die naar een andere lidstaat reist met het oogmerk gedurende het verblijf verstrekkingen zoals bedoeld in artikel 1, punt v bis), i), te ontvangen, daarvoor toestemming van het bevoegde orgaan vragen.”
;
19)
```

### regulation-2026-2359 p-e4003bfbf7dedbde7acb2087 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353)

```text
artikel 13, leden 4 bis en 5;
g)
```

### regulation-2026-2359 p-89b8f846dd7351a78b7854d0 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353)

```text
artikel 19, lid 1;
h)
```

### regulation-2026-2359 p-034fb49fbb5afc681e00ff96 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353)

```text
artikel 20, lid 1;
i)
```

### regulation-2026-2359 p-34d0cc58f341e6b29708001f (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
indien de Commissie daarom verzoekt, advies uit te brengen in een vroeg stadium van de voorbereiding van de in artikel 88 ter van deze verordening en in artikel 86 bis van de toepassingsverordening bedoelde uitvoeringshandelingen en aan de Commissie ter zake dienende voorstellen te doen met het oog op de herziening van die uitvoeringshandelingen;”
;
33)
het volgende artikel wordt ingevoegd in “Titel V DIVERSE BEPALINGEN”:
“Artikel 75 bis
Verplichting van de bevoegde autoriteiten
1. De bevoegde autoriteiten zorgen er in overeenstemming met hun nationale recht en nationale praktijken voor dat de betrokken organen op de hoogte zijn van alle wettelijke en andere bepalingen, met inbegrip van de besluiten van de Administratieve Commissie, op de gebieden en overeenkomstig de voorwaarden van deze verordening en van de toepassingsverordening, en die toepassen.
2. Met het oog op de correcte vaststelling van de toepasselijke wetgeving bevorderen de bevoegde autoriteiten waar passend de samenwerking tussen hun organen en andere betrokken diensten, zoals arbeidsinspecties, in hun lidstaten.”
;
34)
```

### regulation-2026-2359 p-3777ca83369a0e86a1515a9e (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
artikel 86 wordt geschrapt, onverminderd artikel 91, vierde en vijfde alinea;
35)
in artikel 87 bis wordt lid 2 geschrapt;
36)
het volgende artikel wordt ingevoegd:
“Artikel 87 ter
Overgangsbepaling betreffende de bepalingen als bedoeld in artikel 91 van deze verordening en in artikel 97 van de toepassingsverordening
1. Aan de in artikel 91, derde alinea, van deze verordening of in artikel 97, tweede alinea, van de toepassingsverordening bedoelde bepalingen kunnen geen rechten worden ontleend vóór de daarin bedoelde relevante datums van toepassing.
2. Voor de vaststelling van de op grond van artikel 91, derde, vierde en vijfde alinea, van deze verordening en artikel 97, tweede, derde en vierde alinea, van de toepassingsverordening ontleende rechten wordt door de betrokken lidstaat rekening gehouden met alle tijdvakken van verzekering en, indien passend, alle tijdvakken van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, of alle tijdvakken van wonen, die uit hoofde van de wetgeving van een lidstaat vóór de relevante in die bepalingen vervatte datums van toepassing zijn vervuld.
3. Met inachtneming van lid 1 van dit artikel kunnen op grond van de bepalingen als bedoeld in artikel 91, derde alinea, van deze verordening en in artikel 97, tweede alinea, van de toepassingsverordening ook rechten ontstaan zelfs indien zij verband houden met een gebeurtenis die vóór de datum van toepassing van die bepalingen in de betrokken lidstaat heeft plaatsgevonden.
4. Indien op een persoon op grond van titel II van deze verordening wetgeving van een andere lidstaat van toepassing is dan de wetgeving die op hem of haar van toepassing was vóór 2 november 2028, blijft de wetgeving die van toepassing was vóór die datum van toepassing gedurende een overgangsperiode zolang de situatie onveranderd blijft. Die overgangsperiode eindigt in elk geval op 2 november 2036.
De betrokken persoon kan verzoeken dat de overgangsperiode niet langer op hem of haar van toepassing is. Die aanvraag wordt ingediend bij het door de bevoegde autoriteit van de lidstaat van de woonplaats aangewezen orgaan. Aanvragen die op of vóór 2 januari 2029 worden ingediend, worden geacht ingediend te zijn op 2 november 2028. Verzoeken die na 2 januari 2029 worden ingediend, worden geacht ingediend te zijn op de eerste dag van de maand volgend op de datum van indiening ervan.
Dit lid is niet van toepassing op artikel 12. Artikel 12, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werknemers die zijn uitgezonden naar of personen die werkzaamheden anders dan in loondienst verrichten en die vergelijkbare werkzaamheden verrichten in een andere lidstaat vóór 2 november 2028.
5. Titel III, hoofdstuk 1, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op prestaties bij langdurige zorg waarvoor de aanvragen werden ingediend vóór 2 november 2028.
6. Titel III, hoofdstuk 6, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op werkloosheidsuitkeringen waarvoor aanvragen werden ingediend vóór de relevante datum van toepassing zoals vastgesteld in artikel 91, derde, vierde en vijfde alinea.
7. Titel III, hoofdstuk 8, in de versie die van kracht was vóór 1 november 2026, blijft van toepassing op gezinsbijslagen voor kinderen die zijn geboren vóór 2 november 2028.”
;
37)
```

### regulation-2026-2359 p-e9f2e843faa93704c5ff6cbd (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
artikel 88 wordt vervangen door:
“Artikel 88
Delegeren van de bevoegdheid om de bijlagen te wijzigen
De Commissie is bevoegd overeenkomstig artikel 88 bis gedelegeerde handelingen vast te stellen om de bijlagen bij deze verordening en bij de toepassingsverordening periodiek te wijzigen op verzoek van de Administratieve Commissie.
```

### regulation-2026-2359 p-27486a866acba65c82509887 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 72, punt e bis);
d)
de artikelen 75 bis en 86;
e)
```

### regulation-2026-2359 p-26430a3d7fca4f4ed8277019 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 87 bis, lid 2;
f)
de artikelen 87 ter, 88, 88 bis, 88 ter en 88 quater;
g)
de bijlagen I, II, III, IV, VI, VIII, IX, X en XI.
2)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:
a)
```

### regulation-2026-2359 p-53052d383bdd498d86d110a6 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 1, punt i), 1), ii), punt v bis), i), punt v bis), i bis), en punt v ter);
b)
```

### regulation-883-2004 p-582f62f6ce19353abb0938bb (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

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

### regulation-883-2004 p-47420abef75c7c4b302d1bed (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
Artikel 2
Personele werkingssfeer
1. Deze verordening is van toepassing op onderdanen van een lidstaat, staatlozen en vluchtelingen, die in een van de lidstaten wonen, en op wie de wetgeving van een of meer lidstaten van toepassing is of geweest is, alsmede op hun gezinsleden en hun nabestaanden.
2. Tevens is deze verordening van toepassing op de nabestaanden van de personen op wie de wetgeving van een of meer lidstaten van toepassing is geweest, ongeacht de nationaliteit van die personen, indien hun nabestaanden onderdanen van één van de lidstaten, staatlozen of vluchtelingen zijn die in één van de lidstaten wonen.
```

### regulation-883-2004 p-929d2bd098fc7acfa2684f06 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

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

### regulation-883-2004 p-55a6f46e3cbab5c871c0016f (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
▼C1
```

### regulation-2026-2359 p-f79dbe8d64d8b761e4481bfa (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 1 wordt als volgt gewijzigd:
a)
in punt i), 1), wordt punt ii) vervangen door:
“ii)
wat betreft verstrekkingen op grond van titel III, hoofdstuk 1, eenieder die als gezinslid wordt beschreven of erkend, of als huisgenoot wordt aangemerkt door de wetgeving van de lidstaat waar hij of zij woont;”
;
b)
in punt v bis) wordt punt i) vervangen door:
“i)
voor de toepassing van titel III, hoofdstuk 1, wat betreft prestaties bij ziekte en moederschaps- en daarmee gelijkgestelde vaderschapsuitkeringen en verstrekkingen uit hoofde van de wetgeving van een lidstaat die bedoeld zijn om medische zorg en de daarmee samenhangende producten en diensten te verstrekken, beschikbaar te stellen, of de kosten daarvoor rechtstreeks te betalen of terug te betalen;
i bis)
in de zin van titel III, hoofdstuk 1, wat betreft prestaties bij langdurige zorg, verstrekkingen uit hoofde van de wetgeving van een lidstaat die bedoeld zijn om langdurige zorg als bedoeld in punt v ter) van dit artikel te verstrekken, beschikbaar te stellen, of de kosten daarvoor rechtstreeks te betalen of terug te betalen;”
;
c)
het volgende punt wordt ingevoegd:
“v ter)
“prestaties bij langdurige zorg”: verstrekkingen of uitkeringen die bedoeld zijn om te voorzien in de zorgbehoeften van personen die wegens gebrekkige gezondheid aanzienlijke bijstand van een of meer andere personen nodig hebben om gedurende langere tijd essentiële activiteiten in het dagelijkse leven uit te voeren, teneinde hun persoonlijke autonomie te bevorderen, met inbegrip van uitkeringen die met hetzelfde oogmerk toegekend zijn aan de persoon die dergelijke bijstand verleent;”
;
11)
in artikel 3, lid 1, wordt punt a) vervangen door:
```

### regulation-2026-2359 p-f880cffeacdecf33a0ece6be (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
“a)
prestaties bij ziekte en langdurige zorg;”
;
12)
in artikel 9 wordt lid 1 vervangen door:
“1. De lidstaten stellen de Commissie schriftelijk in kennis van verklaringen overeenkomstig artikel 1, punt l), van wetgeving en regelingen als bedoeld in artikel 3, van verdragen als bedoeld in artikel 8, lid 2, van minimumprestaties als bedoeld in artikel 58 en van alle inhoudelijke wijzigingen die later daaraan worden aangebracht. In dergelijke kennisgevingen wordt de datum vermeld waarop deze verordening van toepassing zal zijn op de door de lidstaten genoemde regelingen.”
;
13)
```

### regulation-2026-2359 p-07113991e8f55ed504360849 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 3, lid 1, punt a);
c)
```

### regulation-2026-2359 p-4071660e424aba3682771012 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 9, lid 1;
d)
```

### regulation-883-2004 p-d7ea572abd5b675cd7f9026d (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 90
Intrekkingen
1. Verordening (EEG) nr. 1408/71 wordt met ingang van de toepassingsdatum van deze verordening ingetrokken.
Verordening (EEG) nr. 1408/71 blijft evenwel van kracht en de rechtsgevolgen ervan worden gehandhaafd voor:
a) Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen ( 2 ), zulks zolang genoemde verordening niet wordt ingetrokken of gewijzigd;
b) Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland ( 3 ), zulks zolang genoemde verordening niet wordt ingetrokken of gewijzigd;
c) de Overeenkomst betreffende de Europese Economische Ruimte ( 4 ), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen ( 5 ) alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 1408/71, zulks zolang genoemde overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 1408/71 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen ( 6 ) moeten worden gelezen als verwijzingen naar deze verordening.
```

### regulation-883-2004 p-53660ddec1f167ee7169e9b6 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 91
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van de datum van inwerkingtreding van de toepassingsverordening.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHOTTEN OP ONDERHOUDSVERPLICHTINGEN, BIJZONDERE UITKERINGEN BIJ GEBOORTE OF ADOPTIE
(artikel 1, onder z))
I. Voorschotten op onderhoudsverplichtingen
▼M1
BELGIË
▼C1
Voorschotten op onderhoudsgelden als bedoeld in de wet van 21 februari 2003 tot oprichting van een Dienst voor alimentatievorderingen bij de FOD Financiën.
▼M1
BULGARIJE
Onderhoudsbetalingen door de staat uit hoofde van artikel 92 van het Gezinswetboek.
▼M1
DENEMARKEN
▼C1
Voorschotbetaling voor kinderalimentatie uit hoofde van de Wet betreffende prestaties voor kinderen.
```

### regulation-883-2004 p-3e63b912f51ab4ff9d2c1799 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Voorschotbetaling voor kinderalimentatie geconsolideerd door Wet nr. 765 van 11 september 2002.
▼M1
DUITSLAND
▼C1
Voorschotten op de onderhoudsverplichtingen uit hoofde van de Duitse wet inzake voorschotten op onderhoudsverplichtingen (Unterhaltungsvorschussgesetz) van 23 juli 1979.
▼M1
ESTLAND
Onderhoudsuitkeringen uit hoofde van de Wet inzake onderhoudsuitkeringen van 21 februari 2007.
SPANJE
Voorschotten op onderhoudsbetalingen uit hoofde van Koninklijk Decreet nr. 1618/2007 van 7 december 2007.
▼M1
FRANKRIJK
▼C1
Gezinssteuntoelage voor een kind van wie een van de ouders of beide ouders in gebreke blijven of niet in staat zijn hun onderhoudsverplichtingen te voldoen of de door een rechter opgelegde onderhoudsbetalingen te verrichten.
▼M5
KROATIË
Door de sociale diensten uitgekeerde voorschotten op de onderhoudsverplichtingen uit hoofde van de gezinswet (Staatsblad 116/03, als gewijzigd)
▼M1
LITOUWEN
Betalingen van het fonds voor het onderhoud van kinderen uit hoofde van de Wet inzake kinderonderhoud.
```

### regulation-987-2009 p-028f40dfd592b6be383566e4 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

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

### regulation-987-2009 p-b578b7262175ca22893f0d3e (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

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

### regulation-987-2009 p-8d5425b180f77fa04e981c41 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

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

### regulation-2026-2359 p-022581b920ee3659c8d09a2d (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 88 quater
Comitéprocedure
1. De Commissie wordt bijgestaan door een comité. Het comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2. Wanneer naar dit artikel wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.”
;
39)
```

### regulation-2026-2359 p-b23b03f23fab5ba94763f678 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 91 wordt vervangen door:
“Artikel 91
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na haar bekendmaking in het Publicatieblad van de Europese Unie.
Zij is van toepassing vanaf 1 mei 2010.
Niettegenstaande de tweede alinea, gelden de volgende datums van toepassing:
1)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf die datum:
a)
```

### regulation-2026-2359 p-f497cb4b40d1caa512c1b0ca (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 11, lid 5;
b)
```

### regulation-2026-2359 p-3eba7a516d8ad24555e2dd47 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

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

### regulation-2026-2359 p-5f855b04f36f14c23623f72a (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7; excerpt; retrieve the complete passage with source.passages)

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

### regulation-2026-2359 p-bcf8c9f9d9ee50354c493b2f (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 64 in de versie die in werking treedt op 1 november 2026, is van toepassing vanaf 1 januari 2027.
Niettegenstaande de punten 1) en 2) van de tweede alinea van dit artikel met betrekking tot personen voor wie, gedurende hun laatste werkzaamheden in loondienst of werkzaamheden anders dan in loondienst, Luxemburg de bevoegde lidstaat was, zijn de artikelen 56 en 70 en bijlage 5, in de versie die van kracht was vóór 1 november 2026, van toepassing tot en met 2 november 2031. Gedurende die periode is artikel 56 bis niet van toepassing op Luxemburg.
Luxemburg kan de Commissie ervan in kennis stellen dat het noodzakelijk is de in de derde alinea bedoelde termijn te verlengen tot en met 2 november 2033. Een dergelijke kennisgeving van verlenging wordt binnen een redelijke termijn vóór het einde van de in de derde alinea bedoelde termijn gedaan. De kennisgeving wordt bekendgemaakt in het Publicatieblad van de Europese Unie.”
;
53)
de bijlagen bij Verordening (EG) nr. 987/2009 worden gewijzigd overeenkomstig bijlage II bij deze verordening.
```

### regulation-2026-2359 p-f30b80ea110fc729dcc4e466 (cited by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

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

### regulation-2026-2359 p-705b0bf70ec5b9cf8ac465e8 (context by lk-87d865ed-0a45-47f6-a9d7-33fd0e817353, lk-915bfbdd-c2bf-4426-9433-6a039a8537da, lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead, lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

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

### regulation-883-2004 p-9590f995ea69b53d327c22f1 (context by lk-915bfbdd-c2bf-4426-9433-6a039a8537da)

```text
Artikel 86
Bilaterale overeenkomsten
Wat betreft de betrekkingen tussen Luxemburg enerzijds en Frankrijk, Duitsland en België anderzijds, wordt de toepassing en de duur van het in artikel 65, lid 7, bedoelde tijdvak afhankelijk gesteld van de sluiting van bilaterale overeenkomsten.
TITEL VI
OVERGANGS- EN SLOTBEPALINGEN
```

### regulation-883-2004 p-69966260bb26725fd303a380 (cited by lk-915bfbdd-c2bf-4426-9433-6a039a8537da)

```text
Artikel 87
Overgangsbepalingen
1. Aan deze verordening kan geen enkel recht worden ontleend voor het tijdvak dat aan de datum van haar toepassing voorafgaat.
2. Voor de vaststelling van de aan deze verordening te ontlenen rechten wordt rekening gehouden met elk tijdvak van verzekering, alsmede eventueel met elk tijdvak van werkzaamheden in loondienst, van werkzaamheden anders dan in loondienst of van wonen, dat krachtens de wetgeving van de betrokken lidstaat de datum van haar toepassing in deze lidstaat is vervuld.
3. Onverminderd lid 1 ontstaat krachtens deze verordening ook dan een recht, indien dit recht in verband staat met een gebeurtenis die vóór de datum van haar toepassing in de betrokken lidstaat heeft plaatsgevonden.
4. Elke prestatie die in verband met de nationaliteit van de betrokkene dan wel met diens woonplaats niet is toegekend dan wel is geschorst, wordt op verzoek van de betrokkene toegekend of hervat met ingang van de datum van toepassing van deze verordening in de betrokken lidstaat, mits de vroeger toegekende rechten niet in de vorm van een afkoopsom zijn vereffend.
5. De rechten van de betrokkene wier pensioen vóór de datum van toepassing van deze verordening in een lidstaat werd toegekend, kunnen op verzoek van de betrokkene worden herzien met inachtneming van deze verordening.
6. Indien het in lid 4 of 5 bedoelde verzoek binnen twee jaar na de datum van toepassing van deze verordening in een lidstaat wordt ingediend, worden de aan deze verordening te ontlenen rechten met ingang van die datum verkregen, zonder dat de wetgeving van enige lidstaat met betrekking tot het verval of de verjaring van rechten op de betrokkenen kan worden toegepast.
7. Indien het in lid 4 of 5 bedoelde verzoek na afloop van de termijn van twee jaar na de datum van toepassing van deze verordening in de betrokken lidstaat wordt ingediend, worden de niet vervallen of verjaarde rechten met ingang van de datum waarop het verzoek is ingediend, verkregen, tenzij gunstiger bepalingen van de wetgeving van enig lidstaat van toepassing zijn.
▼M1
8. Indien een persoon op grond van deze verordening is onderworpen aan de wetgeving van een andere lidstaat dan die waaraan die persoon op grond van titel II van Verordening (EEG) nr. 1408/71 onderworpen is, blijft de betrokkene onderworpen aan deze wetgeving zolang de desbetreffende situatie voortduurt, maar in elk geval niet langer dan 10 jaar te rekenen vanaf de toepassingsdatum van deze verordening, tenzij hij een aanvraag indient om onderworpen te worden aan de wetgeving die op grond van deze verordening van toepassing is. Indien de aanvraag binnen een termijn van drie maanden vanaf de toepassingsdatum van deze verordening wordt ingediend bij het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van deze verordening van toepassing is, is deze wetgeving op betrokkene van toepassing vanaf de toepassingsdatum van deze verordening. Indien de aanvraag wordt ingediend nadat deze termijn verstreken is, is genoemde wetgeving op betrokkene van toepassing vanaf de eerste dag van de volgende maand.
▼C1
9. Artikel 55 van deze verordening is uitsluitend van toepassing op pensioenen waarop artikel 46 quater van Verordening (EEG) nr. 1408/71 op de toepassingsdatum van deze verordening niet van toepassing is.
10. Artikel 65, lid 2, tweede zin, en lid 3, tweede zin, is uiterlijk twee jaar na de toepassingsdatum van deze verordening in Luxemburg van toepassing.
▼M1
10 bis. De vermeldingen in bijlage III betreffende Estland, Spanje, Italië, Litouwen, Hongarije en Nederland verliezen hun werking 4 jaar na de datum van toepassing van deze verordening.
10 ter. De in bijlage III opgenomen lijst wordt uiterlijk op 31 oktober 2014 geëvalueerd aan de hand van een verslag van de Administratieve Commissie. Dit verslag omvat een effectbeoordeling van het belang, de frequentie, de omvang en de kosten, zowel absoluut als relatief, van de toepassing van de bepalingen in bijlage III. Het verslag bevat ook de mogelijke gevolgen van een intrekking van deze bepalingen voor de lidstaten die na de in lid 10 bis bedoelde datum nog in deze bijlage blijven opgenomen. In het licht van dat verslag besluit de Commissie over de indiening van een voorstel om de lijst te herzien en deze in beginsel in te trekken, tenzij uit het verslag van de Administratieve Commissie dringende redenen blijken om dat niet te doen.
▼C1
11. De lidstaten zien erop toe dat passende informatie wordt verstrekt met betrekking tot de wijzigingen in de rechten en plichten die worden ingevoerd bij deze verordening en de toepassingsverordening.
▼M3
```

### regulation-883-2004 p-ff869b55c86cbeb816e5eeac (context by lk-915bfbdd-c2bf-4426-9433-6a039a8537da)

```text
Artikel 87 bis
Overgangsbepalingen voor de toepassing van Verordening (EU) nr. 465/2012
1. Indien een persoon als gevolg van de inwerkingtreding van Verordening (EU) nr. 465/2012, overeenkomstig titel II van deze verordening, onderworpen is aan de wetgeving van een andere lidstaat dan die waaraan hij onderworpen was voor die inwerkingtreding, blijft hij onderworpen aan de wetgeving van de lidstaat die toepasselijk was voor die datum gedurende een overgangsperiode die voortduurt zo lang als de desbetreffende situatie blijft bestaan, en in ieder geval niet langer dan tien jaar na de datum van inwerkingtreding van Verordening (EU) nr. 465/2012. Deze persoon kan een aanvraag indienen dat de overgangsperiode niet langer op hem van toepassing zou zijn. Deze aanvraag wordt ingediend bij het door de bevoegde autoriteit van de lidstaat van de woonplaats aangewezen orgaan. Aanvragen die zijn ingediend uiterlijk op 29 september 2012 worden geacht van kracht te zijn geworden op 28 juni 2012. Aanvragen die zijn ingediend na 29 september 2012 worden van kracht op de eerste dag van de maand die volgt op de indiening van die aanvragen.
2. Uiterlijk op 29 juni 2014 beoordeelt de Administratieve Commissie de uitvoering van de bepalingen in artikel 65 bis van deze verordening en dient zij een verslag in over de toepassing ervan. Op basis van dit verslag kan de Europese Commissie in voorkomend geval voorstellen indienen om deze bepalingen te wijzigen.
▼C1
```

### regulation-883-2004 p-06f6f4e7c6fcd6fcdf1585e4 (context by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
Artikel 64
Werklozen die zich naar het grondgebied van een andere lidstaat begeven
1. De volledig werkloze die voldoet aan de bij de wetgeving van de bevoegde lidstaat gestelde voorwaarden om recht te hebben op uitkeringen die zich naar een andere lidstaat begeeft om daar werk te zoeken, behoudt het recht op werkloosheidsuitkering onder de hieronder aangegeven voorwaarden en beperkingen:
a) vóór vertrek dient de werkloze gedurende ten minste vier weken na de aanvang van zijn werkloosheid als werkzoekende ingeschreven te zijn geweest en ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat te zijn gebleven. De bevoegde diensten of organen kunnen hem evenwel toestemming geven vóór het verstrijken van deze termijn te vertrekken;
b) de werkloze dient zich als werkzoekende in te schrijven bij de diensten voor arbeidsvoorziening van de lidstaat waar hij heen is gegaan, zich te onderwerpen aan de daar georganiseerde controle en zich aan de voorwaarden krachtens de wetgeving van die lidstaat te houden. Deze voorwaarde wordt als vervuld beschouwd voor het tijdvak dat aan de inschrijving voorafgaat, indien de inschrijving plaatsvindt binnen zeven dagen na de datum waarop hij niet meer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij heeft verlaten. In uitzonderingsgevallen kunnen de bevoegde diensten of organen deze termijn verlengen;
c) het recht op uitkering wordt gehandhaafd gedurende een tijdvak van drie maanden vanaf de datum waarop de werkloze niet langer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij heeft verlaten, zonder dat de totale duur waarover uitkering wordt verleend, de totale duur mag overschrijden waarover hij krachtens de wetgeving van bedoelde lidstaat recht op uitkeringheeft. De periode van drie maanden kan door de bevoegde dienst of het bevoegde orgaan tot maximaal zes maanden worden verlengd;
d) de uitkering wordt door en voor rekening van het bevoegde orgaan verleend volgens de door dit orgaan toegepaste wetgeving.
2. Indien de betrokkene bij of vóór het verstrijken van het tijdvak waarover hij krachtens lid 1, onder c), recht op uitkering heeft, naar de bevoegde lidstaat terugkeert, behoudt hij het recht op uitkeringovereenkomstig de wetgeving van deze lidstaat; hij verliest elk recht op uitkering krachtens de wetgeving van de bevoegde lidstaat, indien hij niet bij of vóór het verstrijken van dit tijdvak naar deze staat terugkeert, behoudens gunstiger bepalingen in die wetgeving. In uitzonderingsgevallen kunnen de bevoegde diensten of organen de betrokken persoon toestaan op een latere datum terug te keren met behoud van zijn recht op uitkering.
3. Behoudens gunstiger wetgeving van de bevoegde lidstaat, bedraagt het totale tijdvak tussen twee tijdvakken van arbeid waarin het recht op uitkeringen op grond van lid 1 wordt gehandhaafd ten hoogste drie maanden. Deze periode kan door de bevoegde diensten of het bevoegde orgaan tot maximaal zes maanden worden verlengd.
4. De wijze van uitwisseling van informatie, samenwerking en wederzijdse bijstandverlening tussen de organen en diensten van de bevoegde lidstaat en die van de lidstaat waarheen de betrokkene zich begeeft om werk te zoeken, wordt vastgesteld in de toepassingsverordening.
```

### regulation-883-2004 p-982b17d48e7c0eaa396f3d53 (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
Artikel 65
Werklozen die tijdens het verrichten van hun laatste werkzaamheden in een andere dan de bevoegde lidstaat woonden
1. De gedeeltelijke of door onvoorziene omstandighedenwerkloos geraakte werkloze die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, moet zich ter beschikking van zijn werkgever of van de arbeidsvoorzieningsdiensten van de bevoegde lidstaat stellen. Hij heeft recht op uitkering volgens de wetgeving van de bevoegde lidstaat alsof hij in die lidstaat woonde. Deze uitkering wordt door het orgaan van de bevoegde lidstaat verleend.
2. De volledig werkloze, die tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde en in die lidstaat blijft wonen of ernaar terugkeert, stelt zich ter beschikking van de arbeidsvoorzieningsdiensten van de lidstaat waar hij woont. Onverminderd de toepassing van artikel 64 mag een volledig werkloze zich daarnaast ter beschikking stellen van de arbeidsvoorzieningsdiensten van de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht.
Een werkloze die geen grensarbeider is en die niet terugkeert naar de lidstaat van zijn woonplaats, stelt zich ter beschikking te stellen van de arbeidsvoorzieningsdiensten van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was.
3. De in lid 2, eerste zin, bedoelde werkloze registreert zich als werkzoekende bij de bevoegde diensten voor arbeidsvoorziening van de lidstaat waar hij woont, wordt onderworpen aan de daar georganiseerde controles, en houdt zich aan de door de wetgeving van die lidstaat gestelde voorwaarden. Indien hij zich tevens als werkzoekende wenst in te registreren in de lidstaat waar hij zijn laatste werkzaamheden, al dan niet in loondienst, heeft verricht, voldoet hij volledig aan de in die lidstaat geldende verplichtingen.
4. De uitvoering van lid 2, tweede zin, en van lid 3, tweede zin, alsmede de regelingen voor de uitwisseling van informatie, de samenwerking en wederzijdse bijstandverlening tussen de organen en diensten van de lidstaat van de woonplaats en de lidstaat waar de betrokkene het laatst werkzaamheden heeft verricht, worden vastgesteld in de toepassingsverordening.
5.
a) De in lid 2, eerste en tweede zin, bedoelde werkloze heeft recht op uitkering volgens de wetgeving van de lidstaat waar hij woont, alsof hij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst aan die wetgeving onderworpen was. Deze prestaties worden verleend door het orgaan van de woonplaats.
b) Een werknemer die geen grensarbeider is, en aan wie uitkering is verleend voor rekening van het bevoegde orgaan van de lidstaat aan welks wetgeving hij het laatst onderworpen was, heeft echter bij zijn terugkeer naar de lidstaat van de woonplaats, eerst recht op uitkering overeenkomstig artikel 64, waarbij het recht op uitkering krachtens onderdeel a) geschorst wordt, zolang hij recht op uitkering heeft krachtens de wetgeving waaraan hij het laatst onderworpen was.
6. De door het orgaan van de woonplaats verleende uitkeringen krachtens lid 5 blijven ten laste van dit orgaan. Onverminderd lid 7 vergoedt het bevoegde orgaan van de lidstaat aan welks wetgeving de betrokkene het laatst onderworpen was, echter het orgaan van de woonplaats volledig voor de uitkeringen die gedurende ten hoogste de eerste drie maanden door laatstgenoemd orgaan zijn verstrekt. De vergoeding over dit tijdvak mag niet hoger zijn dan de werkloosheidsuitkeringen krachtens de wetgeving van de bevoegde lidstaat. In het in lid 5, onder b), bedoelde geval wordt het tijdvak waarin er uitkeringen uit hoofde van artikel 64 worden verleend, afgetrokken van het in de tweede zin van dit lid bedoelde tijdvak. De bijzonderheden betreffende de vergoeding worden vastgesteld in de toepassingsverordening.
7. Het in lid 6 bedoelde tijdvak van vergoeding wordt evenwel op vijf maanden gebracht wanneer de betrokkene tijdens de voorafgaande 24 maanden gedurende tijdvakken van ten minste twaalf maanden al dan niet in loondienst heeft gewerkt in de lidstaten aan welks wetgeving hij het laatst onderworpen was, indien die tijdvakken in aanmerking komen voor de vaststelling van het recht op werkloosheidsuitkering.
8. Voor de toepassing van de leden 6 en 7 kunnen twee of meer lidstaten of hun bevoegde autoriteiten andere wijzen van vergoeding vaststellen of van iedere vergoeding tussen de onder hun bevoegdheid vallende organen afzien.
▼M3
```

### regulation-883-2004 p-dd1dc295ae6c1ddbd42b21de (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 65 bis
Bijzondere bepalingen voor volledig werkloze grensarbeiders anders dan in loondienst indien personen anders dan in loondienst werkzaam in de lidstaat waar zij wonen niet onder een werkloosheidsverzekeringsstelsel vallen
1. In afwijking van artikel 65 schrijft de volledig werkloze die als grensarbeider het laatst tijdvakken van verzekering anders dan in loondienst of tijdvakken van anders dan in loondienst verrichte werkzaamheden heeft vervuld die worden erkend voor het verlenen van recht op een werkloosheidsuitkering in een andere lidstaat dan de lidstaat van zijn woonplaats en wiens lidstaat van woonplaats ervan kennis heeft gegeven dat er voor geen enkele categorie van personen anders dan in loondienst werkzaam een mogelijkheid bestaat om in die lidstaat van woonplaats onder een werkloosheidsuitkeringsstelsel te vallen, zich in bij, en stelt hij zich ter beschikking van de diensten voor arbeidsvoorziening van de lidstaat waar hij zijn laatste werkzaamheid anders dan in loondienst heeft uitgeoefend en voldoet hij, wanneer hij om uitkeringen verzoekt, zonder onderbreking aan de voorwaarden die in de wetgeving van deze lidstaat zijn vastgesteld. De volledig werkloze kan zich aanvullend tevens ter beschikking stellen van de diensten voor arbeidsvoorziening in de lidstaat van zijn woonplaats.
2. De in lid 1 bedoelde volledig werkloze ontvangt uitkeringen van de lidstaat aan de wetgeving waarvan hij het laatst onderworpen was overeenkomstig de wetgeving van die lidstaat.
3. Indien de in lid 1 bedoelde volledig werkloze zich niet of niet langer ter beschikking wenst te stellen van de diensten voor arbeidsvoorziening van de lidstaat waar hij het laatst werkzaam was, nadat hij zich daar heeft ingeschreven, en werk wenst te zoeken in de lidstaat van zijn woonplaats, is artikel 64, behalve, lid 1, onder a), van overeenkomstige toepassing. Het bevoegde orgaan kan het in de eerste zin van artikel 64, lid 1, onder c), genoemde tijdvak verlengen tot het einde van de periode waarin een recht op uitkering bestaat.
▼C1
HOOFDSTUK 7
Uitkeringen bij vervroegde uittreding
```

### regulation-883-2004 p-a50cf297494e61178b0e8cff (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 66
Uitkeringen
Indien de toepasselijke wetgeving het recht op uitkeringen bij vervroegde uittreding afhankelijk stelt van de vervulling van tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, is artikel 6 niet van toepassing.
HOOFDSTUK 8
Gezinsuitkeringen
```

### regulation-2026-2359 p-86a7b71f869fdb76fc34b275 (context by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
artikel 64 wordt als volgt gewijzigd:
a)
in lid 1 wordt punt c) vervangen door:
“c)
de werkloze behoudt het recht op uitkering gedurende een tijdvak van zes maanden vanaf de datum waarop de werkloze niet langer ter beschikking stond van de diensten voor arbeidsvoorziening van de lidstaat die hij of zij heeft verlaten, zonder dat de totale duur waarover de uitkering wordt toegekend, de totale duur mag overschrijden waarin hij of zij uit hoofde van de wetgeving van die lidstaat recht op een uitkering heeft; de bevoegde diensten of organen kunnen de termijn van zes maanden verlengen tot het einde van de periode waarin die persoon recht heeft op een uitkering;”
;
b)
lid 3 wordt vervangen door:
“3. Tenzij de wetgeving van de bevoegde lidstaat gunstiger is, bedraagt het totale tijdvak tussen twee tijdvakken van werkzaamheden in loondienst waarin een werkloze uit hoofde van lid 1 van dit artikel en artikel 64 bis zijn of haar recht op uitkeringen behoudt, zes maanden; die periode kan door de bevoegde diensten of het bevoegde orgaan worden verlengd tot het einde van de periode waarin de persoon recht heeft op een uitkering.”
;
27)
het volgende artikel wordt ingevoegd:
“Artikel 64 bis
Bijzondere regels voor werklozen die naar een andere lidstaat verhuizen zonder te voldoen aan de voorwaarden vastgelegd in artikel 61, lid 1, en in artikel 64
1. In de in artikel 61, lid 2, bedoelde situatie kent de lidstaat die bevoegd wordt, overeenkomstig zijn wetgeving de werkloosheidsuitkering toe gedurende de in artikel 64, lid 1, punt c), vastgestelde periode, als de werkloze zich ter beschikking stelt van de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst en zich houdt aan de uit hoofde van de wetgeving van die lidstaat vastgestelde voorwaarden. Inschrijving bij de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft hetzelfde rechtsgevolg als de inschrijving bij de diensten voor arbeidsvoorziening van de bevoegde lidstaat. Artikel 64, leden 2, 3 en 4, is van overeenkomstige toepassing.
2. Indien de in lid 1 bedoelde werkloze werk wenst te zoeken in een andere lidstaat dan de lidstaat die bevoegd is voor de werkloosheidsuitkering of dan de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, is artikel 64 van overeenkomstige toepassing. Daartoe wordt artikel 64, lid 1, punt a), gelezen als een verwijzing naar de diensten voor arbeidsvoorziening van de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst.”
;
28)
```

### regulation-2026-2359 p-17ff80bf562dfcd8e73f753b (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
artikel 65 wordt vervangen door:
“Artikel 65
Werklozen die in een andere lidstaat dan de bevoegde lidstaat woonden
1. Een persoon die volledig, gedeeltelijk of met tussenpozen werkloos is en die tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere dan de bevoegde lidstaat woonde, stelt zich ter beschikking van de diensten voor arbeidsvoorziening van de bevoegde lidstaat, of, in het geval van personen die gedeeltelijk of met tussenpozen werkloos zijn, indien van toepassing, van de werkgever voor wie hij of zij beschikbaar blijft.
Die persoon ontvangt een uitkering overeenkomstig de wetgeving van de bevoegde lidstaat, alsof hij of zij in die lidstaat woonde, en is onderworpen aan de rechten en plichten die door die wetgeving zijn vastgelegd. Die uitkering wordt door het orgaan van de bevoegde lidstaat verstrekt.
2. In afwijking van lid 1 stelt een volledig werkloze zich ter beschikking van de diensten voor arbeidsvoorziening in de lidstaat van de woonplaats, mits:
a)
die persoon tijdens het verrichten van zijn of haar laatste werkzaamheden, al dan niet in loondienst, in een andere lidstaat woonde dan de bevoegde lidstaat;
b)
die persoon blijft wonen in of is teruggekeerd naar de lidstaat van de woonplaats, en
c)
die persoon niet een ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van 22 weken uitsluitend uit hoofde van de wetgeving van de bevoegde lidstaat heeft vervuld.
De in de eerste alinea bedoelde volledig werkloze ontvangt een uitkering overeenkomstig de wetgeving van de lidstaat van de woonplaats, alsof hij of zij alle tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst uit hoofde van de wetgeving van die lidstaat had vervuld. Die uitkering wordt verstrekt door het orgaan van de lidstaat van de woonplaats.
Een in dit lid bedoelde volledig werkloze die recht zou hebben op een werkloosheidsuitkering uitsluitend uit hoofde van de nationale wetgeving van de bevoegde lidstaat zonder de toepassing van artikel 6 van deze verordening, kan zich, bij wijze van alternatief, ter beschikking stellen van de diensten voor arbeidsvoorziening van die lidstaat en ontvangt een uitkering overeenkomstig de wetgeving van die lidstaat alsof hij of zij daar woonde.
3. Lid 2 van dit artikel is niet van toepassing op een volledig werkloze die tijdens het verrichten van zijn of haar laatste werkzaamheden alvorens werkloos te worden, tijdvakken van verzekering voor werkzaamheden anders dan in loondienst of tijdvakken van anders dan in loondienst verrichte werkzaamheden heeft vervuld die zijn erkend met het oog op het recht op een werkloosheidsuitkering in een andere lidstaat dan de lidstaat waar hij of zij woont, en van wie de lidstaat van de woonplaats op grond van artikel 9 een kennisgeving heeft ingediend waarin wordt verklaard dat geen enkele categorie personen die werkzaamheden anders dan in loondienst verrichten, gedekt is door een stelsel van werkloosheidsuitkeringen van die lidstaat.
4. Als een in lid 1, in de derde alinea van lid 2, of in lid 3 van dit artikel bedoelde volledig werkloze zich niet of niet langer ter beschikking wenst te stellen van de diensten voor arbeidsvoorziening van de bevoegde lidstaat, na zich daar eerder te hebben ingeschreven, en besluit werk te zoeken in de lidstaat van de woonplaats, is artikel 64, met uitzondering van lid 1, punt a), van overeenkomstige toepassing.
5. Indien een in lid 4 bedoelde volledig werkloze besluit werk te zoeken in de lidstaat van de woonplaats en hij of zij eerder tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld uit hoofde van de wetgeving van die lidstaat, samengeteld met tijdvakken die vervuld zijn in de lidstaat waar hij of zij het laatst werkzaamheden heeft verricht en in andere lidstaten waar hij of zij eerder werkzaamheden heeft verricht, kan hij of zij na afloop van het tijdvak waarin hij of zij op grond van lid 4 een werkloosheidsuitkering ontvangt van het orgaan van de bevoegde lidstaat, aanspraak maken op een werkloosheidsuitkering uit hoofde van de wetgeving van de lidstaat van de woonplaats alsof hij of zij alle tijdvakken in die lidstaat had vervuld. Het bevoegde orgaan van de lidstaat van de woonplaats verstrekt een werkloosheidsuitkering overeenkomstig de wetgeving van die lidstaat. Het tijdvak waarin de werkloze uit hoofde van de wetgeving van de bevoegde lidstaat een uitkering heeft ontvangen, wordt in mindering gebracht op het overeenkomstige tijdvak waarin uit hoofde van de wetgeving van de lidstaat van de woonplaats recht op een uitkering bestaat.
6. Een in dit artikel bedoelde volledig werkloze die zich ter beschikking stelt van de diensten voor arbeidsvoorziening van de lidstaat die de uitkering uit hoofde van lid 1 of lid 2 verstrekt, kan zich aanvullend ter beschikking stellen van de diensten voor arbeidsvoorziening van de bevoegde lidstaat of de lidstaat van de woonplaats.”
;
29)
```

### regulation-2026-2359 p-a947aef1f48fd79d4c8d9e56 (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
artikel 65 bis wordt geschrapt;
30)
in artikel 68 wordt lid 2 vervangen door:
“2. Bij samenloop van rechten worden de gezinsbijslagen toegekend overeenkomstig de wetgeving die volgens lid 1 als prioritair is aangemerkt. De rechten op gezinsbijslagen die verschuldigd zijn krachtens andere betrokken wetgeving, worden geschorst tot aan het bedrag dat bij de wetgeving van de eerste lidstaat is vastgesteld voor soortgelijke uitkeringen, en zo nodig wordt het deel dat dat bedrag overschrijdt, uitbetaald in de vorm van een aanvullende toeslag. Die aanvullende toeslag hoeft echter niet te worden uitgekeerd voor kinderen die in een andere lidstaat wonen, indien het recht op de uitkering in kwestie alleen op woonplaats gebaseerd is.
2 bis. Voor de berekening van de aanvullende toeslag voor gezinsbijslagen uit hoofde van lid 2 zijn er twee categorieën van soortgelijke uitkeringen:
a)
gezinsuitkeringen die in de eerste plaats bedoeld zijn ter vervanging van gederfd inkomen, volledig of gedeeltelijk, of van inkomen dat de persoon niet kan verdienen wegens het opvoeden van kinderen; en
b)
andere gezinsbijslagen dan die bedoeld in punt a).”
;
31)
het volgende artikel wordt ingevoegd:
“Artikel 68 ter
Bijzondere bepaling voor gezinsuitkeringen die bedoeld zijn ter vervanging van inkomen gedurende het tijdvak waarin kinderen worden opgevoed
1. In deel I van bijlage XIII bij deze verordening vermelde gezinsbijslagen, zoals bedoeld in artikel 68, lid 2 bis, punt a) van deze verordening, worden uit hoofde van de wetgeving van de bevoegde lidstaat alleen aan de persoon op wie die wetgeving van toepassing is, toegekend. Er geldt geen afgeleid recht op dergelijke uitkeringen. Artikel 68 bis van deze verordening is niet van toepassing op dergelijke uitkeringen en het bevoegde orgaan is niet verplicht rekening te houden met een op grond van artikel 60, lid 1, van de toepassingsverordening ingediende aanvraag door de andere ouder, een voogd of een orgaan dat de voogdij over het kind of de kinderen uitoefent.
2. In afwijking van artikel 68, lid 2, kan een lidstaat bij samenloop van rechten uit hoofde van andere betrokken wetgeving een in lid 1 van dit artikel bedoelde gezinsbijslag volledig aan een begunstigde toekennen, ongeacht het bij de eerste wetgeving vastgestelde bedrag. Lidstaten die een dergelijke afwijking toepassen, worden in deel 2 van bijlage XIII vermeld met een verwijzing naar de gezinsbijslag waarop de afwijking van toepassing is.”
;
32)
in artikel 72 wordt het volgende punt ingevoegd:
“e bis)
```

### regulation-2026-2359 p-4c5c3c371febfc1f4adbe4da (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 32, lid 3;
k)
de artikelen 33 bis, 34, 60 bis, 61, 62 en 63;
l)
```

### regulation-2026-2359 p-e46b3f486f30f6833307a1cf (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe, lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 64, lid 1, punt c), en artikel 64, lid 3;
m)
de artikelen 64 bis, 65 en 65 bis;
n)
```

### regulation-2026-2359 p-9b17d642f62be8ff389e3733 (context by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
artikel 68, leden 2 en 2 bis;
o)
```

### regulation-2026-2359 p-e23a302db7edf9755ea9d8bc (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
artikel 68 ter;
p)
de bijlagen XII en XIII.
Niettegenstaande de derde alinea van dit artikel, met betrekking tot personen voor wie gedurende hun laatste werkzaamheden in loondienst of werkzaamheden anders dan in loondienst Luxemburg de bevoegde lidstaat was, zijn de artikelen 65, 65 bis en 86, in de versie die van kracht was vóór 1 november 2026 van toepassing tot en met 2 november 2031.
Luxemburg kan de Commissie ervan in kennis stellen dat het noodzakelijk is de in de vierde alinea bedoelde termijn te verlengen tot en met 2 november 2033. Een dergelijke kennisgeving van verlenging wordt binnen een redelijke termijn vóór het einde van de in de vierde alinea bedoelde termijn gedaan. Die kennisgeving wordt bekendgemaakt in het Publicatieblad van de Europese Unie.”
;
40)
de bijlagen bij Verordening (EG) nr. 883/2004 worden gewijzigd overeenkomstig bijlage I bij deze verordening.
```

### regulation-2026-2359 p-2b9459fa2b0852f20809d1a2 (context by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
Artikel 2
Verordening (EG) nr. 987/2009 wordt als volgt gewijzigd:
1)
de volgende overweging wordt ingevoegd:
“(12 bis)
Indien een persoon in twee of meer lidstaten werkzaamheden verricht, moet met het oog op de vaststelling van de zetel of het domicilie van een onderneming rekening worden gehouden met een reeks factoren om te bepalen waar de essentiële beslissingen van de onderneming worden genomen en waar de centrale bestuurstaken worden uitgeoefend. Voorbeelden van dergelijke factoren zijn de omzet, de plaatsen waar haar algemene vergaderingen worden gehouden en het gewoonlijke karakter van de verrichte werkzaamheden. De lijst van voorbeelden van dergelijke factoren is niet uitputtend en andere factoren kunnen relevant zijn voor het bepalen van de zetel of het domicilie van een onderneming, in het kader van een algemene beoordeling, waarbij naar behoren rekening wordt gehouden met elke relevante factor naargelang de omstandigheden van het geval.”
;
2)
de volgende overwegingen worden ingevoegd:
“(13 bis)
Indien een werknemer of een persoon die werkzaamheden anders dan in loondienst verricht, zijn of haar werkzaamheden verricht in een andere lidstaat dan de op grond van artikel 12 van de basisverordening bevoegde lidstaat, moet het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing is, daarvan vooraf in kennis worden gesteld en moet een verklaring zoals bedoeld in artikel 19, lid 2, van deze verordening worden aangevraagd. Het verstrekken van informatie voorafgaand aan de uitoefening van de werkzaamheden stelt de bevoegde organen in staat de situatie van de betrokkenen vooraf te beoordelen en van meet af aan te zorgen voor de correcte vaststelling en toepassing van de socialezekerheidswetgeving die op grond van titel II van de basisverordening van toepassing is, waardoor de uitoefening van het vrije verkeer van werknemers en het vrij verrichten van diensten wordt vergemakkelijkt en de rechtszekerheid met betrekking tot de socialezekerheidsdekking van de betrokkene wordt vergroot. Het maakt ook een betere coördinatie tussen de nationale autoriteiten mogelijk, met inbegrip van de planning van controles. Indien dat gerechtvaardigd is op basis van de aard of de duur van de activiteit, is het passend te bepalen dat het verstrekken van dergelijke voorafgaande informatie, en met name de verplichting om een dergelijke verklaring aan te vragen, niet van toepassing mag zijn op zakenreizen of activiteiten met een totale duur van niet meer dan drie opeenvolgende dagen werk binnen een periode van dertig opeenvolgende dagen.
(13 ter)
Activiteiten in de bouwsector vertonen specifieke kenmerken die hen onderscheiden van activiteiten in andere economische sectoren. Het grote aantal gedetacheerde werknemers in de bouwsector vormt een groot deel van de PDA1’s die uit hoofde van artikel 12 van de basisverordening worden afgegeven, en uit de beschikbare analyses blijkt dat fraude, onregelmatigheden of misbruikpraktijken vaak met betrekking tot die activiteiten worden opgespoord. Uit de beschikbare gegevens blijkt ook dat zowel het aantal arbeidsongevallen, met inbegrip van dodelijke ongevallen, als de frequentie van arbeidsongevallen bijzonder hoog is in de bouwsector. De combinatie van die kenmerken betekent dat het vrijstellen van werkzaamheden in de bouwsector van de verplichting om het bevoegde orgaan vooraf in kennis te stellen en de verklaring betreffende de toepasselijke wetgeving aan te vragen in het geval van werkzaamheden die maximaal drie dagen duren, de verwezenlijking van de doelstellingen van de basisverordening en van deze verordening in gevaar kan brengen. Bovendien draagt het behouden van die verplichting voor activiteiten in de bouwsector bij tot de handhavingswerkzaamheden van de nationale arbeidsinspecties of andere bevoegde autoriteiten, die gebruik zullen maken van de gegevens die worden gegenereerd om risicobeoordelingen uit te voeren en frauduleuze of onrechtmatige praktijken doeltreffend op te sporen.
(13 quater)
Om de correcte toepassing van deze verordening te waarborgen, is het van het grootste belang ervoor te zorgen dat de verplichting om het bevoegde orgaan vooraf in kennis te stellen en de verklaring betreffende de toepasselijke wetgeving aan te vragen, wordt nageleefd. Daartoe kunnen de lidstaten overeenkomstig het nationale recht evenredige maatregelen nemen tegen de werkgever of, in het geval van een persoon die geen werkzaamheden in loondienst verricht, tegen de betrokkene die verzuimt te voldoen aan die verplichtingen.
(13 quinquies)
Om werkzoekenden te helpen bij het vinden van werk moeten de lidstaten, rekening houdend met de omstandigheden in de grensregio’s, leden en partners van het Europees netwerk van diensten voor arbeidsvoorziening (Eures) aanmoedigen om deel te nemen aan specifieke samenwerkings- en dienstenstructuren, en waarborgen dat werkzoekenden die in een andere lidstaat dan de bevoegde lidstaat wonen, toegang hebben tot de in grensoverschrijdende regio’s verleende ondersteunende diensten.
(13 sexies)
Wanneer een werkloze die een werkloosheidsuitkering ontvangt, besluit naar een andere lidstaat te gaan om daar werk te zoeken, moeten de lidstaat die de uitkering betaalt en de lidstaat waar de betrokkene werk gaat zoeken de betrokkene informeren over de ondersteunende diensten die door Eures worden verleend, onder meer via zijn portaal, en over de mogelijkheid om zich bij Eures in te schrijven om zijn of haar kansen op het vinden van werk in de andere lidstaat te vergroten. De lidstaat die de uitkering betaalt, kan overwegen de betrokkene richtsnoeren te verstrekken om zich bij Eures te registreren.”
;
```

### regulation-883-2004 p-0c90e60084faaaf1377796fc (cited by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
02004R0883 — NL — 31.07.2019 — 008.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
▼C1
VERORDENING (EG) Nr. 883/2004 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 29 april 2004
betreffende de coördinatie van de socialezekerheidsstelsels
(Voor de EER en Zwitserland relevante tekst)
▼B
(PB L 166 van 30.4.2004, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EG) Nr. 988/2009 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 september 2009
L 284
43
30.10.2009
```

### regulation-883-2004 p-a55b713b1e9a227bea60fd52 (context by lk-a4a19770-d05e-44f3-8790-c314dec5cebe)

```text
►M2
VERORDENING (EU) Nr. 1244/2010 VAN DE COMMISSIE van 9 december 2010
L 338
35
22.12.2010
►M3
VERORDENING (EU) Nr. 465/2012 VAN HET EUROPEES PARLEMENT EN DE RAAD van 22 mei 2012
L 149
4
8.6.2012
►M4
VERORDENING (EU) Nr. 1224/2012 VAN DE COMMISSIE van 18 december 2012
L 349
45
19.12.2012
►M5
VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013
L 158
1
10.6.2013
```

### regulation-883-2004 p-4ceef6b7cb9300d6b2e45deb (context by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 5
Gelijkstelling van prestaties, inkomsten, feiten en gebeurtenissen
Tenzij in deze verordening anders bepaald en rekening houdend met de bijzondere uitvoeringsbepalingen, geldt het volgende:
a) indien de wetgeving van de bevoegde lidstaat bepaalde rechtsgevolgen toekent aan socialezekerheidsprestaties of andere inkomsten, zijn de betreffende bepalingen van die wetgeving ook van toepassing op gelijkgestelde prestaties die krachtens de wetgeving van een andere lidstaat toegekend zijn alsmede op de inkomsten die in een andere lidstaat verworven zijn;
b) indien de wetgeving van de bevoegde lidstaat rechtsgevolgen toekent aan bepaalde feiten of gebeurtenissen, houdt die lidstaat rekening met soortgelijke feiten of gebeurtenissen die zich in een andere lidstaat voordoen alsof zij zich op het eigen grondgebied hebben voorgedaan.
```

### regulation-883-2004 p-17d41be6ad4707e4204c7a1d (cited by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 6
Samentelling van tijdvakken
Tenzij in deze verordening anders bepaald, houdt het bevoegde orgaan van een lidstaat waarvan de wetgeving:
— het verkrijgen, het behoud, de duur of het herstel van het recht op prestaties,
— de toepassing van een wetgeving,
— of
— de toegang tot of de ontheffing van de verplichte, vrijwillig voortgezette of vrijwillige verzekering,
afhankelijk stelt van de vervulling van tijdvakken van verzekering, van werkzaamheden in loondienst, van werkzaamheden anders dan in loondienst of van wonen, voorzover nodig, rekening met de overeenkomstig de wetgeving van een andere lidstaat vervulde tijdvakken van verzekering, van werkzaamheden in loondienst, van werkzaamheden anders dan in loondienst of van wonen, alsof die tijdvakken overeenkomstig de door dat orgaan toegepaste wetgeving zijn vervuld.
```

### regulation-883-2004 p-0bd5f6669a7e7b28cd140811 (context by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 7
Opheffing van de regels inzake de woonplaats
Tenzij in deze verordening anders bepaald, kunnen de uitkeringen verschuldigd op grond van de wetgeving van een of meer lidstaten of op grond van deze verordening, niet worden verminderd, gewijzigd, geschorst, ingetrokken of verbeurd verklaard op grond van het feit dat de rechthebbende of de leden van zijn gezin in een andere lidstaat wonen dan die waar zich het orgaan bevindt dat deze uitkering verschuldigd is.
```

### regulation-883-2004 p-8179167fad95146863480c64 (context by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 60
Bijzondere bepalingen voor ambtenaren
1. Artikel 6, artikel 50, artikel 51, lid 3, en de artikelen 52 tot en met 59 zijn van overeenkomstige toepassing op personen die onderworpen zijn aan een bijzonder stelsel voor ambtenaren.
2. Indien evenwel de wetgeving van een lidstaat het verkrijgen, het vaststellen, het behoud of het herstel van het recht op prestaties krachtens een bijzonder stelsel voor ambtenaren afhankelijk stelt van de voorwaarde dat alle tijdvakken van verzekering zijn vervuld in het kader van een of meer bijzondere stelsels voor ambtenaren in die lidstaat of van de voorwaarde dat zij door de wetgeving van die lidstaat met dergelijke tijdvakken gelijkgesteld worden, neemt het bevoegde orgaan van de betrokken lidstaat uitsluitend de tijdvakken in aanmerking die krachtens de door het orgaan toegepaste wetgeving kunnen worden erkend.
Indien, nadat de aldus vervulde tijdvakken in aanmerking zijn genomen, de betrokkene niet voldoet aan de voor het recht op genoemde prestaties gestelde voorwaarden, wordt met deze tijdvakken rekening gehouden voor de toekenning van prestaties volgens het algemene stelsel of, bij gebreke daarvan, volgens het stelsel van toepassing op arbeiders respectievelijk bedienden.
3. Indien de prestaties overeenkomstig de wetgeving van een lidstaat op grond van een bijzonder stelsel voor ambtenaren worden berekend op basis van het laatste salaris of de laatste salarissen die tijdens een referentietijdvak werden ontvangen, neemt het bevoegde orgaan van die lidstaat bij de berekening alleen de naar behoren geherwaardeerde salarissen in aanmerking die werden ontvangen gedurende het tijdvak of de tijdvakken waarin de betrokkene onder die wetgeving viel.
HOOFDSTUK 6
Werkloosheidsuitkeringen
```

### regulation-883-2004 p-cb0820a190bcc265e9200fe1 (cited by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 61
Specifieke regels voor de samentelling van tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst
1. Het bevoegde orgaan van een lidstaat waarvan de wetgeving het verkrijgen, het behoud, het herstel of de duur van het recht op uitkeringafhankelijk stelt van de vervulling van tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, houdt, voorzover nodig, rekening met de krachtens de wetgeving van elke andere lidstaat vervulde tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, alsof deze tijdvakken overeenkomstig de door dat orgaan toegepaste wetgeving waren vervuld.
Wanneer echter de toepasselijke wetgeving het recht op uitkeringafhankelijk stelt van de vervulling van tijdvakken van verzekering, worden de krachtens de wetgeving van een andere lidstaat vervulde tijdvakken van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst slechts in aanmerking genomen op voorwaarde dat deze tijdvakken als tijdvakken van verzekering aangemerkt zouden zijn als zij overeenkomstig de toepasselijke wetgeving waren vervuld.
2. Behoudens in de in artikel 65, lid 5, onder a), bedoelde gevallen, wordt de toepassing van lid 1 afhankelijk gesteld van de voorwaarde dat de betrokkene laatstelijk, overeenkomstig de wetgeving op grond waarvan de uitkeringen worden aangevraagd, het volgende heeft vervuld:
— tijdvakken van verzekering, indien deze wetgeving tijdvakken van verzekering vereist;
— tijdvakken van werkzaamheden in loondienst, indien deze wetgeving tijdvakken van werkzaamheden in loondienst vereist;
— tijdvakken van werkzaamheden anders dan in loondienst, indien deze wetgeving tijdvakken van werkzaamheden anders dan in loondienst vereist.
```

### regulation-883-2004 p-fa26442a76c3dac2a4166ca1 (context by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 62
Berekening van de uitkering
1. Het bevoegde orgaan van een lidstaat waarvan de wetgeving bepaalt dat voor de berekening van de uitkering wordt uitgegaan van het vroegere loon of beroepsinkomen, houdt uitsluitend rekening met het loon of het beroepsinkomen dat betrokkene heeft genoten voor de laatste werkzaamheden, al dan niet in loondienst, die hij onder die wetgeving heeft verricht.
2. Het in lid 1 bepaalde geldt ook indien de door het bevoegde orgaan toegepaste wetgeving voorziet in een specifieke referentieperiode voor de vaststelling van het loon dat als basis dient voor de berekening van de uitkeringen alsmede indien de betrokkene gedurende de gehele periode of een gedeelte ervan onder de wetgeving van een andere lidstaat viel.
3. In afwijking van de leden 1 en 2 houdt het orgaan van de woonplaats voor de in artikel 65, lid 5, onder a), bedoelde ►M1 werklozen ◄ rekening met het loon of het beroepsinkomen dat de betrokkene heeft genoten in de lidstaat aan de wetgeving waaraan hij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, onderworpen was, overeenkomstig de toepassingsverordening.
▼M3
```

### regulation-883-2004 p-38b83a31bc8b4c15f8abef73 (context by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 67
Gezinsleden die in een andere lidstaat wonen
Een persoon heeft recht op gezinsbijslag overeenkomstig de wetgeving van de bevoegde lidstaat, ook voor de gezinsleden die in een andere lidstaat wonen, alsof deze in eerstbedoelde lidstaat woonden. Een pensioengerechtigde heeft echter recht op gezinsbijslag overeenkomstig de wetgeving van de lidstaten die bevoegd zijn voor zijn pensioen.
```

### regulation-2026-2359 p-981bc2a8beeda28a7a3adfda (cited by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 34 wordt vervangen door:
“Artikel 34
Samenloop van prestaties bij langdurige zorg
1. Indien een persoon die op grond van artikel 21 of 29 uitkeringen bij langdurige zorg van de bevoegde lidstaat ontvangt, op grond van dit hoofdstuk voor hetzelfde doel ook aanspraak kan maken op verstrekkingen van het orgaan van de lidstaat van de woon- of verblijfplaats, en die verstrekkingen op grond van artikel 35 door het orgaan van de bevoegde lidstaat moeten worden vergoed, is artikel 10 van toepassing. Indien de betrokkene die verstrekkingen ontvangt, wordt het bedrag van de door de bevoegde lidstaat toegekende uitkeringen daartoe verminderd met de waarde van die verstrekkingen.
2. Twee of meer lidstaten of de bevoegde autoriteiten van die lidstaten kunnen besluiten tot andere of aanvullende maatregelen die voor de betrokkenen niet minder gunstig mogen zijn dan de beginselen van lid 1.
3. Indien uitkeringen bij langdurige zorg worden verstrekt uit hoofde van de wetgeving van meer dan één lidstaat gedurende hetzelfde tijdvak en voor dezelfde kinderen, zijn in het geval van samenloop de prioriteitsregels van artikel 68, lid 1, van toepassing.”
;
23)
in artikel 50 wordt lid 2 vervangen door:
“2. Indien de betrokkene op een bepaald tijdstip niet of niet meer voldoet aan de voorwaarden van alle wetgevingen van de lidstaten die op hem of haar van toepassing zijn geweest, houden de organen die de wetgeving toepassen waarvan wel aan de voorwaarden is voldaan, bij de berekening overeenkomstig artikel 52, lid 1, punt b), geen rekening met de tijdvakken die zijn vervuld uit hoofde van de wetgevingen waarvan niet of niet meer aan de voorwaarden is voldaan, als dat resulteert in een lager bedrag aan uitkering.”
;
24)
het volgende artikel wordt ingevoegd:
“Artikel 60 bis
Bijzondere regels voor de samentelling van tijdvakken voor werkloosheidsuitkeringen
Voor de toepassing van artikel 6 in de context van dit hoofdstuk worden door de bevoegde lidstaat alleen de tijdvakken samengeteld die uit hoofde van de wetgeving van de lidstaat waar zij zijn vervuld, in aanmerking komen voor het verkrijgen en behouden van het recht op een werkloosheidsuitkering.”
;
25)
de artikelen 61, 62 en 63 worden vervangen door:
“Artikel 61
```

### regulation-2026-2359 p-a0bf645590964f373032c640 (cited by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Bijzondere regels voor de samentelling van tijdvakken van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst en de bevoegdheid voor het uitbetalen van werkloosheidsuitkeringen
1. Met uitzondering van de in artikel 65, leden 2, 3 en 5, bedoelde volledig werklozen, wordt de toepassing van de artikelen 6 en 60 bis door de lidstaat van het meest recente tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst, afhankelijk gesteld van de voorwaarde dat de betrokkene laatstelijk een ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste één maand heeft vervuld overeenkomstig de wetgeving van de lidstaat uit hoofde waarvan de uitkeringen worden aangevraagd.
2. Als een werkloze geen ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste één maand heeft vervuld, overeenkomstig de wetgeving van de in lid 1 bedoelde lidstaat, heeft die persoon recht op een werkloosheidsuitkering overeenkomstig de wetgeving van de vorige lidstaat waar hij of zij een tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst heeft vervuld, mits dat een ononderbroken tijdvak van ten minste één maand was. De lidstaat die op grond van dit lid bevoegd wordt, kent de werkloosheidsuitkeringen toe, na voor zover nodig de artikelen 6 en 60 bis te hebben toegepast, en overeenkomstig artikel 64 bis.
3. Indien een werkloze in één van de in lid 1 of 2 van dit artikel genoemde lidstaten geen ononderbroken tijdvak van verzekering, van werkzaamheden in loondienst of van werkzaamheden anders dan in loondienst van ten minste één maand heeft vervuld, wordt de lidstaat van laatste verzekering, werkzaamheden in loondienst of werkzaamheden anders dan in loondienst, bevoegd en kent die de werkloosheidsuitkering toe overeenkomstig zijn wetgeving, na voor zover nodig de artikelen 6 en 60 bis te hebben toegepast.
```

### regulation-2026-2359 p-d0fbb15eae4c83b62c105642 (context by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
Artikel 62
Berekening van de uitkering
1. Het bevoegde orgaan van een lidstaat waarvan de wetgeving bepaalt dat voor de berekening van de uitkering wordt uitgegaan van het vroegere loon of beroepsinkomen, houdt uitsluitend rekening met het loon of het beroepsinkomen dat de betrokkene heeft genoten voor de laatste werkzaamheden, al dan niet in loondienst, die hij of zij uit hoofde van die wetgeving heeft verricht.
2. Lid 1 geldt ook indien de door het bevoegde orgaan toegepaste wetgeving voorziet in een specifieke referentieperiode voor de vaststelling van het loon of beroepsinkomen die als basis dient voor de berekening van de uitkering en waarbij de betrokkene gedurende de gehele periode of een gedeelte ervan onder de wetgeving van een andere lidstaat viel.
3. In afwijking van de leden 1 en 2 van dit artikel, houdt het orgaan van de lidstaat van de woonplaats voor de in artikel 65, lid 2, eerste en tweede alinea, bedoelde werklozen onder de voorwaarden en beperkingen van de door dat orgaan toegepaste wetgeving, rekening met het loon of het beroepsinkomen dat de betrokkene heeft genoten in de lidstaat aan de wetgeving waarvan hij of zij tijdens het verrichten van zijn laatste werkzaamheden, al dan niet in loondienst, onderworpen was, overeenkomstig de toepassingsverordening.
```

### regulation-2026-2359 p-f7cbce73a66966ce3ff897c3 (context by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
wanneer de volgorde van prioriteit niet kan worden vastgesteld op basis van punt a) of punt b), is het langste tijdvak van verzekering van de verzekerde uit hoofde van een nationaal pensioenstelsel van toepassing.”
;
21)
het volgende artikel wordt ingevoegd:
“Artikel 33 bis
Prestaties bij langdurige zorg
1. De Administratieve Commissie stelt na raadpleging van de sociale partners een gedetailleerde lijst op van prestaties bij langdurige zorg die aan de criteria van artikel 1, punt v ter), voldoen, en specificeert voor elk afzonderlijk geval welke prestaties verstrekkingen en welke uitkeringen zijn en of de prestaties worden verstrekt aan de persoon die zorg ontvangt of aan de persoon die zorg verleent.
2. Indien onder dit hoofdstuk vallende prestaties bij langdurige zorg ook kenmerken hebben van prestaties die worden gecoördineerd uit hoofde van een ander hoofdstuk van titel III, kan een lidstaat, in afwijking van lid 1 van dit artikel, die prestaties coördineren volgens de regels van dat hoofdstuk, mits het over het geheel genomen resultaat van die coördinatie ten minste even gunstig is voor de ontvangers als de prestaties bij langdurige zorg die wordt gecoördineerd uit hoofde van dit hoofdstuk en mits die in bijlage XII zijn vermeld, waarin wordt gepreciseerd welk hoofdstuk van titel III van toepassing is.
3. Artikel 34, leden 1 en 2, van deze verordening is ook van toepassing op de prestaties vermeld in bijlage XII.”
;
22)
```

### regulation-2026-2359 p-8db9202dd6678d2fdebfcb67 (context by lk-d43f8c06-7678-4795-9f5e-874566519ead)

```text
artikel 30;
j)
```

### regulation-987-2009 p-14da2dcabc8480d9c6486e45 (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
9. Voor de toepassing van artikel 13, lid 2, onder b), van de basisverordening wordt het „centrum van belangen” van anders dan in loondienst verrichte werkzaamheden van een persoon bepaald aan de hand van alle elementen waaruit zijn beroepswerkzaamheden bestaan, met name de vaste en blijvende plaats van waaruit hij zijn werkzaamheden verricht, de gebruikelijke aard of de duur van de uitgeoefende werkzaamheden, het aantal verleende diensten, alsmede de intentie van de betrokkene zoals die uit alle omstandigheden blijkt.
10. Voor de vaststelling van de toepasselijke wetgeving op grond van de leden 8 en 9, houden de betrokken organen rekening met de verwachte situatie in de volgende twaalf kalendermaanden.
11. Degene die zijn werkzaamheid in loondienst in twee of meer lidstaten voor rekening van een buiten het grondgebied van de Unie gevestigde werkgever verricht en in een lidstaat woont zonder daar een substantiële werkzaamheid te verrichten, valt onder de wetgeving van de lidstaat van de woonplaats.
```

### regulation-987-2009 p-4a66efc6ac14c225e90bf9d0 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
Artikel 15
Procedures voor de toepassing van artikel 11, lid 3, punt b) en punt d), artikel 11, lid 4, en artikel 12 van de basisverordening (betreffende de verstrekking van informatie aan de betrokken organen)
1. Indien een persoon zijn werkzaamheid uitoefent in een andere lidstaat dan de op grond van titel II van de basisverordening bevoegde lidstaat, stelt de werkgever of, in het geval van iemand die geen werkzaamheid in loondienst verricht, de betrokkene zelf, indien mogelijk van tevoren, het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing blijft, daarvan in kennis, tenzij anders is bepaald in artikel 16 van de toepassingsverordening. Dit orgaan stelt onverwijld informatie betreffende de overeenkomstig artikel 11, lid 3, punt b), of artikel 12 van de basisverordening op de betrokkene van toepassing zijnde wetgevingen ter beschikking van betrokkene en van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waar de werkzaamheid wordt uitgeoefend.
2. Lid 1 is van overeenkomstige toepassing op personen die onder artikel 11, lid 3, punt d), van de basisverordening vallen.
3. Een werkgever als bedoeld in artikel 11, lid 4, van de basisverordening bij wie een persoon in loondienst werkzaam is aan boord van een zeeschip dat onder de vlag van een andere lidstaat vaart, stelt, indien mogelijk van tevoren, het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing is, daarvan in kennis. Dit orgaan stelt onverwijld informatie betreffende de wetgeving die op grond van artikel 11, lid 4, van de basisverordening op de betrokkene van toepassing is, ter beschikking van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat onder de vlag waarvan het zeeschip aan boord waarvan de werknemer de werkzaamheden zal verrichten, vaart.
```

### regulation-987-2009 p-c63741b394c1e1a7504945bb (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
Artikel 16
Procedure voor de toepassing van artikel 13 van de basisverordening
1. Degene die in twee of meer lidstaten werkzaamheden verricht, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat van woonplaats, daarvan in kennis.
2. Het aangewezen orgaan van de woonplaats stelt onverwijld de op de betrokkene toepasselijke wetgeving vast, met inachtneming van artikel 13 van de basisverordening en artikel 14 van de toepassingsverordening. Deze aanvankelijke vaststelling heeft een voorlopig karakter. Het orgaan brengt de aangewezen organen van elke lidstaat waar werkzaamheden worden verricht op de hoogte van zijn voorlopige vaststelling.
3. De voorlopige vaststelling van de toepasselijke wetgeving, bedoeld in lid 2, wordt definitief binnen twee maanden nadat de door de bevoegde autoriteiten van de betrokken lidstaten aangewezen organen ervan in kennis zijn gesteld overeenkomstig lid 2, tenzij de wetgeving reeds definitief is vastgesteld op basis van lid 4, of tenzij ten minste een van de betrokken organen de door de bevoegde autoriteit van de lidstaat van woonplaats aangewezen organen aan het eind van de periode van twee maanden ervan in kennis stelt dat het nog niet met de vaststelling kan instemmen of hierover een ander standpunt inneemt.
4. Indien onzekerheid betreffende de vaststelling van de toepasselijke wetgeving noopt tot contacten tussen de organen of autoriteiten van twee of meer lidstaten wordt, op verzoek van een of meer van de door de bevoegde autoriteiten van de betrokken lidstaten aangewezen organen of van de bevoegde autoriteiten zelf, de op de betrokkene toepasselijke wetgeving in onderlinge overeenstemming vastgesteld, met inachtneming van artikel 13 van de basisverordening en de desbetreffende bepalingen van artikel 14 van de toepassingsverordening.
Indien er een verschil van mening bestaat tussen de betrokken organen of bevoegde autoriteiten, streven deze instanties naar een akkoord overeenkomstig bovengenoemde voorwaarden; artikel 6 van de toepassingsverordening is van toepassing.
5. Het bevoegde orgaan van de lidstaat waarvan de wetgeving voorlopig of definitief van toepassing is verklaard, stelt de betrokkene onverwijld in kennis.
6. Indien de betrokkene nalaat de in lid 1 vermelde informatie te verstrekken, wordt dit artikel toegepast op initiatief van het door de bevoegde autoriteit van de lidstaat van woonplaats aangewezen orgaan, zodra het, eventueel via een ander betrokken orgaan, in kennis is gesteld van de situatie van de betrokkene.
```

### regulation-987-2009 p-3f39c81b0c700d7ea8208298 (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2)

```text
Artikel 18
Procedure voor de toepassing van artikel 16 van de basisverordening
Een verzoek van de werkgever of de betrokkene om een uitzondering op de artikelen 11 tot en met 15 van de basisverordening wordt, indien mogelijk vooraf, ingediend bij de bevoegde autoriteit of het orgaan dat is aangewezen door de autoriteit van de lidstaat waarvan de werknemer of de betrokkene toepassing van de wetgeving wenst.
```

### regulation-987-2009 p-369a29ecf9bc817f1de5c816 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2)

```text
Artikel 19
Verstrekking van informatie aan betrokkenen en werkgevers
1. Het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van titel II van de basisverordening van toepassing wordt, informeert de betrokkene en eventueel zijn werkgever over de in die wetgeving neergelegde verplichtingen. Het verleent hun de nodige hulp bij het vervullen van de op grond van die wetgeving verplichte formaliteiten.
2. Op verzoek van de betrokkene of de werkgever verstrekt het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van een bepaling van titel II van de basisverordening van toepassing is, een verklaring dat die wetgeving van toepassing is en vermeldt het eventueel tot welke datum en onder welke voorwaarden.
```

### regulation-987-2009 p-88d6852cc617fc31e09fdd1d (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2)

```text
Artikel 20
Samenwerking tussen organen
1. De betrokken organen verstrekken het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van titel II van de basisverordening van toepassing is, de nodige gegevens voor de vaststelling van de datum waarop deze wetgeving van toepassing wordt, alsook de premies en bijdragen die de betrokkene en zijn werkgevers ingevolge die wetgeving verschuldigd zijn.
2. Het bevoegde orgaan van de lidstaat waarvan de wetgeving op een persoon van toepassing wordt op grond van titel II van de basisverordening, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waarvan de wetgeving het laatst op die persoon van toepassing was, in kennis van de datum waarop de toepassing van de wetgeving ingaat.
```

### regulation-2026-2359 p-8bd48f146e30ee87d600803c (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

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

### regulation-2026-2359 p-03652d63c24e17e44ded7747 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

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

### regulation-2026-2359 p-03efcfb653f1483a0a809f93 (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 1, lid 2;
b)
```

### regulation-987-2009-consolidated-2018-01-01 p-e79babf6a7260bc65ec7014f (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2)

```text
9. Voor de toepassing van artikel 13, lid 2, onder b), van de basisverordening wordt het „centrum van belangen” van anders dan in loondienst verrichte werkzaamheden van een persoon bepaald aan de hand van alle elementen waaruit zijn beroepswerkzaamheden bestaan, met name de vaste en blijvende plaats van waaruit hij zijn werkzaamheden verricht, de gebruikelijke aard of de duur van de uitgeoefende werkzaamheden, het aantal verleende diensten, alsmede de intentie van de betrokkene zoals die uit alle omstandigheden blijkt.
10. Voor de vaststelling van de toepasselijke wetgeving op grond van de leden 8 en 9, houden de betrokken organen rekening met de verwachte situatie in de volgende twaalf kalendermaanden.
11. Degene die zijn werkzaamheid in loondienst in twee of meer lidstaten voor rekening van een buiten het grondgebied van de Unie gevestigde werkgever verricht en in een lidstaat woont zonder daar een substantiële werkzaamheid te verrichten, valt onder de wetgeving van de lidstaat van de woonplaats.
```

### regulation-987-2009-consolidated-2018-01-01 p-ee6bec69bc0253d4e5cd211f (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2)

```text
Artikel 15
Procedures voor de toepassing van artikel 11, lid 3, punt b) en punt d), artikel 11, lid 4, en artikel 12 van de basisverordening (betreffende de verstrekking van informatie aan de betrokken organen)
1. Indien een persoon zijn werkzaamheid uitoefent in een andere lidstaat dan de op grond van titel II van de basisverordening bevoegde lidstaat, stelt de werkgever of, in het geval van iemand die geen werkzaamheid in loondienst verricht, de betrokkene zelf, indien mogelijk van tevoren, het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing blijft, daarvan in kennis, tenzij anders is bepaald in artikel 16 van de toepassingsverordening. ►M2 Dit orgaan verstrekt de in artikel 19, lid 2, van de uitvoeringsverordening bedoelde verklaring aan de betrokkene en stelt onverwijld informatie betreffende de overeenkomstig artikel 11, lid 3, onder b), of artikel 12 van de basisverordening op de betrokkene van toepassing zijnde wetgeving ter beschikking van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waar de werkzaamheid wordt uitgeoefend. ◄
2. Lid 1 is van overeenkomstige toepassing op personen die onder artikel 11, lid 3, punt d), van de basisverordening vallen.
3. Een werkgever als bedoeld in artikel 11, lid 4, van de basisverordening bij wie een persoon in loondienst werkzaam is aan boord van een zeeschip dat onder de vlag van een andere lidstaat vaart, stelt, indien mogelijk van tevoren, het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing is, daarvan in kennis. Dit orgaan stelt onverwijld informatie betreffende de wetgeving die op grond van artikel 11, lid 4, van de basisverordening op de betrokkene van toepassing is, ter beschikking van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat onder de vlag waarvan het zeeschip aan boord waarvan de werknemer de werkzaamheden zal verrichten, vaart.
```

### regulation-987-2009-consolidated-2018-01-01 p-8fb49c2744268ccbae96b5ff (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2)

```text
Artikel 16
Procedure voor de toepassing van artikel 13 van de basisverordening
1. Degene die in twee of meer lidstaten werkzaamheden verricht, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat van woonplaats, daarvan in kennis.
2. Het aangewezen orgaan van de woonplaats stelt onverwijld de op de betrokkene toepasselijke wetgeving vast, met inachtneming van artikel 13 van de basisverordening en artikel 14 van de toepassingsverordening. Deze aanvankelijke vaststelling heeft een voorlopig karakter. Het orgaan brengt de aangewezen organen van elke lidstaat waar werkzaamheden worden verricht op de hoogte van zijn voorlopige vaststelling.
3. De voorlopige vaststelling van de toepasselijke wetgeving, bedoeld in lid 2, wordt definitief binnen twee maanden nadat de door de bevoegde autoriteiten van de betrokken lidstaten aangewezen organen ervan in kennis zijn gesteld overeenkomstig lid 2, tenzij de wetgeving reeds definitief is vastgesteld op basis van lid 4, of tenzij ten minste een van de betrokken organen de door de bevoegde autoriteit van de lidstaat van woonplaats aangewezen organen aan het eind van de periode van twee maanden ervan in kennis stelt dat het nog niet met de vaststelling kan instemmen of hierover een ander standpunt inneemt.
4. Indien onzekerheid betreffende de vaststelling van de toepasselijke wetgeving noopt tot contacten tussen de organen of autoriteiten van twee of meer lidstaten wordt, op verzoek van een of meer van de door de bevoegde autoriteiten van de betrokken lidstaten aangewezen organen of van de bevoegde autoriteiten zelf, de op de betrokkene toepasselijke wetgeving in onderlinge overeenstemming vastgesteld, met inachtneming van artikel 13 van de basisverordening en de desbetreffende bepalingen van artikel 14 van de toepassingsverordening.
Indien er een verschil van mening bestaat tussen de betrokken organen of bevoegde autoriteiten, streven deze instanties naar een akkoord overeenkomstig bovengenoemde voorwaarden; artikel 6 van de toepassingsverordening is van toepassing.
5. Het bevoegde orgaan van de lidstaat waarvan de wetgeving voorlopig of definitief van toepassing is verklaard, stelt de betrokkene onverwijld in kennis.
6. Indien de betrokkene nalaat de in lid 1 vermelde informatie te verstrekken, wordt dit artikel toegepast op initiatief van het door de bevoegde autoriteit van de lidstaat van woonplaats aangewezen orgaan, zodra het, eventueel via een ander betrokken orgaan, in kennis is gesteld van de situatie van de betrokkene.
```

### regulation-2026-2359 p-881451f6aa8810f620fa97f9 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
“10. De bepaling van de toepasselijke wetgeving uit hoofde van artikel 13 van de basisverordening geldt voor ten hoogste 24 maanden, rekening houdend met de verwachte situatie in de volgende twaalf kalendermaanden.
Na die periode van 24 maanden wordt de toepasselijke wetgeving opnieuw beoordeeld in het licht van de situatie van de betrokkene.”
;
f)
het volgende lid wordt toegevoegd:
“12. Voor de toepassing van artikel 13 van de basisverordening in verband met een persoon die buiten het grondgebied van de Unie woont en zijn of haar werkzaamheden al dan niet in loondienst in twee of meer lidstaten verricht, zijn de bepalingen van de basisverordening en van de toepassingsverordening betreffende de vaststelling van de toepasselijke wetgeving van overeenkomstige toepassing, mits zijn of haar woonplaats wordt geacht zich in de lidstaat te bevinden waar hij of zij het grootste deel van zijn of haar werkzaamheden in de zin van arbeidstijd binnen het grondgebied van de Unie verricht.”
;
11)
```

### regulation-2026-2359 p-20014a498a4962589e7f25e8 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 15 wordt vervangen door:
“Artikel 15
Procedures voor de toepassing van artikel 11, lid 3, punten b) en d), artikel 11, lid 4, en artikel 12 van de basisverordening (betreffende de verstrekking van informatie aan de betrokken organen)
1. Indien een persoon op grond van artikel 12 van de basisverordening zijn of haar werkzaamheden verricht in een andere lidstaat dan de uit hoofde van titel II van de basisverordening bevoegde lidstaat, stelt de werkgever, of in het geval van iemand die geen werkzaamheden in loondienst verricht, de betrokkene zelf vóór het begin van de werkzaamheden het bevoegde orgaan van de lidstaat waarvan de wetgeving dienovereenkomstig van toepassing is, daarvan in kennis en verzoekt die om de in artikel 19, lid 2, van de toepassingsverordening genoemde verklaring.
1 bis. Na ontvangst van het in lid 1 bedoelde verzoek geeft het bevoegde orgaan een verklaring af betreffende de op de betrokkene toepasselijke wetgeving. Indien die verklaring niet onmiddellijk wordt afgegeven, geeft het een automatische ontvangstbevestiging van het verzoek af, die een bewijs vormt dat het bevoegde orgaan overeenkomstig lid 1 in kennis is gesteld. Het bevoegde orgaan stelt onverwijld aan het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waar de werkzaamheden worden verricht, de relevante informatie ter beschikking betreffende de wetgeving die op betrokkene van toepassing is of, indien die informatie nog niet beschikbaar is, informatie betreffende de ontvangstbevestiging.
1 ter. De leden 1 en 1 bis zijn niet van toepassing op zakenreizen.
Bovendien zijn de leden 1 en 1 bis niet van toepassing op werkzaamheden met een totale duur van niet meer dan drie opeenvolgende dagen werk binnen een periode van 30 opeenvolgende dagen, met uitzondering van werkzaamheden in de bouwsector zoals gedefinieerd in bijlage 6.
1 quater. In onder artikel 12 van de basisverordening vallende situaties verstrekt de werkgever of, in het geval van een persoon die werkzaamheden anders dan in loondienst verricht, de betrokkene, indien geen verklaring als bedoeld in artikel 19, lid 2, van de toepassingsverordening is afgegeven, op verzoek van het bevoegde orgaan van de lidstaat waar de werkzaamheid wordt uitgeoefend, hetzij de in lid 1 bis van dit artikel bedoelde ontvangstbevestiging, hetzij een bewijs waaruit blijkt dat de werkzaamheid onder een vrijstelling als bedoeld in lid 1 ter van dit artikel valt.
Werkgevers blijven verantwoordelijk voor het verstrekken van de nodige bewijzen en verstrekken de relevante bewijsstukken daarvoor aan personen die werkzaamheden in loondienst verrichten in een andere lidstaat. Dergelijke bewijzen kunnen op papier of in elektronische vorm worden verstrekt.
1 quinquies. Indien het bevoegde orgaan van de lidstaat waar de werkzaamheden worden verricht, twijfels heeft over de door de werkgever of de betrokkene verstrekte informatie, over de geldigheid van een document of van ondersteunend bewijs of over de juistheid van de feiten waarop het document is gebaseerd, kan dat orgaan het bevoegde orgaan van de lidstaat waarvan de wetgeving van toepassing is, om nadere informatie verzoeken. Artikel 19 bis en artikel 20, leden 3 en 4, zijn van toepassing.
2. Indien een onder artikel 11, lid 3, punt b) of d), van de basisverordening vallende persoon zijn of haar werkzaamheden verricht in een andere lidstaat dan de bevoegde lidstaat, stelt de werkgever, of in het geval van iemand die geen werkzaamheden in loondienst verricht, de betrokkene zelf, indien mogelijk vóór het begin van de werkzaamheden, het bevoegde orgaan van de lidstaat waarvan de wetgeving dienovereenkomstig van toepassing is, daarvan in kennis. Dat orgaan stelt onverwijld informatie betreffende de op de betrokkene van toepassing zijnde wetgeving ter beschikking van de betrokkene en van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waar de werkzaamheid wordt uitgeoefend. Lid 1 ter van dit artikel is van overeenkomstige toepassing.
3. Een werkgever als bedoeld in artikel 11, lid 4, van de basisverordening bij wie een persoon in loondienst werkzaam is aan boord van een zeeschip dat onder de vlag van een andere lidstaat vaart, stelt, indien mogelijk van tevoren, het bevoegde orgaan van de lidstaat waarvan op grond van artikel 11, lid 4, tweede zin, de wetgeving dienovereenkomstig van toepassing is, daarvan in kennis. Dat orgaan stelt onverwijld informatie betreffende de wetgeving die op grond van artikel 11, lid 4, van de basisverordening op de betrokkene van toepassing is, ter beschikking van het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat onder de vlag waarvan het zeeschip aan boord waarvan de werknemer de werkzaamheden verricht, vaart.”
;
12)
```

### regulation-2026-2359 p-6b9eb206359161fa68cb909a (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 16 wordt als volgt gewijzigd:
a)
de leden 1, 2 en 3 worden vervangen door:
“1. Degene die in twee of meer lidstaten werkzaamheden verricht, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat van de woonplaats, daar dienovereenkomstig van in kennis. Die informatie kan ook door de werkgever namens de betrokkene worden verstrekt.
2. Het aangewezen orgaan van de woonplaats stelt onverwijld de op de betrokkene toepasselijke wetgeving vast, met inachtneming van artikel 13 van de basisverordening en artikel 14 van de toepassingsverordening. Wanneer dat orgaan vaststelt dat de wetgeving van de lidstaat van de woonplaats van toepassing is, brengt het de aangewezen organen van elke lidstaat waar werkzaamheden worden verricht of waar de werkgever is gevestigd, daarvan op de hoogte.
3. Als het aangewezen orgaan van de woonplaats vaststelt dat de wetgeving van een andere lidstaat van toepassing is, is de vaststelling voorlopig en brengt het orgaan onverwijld het aangewezen orgaan van elke lidstaat waar werkzaamheden worden verricht of waar de werkgever is gevestigd, daarvan op de hoogte. De voorlopige vaststelling wordt definitief twee maanden nadat het door de bevoegde autoriteiten van de betrokken lidstaten aangewezen orgaan ervan op de hoogte is gebracht, tenzij ten minste één van die organen het aangewezen orgaan van de woonplaats vóór het einde van de periode van twee maanden meedeelt dat het de voorlopige vaststelling nog niet kan aanvaarden of dat het een ander standpunt inneemt.”
;
b)
lid 5 wordt vervangen door:
“5. Het bevoegde orgaan van de lidstaat waarvan de wetgeving voorlopig of definitief van toepassing is verklaard, brengt de betrokkene en zijn of haar werkgever daarvan onverwijld op de hoogte.”
;
13)
```

### regulation-2026-2359 p-0058c39a454565d0ed93ac6c (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
artikel 14, leden 1, 1 bis, 3, 5 bis, 10 en 12;
c)
```

### regulation-2026-2359 p-968fa0415d14dd04dbba8acd (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 15;
d)
```

### regulation-2026-2359 p-68e1067af267b77359006e45 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 16, leden 1, 2, 3 en 5;
e)
```

### regulation-2026-2359 p-1c90f872fc4fbe130f1544c3 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 89, lid 3;
o)
artikelen 92, 93 en 94 bis;
p)
```

### regulation-2026-2359 p-622834784ce283d907f058a7 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 96, leden 1 en 1 bis;
q)
bijlage 1;
2)
de volgende bepalingen, in de versie die in werking treedt op 1 november 2026, zijn van toepassing vanaf 2 november 2028:
a)
```

### regulation-2026-2359 p-9f47d9262e892844887f5fe9 (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 5, leden 2 tot en met 5;
b)
```

### regulation-987-2009 p-8cd099df22692136a0cb592a (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2, lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
Artikel 17
Procedure voor de toepassing van artikel 15 van de basisverordening
Contractuele personeelsleden van de Europese Gemeenschappen oefenen bij de sluiting van de arbeidsovereenkomst het keuzerecht overeenkomstig artikel 15 van de basisverordening uit. De tot het sluiten van deze overeenkomst bevoegde autoriteit stelt het aangewezen orgaan van de lidstaat in kennis van de wetgeving waarvoor de contractuele personeelsleden hebben gekozen.
```

### regulation-987-2009-consolidated-2018-01-01 p-cf8e30b6a6f68ad424299697 (cited by lk-14e72688-266a-47f4-b127-7fffcce29fb2)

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

### regulation-987-2009-consolidated-2018-01-01 p-1de7dd49017a82ab24f308d1 (context by lk-14e72688-266a-47f4-b127-7fffcce29fb2)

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

### regulation-987-2009 p-7e80022cbe5140351ed85eed (context by lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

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

### regulation-987-2009 p-36d2b74a6f81793c8514ba77 (cited by lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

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

### regulation-987-2009-consolidated-2018-01-01 p-6b97a8d0a93e89297d428f9f (context by lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2)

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

### regulation-883-2004 p-aa0b61fbb52c8888be5777f8 (cited by lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
Artikel 12
Bijzondere regels
▼M3
1. Degene die werkzaamheden in loondienst verricht in een lidstaat voor rekening van een werkgever die daar zijn werkzaamheden normaliter verricht, en die door deze werkgever wordt gedetacheerd om voor zijn rekening werkzaamheden in een andere lidstaat te verrichten, blijft onderworpen aan de wetgeving van de eerstbedoelde lidstaat, mits de te verwachten duur van die werkzaamheden niet meer dan 24 maanden bedraagt en de betrokkene niet wordt uitgezonden om een andere gedetacheerde persoon te vervangen.
▼C1
2. Op degene die in een lidstaat werkzaamheden anders dan in loondienst pleegt te verrichten en werkzaamheden van gelijke aard in een andere lidstaat gaat verrichten, blijft de wetgeving van eerstbedoelde lidstaat van toepassing, mits de te verwachten duur van die werkzaamheden niet meer dan vierentwintig maanden bedraagt.
```

### regulation-883-2004 p-6ac6661fe02f41f701c7f4d5 (cited by lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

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

### regulation-883-2004 p-5b99923963b30b8d530ff1fa (context by lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2)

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

### regulation-2026-2359 p-e858080c59d2258d79be2c2c (cited by lk-87a63aec-e56d-4586-98ed-46e63ab9e3a2, lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
artikel 14 wordt als volgt gewijzigd:
a)
lid 1 wordt vervangen door:
“1. Voor de toepassing van artikel 12, lid 1, van de basisverordening slaat degene “die werkzaamheden in loondienst verricht in een lidstaat voor rekening van een werkgever die daar zijn of haar werkzaamheden normaliter verricht, en die door die werkgever naar een andere lidstaat wordt uitgezonden” ook op een persoon die is aangenomen met het oog op uitzending naar een andere lidstaat, op voorwaarde dat de betrokkene, voor een periode van ten minste drie maanden onmiddellijk vóór het begin van zijn of haar werkzaamheden in loondienst, reeds onderworpen was aan de wetgeving van de lidstaat waar de werkgever gevestigd is.”
;
b)
het volgende lid wordt ingevoegd:
“1 bis. Nadat een persoon op grond van artikel 12, lid 1 of 2, van de basisverordening gedurende in totaal 24 maanden werkzaamheden, al dan niet in loondienst, in een andere lidstaat heeft verricht, met onderbrekingen van niet meer dan twee maanden, is artikel 12, lid 1 of 2, van de basisverordening niet van toepassing op die persoon met betrekking tot die lidstaat totdat ten minste twee maanden zijn verstreken na het einde van de vorige periode van werkzaamheden daar. In specifieke omstandigheden mag op grond van artikel 16, lid 1, van de basisverordening een afwijking worden verleend.”
;
c)
lid 3 wordt vervangen door:
“3. Voor de toepassing van artikel 12, lid 2, van de basisverordening verwijzen de woorden “die werkzaamheden anders dan in loondienst pleegt te verrichten” naar degene die gewoonlijk substantiële werkzaamheden verricht op het grondgebied van de lidstaat waar hij of zij gevestigd is. Met name moet die persoon zijn of haar werkzaamheden reeds voor een periode van ten minste drie maanden hebben uitgeoefend voor de datum waarop hij of zij een beroep wenst te doen op dat artikel en, gedurende iedere periode van tijdelijke werkzaamheden in een andere lidstaat, in de lidstaat waar hij of zij is gevestigd de voorwaarden blijven vervullen voor de uitoefening van zijn of haar werkzaamheden zodat hij of zij die na terugkeer kan voortzetten.”
;
d)
lid 5 bis wordt vervangen door:
“5 bis. Voor de toepassing van titel II van de basisverordening wordt onder “zetel of domicilie” verstaan de zetel of het domicilie waar de voornaamste beslissingen betreffende de onderneming worden genomen en waar de centrale bestuurstaken worden uitgeoefend.
De vaststelling van de zetel die of het domicilie dat relevant is voor het bepalen van de toepasselijke wetgeving vindt plaats in het kader van een algemene beoordeling op basis van factoren die relevant zijn voor de zaak, waarbij naar behoren rekening wordt gehouden met elke relevante factor, afhankelijk van de omstandigheden van de zaak. De Administratieve Commissie legt de gedetailleerde regelingen voor de vaststelling vast.”
;
e)
lid 10 wordt vervangen door:
```

### regulation-883-2004 p-104fc250d549b287976c612f (context by lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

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

### regulation-2026-2359 p-e6f321eac2307a5e851701cd (context by lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
;
10)
```

### regulation-2026-2359 p-478800d86fa34979142d7b60 (context by lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
artikel 92 wordt geschrapt;
49)
```

### regulation-2026-2359 p-5fe1896c3c753b9515b4eb55 (cited by lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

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

### regulation-2026-2359 p-a5555d1da5d80bd40aa46a69 (context by lk-9e807063-b79a-4e34-981a-9bfc50510ff7)

```text
artikel 87 bis;
n)
```

### regulation-2026-2359 p-65e8f8652323fe2fd9c739fe (context by lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 19 wordt als volgt gewijzigd:
a)
lid 2 wordt vervangen door:
“2. Op verzoek van de betrokkene of de werkgever verstrekt het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van titel II van de basisverordening van toepassing is, een verklaring dat die wetgeving van toepassing is en vermeldt het indien passend tot welke datum en onder welke voorwaarden dat het geval is. De verklaring wordt in gestandaardiseerde vorm afgegeven.”
;
b)
het volgende lid wordt toegevoegd:
“3. Wanneer een orgaan verzocht wordt om een verklaring op grond van lid 2 te verstrekken, voert het een gedegen beoordeling uit van de feiten die relevant zijn voor de toepassing van de regels van titel II van de basisverordening, en bevestigt het dat de informatie in de verklaring juist is.”
;
14)
het volgende artikel wordt ingevoegd:
“Artikel 19 bis
Samenwerking in geval van twijfel over de geldigheid van documenten betreffende de toepasselijke wetgeving
1. Bij twijfel over de geldigheid van een document waarin met het oog op het bepalen van de toepasselijke wetgeving iemands situatie is vermeld, of over de juistheid van de feiten waarop het document gebaseerd is, verzoekt het orgaan van de lidstaat dat het document ontvangt, niettegenstaande artikel 5, het orgaan van afgifte om de nodige opheldering en, indien passend, om intrekking of correctie van het document. Het verzoekende orgaan motiveert zijn verzoek en verstrekt de relevante bewijsstukken die aanleiding gaven tot het verzoek.
2. Het orgaan van afgifte dat een dergelijk verzoek ontvangt, heroverweegt de gronden voor de afgifte van het document en gaat indien een fout wordt vastgesteld binnen 30 werkdagen na ontvangst van het verzoek over tot de intrekking of correctie ervan. De intrekking of correctie heeft terugwerkende kracht. Indien er echter een risico bestaat op buitenproportionele gevolgen, en met name op het verlies van de status van verzekerde voor het geheel of een deel van de desbetreffende periode in alle betrokken lidstaten, overwegen de lidstaten of artikel 16 van de basisverordening zal worden toegepast. Indien het orgaan van afgifte op basis van de beschikbare bewijsstukken van oordeel is dat er geen twijfel over bestaat dat de aanvrager van het document fraude heeft gepleegd, gaat het onverwijld over tot de intrekking of correctie, met terugwerkende kracht, van het document.
3. Indien het orgaan van afgifte – na de gronden voor de afgifte van het document te hebben heroverwogen – geen enkele fout kan vaststellen, stuurt het alle beschikbare bewijsstukken binnen 30 werkdagen na ontvangst van het verzoek naar het orgaan dat het verzoek heeft ingediend. In dringende gevallen – waarbij de redenen voor de urgentie duidelijk in het verzoek worden vermeld en gemotiveerd – worden de bewijsstukken binnen tien werkdagen na ontvangst van het verzoek toegestuurd, ook wanneer het orgaan van afgifte zijn beraadslagingen op grond van lid 2 nog niet heeft afgerond.
4. Indien het orgaan dat het verzoek heeft ingediend, na ontvangst van de beschikbare bewijsstukken blijft twijfelen aan de geldigheid van een document, aan de juistheid van de feiten waarop de in een document opgenomen bijzonderheden gebaseerd zijn of aan de juistheid van de gegevens op basis waarvan een document is verstrekt, kan het daarvoor bewijsmateriaal voorleggen, een nader verzoek om opheldering indienen en – indien passend – om de intrekking of correctie van dat document door het orgaan van afgifte verzoeken overeenkomstig de in dit artikel vermelde procedure en termijnen.
5. Indien er bij het ontvangende orgaan twijfels blijven bestaan en er tussen de betrokken organen geen overeenstemming wordt bereikt, is artikel 5, lid 5, van toepassing.”
;
15)
```

### regulation-2026-2359 p-82e1e0fe4d4fb27e23e18b7b (context by lk-caac5b82-d939-4477-ad5a-7b805e347ec7)

```text
artikel 19 bis;
f)
```

### rsz-client-report-about p-677b5347d45df1aa48182103 (context by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
Hoe ziet een Limosa-1 er uit?
Van elke aangifte ontvangt de aanvrager onmiddellijk een ontvangstbewijs Limosa-1 .pdf - Nieuw venster. De elektronische versies van deze ontvangstbewijzen moeten afgedrukt worden.
```

### rsz-client-report-about p-5a8996b0c22714f4ce766b53 (cited by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
QR-code
Sinds 1 maart 2014 bevat het meldingsbewijs L1 een QR-code. Daarmee kunt u personen die werken in onroerende staat uitvoeren, op een eenvoudige manier registreren in Checkinatwork. Vanaf 14 april 2015 bevat de QR-code ook de belangrijkste gegevens uit de Limosamelding.
Meer informatie over de QR-code
```

### rsz-client-report-about p-3767af5c3abf2bdb193647fd (context by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
Uw eigen meldingsbewijs
Voor iedere melding die u doet, krijgt u zelf ook een specifiek Limosa-meldingsbewijs.
Dit document moet u kunnen tonen aan de inspectiediensten.
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-dddbc857-1eda-4a2d-b6af-035c8a85a150)

```text
Checkinatwork
```

### rva-infoblad-e21-construction-economic p-09a5ac69824980da71a847e5 (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Hoeveel controlekaarten C3.2A-bouw?
U mag per maand en per arbeider slechts ééncontrolekaart C3.2A-bouw afleveren, ook indien er in de loop van de maand meerdere vormen van tijdelijke werkloosheid zijn.
Indien een arbeider deeltijds voor u werkt en ook voor een andere werkgever in de bouwsector, dan zal hij ook een controlekaart C3.2A-bouw ontvangen van die andere werkgever.
```

### rva-infoblad-e21-construction-economic p-f19f75b0b9a7b0f32915d0ce (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Wat moet de arbeider doen met de controlekaart C3.2A-bouw?
De arbeider moet altijd in het bezit zijn van de controlekaart gedurende de hele maand en moet ze voorleggen aan een sociaal inspecteur wanneer deze erom verzoekt.
Vanaf de 1ste dag van de maand tot aan het einde van de maand moet de arbeider zijn controlekaart invullen conform de instructies op de kaart, zelfs als hij die maand nog niet tijdelijk werkloos werd gesteld. Zo moet hij alle arbeidsprestaties aanduiden (vóór de aanvang van het werk), ziektedagen, vakantiedagen en niet-gepresteerde dagen gedekt door loon.
Aan het einde van de maand, indien de arbeider tijdelijk werkloos is gesteld, moet hij zijn controlekaart indienen bij zijn uitbetalingsinstelling (HVW, SYNOVA, ACV, ABVV). Is hij niet tijdelijk werkloos gesteld, dan mag hij de kaart weggooien.
```

### rva-infoblad-e21-construction-economic p-fd831696a1c73c66baea3c4e (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Wat als de arbeider zijn controlekaart C3.2A-bouw verliest?
In geval van verlies of diefstal van de kaart, moet u zelf aan de arbeider een niet-nominatieve kaart afleveren, geldend als duplicaat, na de RVA te hebben geïnformeerd. U vermeldt de datum van afgifte van de kaart, kruist vakje B aan, vermeldt de identiteit van de arbeider en de maand en faxt of verstuurt per e-mail een fotokopie van die ingevulde kaart naar het werkloosheidsbureau van de RVA, bevoegd voor de plaats van de exploitatiezetel, vooraleer u ze aflevert aan de arbeider. U kan die gegevens ook per fax, per e-mail of aangetekende brief aan de RVA mededelen. Duplicaten zijn slechts vergoedbaar indien de directeur van het werkloosheidsbureau daartoe toestemming verleent.
```

### rva-infoblad-e21-construction-economic p-317e39eb9ea6fd7012be9267 (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Wat als de arbeider zich vergist bij het invullen van zijn controlekaart C3.2A-bouw?
Als de arbeider doorhalingen heeft aangebracht op zijn controlekaart C3.2A-bouw, mag u hem geen nieuwe kaart afleveren.
Als de arbeider zich vergist heeft bij het invullen van zijn controlekaart, moet hij contact opnemen met het bevoegde werkloosheidsbureau (door zich persoonlijk aan te melden of via zijn uitbetalingsinstelling). In principe zijn geschrapte, doorgehaalde, met typex verbeterde, fout of dubbelzinnig ingevulde dagen op de controlekaart niet vergoedbaar. De directeur van het werkloosheidsbureau kan evenwel de dagen vergoedbaar verklaren indien de arbeider te goeder trouw is en het enkel gaat om een materiële vergissing. Het is echter aan de arbeider om het bestaan van een materiële vergissing te bewijzen.
Hij kan dat doen door bij zijn controlekaart een verklaring op eer toe te voegen. De directeur van het werkloosheidsbureau zal o.a. rekening houden met het al dan niet repetitief karakter van de aanvraag. Een aanvraag wordt beschouwd als repetitief als er in de loop van het jaar dat voorafgaat aan de nieuwe aanvraag tot afwijking al een afwijking werd toegestaan.
```

### rva-infoblad-e21-construction-economic p-879fd3386b558db11de6aacb (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Welke formaliteiten moet u vervullen bij de AANVANG van de tijdelijke werkloosheid?
Deel maandelijks aan de RVA de 1ste effectieve werkloosheidsdag van de maand mee voor elke arbeider.
Verricht een elektronische aangifte (ASR scenario 2) indien de arbeider een uitkeringsaanvraag moet indienen.
Die formaliteiten worden hieronder nader toegelicht.
```

### rva-temporary-unemployment-annual-holiday-closure p-df07fb666ec144eed12e56c5 (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Controlekaart tijdelijke werkloosheid
```

### rva-temporary-unemployment-annual-holiday-closure p-19e5256b50b51aca19071ddd (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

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

### rva-temporary-unemployment-annual-holiday-closure p-17888de10873ab030c9676ec (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
ASR 2 (aangifte vaststellen recht tijdelijke werkloosheid)
```

### rva-temporary-unemployment-annual-holiday-closure p-ad687790dbb8a4d023c4379e (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Inhoud van deze pagina
```

### rva-temporary-unemployment-annual-holiday-closure p-512bd9c3e22b6cf653a665d0 (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Online diensten
Aangifte halftijds werkloosheid met bedrijfstoeslag Aangifte einde arbeidsovereenkomst of van werkloosheid met bedrijfstoelag / Arbeidsbewijs
E23
Laatste update: 15.01.2026
Snelle toegang
```

### rva-temporary-unemployment-annual-holiday-closure p-fbdb363ed063f879cc3272ed (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Tijdelijke werkloosheid – Sluiting ingevolge jaarlijkse vakantie
Dit infoblad beschrijft de voorwaarden en de formaliteiten die moeten worden vervuld voor het invoeren van een regeling van tijdelijke werkloosheid wegens collectieve sluiting.
De schorsing van de arbeidsovereenkomst wegens sluiting van de onderneming ingevolge jaarlijkse vakantie is voorzien in artikel 28 van de wet van 3.07.1978 op de arbeidsovereenkomsten.
Wanneer de onderneming gesloten is ingevolge jaarlijkse vakantie, kunnen de werknemers die onvoldoende vakantiedagen hebben om de volledige periode van sluiting te overbruggen, een uitkering ontvangen van de RVA indien zij aan de toekenningsvoorwaarden voldoen.
De schorsing van de arbeidsovereenkomst wegens sluiting van de onderneming ingevolge inhaalrust, is niet voorzien in de wet op de arbeidsovereenkomsten.
In dergelijk geval kunnen de werknemers slechts uitkeringen ontvangen van de RVA indien de oorzaak van het niet-verwerven van volledige inhaalrust te wijten is aan een indiensttreding in de loop van het jaar.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-61292c06fad2226bc6f4697f (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Artikel 1. In artikel 71 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, gewijzigd bij de koninklijk besluiten van 3 mei 1999, 6 februari 2003, 5 maart 2006, 31 mei 2009, 1 juli 2014 en 12 juli 2016, worden de volgende wijzigingen aangebracht:
1° tussen het tweede en het derde lid wordt een nieuw lid ingevoegd, dat luidt als volgt:
"De bepalingen van het eerste lid, 1° en 5°, zijn niet van toepassing op de werknemer die gebruik maakt van de elektronische toepassing voorzien door artikel 71ter.";
2° in het derde lid, dat het vierde lid wordt, wordt tussen de woorden "vermelde" en "verplichtingen" het woord "toepasselijke" ingevoegd;
3° het vijfde lid wordt opgeheven;
4° in het zesde lid worden de woorden "derde en vierde" telkens vervangen door de woorden "vierde en vijfde".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-a207500da48dcebe32b0579d (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29, lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 2. In artikel 71ter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij de koninklijke besluiten van 12 juli 2016 en 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, derde lid, wordt het woord "volledig" ingevoegd tussen de woorden "de" en "werkloze" en worden de woorden "Een volledige herroeping is niet mogelijk in de situatie bedoeld in artikel 71ter, § 4, eerste lid, 1°." geschrapt;
2° in paragraaf 3 worden in het eerste en in het tweede lid de woorden ", een telefaxbericht" geschrapt;
3° paragraaf 4 wordt vervangen als volgt:
" § 4. De tijdelijk werkloze die aanspraak maakt op uitkeringen overeenkomstig de artikelen 106, 107 of 108 moet de verplichtingen voorzien in artikel 71 naleven via een elektronische toepassing, waarvan de modaliteiten worden bepaald overeenkomstig de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.
De bepalingen van de paragrafen 2 en 3, met uitzondering van paragraaf 2, tweede lid, zijn van toepassing op de in het eerste lid bedoelde tijdelijk werkloze.".
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ad82bdd618fcca0120e2e2fd (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29, lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 3. In artikel 137 van hetzelfde besluit, laatst gewijzigd bij het besluit van 11 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 wordt in het eerste lid de bepaling onder 2°, a) opgeheven;
2° in paragraaf 2 wordt de bepaling onder 3°, a) opgeheven;
3° in paragraaf 3 wordt het eerste lid opgeheven;
4° paragraaf 4 wordt opgeheven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-ce4dbde25e4ffa6388fe6d64 (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29, lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 6. Dit besluit is niet van toepassing op de werkgevers en de werknemers die ressorteren onder het paritair comité voor de beschutte werkplaatsen, de sociale werkplaatsen en de maatwerkbedrijven.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-65314ef2051f38a3b72de3a2 (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29, lk-93840ebb-18f3-471a-9239-648fb316e55e)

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

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-f02a2257cbb6323fe11f64db (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29, lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 8. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-295a6f0470d923c044599f68 (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Art. 5. In artikel 154, vijfde lid, van hetzelfde besluit, vervangen bij het koninklijk besluit van 23 augustus 2014 en gewijzigd bij het koninklijk besluit van 12 juli 2016, worden de woorden "de tijdelijk werkloze, bedoeld in artikel 71, vierde lid, die nog niet in het bezit is van een vervangende controlekaart aangezien de aangifte niet gepaard ging met een persoonlijke aanmelding en op" geschrapt.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-4e098df50599688f92a6bead (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Tekst
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-812fe9f7a409deebd81e398c (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Artikel 1. In het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering worden de volgende artikelen opgeheven:
1° artikel 83, gewijzigd bij het ministerieel besluit van 4 januari 2005;
2° artikel 84, gewijzigd bij de ministeriële besluiten van 6 februari 2003 en van 4 januari 2005;
3° artikel 85, gewijzigd bij het ministerieel besluit van 4 januari 2005;
4° artikel 86;
5° artikel 86bis, ingevoegd bij het ministerieel besluit van 3 mei 1999 en gewijzigd bij het ministerieel besluit van 12 juli 2016.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0e36fd19f5dd32cc86834555 (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2025.
In afwijking van het eerste lid, blijven de artikelen 83 tot 86bis van voormeld ministerieel besluit van 26 november 1991, zoals van toepassing voor de inwerkingtreding van onderhavig besluit, van toepassing indien, in toepassing van de artikelen 6 of 7, § § 2 of 3, van het koninklijk besluit van 9 juli 2024 tot wijziging van de artikelen 71, 71ter, 137, 138bis en 154 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering betreffende de verplichting van het gebruik van een elektronische controlekaart door de tijdelijk werklozen, artikel 137 van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, zoals van toepassing voor de inwerkingtreding van voormeld koninklijk besluit 9 juli 2024, van toepassing blijft.
```

### temporary-unemployment-control-card-ministerial-decree-2024-07-09 p-0d48b25fa138422896be386c (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Handtekening
Brussel, 9 juli 2024.
De Minister van Werk,
P-Y. DERMAGNE
```

### unemployment-royal-decree-1991 p-d2f1e064e42830a43ce243e0 (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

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

### unemployment-royal-decree-1991 p-87c7db0c17cf41ba5492a5b3 (cited by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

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

### unemployment-royal-decree-1991 p-f661ed3f874831db8177a53d (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Art. 71bis.<Ingevoegd bij KB 2007-07-13/40, art. 1; Inwerkingtreding : 01-10-2007> § 1. [1 [2 Artikel 71 is niet van toepassing op de volledig werkloze die de leeftijd van 60 jaar heeft bereikt in de beschouwde maand.]2
In afwijking van het eerste lid, blijft evenwel onderworpen aan artikel 71, eerste lid, 1° en 3° tot 6°, de werkloze die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, voor zover hij deze procedure verkiest in plaats van de procedure vermeld in het eerste lid.
[5 ...]5]1
§ 2. De werkloze, die in toepassing van § 1, eerste lid, niet in het bezit is van een controlekaart, moet aan zijn uitbetalingsinstelling de uitoefening meedelen van elke activiteit bedoeld in artikel 45 [1 ...]1 . Deze mededeling moet schriftelijk gebeuren vóór de aanvang van deze activiteit. De werkloze moet een bewijs van deze aangifte bij zich houden tot op de laatste dag van de maand die volgt op de maand tijdens dewelke de activiteit is begonnen en dit bewijs onmiddellijk voorleggen bij iedere vordering door een hiertoe gemachtigd persoon, bedoeld in artikel 139, vierde lid.
De werkloze die in toepassing van § 1, eerste lid, niet in het bezit is van een controlekaart, moet zijn uitbetalingsinstelling eveneens, vóór de laatste werkdag van elke maand tijdens dewelke de gebeurtenis zich voordoet, meedelen, dat hij dagen gedekt door vakantiegeld uitput, elke periode van verblijf in het buitenland die niet is gedekt door een vrijstelling van de toepassing van artikel 66, alsook elk ander beletsel voor de vergoedbaarheid.
De aangifte voorzien in het eerste en tweede lid wordt, voor de toepassing van artikel 153, beschouwd als een verplichte aangifte in de zin van dit artikel.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-5b101acbb74670513a040b8d (context by lk-3691f42e-f556-40b2-a0a9-1c94070b1e29)

```text
Tekst
```

### rva-infoblad-e21-construction-economic p-ac6a5c83c6e711fb917beb0c (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Nominatieve Controlekaart C3.2A-BOUW / Constructiv
Vóór de aanvang van de maand geeft u aan de arbeider een controlekaart die u maandelijks van Constructiv ontvangt (nieuwe benaming vanaf 01.10.2016 voor FBZ-bouw). Het gaat om een nominatieve controlekaart C3.2A-bouw waarop uw identiteit en die van de arbeider en de betrokken maand vooraf zijn gedrukt.
Indien u de kaarten niet ontvangt (staking bij de post, verlies bij de post, verkeerd adres ...) of de zending onvolledig ontvangt, neem dan contact op met Constructiv zodat Constructiv u een nieuwe uitgifte van kaarten (duplicaat of heruitgifte) met dezelfde nummer kan toesturen.
Indien Constructiv u informeert dat een nieuwe kaart zal worden uitgegeven en toegestuurd, moet u zelf de kaart niet afleveren.
Constructiv levert ook genummerde controlekaarten C 3.2A af voor leerlingen die een opleiding in de bouw volgen, behalve voor IBO-contracten. Voor de maand van indiensttreding en de volgende maand levert de werkgever een niet-nominatieve kaart af (zie volgend punt), vanaf de derde maand ontvangt de werkgever nominatieve kaarten van Constructiv.
```

### rva-infoblad-e21-construction-economic p-dbe8f50729c751c6e899bbb3 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Niet-nominatieve Controlekaart C3.2A-BOUW / RVA
U ontvangt van Constructiv een beperkt aantal niet-nominatieve genummerde controlekaarten waarop uw identiteit is voorgedrukt.
Indien Constructiv u meedeelt dat ze geen nominatieve kaarten kan toesturen, levert u zelf een niet-nominatieve kaart af aan de arbeider, na de RVA hierover te hebben geïnformeerd.
U duidt vakje C aan, vermeldt de datum van afgifte van de kaart, identiteit van de werknemer en de maand en faxt of verstuurt per e-mail een fotokopie van de ingevulde kaart naar het werkloosheidsbureau van de RVA bevoegd voor de exploitatiezetel (of u deelt deze gegevens mee per fax, e-mail of aangetekende brief).
Indien u een nieuwe arbeider in dienst neemt, dan levert u een niet-nominatieve kaart af voor de maand van indiensttreding en de volgende maand. U duidt het vakje A aan, vermeldt de identiteit van de werknemer en de maand en u vermeldt de nummer van deze kaarten in de DIMONA-aangifte.
Indien de nieuwe arbeider reeds, via een vorige werkgever, in het bezit is van een kaart, dan levert u voor deze maand geen nieuwe kaart af maar dan vult u op deze kaart het vakje 'nieuwe werkgever' in en vermeldt u de nummer van deze kaart in de DIMONA-aangifte.
Opmerking: indien de werknemer gebruik maakt van een elektronische controlekaart eC3.2, dan vermeldt u in de DIMONA-aangifte voor de maand van indiensttreding en de volgende maand de volgende dummy nummers: nummer 1212 (voor de maand van indiensttreding) en nummer 1313 (voor de daaropvolgende maand).
Ingeval van verlies van de kaart door de werknemer of diefstal van de kaart, levert u eveneens aan de arbeider een niet-nominatieve kaart af, geldend als duplicaat, na de RVA hierover te hebben geïnformeerd (zie verder).
U kunt eveneens blanco controlekaarten C3.2A-BOUW / RVA bekomen bij het werkloosheidsbureau indien u (nog) niet in het bezit bent van niet-nominatieve kaarten afgeleverd door Constructiv (bijv. indien u pas gestart bent als werkgever of indien Constructiv u niet tijdig niet-nominatieve kaarten heeft kunnen bezorgen. U moet dan contact opnemem met Constructiv zodat zij u de kaarten zo snel mogelijk kunnen bezorgen.
```

### rva-infoblad-e21-construction-economic p-87ed820d177a7af60da274bc (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Wie levert de controlekaart C 3.2A-bouw af voor arbeiders uitzendkrachten?
Het uitzendkantoor erkend om activiteiten uit te voeren in de bouwsector, levert de controlekaart C3.2A-bouw af aan de arbeider uitzendkracht. Het uitzendkantoor ontvangt semi-nominatieve kaarten van het Constructiv. Deze kaarten zijn voorgedrukt, met de naam van het uitzendkantoor, maar zonder de naam van de arbeider of de maand. Het uitzendkantoor overhandigt een kaart aan de arbeider uitzendkracht die nog niet in het bezit is van een kaart, na de identiteit van de arbeider uitzendkracht en de betrokken maand te hebben ingevuld. Rekening houdend met de tewerkstellingsperspectieven, overhandigt het uitzenkantoor een kaart voor de lopende maand, of voor de lopende maand en de volgende maand.
```

### temporary-unemployment-control-card-royal-decree-2024-07-09 p-88dc21c9f1afd68c8a069119 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 4. In artikel 138bis, § 1, van het hetzelfde besluit, vervangen bij het besluit van 20 januari 2017 en gewijzigd bij de koninklijke besluiten van 22 oktober 2017 en 2 mei 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "artikel 137, § § 1, 2 en 4" vervangen door de woorden "artikel 137, § § 1 en 2";
2° in het tweede lid wordt de bepaling onder 1° opgeheven.
```

### rva-infoblad-e21-construction-economic p-49882846ac00eaedca2f03d0 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Uitzondering
In de volgende twee situaties kunt u nog verder papieren controlekaarten C3.2A afleveren aan de werknemers:
Indien u gebruik maakt van de overgangsregeling, zoals uitgelegd in het infoblad E2/T2 - Overgangsregeling, kunt u uiterlijk tot 30.06.2025 verder papieren controlekaarten C3.2A afleveren.
Indien u ressorteert onder het Paritair Comité voor de maatwerkbedrijven (PC 327) kunt u voor onbepaalde duur verder papieren controlekaarten C3.2A overhandigen aan de werknemers. Indien u een maatwerkbedrijf bent en verder gebruik maakt van de papieren controlekaart C3.2A, kunt u voor uw doelgroepwerknemers aan de RVA een afwijking vragen op de reglementaire procedure voor het bijhouden van de papieren controlekaart C3.2A-tijdelijke werkloosheid. U kunt deze afwijking aanvragen door gebruik te maken van het formulier Aanvraag-Afwijking-C3.2A-Maatwerkbedrijf.
```

### rva-infoblad-e21-construction-economic p-3019e6e016934a4af25ffb6e (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Maandelijks afleveren van een controlekaart C3.2A-bouw aan de arbeiders (alleen onder de twee bovengenoemde uitzonderingen)
```

### rva-infoblad-e21-construction-economic p-2f273a14f3dcaf03d81b62f5 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Wanneer en hoe levert u de controlekaart C3.2A-BOUW af?
```

### rva-infoblad-e21-construction-economic p-69425b5636551174b110db5d (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Principe
Vanaf 01.01.2025 moet de werknemer de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch invullen.
Hieruit volgt dat de werknemer geen gebruik meer kan maken van de papieren controlekaarten C3.2A en u geen papieren controlekaarten meer mag overhandigen.
Vanaf de eerste werkloosheidsdag moet de werknemer de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende. Zo moet de arbeider o.a. (vóór de aanvang van de arbeid) alle arbeidsprestaties vermelden die hij verricht voor zichzelf of voor een derde, alsook de ziektedagen, de vakantiedagen en de niet-gepresteerde dagen gedekt door loon.
Op het einde van de maand moet de arbeider de elektronische controlekaart eC3.2 versturen naar zijn uitbetalingsinstelling (HVW,SYNOVA, ACV, ABVV) en de verzending bevestigen.
Voor meer uitleg over de elektronische controlekaart, zie het infoblad E74 (“De elektronische controlekaart eC3.2”).
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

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

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### rva-infoblad-e74-control-card-employer p-bc0ab1a17e0a83c65aa94582 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Inhoud van deze pagina
```

### rva-infoblad-e74-control-card-employer p-f237b016298533304eb7da0e (cited by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Online diensten
eC3.2 Werkgever
E74
Laatste update : 1.07.2026
Snelle toegang
Voortaan moet de controlekaart tijdelijke werkloosheid elektronisch worden ingevuld.
Uitzondering:
Als uw onderneming onder het paritair comité voor maatwerkbedrijven en sociale werkplaatsen (PC 327) valt, mag u voor onbepaalde duur de papieren controlekaarten C3.2A blijven afleveren aan werknemers (lees het infoblad E20 (Validatieboek - Maatwerkbedrijven (PC 327)).
```

### rva-infoblad-e74-control-card-employer p-4bbc12c9ece54411245580b3 (context by lk-93840ebb-18f3-471a-9239-648fb316e55e)

```text
Procedure voor het gebruik van de elektronische controlekaart eC3.2
De elektronische toepassing van de controlekaart eC3.2 bestaat in een pc-versie (Controlekaart tijdelijke werkloosheid - sociale zekerheid (socialsecurity.be) of via de app eC3.2 voor smartphones.
Werknemers kunnen zich inloggen via itsme of via eID.
Vooraleer werknemers de toepassing kunnen gebruiken, moeten ze een verklaring op eer afleggen waarin ze zich akkoord verklaren om vanaf de lopende of vanaf de volgende maand (en verder in de toekomst) enkel nog de elektronische kaart te gebruiken. Dat akkoord wordt doorgestuurd naar de uitbetalingsinstelling en de RVA, zodat de RVA op de hoogte is dat een werknemer vanaf de aangegeven maand enkel de elektronische toepassing gebruikt.
Werknemers die tijdelijk werkloos worden gesteld, moeten vanaf de eerste effectieve werkloosheidsdag van elke maand de controlekaart activeren.
Werknemers in de bouwsector moeten hun controlekaart vanaf de eerste dag van de maand activeren, ongeacht of ze al dan niet tijdelijk werkloos zijn.
Werknemers die in dienst treden bij een nieuwe werkgever kunnen de elektronische controlekaart eC3.2 blijven gebruiken.
Opmerking:
het gebruik van de elektronische controlekaart volledige werkloosheid staat los van het gebruik van de elektronische controlekaart tijdelijke werkloosheid.
Als een werknemer de elektronische controlekaart volledige werkloosheid al heeft gebruikt en ook de elektronische controlekaart eC3.2 wil gebruiken, moet die daarvoor een nieuwe verklaring op eer afleggen.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-77a5d4c15cc277916d26ea88 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
A combien s’élève votre allocation ?
A partir du 01.01.2024, vous percevez :
pour toutes les formes de chômage temporaire (excepté le chômage temporaire pour force majeure), 60 % de votre rémunération (éventuellement plafonnée);
en cas de chômage temporaire pour force majeure, 65 % de votre rémunération (éventuellement plafonnée).
Ces montants sont octroyés quelle que soit votre situation familiale.
Contrairement aux allocations qui sont payées en cas de chômage complet, les allocations en cas de chômage temporaire ne diminuent pas.
Si vous êtes travailleur à temps partiel avec maintien des droits et avec allocation de garantie de revenus, il est tenu compte de l’allocation de référence sur base de laquelle l’allocation de garantie de revenus est calculée.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-0a11205bdfa64dbc42859f72 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Avez-vous droit à un supplément en plus de vos allocations ?
La loi prévoit deux types de suppléments :
Un supplément prévu par l’article 51, §8 de la loi du 3 juillet 1978 relative aux contrats de travail pour les ouvriers;
Un supplément prévu par l’article 77/4, §7 de la loi du 3 juillet 1978 relative aux contrats de travail pour les employés.
Si vous êtes un ouvrier et vous êtes mis en chômage temporaire pour accident technique, intempéries ou manque de travail pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire.
​Le montant minimal du supplément s'élève à 2 € par jour de chômage.
Si vous êtes un employé et vous êtes mis en chômage temporaire pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire.
Le montant du supplément est fixé dans la CCT ou dans le plan d’entreprise qui prévoit l’introduction d’un régime de chômage temporaire pour cause de manque de travail pour raisons économiques pour les employés.
Le montant minimal du supplément s'élève à 5 € par jour de chômage.
La Commission des plans d’entreprise peut autoriser une dérogation au montant minimum de 5 €, mais celui-ci ne peut pas être inférieur à 2 € par jour.
Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge d’un fonds de sécurité d’existence.
En outre, l’article 29 de la loi du 3 juillet 1978 relative aux contrats de travail prévoit que vous avez (*)droit à une indemnité supplémentaire de 5 € (montant de base non indexé) pour chaque jour couvert par une allocation de chômage temporaire (en plus du supplément légal prévu à l’article 51, §8 et à l’article 77/4, §4 de la loi relative aux contrats de travail).
Ce supplément compense le fait que le montant de vos allocations de chômage temporaire (à l’exception du chômage temporaire pour force majeure) s’élève à 60 % de la rémunération journalière moyenne à partir du 1er janvier 2024.
Le montant de base de 5 € est lié à l'indice-pivot en vigueur au 1er janvier 2024.
Vous avez droit à ce supplément pour tous les types de chômage temporaire, à l’exception du chômage temporaire pour force majeure.
Si votre salaire mensuel brut n’est pas supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du premier jour de chômage pour chaque jour couvert par une allocation de chômage temporaire ;
Si votre salaire mensuel brut est supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du 27e jour de chômage temporaire dans la même année calendrier et auprès du même employeur.
​Pour le comptage des jours de chômage temporaire, l’on ne tient pas compte des jours de chômage temporaire pour force majeure.
Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge du Fonds de sécurité d’existence.
(*) Exception : Votre employeur ne doit pas payer ce supplément si une CCT garantit un pourcentage du salaire en cas de chômage temporaire qui vous permet de recevoir un supplément au moins égal à l’indemnité supplémentaire.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-21128e7e785526e33b96000b (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Pour plus d’informations concernant les montants indexés, consultez le site web du SPF ETCs.
```

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (context by lk-82b067c1-a315-410e-8251-29fd9f09288d; excerpt; retrieve the complete passage with source.passages)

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
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aange
[... 1343 more characters]
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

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

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-bcad87965378cd70d1d1d41e (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 3. Wanneer vergoedingen-bouw werden toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek), vordert Constructiv van de werkgever de terugbetaling van de vergoedingen-bouw voor de dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen boven de vermelde drempel van 24 dagen (tot en met de 60ste dag). In dat geval wordt het bedrag dat de werkgever moet terugbetalen verhoogd met :
- 15 EUR/dag vanaf de 36ste tot en met de 44ste dag;
- 30 EUR/dag vanaf de 45ste tot en met de 60ste dag.
HOOFDSTUK VII. - Betalingsmodaliteiten van de wettelijke vergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-ab474cfd3cc8fbfc187a0722 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 13. De vergoeding bedoeld in artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten (hierna "wettelijke vergoeding" genoemd) wordt uitbetaald door de bij artikel 8 van de statuten van Constructiv beoogde uitbetalingsinstellingen, mits naleving van de procedures die ter zake in gemeen overleg worden vastgesteld met de raad van bestuur van Constructiv.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-2278a1d7feb7f14b6f3e023d (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 14. De betaling van de wettelijke vergoeding is als volgt geregeld :
a) Voor de arbeiders die houder zijn van een legitimatiekaart "rechthebbende" geldig voor het lopende dienstjaar is de wettelijke vergoeding begrepen in de vorstvergoedingen en vergoedingen-bouw die in toepassing van deze collectieve arbeidsovereenkomst worden toegekend.
b) Aan de arbeiders die niet bedoeld zijn onder a) en die de hoofdwerkloosheidsuitkering genieten, betalen de uitbetalingsinstellingen de wettelijke vergoeding :
- Voor de dagen tijdelijke werkloosheid waarvoor zij de vorstvergoeding in toepassing van hoofdstuk II van deze overeenkomst hadden kunnen genieten, mochten zij recht hebben gehad op deze vergoeding;
- Voor de andere dagen tijdelijke werkloosheid ten gevolge van gebrek aan werk om economische redenen, weerverlet of technische stoornis, ten belope van 60 dagen per dienstjaar (uitgedrukt in een regeling van 6 vergoedbare dagen per week).
De vergoeding bedraagt 2 EUR per dag tijdelijke werkloosheid uitgedrukt in een regeling van 5 vergoedbare dagen per week (het aantal vergoede dagen dat uitgedrukt is in een regeling van 6 vergoedbare dagen per week wordt omgezet naar het overeenstemmend aantal dagen in een regeling van 5 vergoedbare dagen per week).
c) Voor de dagen tijdelijke werkloosheid wegens schorsing van de arbeidsovereenkomst bedoeld in de artikelen 49, 50 en 51 van de voormelde wet van 3 juli 1978 waarvoor Constructiv noch een vorstvergoeding of vergoeding-bouw, noch de wettelijke vergoeding toekent, betaalt de werkgever de wettelijke vergoeding aan de arbeider.
Als bewijs van uitputting van zijn rechten bij Constructiv, ontvangt de arbeider van zijn uitbetalingsinstelling een attest dat hij aan zijn werkgever moet overhandigen om de betaling te bekomen. Het attest vermeldt de datum vanaf wanneer de werkgever moet tussenkomen tot op het einde van het dienstjaar. De door de werkgever te betalen vergoeding bedraagt minimum 2 EUR per dag tijdelijke werkloosheid.
HOOFDSTUK VIII. - Terugvorderingsmodaliteiten van de wettelijke vergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-5d3e6c0d481ab798eb129a96 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 15. § 1. Onverminderd de bepalingen van hoofdstuk VI van deze collectieve arbeidsovereenkomst, vordert Constructiv van de werkgever, binnen de perken zoals hierna bepaald, de terugbetaling van de bij artikel 13 bedoelde wettelijke vergoedingen (of het gedeelte van de vergoedingen-bouw dat daarmee overeenstemt), die de instellingen bedoeld in artikel 8 uitbetaald hebben aan de arbeiders die tijdelijk werkloos werden gesteld door die werkgever tijdens het lopende dienstjaar, wanneer het aantal wettelijke vergoedingen (hetzij alleen toegekend, hetzij als gedeelte van de vergoedingen-bouw) één of beide van de volgende twee drempels overschrijdt :
a) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);
b) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek).
Bij de berekening van deze drempels wordt geen rekening gehouden met de wettelijke vergoedingen betaald (hetzij alleen, hetzij als gedeelte van de vergoedingen-vorst) voor de vorstperiodes of periodes van blijvende sneeuw bedoeld in artikel 2. De wettelijke vergoedingen betaald voor deze vorstperiodes of periodes van blijvende sneeuw worden niet teruggevorderd.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-14ee0df5c90e16f0410052f6 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 2. Voor de arbeiders die houder zijn van een legitimatiekaart "rechthebbende" geldig voor het lopende dienstjaar, vordert Constructiv van de werkgever de terugbetaling van de wettelijke vergoedingen (als gedeelte van de vergoeding-bouw) :
a) Voor de eerste 24 dagen tijdelijke werkloosheid ingevolge weerverlet wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);
b) Voor de eerste 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek).
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-8fafc9570489895d4a059535 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 3. Voor de arbeiders die niet bedoeld zijn onder § 2 vordert Constructiv van de werkgever de terugbetaling van de wettelijke vergoedingen voor alle dagen tijdelijke werkloosheid ingevolge weerverlet en wegens gebrek aan werk om economische redenen (tot en met de 60ste dag), ook al werd slechts één van de twee voormelde drempels overschreden.
Indien de wettelijke vergoeding werd uitbetaald voor tijdelijke werkloosheid wegens gebrek aan werk om economische redenen, wordt het bedrag dat de werkgever moet terugbetalen verhoogd met :
- 15 EUR/dag vanaf de 36ste tot en met de 44ste dag:
- 30 EUR/dag vanaf de 45ste tot en met de 60ste dag.
HOOFDSTUK IX. - Algemene bepalingen
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-66ddfb44c7d0cad29350e9a2 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 16. De bij artikel 12 van de statuten van Constructiv voorziene patronale instelling is belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortspruiten uit de toepassing van deze collectieve arbeidsovereenkomst.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-22fe59e43e635d93bfd91e50 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 17. De bijzondere gevallen die niet op grond van de bepalingen van deze collectieve arbeidsovereenkomst kunnen worden opgelost worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK X. - Geldigheidsduur
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-e63ae39aa7295325930e6aa1 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 18. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (registratienummer 181715/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-a3ca05d5aa8a8962789d71f2 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-11-12&lg_txt=n&numac_search=2026202557 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 12 november 2026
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

