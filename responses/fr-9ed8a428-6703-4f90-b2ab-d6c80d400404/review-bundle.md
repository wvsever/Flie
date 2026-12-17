# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 14.8,
  "detail": "run by the remote factory executor at 34a21bacebcc1fdc10f8ffd664a5b0d94dcbbdb8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 34a21bacebcc1fdc10f8ffd664a5b0d94dcbbdb8"
 }
]
```

## lk-0239c51a-606f-4630-9c76-83a564289c92

- inputSha256: `61d674e70b9902389e13749bb3816e7fc87e7e599b99dbd499760106d15e5c8b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0239c51a-606f-4630-9c76-83a564289c92","kind":"obligation","title":"CLP Annex VIII A 3.2: supplementary information requests","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"3.2. Indien een aangewezen orgaan na ontvangst van een indiening uit hoofde van punt 3.1 een met redenen omkleed verzoek aan de indiener richt waarin dat orgaan verzoekt om aanvullende informatie of verduidelijking die het nodig heeft voor het vervullen van de taken waarvoor het op grond van artikel 45 verantwoordelijk is, moet de indiener zonder onnodige vertraging de nodige informatie of verduidelijking verstrekken."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"Supply required additional information or clarification following a reasoned request from a designated body for its Article 45 tasks.","evidenceIds":["e1"]},"timing":[{"text":"Without undue delay.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-07e935be-1f91-45f1-8d58-a8d2ba3706f0

- inputSha256: `17b52cb2b1b190b5154ff0347dabd4f4806cf257796077958479b29111845a84`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context), eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (cited), eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (cited), eu-clp-regulation-1272-2008/p-c68f64c35e52606cc7ef3cf5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07e935be-1f91-45f1-8d58-a8d2ba3706f0","kind":"exception","title":"CLP Annex VIII B 3.2.3: generic fragrance and colourant identifiers","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"In afwijking van de punten 3.2.1 en 3.2.2 kunnen de algemene bestanddeelidentificaties “geurstoffen” of “kleurstoffen” worden gebruikt voor mengselbestanddelen die uitsluitend worden gebruikt om geur of kleur toe te voegen, indien aan de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"— de mengselbestanddelen zijn niet voor enig gezondheidsgevaar ingedeeld;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"a) 5 % voor de som van de geurstoffen, en"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"b) 25 % voor de som van de kleurstoffen."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Generic fragrance or colourant identifiers may be used instead of the usual component identification only under all specified conditions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Components used exclusively to add scent or colour and not classified for any health hazard.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Total concentration no more than 5% for fragrances and 25% for colourants.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-09c30923-430b-48fc-80c2-9a7ce8c98f79

- inputSha256: `e34871e3e0718d6c715915593ec285f1de0df09c1bddbee5ba544bf3a5db7f78`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9293e0dff69ca68bbf12b1a6 (context), eu-clp-regulation-1272-2008/p-f7cb615b726d8647631b3f87 (cited), eu-clp-regulation-1272-2008/p-11b9f418bcb893a143755623 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-09c30923-430b-48fc-80c2-9a7ce8c98f79","kind":"definition","title":"CLP Annex VI: salts and hydrated forms","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f7cb615b726d8647631b3f87","quote":"Wanneer in deel 3 zouten zijn opgenomen (onder welke benaming dan ook), vallen zowel de watervrije als de gehydrateerde vormen hieronder, tenzij anders is vermeld."}],"actor":{"text":"Substance identity assessor","evidenceIds":["e1"]},"action":{"text":"Treat listed salts as covering both anhydrous and hydrated forms unless otherwise stated.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-c5a7249c2798dea292e377bc81780f5d. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex IV and VI wording is not Article 62 despite inherited index labels. Label selection is not a standalone workplace instruction, site-specific risk assessment or automatic chemical classification. Check product-specific safety data sheets, Belgian requirements and supplier role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-12ddbbbc-e58f-4f0e-af7d-a59517ca185f

- inputSha256: `b8c7c969149968dba3126cc3f93405c5a423f1a9782afedc3180137beeac8909`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c68f64c35e52606cc7ef3cf5 (context), eu-clp-regulation-1272-2008/p-f9252e1618283756e02b3c0a (cited), eu-clp-regulation-1272-2008/p-8c3060d60e34dc17dfd0e9fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-12ddbbbc-e58f-4f0e-af7d-a59517ca185f","kind":"exception","title":"CLP Annex VIII B 3.6: standard formula composition reporting","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f9252e1618283756e02b3c0a","quote":"In afwijking van de punten 3.2, 3.3 en 3.4 geldt, voor een mengsel waarvan de samenstelling overeenstemt met een in deel D gespecificeerde standaardformule, waarbij de indeling van het mengsel niet verandert naargelang de concentraties van de bestanddelen variëren binnen de in de standaardformule gespecificeerde percentagebereiken, dat:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f9252e1618283756e02b3c0a","quote":"— indien de informatie over de samenstelling in de standaardformule, samen met de in de punten 3.2 tot en met 3.4 gespecificeerde informatie over de identiteit en de concentratie van de niet in de standaardformule aangegeven bestanddelen, niet minder gedetailleerd is dan die welke is vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006, de identiteit en de concentratie van een of meer van de bestanddelen van het mengsel mogen worden ingediend zoals gespecificeerd in de standaardformule voor de in die formule genoemde bestanddelen en zoals gespecificeerd in de punten 3.2 tot en met 3.4 voor de overige bestanddelen;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f9252e1618283756e02b3c0a","quote":"— indien de onder het vorige streepje bedoelde informatie minder gedetailleerd is dan die welke is vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006, de informatie over de identiteit en de concentratie van alle bestanddelen van het mengsel zoals vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 moet worden verstrekt."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply the standard-formula reporting alternative only where the mixture matches a Part D formula and its classification does not change across permitted composition ranges.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Compare the detail of standard-formula plus other-component information with SDS information; when less detailed, provide all SDS-listed composition information.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-167b7f62-2d48-4e31-b527-6996b46e7c9e

- inputSha256: `4d57f0027f387e5f82d066fcb71455d700a5cf2e31874f91117622726d7a99f6`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1e3c33b0d9b429167a74978f (context), eu-clp-regulation-1272-2008/p-eda422f2117a34b7debd7e73 (cited), eu-clp-regulation-1272-2008/p-ac7bd539af361c648636e0a7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-167b7f62-2d48-4e31-b527-6996b46e7c9e","kind":"definition","title":"CLP Annex VI: sodium hydroxide entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-eda422f2117a34b7debd7e73","quote":"011-002-00-6 | natriumhydroxide; bijtende soda | 215-185-5 | 1310-73-2 | Skin Corr. 1A | H314 | GHS05 Dgr | H314 | | Skin Corr. 1A; H314: C ≥ 5 % Skin Corr. 1B; H314 2 % ≤ C < 5 % Skin Irrit. 2; H315: 0,5 % ≤ C < 2 % Eye Irrit.2; H319: 0,5 % ≤ C < 2 %"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify sodium hydroxide entry 011-002-00-6 (CAS 1310-73-2), including its Skin Corr. 1A classification and entry-specific concentration limits; do not infer mixture classification from the pure-substance category.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-1bba6d84-4b10-4a05-aa46-20aecb927f69

- inputSha256: `1e656e7ada5311dc8b6befe7df0afc2abaf8e655c045552c6eadfa50195a9c18`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1bba6d84-4b10-4a05-aa46-20aecb927f69","kind":"obligation","title":"CLP Annex VIII A 3.4: intended use classification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"3.4. Het beoogde gebruik van het mengsel wordt omschreven in overeenstemming met een door het Agentschap verstrekt geharmoniseerd productindelingssysteem."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"Describe intended use using the Agency harmonised product categorisation system.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-2d01b8de-c049-4e4b-9c61-7ff960f63207

- inputSha256: `133f368c405bbac99db4ea68f2b536b0a531019d7081239774cbf396fefb0422`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d01b8de-c049-4e4b-9c61-7ff960f63207","kind":"obligation","title":"CLP Annex VIII A 3.3: submission language","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"3.3. De indiening wordt opgesteld in de officiële taal of talen van de lidstaat (lidstaten) waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders is bepaald."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"Use the official language or languages of the Member State where the mixture is placed on the market.","evidenceIds":["e1"]},"conditions":[{"text":"Unless the relevant Member State provides otherwise; verify Belgian language requirements separately.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-4db6c30e-8e98-4a2d-bdd4-120aa87702bd

- inputSha256: `a148ef503e7d699a5fcdabe2462765810a6d943d90fa631cc33009f4c01d6194`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context), eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (cited), eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4db6c30e-8e98-4a2d-bdd4-120aa87702bd","kind":"exception","title":"CLP Annex VIII B 3.1: limited industrial composition submission","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"In afwijking van de eerste alinea kan, in het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, de te verstrekken informatie over de samenstelling van een mengsel voor industrieel gebruik of een mengsel met een eindgebruik waarvoor geen meldingsplicht geldt, worden beperkt tot de informatie op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006, op voorwaarde dat aanvullende informatie over de bestanddelen overeenkomstig punt 1.3 in noodgevallen op verzoek snel beschikbaar is."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"A limited submission may restrict composition information to the safety data sheet only under the specified conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Industrial-use mixture or mixture with an end use not subject to notification; supplementary component information must be rapidly available on request in emergencies under point 1.3.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-63ea2d02-7d5c-4c0e-b68a-a24b2b9ee3d6

- inputSha256: `891f905c44bcb9e7022cb311300680d3d5d43490a6de0f4e81c9179cf2bbb1c5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (context), eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (cited), eu-clp-regulation-1272-2008/p-c68f64c35e52606cc7ef3cf5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-63ea2d02-7d5c-4c0e-b68a-a24b2b9ee3d6","kind":"threshold","title":"CLP Annex VIII B 3.3: reportable ingredient thresholds","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"De volgende mengselbestanddelen moeten worden vermeld:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"1) op basis van hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk ingedeelde mengselbestanddelen die:"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"— aanwezig zijn in concentraties gelijk aan of hoger dan 0,1 %;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"— zijn geïdentificeerd, zelfs in concentraties lager dan 0,1 %, tenzij de indiener aantoont dat deze bestanddelen irrelevant zijn in verband met de respons in noodgevallen met betrekking tot de gezondheid en preventieve maatregelen;"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"2) op basis van hun gevolgen voor de gezondheid of hun fysische effecten niet als gevaarlijk ingedeelde mengselbestanddelen die zijn geïdentificeerd en aanwezig zijn in concentraties gelijk aan of hoger dan 1 %."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Report identified mixture components meeting the specified hazard and concentration criteria.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Identified health/physical hazardous ingredients below 0.1% must also be reported unless the submitter demonstrates irrelevance to emergency health response and preventive measures.","evidenceIds":["e1","e2","e3","e4","e5"]}],"quantities":[{"text":"Health/physical hazardous ingredients: at least 0.1%; identified ingredients not classified for those hazards: at least 1%.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-8f8c31b0-5ef5-45eb-8e22-2eeb6f42b17b

- inputSha256: `63f920ed61cd6978a6ec989308b2f734d28a556e1dbda63ad3500a71ddbbf945`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f9252e1618283756e02b3c0a (context), eu-clp-regulation-1272-2008/p-8c3060d60e34dc17dfd0e9fa (cited), eu-clp-regulation-1272-2008/p-f62411c3a343332d03ac7104 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f8c31b0-5ef5-45eb-8e22-2eeb6f42b17b","kind":"exception","title":"CLP Annex VIII B 3.7: listed fuel composition reporting","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8c3060d60e34dc17dfd0e9fa","quote":"In afwijking van de punten 3.2, 3.3 en 3.4 mogen voor de in tabel 3 opgesomde brandstoffen de identiteit en de concentratie van de bestanddelen van het mengsel zoals vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 worden ingediend. De identiteit en de concentratie van elk ander bekend bestanddeel moeten eveneens worden ingediend."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"For fuels listed in Table 3, the SDS composition may be submitted, supplemented with the identity and concentration of every other known component.","evidenceIds":["e1"]},"conditions":[{"text":"Only Table 3 fuels; not a general exemption from notification.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-92c318f5-00e7-4b79-9af7-e6821ea95a22

- inputSha256: `9ea40f3eb3bd2d7c47ac51106b0223c24bdb74845f321cf138715723c0dfc93b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context), eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (cited), eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92c318f5-00e7-4b79-9af7-e6821ea95a22","kind":"obligation","title":"CLP Annex VIII B 3.2.2: mixture-in-mixture identification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"Informatie over de stoffen in een MIM wordt verstrekt overeenkomstig het bepaalde in punt 3.2.1, tenzij de indiener geen toegang heeft tot informatie over de volledige samenstelling van het MIM. In het laatste geval:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"a) moet, indien een UFI voor het MIM is gecreëerd en het aangewezen orgaan de informatie over het MIM in een eerdere indiening heeft ontvangen, het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de UFI;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"b) moet, indien een UFI voor het MIM is gecreëerd, maar het aangewezen orgaan de informatie over het MIM niet in een eerdere indiening heeft ontvangen, het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de UFI en de informatie over de samenstelling op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 van het MIM en alle andere bekende bestanddelen, alsmede de naam, het e‐mailadres en het telefoonnummer van de leverancier van het MIM;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"c) bij gebrek aan een UFI moet het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de informatie over de samenstelling op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 van het MIM en alle andere bekende bestanddelen, alsmede de naam, het e‐mailadres en het telefoonnummer van de leverancier van het MIM."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Supply substance-level data for a mixture in mixture unless the submitter lacks access to its full composition; in that case use the applicable identification route.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Distinguish UFI with previous submission, UFI without previous submission, and absence of UFI; latter two routes require SDS composition, other known constituents and supplier contact details.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-962d7429-cdf9-4c38-9eea-b4f3cd95fd35

- inputSha256: `ef6e853519f5d51f0e0b5372ce4e4e807a10913998df54276e6d0600aebcbebf`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f62411c3a343332d03ac7104 (context), eu-clp-regulation-1272-2008/p-2fc3ca0934eb7c25472d74b9 (cited), eu-clp-regulation-1272-2008/p-5f625a02e8f7e4a39e95ab47 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-962d7429-cdf9-4c38-9eea-b4f3cd95fd35","kind":"obligation","title":"CLP Annex VIII B 4.2: revised submission content","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-2fc3ca0934eb7c25472d74b9","quote":"De geactualiseerde indiening moet een herziene versie van de vorige indiening bevatten met daarin de nieuwe beschikbare informatie zoals beschreven in punt 4.1."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"An updated submission must contain a revised previous submission incorporating newly available information specified in point 4.1.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a23684f1-b723-4bdb-b7a1-2db884f2e721

- inputSha256: `b6389f6f7654b3ac6497b050cce83e7b92797024d2f46005161a76d8dab70bef`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (cited), eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a23684f1-b723-4bdb-b7a1-2db884f2e721","kind":"obligation","title":"CLP Annex VIII B 2.3: toxicological information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-67cc19028c4b748098ba99da","quote":"De indiening moet de informatie over de toxicologische effecten van het mengsel of de bestanddelen daarvan bevatten die overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist is in rubriek 11 van het veiligheidsinformatieblad van het mengsel."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"Include mixture or constituent toxicological-effect information required in SDS section 11.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b1c6e8f4-93d6-4ea7-8fb4-f0c3f72c6e0d

- inputSha256: `335f56ead3f13e874e2f8044111f8709d925d001d364a009573d62b602ebf451`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-38e1c176aa5503e054ec88d5 (context), eu-clp-regulation-1272-2008/p-d0494d9ac4fd4a532938c27c (cited), eu-clp-regulation-1272-2008/p-4600ade59813e454d9e494d6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1c6e8f4-93d6-4ea7-8fb4-f0c3f72c6e0d","kind":"definition","title":"CLP Annex VI: zinc oxide entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d0494d9ac4fd4a532938c27c","quote":"030-013-00-7 | zinkoxide | 215-222-5 | 1314-13-2 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify zinc oxide entry 030-013-00-7 (CAS 1314-13-2), with listed Aquatic Acute 1 and Aquatic Chronic 1 classifications.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329

- inputSha256: `d25490a4a62acf23b526e9cc3dc5275557461beb3c8f4b9f61f25a1c583082ae`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329","kind":"exception","title":"CLP Annex VIII A 2.2: scope exclusions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"2.2. Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"1. gassen onder druk;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"2. ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6)."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Exclude specified scientific and product/process research and development mixtures and mixtures classified only for the specified hazards from Annex VIII.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-b91a8e55-aa39-4b8c-82f5-a7167df88d91

- inputSha256: `3974244d1edcd3b0ac9ac37d39ed41a52de26db29d5d87678d6b1627100722fc`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c68f64c35e52606cc7ef3cf5 (context), eu-clp-regulation-1272-2008/p-f9252e1618283756e02b3c0a (cited), eu-clp-regulation-1272-2008/p-8c3060d60e34dc17dfd0e9fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b91a8e55-aa39-4b8c-82f5-a7167df88d91","kind":"obligation","title":"CLP Annex VIII B 3.5.1: identification of interchangeable component group","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f9252e1618283756e02b3c0a","quote":"Een groep van onderling uitwisselbare bestanddelen krijgt een naam die overeenstemt met de technische functie(s) van de gegroepeerde bestanddelen met het oog waarop deze in het mengsel zijn opgenomen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f9252e1618283756e02b3c0a","quote":"Elk bestanddeel in een groep van onderling uitwisselbare bestanddelen wordt geïdentificeerd overeenkomstig punt 3.2.1 of 3.2.2, naargelang het geval."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2"]},"action":{"text":"Name an interchangeable component group for its technical function and identify every component under the appropriate identification provision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The group must first qualify under point 3.5.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-bdeff7cd-196c-4298-aac2-d1d21494fd6c

- inputSha256: `f786623eed24f74e0e21fe076cbac690fb7c1dcb08522bda981ff896ebe99de7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdeff7cd-196c-4298-aac2-d1d21494fd6c","kind":"obligation","title":"CLP Annex VI: specific concentration limits and harmonised ATE","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat."}],"actor":{"text":"Manufacturer, importer or downstream user","evidenceIds":["e1"]},"action":{"text":"Use specific concentration limits and harmonised ATEs when classifying a mixture containing the substance.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.","Annex table and section wording is not Article 62 merely because the mechanical index carries that label. A construction company using a purchased product is not automatically a manufacturer, importer or notification submitter. No verified effective period or executable rule."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000012

- inputSha256: `e8666d9109908a11b985cbed3e1e6126329332fde7d04cbac5e046401fce0855`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5c6ec5c92d1ef05d9bc90557 (context), eu-clp-regulation-1272-2008/p-1820b60e4ca2ebac5cc5175e (cited), eu-clp-regulation-1272-2008/p-4e87244e01e700b94f271c79 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000012","kind":"definition","title":"CLP Annex VI: solvent-dewaxed heavy naphthenic distillates","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1820b60e4ca2ebac5cc5175e","quote":"649-472-00-5 | destillaten (aardolie), met oplosmiddel van was ontdane zware naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door oplosmiddelkristallisatie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie van niet minder dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat relatief weinig normale paraffinen.] | 265-167-6 | 64742-63-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L"}],"actor":{"text":"Substance classifier","evidenceIds":["e1"]},"action":{"text":"Identify entry 649-472-00-5, CAS 64742-63-8, with Carc. 1B and Note L. Check the note and identity before applying the classification.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000013

- inputSha256: `694ff87a65844d8eb7441624b9394081fc48f33d1b03797197e821481d265e4f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2b2dc15162f8c127c51a8bad (context), eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (cited), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000013","kind":"reference","title":"CLP Annex VII: historical supplemental label conversion","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b46ee06b21ef0fddb3b726cc","quote":"Omzetting van de waarschuwingszinnen van Richtlijn 67/548/EEG naar de aanvullende etiketteringsvoorschriften van deze verordening"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b46ee06b21ef0fddb3b726cc","quote":"R66 | EUH066"}],"actor":{"text":"Substance classifier","evidenceIds":["e1","e2"]},"action":{"text":"Recognise the historical conversion table from Directive 67/548/EEC warning phrases to CLP supplemental label statements. Do not treat this table as a complete current classification method.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions and actor-specific applicability.","Annex and footnote content is not Article 62 despite inherited index labels. No automatic chemical classification, workplace safety instruction, or executable rule. Verify precise identity, complete table and parent provision, and product-specific safety data sheets."]}
```

## lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e

- inputSha256: `13b02a65cd2f506f87cfd94a89c307ea48abf4e1da8faf24cde6ef4f9b733605`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (context), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (cited), eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e","kind":"exception","title":"CLP Annex VIII A 4: grouped submission conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"4.1. Voor meer dan één mengsel kan één enkele indiening volstaan indien alle mengsels in de groep op dezelfde wijze zijn ingedeeld voor gezondheids- en fysische gevaren. Een dergelijke indiening wordt “gegroepeerde indiening” genoemd."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"4.2. Een gegroepeerde indiening is alleen toegestaan als alle mengsels in de groep dezelfde bestanddelen bevatten (zoals vastgesteld in deel B, punt 3.2) en het gerapporteerde concentratiebereik voor elk van de bestanddelen hetzelfde is voor alle mengsels (zoals bedoeld in deel B, punt 3.4)."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"4.3. In afwijking van punt 4.2 is een gegroepeerde indiening ook toegestaan indien het verschil in samenstelling tussen verscheidene mengsels in de groep alleen betrekking heeft op geurstoffen, op voorwaarde dat de totale concentratie van de afwijkende geurstoffen in geen enkel mengsel meer dan 5 % bedraagt."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-56d8365323c9ccec7e27dc9e","quote":"4.4. In het geval van een gegroepeerde indiening moet de in deel B vereiste informatie in voorkomend geval voor elk van de in de groep opgenomen mengsels worden verstrekt."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Use one grouped submission only where the specified common classification, component and concentration conditions are met; provide required Part B information for each mixture as applicable.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Same health and physical hazard classification; same components and reported ranges except permitted fragrance differences.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Total differing fragrance concentration must not exceed 5% in any mixture under the exception.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b

- inputSha256: `e6a71bea69fb97ab52f9a7e8be69977286b9b1acc680e99e445c3beeed76567d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (context), eu-clp-regulation-1272-2008/p-c68f64c35e52606cc7ef3cf5 (cited), eu-clp-regulation-1272-2008/p-f9252e1618283756e02b3c0a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b","kind":"obligation","title":"CLP Annex VIII B 3.4.2: other component concentrations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c68f64c35e52606cc7ef3cf5","quote":"De concentratie van de gevaarlijke bestanddelen in het mengsel die niet in een van de in punt 3.4.1 vermelde gevarencategorieën zijn ingedeeld, en de concentratie van de geïdentificeerde bestanddelen die niet als gevaarlijk zijn ingedeeld, worden overeenkomstig tabel 2 uitgedrukt als een percentagebereik in afnemende volgorde per massa of volume. Als alternatief mogen exacte percentages worden verstrekt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c68f64c35e52606cc7ef3cf5","quote":"In afwijking van de eerste alinea hoeven de indieners voor geurbestanddelen in een gegroepeerde indiening die niet zijn ingedeeld of alleen voor sensibilisatie van de huid categorie 1, 1A of 1B of aspiratietoxiciteit zijn ingedeeld, geen informatie te verstrekken over de concentratie."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2"]},"action":{"text":"Report other hazardous and identified non-hazardous component concentrations using Table 2 ranges or exact percentages.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Exception: grouped-submission fragrance components meeting the classification conditions in the second paragraph do not require concentration information.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-d0b882ac-6c2a-427c-9655-59c762836bfc

- inputSha256: `770cb6f481388cfd630438289c76e1588068f110dea55fb0f10ad9403758af86`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b46ee06b21ef0fddb3b726cc (context), eu-clp-regulation-1272-2008/p-cb3ba1487dcce670beb8c29f (cited), eu-clp-regulation-1272-2008/p-56d8365323c9ccec7e27dc9e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d0b882ac-6c2a-427c-9655-59c762836bfc","kind":"deadline","title":"CLP Annex VIII A 1.1–1.5: historical notification transition","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"1.1. De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"1.2. De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"1.3. De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"1.4. De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-cb3ba1487dcce670beb8c29f","quote":"1.5. Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht."}],"actor":{"text":"Importer or downstream user placing mixtures on the market","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Distinguish historical compliance dates for consumer, professional and industrial uses, and the prior-submission transition.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Prior non-conforming submissions to designated bodies before the applicable dates had a transition; relevant changes before 2025 triggered compliance before marketing the changed mixture.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Consumer and professional use: 1 January 2021; industrial use and non-notifiable end use: 1 January 2024; prior-submission transition until 1 January 2025.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-da1a9832-492a-46a8-aea3-c62eccb1c6e8

- inputSha256: `b109e995d4c9bb06649ead8dc618e67f9aaaa0a16eccdaf820977293ae1c4ddd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (context), eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (cited), eu-clp-regulation-1272-2008/p-c68f64c35e52606cc7ef3cf5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-da1a9832-492a-46a8-aea3-c62eccb1c6e8","kind":"obligation","title":"CLP Annex VIII B 3.4.1: concentration reporting for high-priority hazards","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"Wanneer mengselbestanddelen overeenkomstig deze verordening in ten minste één van de volgende gevarencategorieën zijn ingedeeld, moet hun concentratie in het mengsel worden uitgedrukt in exacte percentages, in afnemende volgorde per massa of volume:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"Als alternatief voor de indiening van concentraties in exacte percentages mag een percentagebereik in overeenstemming met tabel 1 worden ingediend."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2"]},"action":{"text":"Provide exact percentages in descending mass or volume order for the listed high-priority hazard categories, or use Table 1 ranges.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only the categories listed in point 3.4.1; inspect the full category list and Table 1 before selecting a range.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-e2f0a565-ef1f-42db-983d-5b0405e4ad1b

- inputSha256: `7fa749ee22bf6e78675fc0bf2b0b8079709152efe90c299cc987674149e0f104`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-f9252e1618283756e02b3c0a (context), eu-clp-regulation-1272-2008/p-8c3060d60e34dc17dfd0e9fa (cited), eu-clp-regulation-1272-2008/p-f62411c3a343332d03ac7104 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2f0a565-ef1f-42db-983d-5b0405e4ad1b","kind":"obligation","title":"CLP Annex VIII B 3.8: component classification information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8c3060d60e34dc17dfd0e9fa","quote":"De indeling voor de gevolgen voor de gezondheid en de fysische effecten (gevarenklassen, gevarencategorieën en gevarenaanduidingen) van de overeenkomstig punt 3.3 geïdentificeerde en in het mengsel aanwezige stoffen moet worden verstrekt. Dit omvat de indeling voor ten minste alle overeenkomstig bijlage II, punt 3.2.1, bij Verordening (EG) nr. 1907/2006 op het veiligheidsinformatieblad van het mengsel en op het veiligheidsinformatieblad van elk in het mengsel aanwezig MIM aangegeven stoffen. Voor overeenkomstig punt 3.3 geïdentificeerde MIM’s waarvoor de indiener geen toegang heeft tot de volledige samenstelling van het MIM, moet daarnaast ook de indeling voor de gevolgen voor de gezondheid en de fysische effecten van het MIM worden verstrekt."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"Provide health and physical hazard classifications for identified substances and, where full composition is inaccessible, the identified MIM classification.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-fd0237d3-6ebf-40f3-bdf6-7c086f59111e

- inputSha256: `fcf15c0e29f6e8f252f611e7a66cb876e8f6391a4f86c583263c8f5caeab9e4f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-05e4019d6107d24c43f4cea8 (context), eu-clp-regulation-1272-2008/p-021d16deb5d31a72ce973017 (cited), eu-clp-regulation-1272-2008/p-3a1e0214b4a51efeb61b132f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd0237d3-6ebf-40f3-bdf6-7c086f59111e","kind":"definition","title":"CLP Annex VI: specific coal-derived gasoline entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-021d16deb5d31a72ce973017","quote":"648-151-00-7 | benzine, kool-oplosmiddelextractie, waterstofgekraakte nafta; [motorbrandstof, verkregen door het omvormen van de gezuiverde naftafractie van de producten van het met waterstof kraken van koolextract of de oplossing die wordt verkregen door extractie met vloeibaar oplosmiddel of met superkritisch gas, met een kooktraject van ongeveer 30 oC tot 180 oC (86 oF tot 356 oF). Bestaat voornamelijk uit aromatische en nafteenverbindingen en alkylderivaten daarvan en alkylkoolwaterstoffen, overwegend C4 tot en met C9.) | 302-691-7 | 94114-55-3 | Carc. 1B | H350 | GHS08 Dgr | H350"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify entry 648-151-00-7 (CAS 94114-55-3), listed Carc. 1B. Do not generalise this classification to all gasoline.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-cb3ba1487dcce670beb8c29f (cited by lk-0239c51a-606f-4630-9c76-83a564289c92, lk-1bba6d84-4b10-4a05-aa46-20aecb927f69, lk-2d01b8de-c049-4e4b-9c61-7ff960f63207, lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329, lk-bf284f5c-2b18-45f1-bf56-000000000013, lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e, lk-d0b882ac-6c2a-427c-9655-59c762836bfc)

```text
GEHARMONISEERDE INFORMATIE IN VERBAND MET DE GEZONDHEID, MET HET OOG OP RESPONS IN NOODGEVALLEN EN PREVENTIEVE MAATREGELEN
DEEL A
ALGEMENE VOORSCHRIFTEN
1. TOEPASSING
1.1. De importeurs en downstreamgebruikers die mengsels voor gebruik door consumenten in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.2. De importeurs en downstreamgebruikers die mengsels voor beroepsmatig gebruik in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2021 aan deze bijlage voldoen.
1.3. De importeurs en downstreamgebruikers die mengsels voor industrieel gebruik of mengsels met een eindgebruik waarvoor geen meldingsplicht geldt in de zin van deel A, punt 2.4, van deze bijlage in de handel brengen, moeten met ingang van 1 januari 2024 aan deze bijlage voldoen.
1.4. De importeurs en downstreamgebruikers die vóór de in de punten 1.1, 1.2 en 1.3 vermelde toepassingsdata aan een overeenkomstig artikel 45, lid 1, aangewezen orgaan informatie hebben verstrekt met betrekking tot gevaarlijke mengsels die niet in overeenstemming zijn met deze bijlage, hoeven voor die mengsels tot 1 januari 2025 niet aan deze bijlage te voldoen.
1.5. Als vóór 1 januari 2025 een van de in deel B, punt 4.1, van deze bijlage beschreven wijzigingen plaatsvindt, moeten de importeurs en downstreamgebruikers in afwijking van punt 1.4 voldoen aan deze bijlage vóór dat aldus gewijzigde mengsel in de handel wordt gebracht.
2. DOEL, DEFINITIES EN WERKINGSSFEER
2.1. Deze bijlage bevat de voorschriften waaraan de importeurs en downstreamgebruikers die mengsels in de handel brengen, hierna “indieners” genoemd, moeten voldoen met betrekking tot de indiening van informatie die de aangewezen organen in staat stelt de taken waarvoor zij op grond van artikel 45 verantwoordelijk zijn, uit te voeren.
2.2. Deze bijlage is niet van toepassing op mengsels voor wetenschappelijk onderzoek en wetenschappelijke ontwikkeling, noch op mengsels voor onderzoek en ontwikkeling gericht op producten en procedés zoals gedefinieerd in artikel 3, lid 22, van Verordening (EG) nr. 1907/2006.
Deze bijlage is niet van toepassing op mengsels die slechts voor een of meer van de volgende gevaren zijn ingedeeld:
1. gassen onder druk;
2. ontplofbare stoffen (instabiele ontplofbare stoffen en subklassen 1.1 tot en met 1.6).
2.2 bis. In het geval van naar wens bereide verf kunnen de indieners, onverminderd artikel 25, lid 8, ervoor kiezen geen informatie in te dienen en geen unieke formule-identificatie overeenkomstig deze bijlage aan te maken.
2.3. In het geval van mengsels met een eindgebruik waarvoor geen meldingsplicht geldt of mengsels die uitsluitend voor industrieel gebruik in de handel zijn gebracht, kunnen de indieners overeenkomstig deel B, punt 3.1, tweede alinea, kiezen voor een beperkte indiening als alternatief voor de algemene indieningsvoorschriften, op voorwaarde dat snelle toegang tot gedetailleerde aanvullende productinformatie zoals vastgesteld in punt 1.3 van dat deel beschikbaar is.
2.4. Voor de toepassing van deze bijlage wordt verstaan onder:
1) “mengsel voor gebruik door consumenten”: een mengsel bedoeld om door consumenten te worden gebruikt, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door consumenten te worden gebruikt en waarvoor de informatievereisten van artikel 45 gelden;
2) “mengsel voor beroepsmatig gebruik”: een mengsel bedoeld om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties, hetzij als zodanig, hetzij verwerkt in een ander mengsel dat bedoeld is om door professionele gebruikers te worden gebruikt, maar niet op industrielocaties en waarvoor de informatievereisten van artikel 45 gelden;
```

### eu-clp-regulation-1272-2008 p-56d8365323c9ccec7e27dc9e (cited by lk-0239c51a-606f-4630-9c76-83a564289c92, lk-1bba6d84-4b10-4a05-aa46-20aecb927f69, lk-2d01b8de-c049-4e4b-9c61-7ff960f63207, lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329, lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e, lk-d0b882ac-6c2a-427c-9655-59c762836bfc)

```text
3) “mengsel voor industrieel gebruik”: een mengsel uitsluitend bedoeld om op industrielocaties te worden gebruikt;
4) “mengsel met een eindgebruik waarvoor geen meldingsplicht geldt”: een mengsel dat verwerkt is in een ander mengsel, waarbij dat laatstgenoemde mengsel bedoeld is om door consumenten of professionele gebruikers te worden gebruikt, maar waarvoor de informatievereisten van artikel 45 niet gelden;
5) “naar wens bereide verf”: een verf die op de plaats van verkoop in beperkte hoeveelheden voor een individuele consument of een professionele gebruiker naar wens wordt geformuleerd door middel van tinten of kleurmenging.
Indien mengsels meer dan één vorm van gebruik hebben, moet aan de voorschriften voor alle relevante categorieën van gebruik worden voldaan.
3. INDIENINGSVOORSCHRIFTEN
3.1. Vóór mengsels in de handel worden gebracht, moeten de indieners in de lidstaat of lidstaten waar een mengsel in de handel wordt gebracht, aan de krachtens artikel 45, lid 1, aangewezen organen (“aangewezen organen”) informatie verstrekken met betrekking tot mengsels die wegens hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk zijn ingedeeld.
De indiening moet de in deel B neergelegde informatie bevatten. Zij wordt elektronisch ingediend in het door het Agentschap kosteloos ter beschikking gestelde XML-formaat.
3.2. Indien een aangewezen orgaan na ontvangst van een indiening uit hoofde van punt 3.1 een met redenen omkleed verzoek aan de indiener richt waarin dat orgaan verzoekt om aanvullende informatie of verduidelijking die het nodig heeft voor het vervullen van de taken waarvoor het op grond van artikel 45 verantwoordelijk is, moet de indiener zonder onnodige vertraging de nodige informatie of verduidelijking verstrekken.
3.3. De indiening wordt opgesteld in de officiële taal of talen van de lidstaat (lidstaten) waar het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders is bepaald.
3.4. Het beoogde gebruik van het mengsel wordt omschreven in overeenstemming met een door het Agentschap verstrekt geharmoniseerd productindelingssysteem.
3.5. Als aan de in deel B, punt 4.1, neergelegde voorwaarden is voldaan, moet zonder onnodige vertraging een geactualiseerde indiening worden verstrekt.
4. GEGROEPEERDE INDIENING
4.1. Voor meer dan één mengsel kan één enkele indiening volstaan indien alle mengsels in de groep op dezelfde wijze zijn ingedeeld voor gezondheids- en fysische gevaren. Een dergelijke indiening wordt “gegroepeerde indiening” genoemd.
4.2. Een gegroepeerde indiening is alleen toegestaan als alle mengsels in de groep dezelfde bestanddelen bevatten (zoals vastgesteld in deel B, punt 3.2) en het gerapporteerde concentratiebereik voor elk van de bestanddelen hetzelfde is voor alle mengsels (zoals bedoeld in deel B, punt 3.4).
4.3. In afwijking van punt 4.2 is een gegroepeerde indiening ook toegestaan indien het verschil in samenstelling tussen verscheidene mengsels in de groep alleen betrekking heeft op geurstoffen, op voorwaarde dat de totale concentratie van de afwijkende geurstoffen in geen enkel mengsel meer dan 5 % bedraagt.
4.4. In het geval van een gegroepeerde indiening moet de in deel B vereiste informatie in voorkomend geval voor elk van de in de groep opgenomen mengsels worden verstrekt.
5. UNIEKE FORMULE-IDENTIFICATIE (UNIQUE FORMULA IDENTIFIER — UFI)
5.1. Aan de hand van een door het Agentschap ter beschikking gesteld elektronisch instrument creëert de indiener een unieke formule-identificatie (UFI). De UFI is een unieke alfanumerieke code die de ingediende informatie over de samenstelling van een mengsel of een groep van mengsels onmiskenbaar koppelt aan een specifiek mengsel of een specifieke groep van mengsels. De toekenning van een UFI is gratis.
Wanneer een wijziging in de samenstelling van het mengsel of de groep van mengsels aan een of meer van de in deel B, punt 4.1, eerste alinea, vierde streepje, onder a), b) en c), bedoelde voorwaarden of, naargelang het geval, aan een van de in de tweede alinea van dat punt bedoelde voorwaarden voldoet, moet een nieuwe UFI worden gecreëerd.
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist voor mengsels in een gegroepeerde indiening die geurstoffen bevatten, op voorwaarde dat de wijziging in samenstelling uitsluitend betrekking heeft op die geurstoffen of op de toevoeging van nieuwe geurstoffen.
```

### eu-clp-regulation-1272-2008 p-9e3dfd11e100fe82dab3ff41 (context by lk-0239c51a-606f-4630-9c76-83a564289c92, lk-1bba6d84-4b10-4a05-aa46-20aecb927f69, lk-2d01b8de-c049-4e4b-9c61-7ff960f63207, lk-a23684f1-b723-4bdb-b7a1-2db884f2e721, lk-cb13c912-ddf6-4565-86aa-f8b9bca39f3e)

```text
In afwijking van de tweede alinea van dit punt is geen nieuwe UFI vereist wanneer een wijziging die aan de voorwaarde van deel B, punt 4.1, eerste alinea, vierde streepje, onder a), voldoet, uitsluitend betrekking heeft op een of meer bestanddelen die zijn opgenomen in een groep van onderling uitwisselbare bestanddelen die reeds in de indiening wordt vermeld overeenkomstig deel B, punt 3.5.
5.2. De UFI moet worden voorafgegaan door de afkorting “UFI” in hoofdletters, gevolgd door een dubbelepunt (“UFI:”) en moet duidelijk zichtbaar, leesbaar en onuitwisbaar worden aangebracht.
5.3. In plaats van de UFI in de aanvullende informatie op het etiket te vermelden, kan de indiener ervoor kiezen deze bij de andere etiketteringselementen op de binnenverpakking af te drukken of aan te brengen.
Indien de vorm van de binnenverpakking van dien aard is, of de binnenverpakking dermate klein is dat het onmogelijk is om de UFI daarop aan te brengen, kan de indiener de UFI bij de andere etiketteringselementen op een buitenverpakking afdrukken of aanbrengen.
In het geval van niet-verpakte mengsels moet de UFI op het veiligheidsinformatieblad worden vermeld of moet de UFI, naargelang het geval, worden opgenomen in het in artikel 29, lid 3, bedoelde afschrift van de etiketteringselementen.
In het geval van verpakte mengsels die worden geleverd voor gebruik op een industrielocatie, kan de indiener, in plaats van de UFI op het etiket of de verpakking te vermelden, ervoor kiezen deze op het veiligheidsinformatieblad te vermelden.
6. FORMATEN EN TECHNISCHE ONDERSTEUNING VOOR DE INDIENING VAN INFORMATIE
6.1. Het Agentschap ontwerpt de specificaties voor het UFI-genereerprogramma, voor de XML-formaten voor de indieningen en voor een geharmoniseerd productindelingssysteem, onderhoudt en actualiseert deze en stelt ze kosteloos ter beschikking op zijn website.
6.2. Het Agentschap verleent technisch en wetenschappelijk advies, technische ondersteuning en levert instrumenten waarmee het indienen van informatie wordt vereenvoudigd.
DEEL B
IN TE DIENEN INFORMATIE
1. IDENTIFICATIE VAN HET MENGSEL EN VAN DE INDIENER
1.1. Productidentificatie van het mengsel
De productidentificatie moet overeenkomstig artikel 18, lid 3, onder a), worden verstrekt.
De volledige handelsnaam van het mengsel moet worden verstrekt, met inbegrip van, in voorkomend geval, de merknaam of merknamen, de naam van het product en varianten daarvan zoals vermeld op het etiket, zonder afkortingen, aan de hand waarvan de specifieke identificatie van het mengsel mogelijk is.
Bovendien moeten de UFI’s in de indiening worden vermeld.
1.2. Gegevens van de indiener en het contactpunt
De naam, het volledige adres, het telefoonnummer en het e‐mailadres van de indiener moeten worden verstrekt en, indien verschillend, de naam, het volledige adres, het telefoonnummer en het e‐mailadres van het contactpunt dat moet worden gebruikt voor het verkrijgen van nadere informatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid.
1.3. Naam, telefoonnummer en e‐mailadres voor snelle toegang tot aanvullende productinformatie
In het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, moeten een naam, een telefoonnummer en een e‐mailadres worden verstrekt waar de gebruiker onverwijld terechtkan voor gedetailleerde aanvullende productinformatie die relevant is voor respons in noodgevallen met betrekking tot de gezondheid in de taal zoals bedoeld in deel A, punt 3.3. Het telefoonnummer moet 24 uur per dag, zeven dagen per week bereikbaar zijn.
```

### eu-clp-regulation-1272-2008 p-67cc19028c4b748098ba99da (cited by lk-07e935be-1f91-45f1-8d58-a8d2ba3706f0, lk-4db6c30e-8e98-4a2d-bdd4-120aa87702bd, lk-92c318f5-00e7-4b79-9af7-e6821ea95a22, lk-a23684f1-b723-4bdb-b7a1-2db884f2e721)

```text
2. IDENTIFICATIE VAN DE GEVAREN EN AANVULLENDE INFORMATIE
Dit punt bevat de informatie die vereist is met betrekking tot de gezondheids- en fysische gevaren van het mengsel en de passende waarschuwingen voor die gevaren, alsmede de aanvullende informatie die bij een indiening moet worden gevoegd.
2.1. Indeling van het mengsel
De indeling van het mengsel met betrekking tot de gezondheids- en fysische gevaren (gevarenklasse, ‐categorie en ‐aanduiding) wordt aangegeven overeenkomstig de indelingsregels van bijlage I.
2.2. Etiketteringselementen
De volgende krachtens artikel 17 vereiste etiketteringselementen moeten in voorkomend geval worden aangebracht:
— gevarenpictogramcodes (bijlage V);
— signaalwoord;
— gevarenaanduidingscodes (bijlage III, met inbegrip van aanvullende gevareninformatie);
— veiligheidsaanbevelingscodes (bijlage IV).
2.3. Toxicologische informatie
De indiening moet de informatie over de toxicologische effecten van het mengsel of de bestanddelen daarvan bevatten die overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist is in rubriek 11 van het veiligheidsinformatieblad van het mengsel.
2.4. Aanvullende informatie
De volgende aanvullende informatie moet worden verstrekt:
— het type en de grootte van de verpakking waarin het mengsel voor gebruik door consumenten of voor beroepsmatig gebruik in de handel wordt gebracht;
— de kleur(en) en de fysische toestand(en) van het mengsel zoals geleverd;
— de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het product een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;
— de productcategorie (zie deel A, punt 3.4);
— het gebruik (door de consument, beroepsmatig gebruik, industrieel gebruik of een combinatie daarvan).
3. INFORMATIE OVER DE BESTANDDELEN VAN MENGSELS
```

### eu-clp-regulation-1272-2008 p-31a00508d5afcac584a17756 (cited by lk-07e935be-1f91-45f1-8d58-a8d2ba3706f0, lk-4db6c30e-8e98-4a2d-bdd4-120aa87702bd, lk-63ea2d02-7d5c-4c0e-b68a-a24b2b9ee3d6, lk-92c318f5-00e7-4b79-9af7-e6821ea95a22, lk-a23684f1-b723-4bdb-b7a1-2db884f2e721, lk-da1a9832-492a-46a8-aea3-c62eccb1c6e8)

```text
3.1. Algemene voorschriften
De chemische identiteit en de concentraties van de bestanddelen van het mengsel moeten overeenkomstig de punten 3.2, 3.3 en 3.4 in de indiening worden vermeld.
In afwijking van de eerste alinea kan, in het geval van een beperkte indiening zoals bedoeld in deel A, punt 2.3, de te verstrekken informatie over de samenstelling van een mengsel voor industrieel gebruik of een mengsel met een eindgebruik waarvoor geen meldingsplicht geldt, worden beperkt tot de informatie op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006, op voorwaarde dat aanvullende informatie over de bestanddelen overeenkomstig punt 1.3 in noodgevallen op verzoek snel beschikbaar is.
Bestanddelen die niet in een mengsel aanwezig zijn, worden niet vermeld. Indien zij echter zijn aangemeld als onderdeel van een groep van onderling uitwisselbare bestanddelen overeenkomstig punt 3.5, of indien hun concentratie is ingediend als een percentagebereik overeenkomstig punt 3.6 of punt 3.7, kunnen zij worden aangemeld als zij op een bepaald tijdstip zeker in het mengsel aanwezig zullen zijn.
In afwijking van de tweede alinea moeten, in een gegroepeerde indiening, geurbestanddelen in ten minste een van de mengsels aanwezig zijn.
Voor gegroepeerde indieningen waarbij de geurstoffen tussen de mengsels in de groep verschillen, moet een lijst van de mengsels en de geurstoffen die zij bevatten, met inbegrip van hun indeling, worden verstrekt.
3.2. Identificatie van de bestanddelen van mengsels
Een bestanddeel van een mengsel is hetzij een stof, hetzij een mengsel in mengsel.
3.2.1. Stoffen
De productidentificatie van de overeenkomstig punt 3.3 geïdentificeerde stoffen wordt overeenkomstig artikel 18, lid 2, verstrekt. Een INCI-naam, een Colour Index-naam of een andere internationale chemische naam mag evenwel worden gebruikt, op voorwaarde dat die chemische naam algemeen bekend is en de stof ondubbelzinnig identificeert. De chemische naam van stoffen waarvoor overeenkomstig artikel 24 een andere chemische naam is toegestaan, moet eveneens worden vermeld.
3.2.2. Mengsel in mengsel
Wanneer een mengsel wordt gebruikt bij de samenstelling van een ander mengsel dat in de handel wordt gebracht, wordt naar dat eerste mengsel verwezen als een mengsel in mengsel (MIM).
Informatie over de stoffen in een MIM wordt verstrekt overeenkomstig het bepaalde in punt 3.2.1, tenzij de indiener geen toegang heeft tot informatie over de volledige samenstelling van het MIM. In het laatste geval:
a) moet, indien een UFI voor het MIM is gecreëerd en het aangewezen orgaan de informatie over het MIM in een eerdere indiening heeft ontvangen, het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de UFI;
b) moet, indien een UFI voor het MIM is gecreëerd, maar het aangewezen orgaan de informatie over het MIM niet in een eerdere indiening heeft ontvangen, het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de UFI en de informatie over de samenstelling op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 van het MIM en alle andere bekende bestanddelen, alsmede de naam, het e‐mailadres en het telefoonnummer van de leverancier van het MIM;
c) bij gebrek aan een UFI moet het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de informatie over de samenstelling op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 van het MIM en alle andere bekende bestanddelen, alsmede de naam, het e‐mailadres en het telefoonnummer van de leverancier van het MIM.
3.2.3. Identificatie aan de hand van algemene bestanddeelidentificaties
In afwijking van de punten 3.2.1 en 3.2.2 kunnen de algemene bestanddeelidentificaties “geurstoffen” of “kleurstoffen” worden gebruikt voor mengselbestanddelen die uitsluitend worden gebruikt om geur of kleur toe te voegen, indien aan de volgende voorwaarden is voldaan:
— de mengselbestanddelen zijn niet voor enig gezondheidsgevaar ingedeeld;
— de concentratie van de met een algemene bestanddeelidentificatie aangeduide mengselbestanddelen bedraagt in totaal niet meer dan:
```

### eu-clp-regulation-1272-2008 p-afa9120fb21f51564dd37399 (cited by lk-07e935be-1f91-45f1-8d58-a8d2ba3706f0, lk-4db6c30e-8e98-4a2d-bdd4-120aa87702bd, lk-63ea2d02-7d5c-4c0e-b68a-a24b2b9ee3d6, lk-92c318f5-00e7-4b79-9af7-e6821ea95a22, lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b, lk-da1a9832-492a-46a8-aea3-c62eccb1c6e8)

```text
a) 5 % voor de som van de geurstoffen, en
b) 25 % voor de som van de kleurstoffen.
3.3. Mengselbestanddelen waarvoor indiening vereist is
De volgende mengselbestanddelen moeten worden vermeld:
1) op basis van hun gevolgen voor de gezondheid of hun fysische effecten als gevaarlijk ingedeelde mengselbestanddelen die:
— aanwezig zijn in concentraties gelijk aan of hoger dan 0,1 %;
— zijn geïdentificeerd, zelfs in concentraties lager dan 0,1 %, tenzij de indiener aantoont dat deze bestanddelen irrelevant zijn in verband met de respons in noodgevallen met betrekking tot de gezondheid en preventieve maatregelen;
2) op basis van hun gevolgen voor de gezondheid of hun fysische effecten niet als gevaarlijk ingedeelde mengselbestanddelen die zijn geïdentificeerd en aanwezig zijn in concentraties gelijk aan of hoger dan 1 %.
3.4. Concentratie en concentratiebereik van de mengselbestanddelen
Indieners moeten de in de punten 3.4.1 en 3.4.2 bedoelde informatie verstrekken met betrekking tot de concentratie van de mengselbestanddelen, geïdentificeerd overeenkomstig punt 3.3.
3.4.1. Gevaarlijke bestanddelen die van groot belang zijn in verband met de gezondheid, met het oog op respons in noodgevallen en preventieve maatregelen
Wanneer mengselbestanddelen overeenkomstig deze verordening in ten minste één van de volgende gevarencategorieën zijn ingedeeld, moet hun concentratie in het mengsel worden uitgedrukt in exacte percentages, in afnemende volgorde per massa of volume:
— acute toxiciteit, categorie 1, 2 of 3;
— specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 1 of 2;
— specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 1 of 2;
— huidcorrosie, categorie 1, 1A, 1B of 1C;
— ernstig oogletsel, categorie 1.
Als alternatief voor de indiening van concentraties in exacte percentages mag een percentagebereik in overeenstemming met tabel 1 worden ingediend.
Tabel 1
Concentratiebereik voor gevaarlijke bestanddelen die van groot belang zijn in verband met de gezondheid, met het oog op respons in noodgevallen
```

### eu-clp-regulation-1272-2008 p-c68f64c35e52606cc7ef3cf5 (cited by lk-07e935be-1f91-45f1-8d58-a8d2ba3706f0, lk-12ddbbbc-e58f-4f0e-af7d-a59517ca185f, lk-63ea2d02-7d5c-4c0e-b68a-a24b2b9ee3d6, lk-b91a8e55-aa39-4b8c-82f5-a7167df88d91, lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b, lk-da1a9832-492a-46a8-aea3-c62eccb1c6e8)

```text
Concentratiebereik van het gevaarlijke bestanddeel in het mengsel (%) | Maximale reikwijdte van het concentratiebereik voor de indiening
≥ 25-< 100 | 5 procentpunten
≥ 10-< 25 | 3 procentpunten
≥ 1-< 10 | 1 procentpunt
≥ 0,1-< 1 | 0,3 procentpunt
> 0-< 0,1 | 0,1 procentpunt
3.4.2. Andere gevaarlijke bestanddelen en niet als gevaarlijk ingedeelde bestanddelen
De concentratie van de gevaarlijke bestanddelen in het mengsel die niet in een van de in punt 3.4.1 vermelde gevarencategorieën zijn ingedeeld, en de concentratie van de geïdentificeerde bestanddelen die niet als gevaarlijk zijn ingedeeld, worden overeenkomstig tabel 2 uitgedrukt als een percentagebereik in afnemende volgorde per massa of volume. Als alternatief mogen exacte percentages worden verstrekt.
Tabel 2
Concentratiebereik voor andere gevaarlijke bestanddelen en niet als gevaarlijk ingedeelde bestanddelen
Concentratiebereik van het bestanddeel in het mengsel (%) | Maximale reikwijdte van het concentratiebereik voor de indiening
≥ 25-< 100 | 20 procentpunten
≥ 10-< 25 | 10 procentpunten
≥ 1-< 10 | 3 procentpunten
> 0-< 1 | 1 procentpunt
In afwijking van de eerste alinea hoeven de indieners voor geurbestanddelen in een gegroepeerde indiening die niet zijn ingedeeld of alleen voor sensibilisatie van de huid categorie 1, 1A of 1B of aspiratietoxiciteit zijn ingedeeld, geen informatie te verstrekken over de concentratie.
3.5. Opnemen van bestanddelen in een groep van onderling uitwisselbare bestanddelen
Bestanddelen mogen in een indiening in een groep van onderling uitwisselbare bestanddelen worden opgenomen, op voorwaarde dat:
a) voor alle bestanddelen in de groep van onderling uitwisselbare bestanddelen,
— de technische functie(s) waarvoor de bestanddelen worden gebruikt in het mengsel waarvoor de informatie wordt ingediend, identiek is (zijn), en
```

### eu-clp-regulation-1272-2008 p-9293e0dff69ca68bbf12b1a6 (context by lk-09c30923-430b-48fc-80c2-9a7ce8c98f79)

```text
▼M15
Deel 1 van deze bijlage is een inleiding tot de lijst van geharmoniseerde indelingen en etiketteringen, inclusief de bij elke vermelding opgenomen gegevens en bijbehorende indelingen en gevarenaanduidingen in tabel 3.
In deel 2 van deze bijlage worden algemene beginselen vastgesteld voor de voorbereiding van dossiers om geharmoniseerde indelingen en etiketteringen van stoffen op het niveau van de Unie voor te stellen en te verantwoorden.
Deel 3 van deze bijlage bevat een lijst van gevaarlijke stoffen waarvoor een geharmoniseerde indeling en etikettering op het niveau van de Unie zijn vastgelegd. In tabel 3 zijn de indeling en etikettering gebaseerd op de criteria in bijlage I bij deze verordening.
▼B
1. DEEL 1: INLEIDING TOT DE LIJST VAN GEHARMONISEERDE INDELINGEN EN ETIKETTERINGEN
1.1. Bij elke vermelding opgenomen gegevens
1.1.1. Nummering van de vermeldingen en identificatie van stoffen
1.1.1.1. Catalogusnummers
De vermeldingen in deel 3 zijn gerangschikt aan de hand van het atoomnummer van het element dat het meest kenmerkend is voor de eigenschappen van deze stoffen. Organische stoffen zijn vanwege hun verscheidenheid in klassen onderverdeeld. Het catalogusnummer van elke stof bestaat uit een reeks cijfers in het formaat ABC-RST-VW-Y. ABC komt overeen met het atoomnummer van het meest kenmerkende element of de meest kenmerkende organische groep in het molecuul. RST is het volgnummer van de stof binnen de reeks stoffen met dezelfde code ABC. VW is een code voor de vorm waarin de stof wordt geproduceerd of op de markt gebracht. Y is het controlecijfer dat volgens de methode voor de tiencijferige ISBN-methode wordt berekend. Het staat vermeld in de kolom „indexnummer”.
1.1.1.2. EC-nummer
Het EC-nummer, d.w.z. EINECS, ELINCS of NLP, is het officiële nummer van de stof binnen de Europese Unie. Het EINECS-nummer kan worden verkregen van de Europese inventaris van bestaande chemische handelsstoffen (EINECS) ( 20 ). Het ELINCS-nummer kan worden verkregen van de Europese lijst van stoffen waarvan kennisgeving is gedaan (European List of Notified Chemical Substances) (met wijzigingen) (EUR 22543 EN, Bureau voor officiële publicaties der Europese Gemeenschappen, 2006, ISSN 1018-5593). Het NLP-nummer kan worden verkregen van de lijst „No-longer-polymers” (met wijzigingen) (Document, Bureau voor officiële publicaties der Europese Gemeenschappen, 1997, ISBN 92-827-8995-0). Het EC-nummer bestaat uit zeven cijfers in het formaat XXX-XXX-X, met als eerste nummer 200-001-8 (EINECS), 400-010-9 (ELINCS) en 500-001-0 (NLP). Het staat vermeld in de kolom „EC-nummer”.
1.1.1.3. CAS-nummer
Tevens wordt het CAS-nummer (het nummer van de Chemical Abstracts Service) vermeld om identificatie van de stof te vergemakkelijken. Er dient te worden opgemerkt dat voor de watervrije en gehydrateerde vormen van een stof hetzelfde EINECS-nummer wordt gebruikt, terwijl de CAS-nummers voor de watervrije en gehydrateerde vormen vaak verschillen. Het vermelde CAS-nummer is uitsluitend het nummer van de watervrije vorm en vormt derhalve niet altijd een even exacte beschrijving van de stof als het EINECS-nummer. Het staat vermeld in de kolom „CAS-nummer”.
1.1.1.4. ►M18 Chemische naam ◄
Gevaarlijke stoffen zijn zo veel mogelijk onder hun Iupac-naam opgenomen. Stoffen die in de EINECS-, ELINCS- of „No-longer-polymers”-lijst staan, zijn onder de in de desbetreffende lijst vermelde naam opgenomen. Andere namen, zoals gewone of gebruikelijke namen, zijn in sommige gevallen opgenomen. Gewasbeschermingsmiddelen en biociden zijn zo veel mogelijk onder hun ISO-naam opgenomen.
Verontreinigingen, additieven en bestanddelen met een lage concentratie worden meestal niet vermeld, tenzij zij belangrijk zijn voor de indeling van de stof.
Bij sommige stoffen wordt voor de zuiverheidsgraad een specifiek percentage vermeld. Stoffen met een hoger gehalte aan actief materiaal (bv. een organisch peroxide) dan dat percentage vallen niet onder de in deel 3 vermelde stof en kunnen andere gevaarlijke eigenschappen hebben (bv. ontploffingsgevaar), aan de hand waarvan zij moeten worden ingedeeld en geëtiketteerd.
Wanneer specifieke concentratiegrenzen worden opgegeven, gelden deze voor de vermelde stof of stoffen. Vooral wanneer het gaat om mengsels van stoffen of stoffen waarbij voor de zuiverheidsgraad een specifiek percentage is vermeld, gelden de grenswaarden voor de stof zoals in deel 3 beschreven, en niet voor de zuivere stof.
Onverminderd artikel 17, lid 2, moet voor stoffen die in deel 3 voorkomen een van de daar gegeven benamingen als naam van de stof op het etiket worden gebruikt. Voor sommige stoffen is tussen vierkante haken aanvullende informatie vermeld om identificatie van de stof te vergemakkelijken. Deze aanvullende informatie hoeft niet op het etiket te worden vermeld.
```

### eu-clp-regulation-1272-2008 p-f7cb615b726d8647631b3f87 (cited by lk-09c30923-430b-48fc-80c2-9a7ce8c98f79)

```text
Voor sommige stoffen worden gegevens over verontreinigingen vermeld; in dat geval wordt de naam van de stof gevolgd door de tekst: „(met ≥ xx % verontreiniging)”. In dat geval maakt de informatie tussen haakjes deel uit van de naam en moet ook deze op het etiket worden vermeld.
1.1.1.5. Groepen stoffen
In een aantal gevallen zijn stoffen als groep in deel 3 opgenomen. In die gevallen gelden de indelings- en etiketteringsvoorschriften voor alle onder de beschrijving vallende stoffen.
In sommige gevallen zijn er indelings- en etiketteringsvoorschriften voor specifieke stoffen die onder de groepsvermelding zouden vallen. In dat geval wordt de stof apart in deel 3 vermeld en wordt aan de groepsvermelding de zin „tenzij elders in deze bijlage vermeld” toegevoegd.
In sommige gevallen kunnen bepaalde stoffen onder meer dan een groepsvermelding vallen. In dat geval moet de etikettering van de stof voldoen aan de etiketteringsvoorschriften voor beide groepsvermeldingen. Wanneer verschillende indelingen voor hetzelfde gevaar worden gegeven, wordt voor de strengste indeling gekozen.
Wanneer in deel 3 zouten zijn opgenomen (onder welke benaming dan ook), vallen zowel de watervrije als de gehydrateerde vormen hieronder, tenzij anders is vermeld.
EC- of CAS-nummers worden meestal niet vermeld voor mengsels van meer dan vier verschillende stoffen.
▼M15
1.1.2. Gegevens over de indeling en etikettering van elke stof in tabel 3
▼B
1.1.2.1. Codes voor de indeling
1.1.2.1.1. Gevarenklasse en categoriecode
De indeling van elke stof is gebaseerd op de criteria van bijlage I, overeenkomstig artikel 13, onder a), en aangegeven met een code voor de gevarenklasse en de categorie of categorieën/subklassen/soorten binnen die gevarenklasse.
De gevarenklasse en de categoriecodes voor elke gevarencategorie/subklasse/soort binnen een klasse staan vermeld in tabel 1.1.
▼C1
Tabel 1.1
Gevarenklasse | Gevarenklasse en categoriecode
Ontplofbaar | Unst. Expl. Expl. 1.1 Expl. 1.2 Expl. 1.3 Expl. 1.4 Expl. 1.5 Expl. 1.6
▼M19
Ontvlambare gassen | Flam. Gas 1A Flam. Gas 1B Flam. Gas 2 Pyr. Gas Chem. Unst. Gas A Chem. Unst. Gas B
```

### eu-clp-regulation-1272-2008 p-11b9f418bcb893a143755623 (context by lk-09c30923-430b-48fc-80c2-9a7ce8c98f79)

```text
▼M4
Aerosol | Aerosol 1 Aerosol 2 Aerosol 3
▼C1
Oxiderend gas | Ox. Gas 1
Gassen onder druk | Press. Gas (*1)
Ontvlambare vloeistof | Flam. Liq. 1 Flam. Liq. 2 Flam. Liq. 3
Ontvlambare vaste stof | Flam. Sol. 1 Flam. Sol. 2
Zelfontledende stof of mengsel | Self-react. A Self-react. B Self-react. CD Self-react. EF Self-react. G
Pyrofore vloeistof | Pyr. Liq. 1
Pyrofore vaste stof | Pyr. Sol. 1
Voor zelfverhitting vatbare stof of mengsel | Self-heat. 1 Self-heat. 2
Stof die of mengsel dat in contact met water ontvlambare gassen ontwikkelt | Water-react. 1 Water-react. 2 Water-react. 3
Oxiderende vloeistof | Ox. Liq. 1 Ox. Liq. 2 Ox. Liq. 3
Oxiderende vaste stof | Ox. Sol. 1 Ox. Sol. 2 Ox. Sol. 3
Organisch peroxide | Org. Perox. A Org. Perox. B Org. Perox. CD Org. Perox. EF Org. Perox. G
Voor metalen bijtend(e) stof of mengsel | Met. Corr. 1
▼M19
Ongevoelig gemaakte ontplofbare stoffen | Desen. Expl. 1 Desen. Expl. 2 Desen. Expl. 3 Desen. Expl. 4
▼C1
Acute toxiciteit | Acute Tox. 1 Acute Tox. 2 Acute Tox. 3 Acute Tox. 4
```

### eu-clp-regulation-1272-2008 p-f9252e1618283756e02b3c0a (cited by lk-12ddbbbc-e58f-4f0e-af7d-a59517ca185f, lk-8f8c31b0-5ef5-45eb-8e22-2eeb6f42b17b, lk-b91a8e55-aa39-4b8c-82f5-a7167df88d91, lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b, lk-e2f0a565-ef1f-42db-983d-5b0405e4ad1b)

```text
— de indeling ervan voor gezondheids- en fysische gevaren (gevarenklasse en ‐categorie) identiek is, en
— de toxicologische eigenschappen, met inbegrip van ten minste het soort toxicologische effect(en) en het doelorgaan of de doelorganen, identiek zijn, en
b) voor alle mogelijke combinaties van het uiteindelijk gevormde mengsel op basis van de bestanddelen in de groep van onderling uitwisselbare bestanddelen, de in deel B, punt 2, bedoelde identificatie van de gevaren en aanvullende informatie identiek zijn.
Als alternatief hiervoor mogen bestanddelen die alleen zijn ingedeeld voor huidcorrosie, huidirritatie, oogletsel, oogirritatie, aspiratietoxiciteit, of sensibilisatie van de luchtwegen of de huid, of een combinatie daarvan, in een groep van onderling uitwisselbare bestanddelen worden opgenomen, op voorwaarde dat:
a) de indeling ervan voor gezondheids- en fysische gevaren (gevarenklasse en ‐categorie) voor alle bestanddelen identiek is, en
b) de pH, in voorkomend geval, van alle bestanddelen die zijn ingedeeld voor huidcorrosie, huidirritatie, oogletsel of oogirritatie, hetzij zuur, hetzij neutraal, hetzij basisch is, en
c) de groep van onderling uitwisselbare bestanddelen niet meer dan vijf bestanddelen bevat, en
d) voor alle mogelijke combinaties van het uiteindelijk gevormde mengsel op basis van de bestanddelen die in de groep van onderling uitwisselbare bestanddelen zijn opgenomen, de in deel B, punt 2, bedoelde identificatie van de gevaren en aanvullende informatie identiek zijn.
3.5.1. Naam van de groep van onderling uitwisselbare bestanddelen en identificatie van de gegroepeerde bestanddelen
Een groep van onderling uitwisselbare bestanddelen krijgt een naam die overeenstemt met de technische functie(s) van de gegroepeerde bestanddelen met het oog waarop deze in het mengsel zijn opgenomen.
Elk bestanddeel in een groep van onderling uitwisselbare bestanddelen wordt geïdentificeerd overeenkomstig punt 3.2.1 of 3.2.2, naargelang het geval.
3.5.2. Concentratie en concentratiebereik van gegroepeerde bestanddelen
In afwijking van punt 3.4, eerste alinea, moeten indieners voor bestanddelen die in een groep van onderling uitwisselbare bestanddelen zijn opgenomen, de in de punten 3.4.1 en 3.4.2 bedoelde informatie verstrekken met betrekking tot de totale concentratie van alle bestanddelen in het mengsel die in de groep van onderling uitwisselbare bestanddelen zijn opgenomen.
Wanneer in een groep van onderling uitwisselbare bestanddelen opgenomen mengselbestanddelen overeenkomstig deze verordening in ten minste één van de in punt 3.4.1 opgesomde gevarencategorieën zijn ingedeeld, moet de totale concentratie van de bestanddelen in het mengsel die in een groep van onderling uitwisselbare bestanddelen zijn opgenomen, worden uitgedrukt in exacte percentages, in afnemende volgorde per massa of volume. Als alternatief hiervoor mag percentagebereik worden ingediend overeenkomstig tabel 1 in dat punt.
De totale concentratie van de gevaarlijke bestanddelen in het mengsel die in een groep van onderling uitwisselbare bestanddelen zijn opgenomen en die niet in een van de in punt 3.4.1 vermelde gevarencategorieën zijn ingedeeld, en de totale concentratie van de geïdentificeerde bestanddelen in het mengsel die in een groep van onderling uitwisselbare bestanddelen zijn opgenomen en die niet als gevaarlijk zijn ingedeeld, worden overeenkomstig tabel 2 in punt 3.4.2 uitgedrukt als een percentagebereik in afnemende volgorde per massa of volume. Als alternatief hiervoor mogen exacte percentages worden verstrekt.
3.6. Mengsels die overeenstemmen met standaardformules
In afwijking van de punten 3.2, 3.3 en 3.4 geldt, voor een mengsel waarvan de samenstelling overeenstemt met een in deel D gespecificeerde standaardformule, waarbij de indeling van het mengsel niet verandert naargelang de concentraties van de bestanddelen variëren binnen de in de standaardformule gespecificeerde percentagebereiken, dat:
— indien de informatie over de samenstelling in de standaardformule, samen met de in de punten 3.2 tot en met 3.4 gespecificeerde informatie over de identiteit en de concentratie van de niet in de standaardformule aangegeven bestanddelen, niet minder gedetailleerd is dan die welke is vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006, de identiteit en de concentratie van een of meer van de bestanddelen van het mengsel mogen worden ingediend zoals gespecificeerd in de standaardformule voor de in die formule genoemde bestanddelen en zoals gespecificeerd in de punten 3.2 tot en met 3.4 voor de overige bestanddelen;
— indien de onder het vorige streepje bedoelde informatie minder gedetailleerd is dan die welke is vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006, de informatie over de identiteit en de concentratie van alle bestanddelen van het mengsel zoals vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 moet worden verstrekt.
3.7. Brandstoffen
```

### eu-clp-regulation-1272-2008 p-8c3060d60e34dc17dfd0e9fa (cited by lk-12ddbbbc-e58f-4f0e-af7d-a59517ca185f, lk-8f8c31b0-5ef5-45eb-8e22-2eeb6f42b17b, lk-b91a8e55-aa39-4b8c-82f5-a7167df88d91, lk-e2f0a565-ef1f-42db-983d-5b0405e4ad1b)

```text
In afwijking van de punten 3.2, 3.3 en 3.4 mogen voor de in tabel 3 opgesomde brandstoffen de identiteit en de concentratie van de bestanddelen van het mengsel zoals vermeld op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 worden ingediend. De identiteit en de concentratie van elk ander bekend bestanddeel moeten eveneens worden ingediend.
Tabel 3
Lijst van brandstoffen
Brandstof | Productomschrijving
Benzine EN228 | Brandstoffen voor automobielen — ongelode benzine
Benzine E85 | Brandstoffen voor automobielen — ethanol (E85) — brandstof voor automobielen
Alkylaatbenzine | Motorbrandstoffen — speciale benzine voor motorwerktuigen
Lpg | Als brandstof gebruikt vloeibaar petroleumgas
LNG | Als brandstof gebruikt vloeibaar aardgas
Dieselbrandstof | Brandstoffen voor automobielen — dieselmotorbrandstoffen met/zonder biobrandstof
Paraffinehoudende dieselbrandstoffen (bv. GTL, BTL of HVO) | Brandstoffen voor automobielen — paraffinehoudende dieselbrandstof afkomstig van synthese en waterstofbehandeling
Stookolie | Vloeibare minerale brandstoffen met de kenmerken van stookolie voor huishoudelijk gebruik
MK 1-diesel | Brandstoffen voor automobielen — dieselolie van milieuklassen 1 en 2 voor hogesnelheidsdieselmotoren
Vliegtuigbrandstoffen | Vliegtuigbrandstoffen voor turbine- en zuigermotoren
Kerosine — paraffine voor verlichting | Paraffinelampolie typen B en C
Zware stookolie | Alle soorten zware stookolie
Scheepsbrandstof | Scheepsbrandstoffen, met of zonder biodiesel
Methylesters van vetzuren (FAME) — diesel B100 | Methylesters van vetzuren (FAME) voor gebruik in dieselmotoren en verwarmingstoepassingen
3.8. Indeling van mengselbestanddelen
De indeling voor de gevolgen voor de gezondheid en de fysische effecten (gevarenklassen, gevarencategorieën en gevarenaanduidingen) van de overeenkomstig punt 3.3 geïdentificeerde en in het mengsel aanwezige stoffen moet worden verstrekt. Dit omvat de indeling voor ten minste alle overeenkomstig bijlage II, punt 3.2.1, bij Verordening (EG) nr. 1907/2006 op het veiligheidsinformatieblad van het mengsel en op het veiligheidsinformatieblad van elk in het mengsel aanwezig MIM aangegeven stoffen. Voor overeenkomstig punt 3.3 geïdentificeerde MIM’s waarvoor de indiener geen toegang heeft tot de volledige samenstelling van het MIM, moet daarnaast ook de indeling voor de gevolgen voor de gezondheid en de fysische effecten van het MIM worden verstrekt.
```

### eu-clp-regulation-1272-2008 p-1e3c33b0d9b429167a74978f (context by lk-167b7f62-2d48-4e31-b527-6996b46e7c9e)

```text
007-015-00-1 | O-ethylhydroxylamine | 402-030-3 | 624-86-2 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * STOT RE 1 Eye Irrit. 2 Skin Sens. 1 Aquatic Acute 1 | H225 H331 H311 H301 H372 ** H319 H317 H400 | GHS02 GHS06 GHS08 GHS09 Dgr | H225 H331 H311 H301 H372 ** H319 H317 H400
007-016-00-7 | butylnitriet | 208-862-1 | 544-16-1 | Flam. Liq. 2 Acute Tox. 3 * Acute Tox. 3 * | H225 H331 H301 | GHS02 GHS06 Dgr | H225 H331 H301
007-017-00-2 | isobutylnitriet | 208-819-7 | 542-56-3 | Flam. Liq. 2 Carc. 1B Muta. 2 Acute Tox. 4 * Acute Tox. 4 * | H225 H350 H341 H332 H302 | GHS02 GHS08 GHS07 Dgr | H225 H350 H341 H332 H302
007-018-00-8 | sec-butylnitriet | 213-104-8 | 924-43-6 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * | H225 H332 H302 | GHS02 GHS07 Dgr | H225 H332 H302
007-019-00-3 | tert-butylnitriet | 208-757-0 | 540-80-7 | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * | H225 H332 H302 | GHS02 GHS07 Dgr | H225 H332 H302
007-020-00-9 | pentylnitriet; [1] „amylnitriet”, mengsel van isomeren [2] | 207-332-7 [1] 203-770-8 [2] | 463-04-7 [1] 110-46-3 [2] | Flam. Liq. 2 Acute Tox. 4 * Acute Tox. 4 * | H225 H332 H302 | GHS02 GHS07 Dgr | H225 H332 H302
007-021-00-4 | hydrazobenzeen; 1,2-difenylhydrazine | 204-563-5 | 122-66-7 | Carc. 1B Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H302 H400 H410 | GHS08 GHS07 GHS09 Dgr | H350 H302 H410
007-022-00-X | hydrazinebis(3-carboxy-4-hydroxybenzeensulfonaat) | 405-030-1 | — | Carc. 1B Acute Tox. 4 * Skin Corr. 1B Skin Sens. 1 Aquatic Chronic 3 | H350 H302 H314 H317 H412 | GHS08 GHS05 GHS07 Dgr | H350 H302 H314 H317 H412
007-023-00-5 | natrium-3,5-bis(3-(2,4-di-tert-pentylfenoxy)propylcarbamoyl)benzeensulfonaat | 405-510-0 | — | Skin Irrit. 2 Skin Sens. 1 | H315 H317 | GHS07 Wng | H315 H317
007-024-00-0 | 2-(decylthio)ethylammoniumchloride | 405-640-8 | 36362-09-1 | STOT RE 2 * Skin Irrit. 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H373 ** H315 H318 H400 H410 | GHS08 GHS05 GHS09 Dgr | H373 ** H315 H318 H410
007-025-00-6 | (4-hydrazinofenyl)-N-methylmethaansulfonamidehydrochloride | 406-090-1 | 81880-96-8 | Muta. 2 Acute Tox. 3 * STOT RE 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H341 H301 H372 ** H317 H400 H410 | GHS06 GHS08 GHS09 Dgr | H341 H301 H372 ** H317 H410
007-026-00-1 | oxo-((2,2,6,6-tetramethylpiperidine-4-yl)amino)carbonylacetohydrazide | 413-230-5 | 122035-71-6 | Eye Dam. 1 Skin Sens. 1 | H318 H317 | GHS05 GHS07 Dgr | H318 H317
007-027-00-7 | 1,6-bis(3,3-bis((1-methylpentylidenimino)propyl)ureïdo)hexaan | 420-190-2 | 771478-66-1 | Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Skin Corr. 1B Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H312 H302 H373 ** H314 H317 H400 H410 | GHS08 GHS05 GHS07 GHS09 Dgr | H312 H302 H373 ** H314 H317 H410
007-028-00-2 | hydroxylammoniumnitraat | 236-691-2 | 13465-08-2 | Expl. 1.1 **** Carc. 2 Acute Tox. 3 * Acute Tox. 4 * STOT RE 2 * Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 | H201 H351 H311 H302 H373** H319 H315 H317 H400 | GHS01 GHS06 GHS08 GHS09 Dgr | H201 H351 H311 H302 H373** H319 H315 H317 H400
007-029-00-8 | diëthyldimethylammoniumhydroxide | 419-400-5 | 95500-19-9 | Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A | H312 H302 H314 | GHS05 GHS07 Dgr | H312 H302 H314
▼M23
007-030-00-3 | salpeterzuur … % [C ≤ 70 %] | 231-714-2 | 7697-37-2 | Ox. Liq. 3 Acute Tox. 3 Skin Corr. 1A | H272 H331 H314 | GHS03 GHS06 GHS05 Dgr | H272 H331 H314 | EUH071 | Ox. Liq. 3; H272: C ≥ 65 % inademing: ATE = 2,65 mg/l (dampen) Skin Corr. 1A; H314: C ≥ 20 % Skin Corr. 1B; H314: 5 % ≤ C < 20 % | B
▼M16
008-001-00-8 | zuurstof | 231-956-9 | 7782-44-7 | Ox. Gas 1 Press. Gas | H270 | GHS03 GHS04 Dgr | H270 | | | U
008-003-00-9 | waterstofperoxide in oplossing … % | 231-765-0 | 7722-84-1 | Ox. Liq. 1 Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A | H271 H332 H302 H314 | GHS03 GHS05 GHS07 Dgr | H271 H332 H302 H314 | | Ox. Liq. 1; H271: C ≥70 %**** Ox. Liq. 2; H272: 50 % ≤ C < 70 % **** * Skin Corr. 1A; H314: C ≥ 70 % Skin Corr. 1B; H314: 50 % ≤ C < 70 % Skin Irrit. 2; H315: 35 % ≤ C < 50 % Eye Dam. 1; H318: 8 % ≤ C < 50 % Eye Irrit. 2; H319: 5 % ≤ C< 8 % STOT SE 3; H335; C ≥ 35 % | B
```

### eu-clp-regulation-1272-2008 p-eda422f2117a34b7debd7e73 (cited by lk-167b7f62-2d48-4e31-b527-6996b46e7c9e)

```text
009-001-00-0 | fluor | 231-954-8 | 7782-41-4 | Press. Gas Ox. Gas 1 Acute Tox. 2 * Skin Corr. 1A | H270 H330 H314 | GHS04 GHS03 GHS06 GHS05 Dgr | H270 H330 H314
009-002-00-6 | waterstoffluoride | 231-634-8 | 7664-39-3 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Skin Corr. 1A | H330 H310 H300 H314 | GHS06 GHS05 Dgr | H330 H310 H300 H314
009-003-00-1 | waterstoffluorideoplossing … % | 231-634-8 | 7664-39-3 | Acute Tox. 2 * Acute Tox. 1 Acute Tox. 2 * Skin Corr. 1A | H330 H310 H300 H314 | GHS06 GHS05 Dgr | H330 H310 H300 H314 | | Skin Corr. 1A; H314: C ≥ 7 % Skin Corr. 1B; H314: 1 % ≤ C< 7 % Eye Irrit. 2; H319: 0,1 % ≤C < 1 % | B
009-004-00-7 | natriumfluoride | 231-667-8 | 7681-49-4 | Acute Tox. 3 * Eye Irrit. 2 Skin Irrit. 2 | H301 H319 H315 | GHS06 Dgr | H301 H319 H315 | EUH032
009-005-00-2 | kaliumfluoride | 232-151-5 | 7789-23-3 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H331 H311 H301 | GHS06 Dgr | H331 H311 H301
009-006-00-8 | ammoniumfluoride | 235-185-9 | 12125-01-8 | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H331 H311 H301 | GHS06 Dgr | H331 H311 H301
009-007-00-3 | natriumbifluoride; natriumwaterstofdifluoride; | 215-608-3 | 1333-83-1 | Acute Tox. 3 * Skin Corr. 1B | H301 H314 | GHS06 GHS05 Dgr | H301 H314 | | *Skin Corr. 1B; H314: C ≥ 1 % Skin Irrit. 2; H315: 0,1 % ≤ C < % Eye Irrit. 2; H319: 0,1 % ≤ C < 1 %
009-008-00-9 | natriumbifluoride; kaliumwaterstofdifluoride; | 232-156-2 | 7789-29-9 | Acute Tox. 3 * Skin Corr. 1B | H301 H314 | GHS06 GHS05 Dgr | H301 H314 | | * Skin Corr. 1B; H314: C ≥ 1 % Skin Irrit. 2; H315: 0,1 % ≤ C < 1 % Eye Irrit. 2; H319: 0,1 % ≤ C < 1 %
009-009-00-4 | ammoniumbifluoride; ammoniumwaterstofdifluoride; | 215-676-4 | 1341-49-7 | Acute Tox. 3 * Skin Corr. 1B | H301 H314 | GHS06 GHS05 Dgr | H301 H314 | | * Skin Corr. 1B; H314: C ≥ 1 % Skin Irrit.2; H315: 0,1 % ≤ C < 1 % Eye Irrit. 2; H319: 0,1 % ≤ C < 1 %
009-010-00-X | tetrafluorboorzuur … % | 240-898-3 | 16872-11-0 | Skin Corr. 1B | H314 | GHS05 Dgr | H314 | | Skin Corr. 1B; H314: C ≥ 25 % Skin Irrit. 2; H315: 10 % ≤ C < 25 % Eye Irrit. 2; H319: 10 % ≤ C < 25 % | B
009-011-00-5 | hexafluorkiezelzuur … % | 241-034-8 | 16961-83-4 | Skin Corr. 1B | H314 | GHS05 Dgr | H314 | | | B
009-012-00-0 | alkalihexafluorosilicaten(Na); [1] alkalihexafluorosilicaten(K); [2] alkalihexafluorosilicaten(NH4) [3] | 240-934-8 [1] 240-896-2 [2] 240-968-3 [3] | 16893-85-9 [1] 16871-90-2 [2] 16919-19-0 [3] | Acute Tox. 3 * Acute Tox. 3 * Acute Tox. 3 * | H331 H311 H301 | GHS06 Dgr | H331 H311 H301 | | * | A
009-013-00-6 | fluorosilicaten, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 4 * | H302 | GHS07 Wng | H302 | | * | A
009-014-00-1 | loodhexafluorosilicaat | 247-278-1 | 25808-74-6 | Repr. 1A Acute Tox. 4 * Acute Tox. 4 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H360Df H332 H302 H373 ** H400 H410 | GHS08 GHS07 GHS09 Dgr | H360Df H332 H302 H373 ** H410 | | | 1
009-015-00-7 | sulfuryldifluoride | 220-281-5 | 2699-79-8 | Press. Gas Acute Tox. 3 * STOT RE 2 * Aquatic Acute 1 | H331 H373 ** H400 | GHS04 GHS06 GHS08 GHS09 Dgr | H331 H373 ** H400 | | | U
009-016-00-2 | trinatriumhexafluoraluminaat [1] trinatriumhexafluoraluminaat (kryoliet) [2] | 237-410-6 [1] 239-148-8 [2] | 13775-53-6 [1] 15096-52-3 [2] | STOT RE 1 Acute Tox. 4 Aquatic Chronic 2 | H372 H332 H411 | GHS07 GHS08 GHS09 Dgr | H372 H332 H411
009-017-00-8 | kalium-μ-fluor-bis(triëthylaluminium) | 400-040-2 | 12091-08-6 | Flam. Sol. 1 Water-react. 1 Skin Corr. 1A Acute Tox. 4 * | H228 H270 H314 H332 | GHS02 GHS05 GHS07 Dgr | H228 H270 H314 H332 | EUH014 | | T
009-018-00-3 | magnesiumhexafluorosilicaat | 241-022-2 | 16949-65-8 | Acute Tox. 3 * | H301 | GHS06 Dgr | H301 | | *
011-001-00-0 | natrium | 231-132-9 | 7440-23-5 | Water-react. 1 Skin Corr. 1B | H260 H314 | GHS02 GHS05 Dgr | H260 H314 | EUH014
011-002-00-6 | natriumhydroxide; bijtende soda | 215-185-5 | 1310-73-2 | Skin Corr. 1A | H314 | GHS05 Dgr | H314 | | Skin Corr. 1A; H314: C ≥ 5 % Skin Corr. 1B; H314 2 % ≤ C < 5 % Skin Irrit. 2; H315: 0,5 % ≤ C < 2 % Eye Irrit.2; H319: 0,5 % ≤ C < 2 %
```

### eu-clp-regulation-1272-2008 p-ac7bd539af361c648636e0a7 (context by lk-167b7f62-2d48-4e31-b527-6996b46e7c9e)

```text
011-003-00-1 | natriumperoxide | 215-209-4 | 1313-60-6 | Ox. Sol. 1 Skin Corr. 1A | H271 H314 | GHS03 GHS05 Dgr | H271 H314
011-004-00-7 | natriumazide | 247-852-1 | 26628-22-8 | Acute Tox. 2 * Aquatic Acute 1 Aquatic Chronic 1 | H300 H400 H410 | GHS06 GHS09 Dgr | H300 H400 H410 | EUH032
011-005-00-2 | natriumcarbonaat | 207-838-8 | 497-19-8 | Eye Irrit. 2 | H319 | GHS07 Wng | H319
011-006-00-8 | natriumcyanaat | 213-030-6 | 917-61-3 | Acute Tox. 4 * Aquatic Chronic 3 | H302 H412 | GHS07 Wng | H302 H412
011-007-00-3 | propoxycarbazonnatrium | — | 181274-15-7 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410 | | M = 10
012-001-00-3 | magnesiumpoeder (pyrofoor) | 231-104-6 | 7439-95-4 | Water-react. 1 Pyr. Sol. 1 | H260 H250 | GHS02 Dgr | H260 H250 | | | T
012-002-00-9 | magnesium, poeder of draaisel | 231-104-6 | — | Flam. Sol. 1 Water-react. 2 Self-heat. 1 | H228 H261 H252 | GHS02 Dgr | H228 H261 H252 | | | T
012-003-00-4 | magnesiumalkylen | — | — | Pyr. Liq. 1 Water-react. 1 Skin Corr. 1B | H250 H260 H314 | GHS02 GHS05 Dgr | H250 H260 H314 | EUH014 | | A
012-004-00-X | aluminium-magnesium-carbonaat-hydroxide-perchloraat-hydraat | 422-150-1 | — | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
013-001-00-6 | aluminiumpoeder (pyrofoor) | 231-072-3 | 7429-90-5 | Water-react. 2 Pyr. Sol. 1 | H261 H250 | GHS02 Dgr | H261 H250 | | | T
013-002-00-1 | aluminiumpoeder (gestabiliseerd) | 231-072-3 | 7429-90-5 | Water-react. 2 Flam. Sol. 1 | H261 H228 | GHS02 Dgr | H261 H228 | | | T
013-003-00-7 | aluminiumchloride, watervrij | 231-208-1 | 7446-70-0 | Skin Corr. 1B | H314 | GHS05 Dgr | H314
013-004-00-2 | aluminiumalkylen | — | — | Pyr. Liq. 1 Water-react. 1 Skin Corr. 1B | H250 H260 H314 | GHS02 GHS05 Dgr | H250 H260 H314 | EUH014 | | A
013-005-00-8 | diëthyl(ethyldimethylsilanolato)aluminium | 401-160-8 | 55426-95-4 | Water-react. 1 Pyr. Liq. 1 Skin Corr. 1A | H260 H250 H314 | GHS02 GHS05 Dgr | H260 H250 H314 | EUH014
013-006-00-3 | (ethyl-3-oxobutanoato-O'1,O'3)(2-dimethylaminoëthanolato)(1-methoxy-2-propanolato)aluminium(III), gedimeriseerd | 402-370-2 | — | Flam. Liq. 3 Eye Dam. 1 | H226 H318 | GHS02 GHS05 Dgr | H226 H318
013-007-00-9 | poly(oxo(2-butoxyethyl-3-oxobutanoato-O'1,O'3)aluminium) | 403-430-0 | — | Eye Dam. 1 | H318 | GHS05 Dgr | H318
013-008-00-4 | di-n-octylaluminiumjodide | 408-190-0 | 7585-14-0 | Pyr. Liq. 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H250 H314 H400 H410 | GHS02 GHS05 GHS09 Dgr | H250 H314 H410 | EUH014
013-009-00-X | natrium((n-butyl)x(ethyl)y-1,5-dihydro)aluminaat) x = 0,5 y = 1,5 | 418-720-2 | — | Flam. Sol. 1 Water-react. 1 Pyr. Sol. 1 Acute Tox. 4 * Skin Corr. 1A | H228 H260 H250 H332 H314 | GHS02 GHS05 GHS07 Dgr | H228 H260 H250 H332 H314 | EUH014 | | T
013-010-00-5 | hydroxyaluminiumbis(2,4,8,10-tetra-tert-butyl-6-hydroxy-12H-dibenzo[d,g][1.3.2]dioxafosfocine-6-oxide) | 430-650-4 | 151841-65-5 | Aquatic Chronic 2 | H411 | GHS09 | H411
▼M31
```

### eu-clp-regulation-1272-2008 p-f62411c3a343332d03ac7104 (context by lk-8f8c31b0-5ef5-45eb-8e22-2eeb6f42b17b, lk-962d7429-cdf9-4c38-9eea-b4f3cd95fd35, lk-e2f0a565-ef1f-42db-983d-5b0405e4ad1b)

```text
4. INDIENING ACTUALISEREN
4.1. Voorwaarden voor het actualiseren van de indiening
Wanneer een van de volgende wijzigingen van toepassing is op een mengsel in een individuele of gegroepeerde indiening, moeten de indieners een geactualiseerde indiening verstrekken vóór dat aldus gewijzigde mengsel in de handel wordt gebracht:
— wanneer de productidentificatie of de UFI van het mengsel is gewijzigd;
— wanneer de indeling van het mengsel voor gezondheids- of fysische gevaren is gewijzigd;
— wanneer relevante nieuwe toxicologische informatie over de gevaarlijke eigenschappen van het mengsel of de bestanddelen daarvan beschikbaar wordt, die in rubriek 11 van het veiligheidsinformatieblad vereist is;
— indien een wijziging van de samenstelling van het mengsel voldoet aan een van de volgende voorwaarden:
a) toevoeging, vervanging of weglating van een of meer bestanddelen van het mengsel die overeenkomstig punt 3.3 moeten worden vermeld;
b) een wijziging in de concentratie van een bestanddeel van het mengsel die buiten het concentratiebereik van de oorspronkelijke indiening valt;
c) de exacte concentratie van een bestanddeel was overeenkomstig punt 3.4.1 of 3.4.2 verstrekt en een wijziging in die concentratie die buiten de grenswaarden in tabel 4 valt, doet zich voor.
In afwijking van de eerste alinea, vierde streepje, geldt het volgende:
a) een geactualiseerde indiening voor mengsels met een samenstelling die overeenstemt met een van de in deel D gespecificeerde standaardformules is alleen vereist wanneer de samenstelling van het mengsel zodanig wordt gewijzigd dat de samenstelling van het mengsel niet langer overeenstemt met de standaardformule;
b) voor mengsels waarvoor de informatie over de samenstelling overeenkomstig punt 3.6 of 3.7 op basis van het veiligheidsinformatieblad is verstrekt, is een geactualiseerde indiening vereist wanneer rubriek 3 van het veiligheidsinformatieblad is bijgewerkt.
Tabel 4
Variaties van de concentratie van bestanddelen waardoor een actualisering van de indiening vereist is
Exacte concentratie van het bestanddeel in het mengsel (%) | Variaties (±) ten opzichte van de oorspronkelijke concentratie van het bestanddeel waardoor een actualisering van de indiening vereist is
> 25-≤ 100 | 5 %
> 10-≤ 25 | 10 %
> 2,5-≤ 10 | 20 %
≤ 2,5 | 30 %
```

### eu-clp-regulation-1272-2008 p-2fc3ca0934eb7c25472d74b9 (cited by lk-962d7429-cdf9-4c38-9eea-b4f3cd95fd35)

```text
Wanneer geurstoffen uit een gegroepeerde indiening wijzigen, moet de in punt 3.1 vereiste lijst van mengsels en de geurstoffen die zij bevatten, worden bijgewerkt.
4.2. Inhoud van de geactualiseerde indiening
De geactualiseerde indiening moet een herziene versie van de vorige indiening bevatten met daarin de nieuwe beschikbare informatie zoals beschreven in punt 4.1.
DEEL C
INDIENINGSFORMAAT
1. INDIENINGSFORMAAT
1.1. Indieningsformaat
De informatie moet bij de overeenkomstig artikel 45 aangewezen organen worden ingediend in een formaat dat door het Agentschap ter beschikking wordt gesteld. Het indieningsformaat omvat de volgende elementen:
1.2. Identificatie van het mengsel, van de indiener en van het contactpunt
Productidentificatie:
— volledige handelsnaam of handelsnamen van het product (in het geval van een gegroepeerde indiening moeten alle productidentificaties worden vermeld);
— andere namen, synoniemen;
— unieke formule-identificatie(s) (UFI);
— andere identificatiegegevens (vergunningsnummer, productcodes van het bedrijf).
Gegevens van de indiener en het contactpunt:
— naam;
— volledig adres;
— telefoonnummer;
— e‐mailadres.
Contactgegevens voor snelle toegang tot aanvullende productinformatie (24 uur per dag, zeven dagen per week). Alleen voor beperkte indiening:
```

### eu-clp-regulation-1272-2008 p-5f625a02e8f7e4a39e95ab47 (context by lk-962d7429-cdf9-4c38-9eea-b4f3cd95fd35)

```text
— naam;
— telefoonnummer (24 uur per dag, zeven dagen per week bereikbaar);
— e‐mailadres.
1.3. Indeling van het mengsel, etiketteringselementen en toxicologie
Indeling van het mengsel en etiketteringselementen:
— gevarenklasse en –categorie;
— gevarenpictogramcodes (bijlage V);
— signaalwoord;
— gevarenaanduidingscodes, met inbegrip van aanvullende gevareninformatiecodes (bijlage III);
— veiligheidsaanbevelingscodes (bijlage IV).
Toxicologische informatie:
— beschrijving van de toxiciteit van het mengsel of de bestanddelen daarvan (zoals overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist in rubriek 11 van het veiligheidsinformatieblad).
Aanvullende informatie over het mengsel:
— kleur(en);
— de pH, indien beschikbaar, van het mengsel zoals geleverd of, indien het mengsel een vaste stof is, de pH van een waterige vloeistof of oplossing met een bepaalde concentratie. De concentratie van het testmengsel in water moet worden aangegeven. Als de pH niet beschikbaar is, moeten de redenen daarvoor worden opgegeven;
— fysische toestand;
— verpakking (type(n) en grootte(n));
— beoogd gebruik (productcategorie);
— gebruik (door consumenten, beroepsmatig gebruik, industrieel gebruik).
1.4. Informatie over de bestanddelen van mengsels en groepen van onderling uitwisselbare bestanddelen
```

### eu-clp-regulation-1272-2008 p-38e1c176aa5503e054ec88d5 (context by lk-b1c6e8f4-93d6-4ea7-8fb4-f0c3f72c6e0d)

```text
029-016-00-6 | koper(II)oxide | 215-269-1 | 1317-38-0 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410 | | M = 100 M = 10
029-017-00-1 | dikoperchloridetrihydroxide | 215-572-9 | 1332-65-6 | Acute Tox. 4 Acute Tox. 3 Aquatic Acute 1 Aquatic Chronic 1 | H332 H301 H400 H410 | GHS06 GHS09 Dgr | H332 H301 H410 | | inademing: ATE = 2,83 mg/l (stofdeeltjes of nevels) oraal: ATE = 299 mg/kg lichaamsgewicht M = 10 M = 10
029-018-00-7 | tetrakoperhexahydroxidesulfaat; [1] tetrakoperhexahydroxidesulfaathydraat [2] | 215-582-3 [1] 215-582-3 [2] | 1333-22-8 [1] 12527-76-3 [2] | Acute Tox. 4 Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410 | | oraal: ATE = 500 mg/kg lichaamsgewicht M = 10 M = 10
▼M36
029-019-01-X | koperschilfers (gecoat met alifatisch zuur) | | | Acute Tox. 3 Acute Tox. 4 Eye Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H331 H302 H319 H400 H410 | GHS06 GHS09 Dgr | H331 H302 H319 H410 | | inademing: ATE = 0,733 mg/l (stofdeeltjes of nevels) oraal: ATE = 500 mg/kg lg M = 10 M = 1
▼M29
029-020-00-8 | koper(II)carbonaat--koper(II)hydroxide (1:1) | 235-113-6 | 12069-69-1 | Acute Tox. 4 Acute Tox. 4 Eye Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H332 H302 H319 H400 H410 | GHS07 GHS09 Wng | H332 H302 H319 H410 | | inademing: ATE = 1,2 mg/l (stofdeeltjes of nevels) oraal: ATE = 500 mg/kg lichaamsgewicht M = 10 M = 10
029-021-00-3 | koperdihydroxide; koper(II)hydroxide | 243-815-9 | 20427-59-2 | Acute Tox. 2 Acute Tox. 4 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H330 H302 H318 H400 H410 | GHS06 GHS05 GHS09 Dgr | H330 H302 H318 H410 | | inademing: ATE = 0,47 mg/l (stofdeeltjes of nevels) oraal: ATE = 500 mg/kg lichaamsgewicht M = 10 M = 10
029-022-00-9 | Bordeauxse pap; reactieproducten van kopersulfaat met calciumdihydroxide | — | 8011-63-0 | Acute Tox. 4 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H332 H318 H400 H410 | GHS07 GHS05 GHS09 Dgr | H332 H318 H410 | | inademing: ATE = 1,97 mg/l (stofdeeltjes of nevels) M = 10 M = 1
029-023-00-4 | kopersulfaat-pentahydraat | 231-847-6 | 7758-99-8 | Acute Tox. 4 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H318 H400 H410 | GHS07 GHS05 GHS09 Dgr | H302 H318 H410 | | oraal: ATE = 481 mg/kg lichaamsgewicht M = 10 M = 1
▼M36 —————
▼M23
029-025-00-5 | bis(N-hydroxy-N-nitrosocyclohexylaminato-O,O’)koper; bis(N-cyclohexyldiazeniumdioxy)koper; [Cu-HDO] | 239-703-4 | 312600-89-8 15627-09-5 | Flam. Sol. 1 Acute Tox. 4 STOT RE 2 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H228 H302 H373 (lever) H318 H400 H410 | GHS02 GHS07 GHS08 GHS05 GHS09 Dgr | H228 H302 H373 (lever) H318 H410 | | oraal: ATE = 360 mg/kg lichaamsgewicht M = 1 M = 1
▼M36
029-026-00-0 | koper; [specifieke oppervlakte > 0,67 mm2/mg] | 231-159-6 | 7440-50-8 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410 | | M = 10 M = 1
▼M16
030-001-00-1 | zinkpoeder — zinkstof (pyrofoor) | 231-175-3 | 7440-66-6 | Water-react. 1 Pyr. Sol. 1 Aquatic Acute 1 Aquatic Chronic 1 | H260 H250 H400 H410 | GHS02 GHS09 Dgr | H260 H250 H410 | | | T
030-001-01-9 | zinkpoeder — zinkstof (gestabiliseerd) | 231-175-3 | 7440-66-6 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
030-003-00-2 | zinkchloride | 231-592-0 | 7646-85-7 | Acute Tox. 4 * Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H302 H314 H400 H410 | GHS05 GHS07 GHS09 Dgr | H302 H314 H410 | | STOT SE 3; H335: C ≥ 5 %
030-004-00-8 | dimethylzink; [1] diëthylzink [2] | 208-884-1 [1] 209-161-3 [2] | 544-97-8 [1] 557-20-0 [2] | Pyr. Liq. 1 Water-react. 1 Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H250 H260 H314 H400 H410 | GHS02 GHS05 GHS09 Dgr | H250 H260 H314 H410 | EUH014
```

### eu-clp-regulation-1272-2008 p-d0494d9ac4fd4a532938c27c (cited by lk-b1c6e8f4-93d6-4ea7-8fb4-f0c3f72c6e0d)

```text
030-005-00-3 | diamminediisocyanatozink | 401-610-3 | — | Acute Tox. 4 * Eye Dam. 1 Resp. Sens. 1 Skin Sens. 1 Aquatic Acute 1 | H302 H318 H334 H317 H400 | GHS05 GHS08 GHS07 GHS09 Dgr | H302 H318 H334 H317 H400
030-006-00-9 | zinksulfaat (gehydrateerd) (mono-, hexa- en heptahydraat); [1] zinksulfaat (watervrij) [2] | 231-793-3 [1] 231-793-3 [2] | 7446-19-7 [1] 7733-02-0 [2] | Acute Tox. 4 * Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H318 H400 H410 | GHS05 GHS07 GHS09 Dgr | H302 H318 H410
030-007-00-4 | bis(3,5-di-tert-butylsalicylato-O 1,O 2)zink | 403-360-0 | 42405-40-3 | Flam. Sol. 1 Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H228 H302 H400 H410 | GHS02 GHS07 GHS09 Dgr | H228 H302 H410 | | | T
030-008-00-X | hydroxo(2-(benzeensulfonamido)benzoato)zink(II) | 403-750-0 | 113036-91-2 | Acute Tox. 4 * Aquatic Chronic 2 | H332 H411 | GHS07 GHS09 Wng | H332 H411
030-009-00-5 | zink-bis(4-(n-octyloxycarbonylamino)salicylaat)-dihydraat | 417-130-2 | — | Eye Dam. 1 Aquatic Chronic 2 | H318 H411 | GHS05 GHS09 Dgr | H318 H411
030-010-00-0 | 2-dodec-1-enylbutaandizuur, 4-methylester zinkzout | 430-740-3 | — | Aquatic Chronic 2 | H411 | GHS09 | H411
030-011-00-6 | trizinkbis(orthofosfaat) | 231-944-3 | 7779-90-0 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
030-012-00-1 | aluminium-magnesium-zink-carbonaat-hydroxide | 423-570-6 | 169314-88-9 | Aquatic Chronic 4 | H413 | | H413
030-013-00-7 | zinkoxide | 215-222-5 | 1314-13-2 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
030-015-00-8 | tetrazink(2+)bis(hexacyanokobalt(3+))diacetaat | 440-060-9 | — | Aquatic Chronic 2 | H411 | GHS09 | H411
▼M11
031-001-00-4 | galliumarsenide | 215-114-8 | 1303-00-0 | Repr. 1B Carc. 1B STOT RE 1 | H360F H350 H372 (ademhalingssysteem en hematopoëtisch systeem) | GHS08 Dgr | H360F H350 H372 (ademhalingssysteem en hematopoëtisch systeem)
▼M16
033-001-00-X | arseen | 231-148-6 | 7440-38-2 | Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H301 H410
033-002-00-5 | arseenverbindingen, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H400 H410 | GHS06 GHS09 Dgr | H331 H301 H410 | | * | A1
033-003-00-0 | diarseentrioxide; arseentrioxide | 215-481-4 | 1327-53-3 | Carc. 1A Acute Tox. 2 * Skin Corr. 1B Aquatic Acute 1 Aquatic Chronic 1 | H350 H300 H314 H400 H410 | GHS06 GHS08 GHS05 GHS09 Dgr | H350 H300 H314 H410
033-004-00-6 | diarseenpentaoxide; arseenpentaoxide; arseenoxide | 215-116-9 | 1303-28-2 | Carc. 1A Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H331 H301 H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H331 H301 H410
033-005-00-1 | arseenzuur en zouten daarvan, tenzij elders in deze bijlage vermeld | — | — | Carc. 1A Acute Tox. 3 * Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H350 H331 H301 H400 H410 | GHS06 GHS08 GHS09 Dgr | H350 H331 H301 H410 | | | A
033-006-00-7 | arsine | 232-066-3 | 7784-42-1 | Flam. Gas 1 Press. Gas Acute Tox. 2 * STOT RE 2 * Aquatic Acute 1 Aquatic Chronic 1 | H220 H330 H373 ** H400 H410 | GHS02 GHS04 GHS06 GHS08 GHS09 Dgr | H220 H330 H373 ** H410 | | | U
033-007-00-2 | tert-butylarsine | 423-320-6 | 4262-43-5 | Pyr. Liq. 1 Acute Tox. 2 * | H250 H330 | GHS02 GHS06 Dgr | H250 H330
```

### eu-clp-regulation-1272-2008 p-4600ade59813e454d9e494d6 (context by lk-b1c6e8f4-93d6-4ea7-8fb4-f0c3f72c6e0d)

```text
034-001-00-2 | seleen | 231-957-4 | 7782-49-2 | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 * Aquatic Chronic 4 | H331 H301 H373 ** H413 | GHS06 GHS08 Dgr | H331 H301 H373 ** H413
034-002-00-8 | seleenverbindingen met uitzondering van cadmiumsulfoselenide, tenzij elders in deze bijlage vermeld | — | — | Acute Tox. 3 * Acute Tox. 3 * STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H331 H301 H373** H400 H410 | GHS06 GHS08 GHS09 Dgr | H331 H301 H373** H410 | | | A
034-003-00-3 | natriumseleniet | 233-267-9 | 10102-18-8 | Acute Tox. 2 * Acute Tox. 3 * Skin Sens. 1 Aquatic Chronic 2 | H300 H331 H317 H411 | GHS06 GHS09 Dgr | H300 H331 H317 H411 | EUH031
035-001-00-5 | broom | 231-778-1 | 7726-95-6 | Acute Tox. 2 * Skin Corr. 1A Aquatic Acute 1 | H330 H314 H400 | GHS06 GHS05 GHS09 Dgr | H330 H314 H400
035-002-00-0 | waterstofbromide | 233-113-0 | 10035-10-6 | Press. Gas Skin Corr. 1A STOT SE 3 | H314 H335 | GHS04 GHS05 GHS07 Dgr | H314 H335 | | | U
035-002-01-8 | waterstofbromideoplossing … % | — | — | Skin Corr. 1B STOT SE 3 | H314 H335 | GHS05 GHS07 Dgr | H314 H335 | | Skin Corr. 1B; H314: C ≥ 40 % Skin Irrit. 2; H315: 10 % ≤ C < 40 % Eye Irrit. 2; H319: 10 % ≤ C < 40 % STOT SE 3; H335: C ≥ 10 % | B
035-003-00-6 | kaliumbromaat | 231-829-8 | 7758-01-2 | Ox. Sol. 1 Carc. 1B Acute Tox. 3 * | H271 H350 H301 | GHS03 GHS06 GHS08 Dgr | H271 H350 H301
035-004-00-1 | 2-hydroxyethylammoniumperbromide | 407-440-6 | — | Ox. Sol. 2 **** Acute Tox. 4 * Skin Corr. 1A Skin Sens. 1 Aquatic Acute 1 | H272 H302 H314 H317 H400 | GHS03 GHS05 GHS07 GHS09 Dgr | H272 H302 H314 H317 H400
▼M31
035-005-00-7 | ammoniumbromide | 235-183-8 | 12124-97-9 | Repr. 1B Lact. STOT SE 3 STOT RE 1 Eye Irrit. 2 | H360FD H362 H336 H372 (zenuwstelsel) H319 | GHS08 GHS07 Dgr | H360FD H362 H336 H372 (zenuwstelsel) H319
▼M16
040-001-00-3 | zirkoniumpoeder (pyrofoor) | 231-176-9 | 7440-67-7 | Water-react. 1 Pyr. Sol. 1 | H260 H250 | GHS02 Dgr | H260 H250 | | | T
040-002-00-9 | zirkoniumpoeder, droog (niet-pyrofoor) | — | — | Self-heat. 1 | H251 | GHS02 Dgr | H251 | | | T
040-003-00-4 | reactieproduct van 3,5-di-tert-butylsalicylzuur en zirkoniumoxychloride, gedehydreerd, basisch Zr: DTBS = 1,0: 1,0 tot en met 1.0: 1,5 | 430-610-6 | 226996-19-6 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
042-001-00-9 | molybdeentrioxide | 215-204-7 | 1313-27-5 | Carc. 2 Eye Irrit. 2 STOT SE 3 | H351 H319 H335 | GHS08 GHS07 Wng | H351 H319 H335
042-002-00-4 | tetrakis(dimethylditetradecylammonium)hexa-μ-oxotetra-μ3-oxodi-μ5-oxotetradecaoxoöctamolybdaat(4–) | 404-760-8 | 117342-25-3 | Acute Tox. 3 * Eye Dam. 1 | H331 H318 | GHS06 GHS05 Dgr | H331 H318
042-003-00-X | tetrakis(trimethylhexadecylammonium)hexa-μ-oxotetra-μ3-oxodi-μ5-oxotetradecaoxoöctamolybdaat(4–) | 404-860-1 | 116810-46-9 | Flam. Sol. 1 Eye Dam. 1 Aquatic Acute 1 Aquatic Chronic 1 | H228 H318 H400 H410 | GHS02 GHS05 GHS09 Dgr | H228 H318 H410 | | | T
042-004-00-5 | reactieproduct van ammoniummolybdaat en C12-C24-gediëthoxyleerd alkylamine (1:5-1:3) | 412-780-3 | — | Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 2 | H315 H317 H411 | GHS07 GHS09 Wng | H315 H317 H411
042-005-00-0 | reactiemassa van: mono- en diglycerolen van canolaolie; canolaoliezuuramide van N-[3-(tridecyloxy)propyl]-1,3-propaandiamine, vertakt N,N-diorganodithiocarbamaatmolybdeencomplex | 434-240-6 | — | Skin Sens. 1 Aquatic Chronic 2 | H317 H411 | GHS07 GHS09 Wng | H317 H411
046-001-00-X | tetraämminepalladium(II)waterstofcarbonaat | 425-270-0 | 134620-00-1 | Acute Tox. 4 * STOT RE 2 * Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373** H318 H317 H400 H410 | GHS05 GHS08 GHS07 GHS09 Dgr | H302 H373** H318 H317 H410
```

### eu-clp-regulation-1272-2008 p-b46ee06b21ef0fddb3b726cc (cited by lk-b1c9a0d4-0b0c-4c8f-aab4-7fa33f986329, lk-bf284f5c-2b18-45f1-bf56-000000000013, lk-d0b882ac-6c2a-427c-9655-59c762836bfc)

```text
N; R59 | | Ozone | ►M2 H420 ◄
Noot 1 Voor deze klassen kan de aanbevolen minimumindeling als omschreven in bijlage VI, afdeling 1.2.1.1, worden gebruikt. Gegevens of andere informatie kunnen beschikbaar zijn om aan te geven dat een nieuwe indeling in een strengere categorie wenselijk is. ▼M12 Noot 2 Op grond van de oorspronkelijke gegevens is het wellicht niet mogelijk onderscheid te maken tussen categorie 1B en 1C, aangezien de blootstellingsduur volgens Verordening (EG) nr. 440/2008 in de regel maximaal 4 uur was. In deze gevallen wordt categorie 1 toegekend. Wanneer de gegevens echter afkomstig zijn van tests met een sequentiële benadering, zoals in Verordening (EG) nr. 440/2008 is voorzien, moet een verdere onderverdeling in categorie 1B of categorie 1C als mogelijkheid worden overwogen. ▼C1 Noot 3 De blootstellingsroute kan aan de gevarenaanduiding worden toegevoegd, indien afdoende bewezen is dat het gevaar bij andere blootstellingsroutes niet aanwezig is. ▼M4 Noot 4: De gevarenaanduidingen H360 en H361 duiden op een algemeen risico voor de vruchtbaarheid en/of ontwikkeling: „Kan de vruchtbaarheid of het ongeboren kind schaden” en „Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden”. In voorkomend geval kan de algemene gevarenaanduiding worden vervangen door een specifiekere gevarenaanduiding overeenkomstig punt 1.1.2.1.2 van bijlage VI, waarin wordt aangeven om welk gevaar het gaat. Wanneer de andere onderverdeling niet wordt genoemd, is dit ofwel omdat er bewijs is dat dat gevaar niet bestaat, ofwel omdat de gegevens geen uitsluitsel geven, ofwel dat er geen gegevens zijn. In dat geval zijn de verplichtingen van artikel 4, lid 3, van toepassing op die onderverdeling. ▼C1
▼B
Tabel 1.2
Omzetting van de waarschuwingszinnen van Richtlijn 67/548/EEG naar de aanvullende etiketteringsvoorschriften van deze verordening
Richtlijn 67/548/EEG | Deze verordening
R1 | EUH001
▼M4 —————
▼B
R14 | EUH014
R18 | EUH018
R19 | EUH019
R44 | EUH044
R29 | EUH029
R31 | EUH031
R32 | EUH032
R66 | EUH066
R39-41 | EUH070
▼M26
BIJLAGE VIII
```

### eu-clp-regulation-1272-2008 p-8f547678badd7ce05d5b20e1 (context by lk-bdeff7cd-196c-4298-aac2-d1d21494fd6c)

```text
Gevaarlijk voor de ozonlaag | ►M2 ►C3 Ozone 1 ◄ ◄
(*1) Zie noot U in 1.1.3.
▼B
1.1.2.1.2. Codes voor gevarenaanduidingen
▼M4
De gevarenaanduidingen die overeenkomstig artikel 13, onder b), zijn toegekend, zijn aangegeven overeenkomstig bijlage III. Voor bepaalde gevarenaanduidingen zijn bovendien aan de driecijferige gevarenaanduidingcodes letters toegevoegd. De volgende aanvullende codes worden gebruikt:
▼B
H350i | Kan kanker veroorzaken bij inademing.
H360F | Kan de vruchtbaarheid schaden.
H360D | Kan het ongeboren kind schaden.
H361f | Wordt ervan verdacht de vruchtbaarheid te schaden.
H361d | Wordt ervan verdacht het ongeboren kind te schaden.
H360FD | Kan de vruchtbaarheid schaden. Kan het ongeboren kind schaden.
H361fd | Wordt ervan verdacht de vruchtbaarheid te schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Fd | Kan de vruchtbaarheid schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Df | Kan het ongeboren kind schaden. Wordt ervan verdacht de vruchtbaarheid te schaden.
1.1.2.2. Etiketteringscodes
In de kolom voor de etikettering zijn de volgende elementen aangegeven:
i) de gevarenpictogramcodes zoals beschreven in bijlage V, overeenkomstig de voorrangsregels in artikel 26;
ii) de signaalwoordcode „Gvr” voor „Gevaar” of „Wrschwng” voor „Waarschuwing”, overeenkomstig de voorrangsregel in artikel 20, lid 3;
```

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (cited by lk-bdeff7cd-196c-4298-aac2-d1d21494fd6c)

```text
iii) de gevarenaanduidingscodes zoals beschreven in bijlage III, overeenkomstig de indeling;
iv) de codes voor de bijkomende aanduidingen die zijn toegewezen overeenkomstig artikel 25, lid 1, en de regels beschreven in bijlage II, deel 1.
▼M15
1.1.2.3. Specifieke concentratiegrenzen, M-factoren en acute toxiciteitsschattingen (ATE's)
Indien er voor een bepaalde categorie specifieke concentratiegrenzen zijn die verschillen van de algemene concentratiegrenzen in bijlage I, zijn deze in een aparte kolom aangegeven, met de bijbehorende indeling; hiervoor zijn dezelfde codes gebruikt als in sectie 1.1.2.1.1. In diezelfde kolom van tabel 3 worden ook geharmoniseerde ATE's weergegeven. De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat. Wanneer een ATE wordt gebruikt, moet de in punt 3.1.3.6 van bijlage I omschreven somformule worden toegepast. Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels. Wanneer geen geharmoniseerde ATE's beschikbaar zijn, wordt de correcte waarde vastgesteld aan de hand van de beschikbare gegevens.
Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel.
Indien voor stoffen die als gevaarlijk voor het aquatisch milieu zijn ingedeeld in de categorieën Aquatic Acute 1 of Aquatic Chronic 1 een M-factor geharmoniseerd is, is die M-factor in tabel 3 aangegeven in dezelfde kolom als de specifieke concentratiegrenzen. Indien zowel voor Aquatic Acute 1 als voor Aquatic Chronic 1 een M-factor geharmoniseerd is, wordt elke M-factor op dezelfde regel vermeld als de bijbehorende onderverdeling. Indien in tabel 3 slechts één M-factor staat en de stof als Aquatic Acute 1 en Aquatic Chronic 1 is ingedeeld, gebruikt de fabrikant, importeur of downstreamgebruiker die M-factor voor de indeling van een mengsel dat deze stof bevat voor acuut aquatisch gevaar en aquatisch gevaar op lange termijn met de optelmethode. Is in tabel 3 geen M-factor aangegeven, dan bepaalt de fabrikant, importeur of downstreamgebruiker op basis van de voor de stof beschikbare gegevens een of meer M-factoren. Voor de bepaling en het gebruik van M-factoren, zie punt 4.1.3.5.5.5 van bijlage I.
▼B
1.1.3. Noten
De bij een stof behorende noten zijn opgenomen in de kolom „Noten”. Deze noten worden hieronder toegelicht.
1.1.3.1. Noten betreffende de identificatie, indeling en etikettering van stoffen
Noot A
Onverminderd artikel 17, lid 2, moet op het etiket als naam van de stof een van de benamingen uit deel 3 worden gebruikt.
In deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4.
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
Wanneer in deel 3 noot B wordt vermeld, wordt een algemene benaming gebruikt zoals: „salpeterzuur … %”.
In dat geval moet de leverancier op het etiket de concentratie in procenten vermelden. Tenzij dit anders wordt vermeld, wordt aangenomen dat de concentratie is berekend op basis van het gewichtspercentage.
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren op de markt worden gebracht.
```

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (context by lk-bdeff7cd-196c-4298-aac2-d1d21494fd6c)

```text
In dat geval moet de leverancier op het etiket vermelden of de stof een specifiek isomeer of een mengsel van isomeren is.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm op de markt gebracht. In deel 3 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
▼M15 —————
▼B
Noot F
Deze stof kan een stabilisator bevatten. Indien de gevaarlijke eigenschappen van de stof, zoals vermeld bij de indeling in deel 3, door de toevoeging van deze stabilisator veranderen, moeten voor de indeling en etikettering de voorschriften voor de indeling en etikettering van gevaarlijke mengsels worden gevolgd.
Noot G
Deze stof kan in een ontplofbare vorm op de markt worden gebracht, in welk geval zij met behulp van de onderzoekmethoden daarvoor moet worden beoordeeld. Uit de indeling blijkt het ontploffingsgevaar en op het etiket wordt dit gevaar vermeld.
▼M2 —————
▼M27
Noot J
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot K
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) 1,3-butadieen (Einecs-nr. 203-450-8) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P210-P403.
Noot L
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot M
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,005 % (g/g) benzo(a)pyreen (Einecs-nr. 200-028-5) bevat, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
```

### eu-clp-regulation-1272-2008 p-5c6ec5c92d1ef05d9bc90557 (context by lk-bf284f5c-2b18-45f1-bf56-000000000012; excerpt; retrieve the complete passage with source.passages)

```text
649-452-00-6 | destillaten (aardolie), zware stoomgekraakte; gekraakte gasolie; [een complexe verzameling koolwaterstoffen die wordt verkregen door destillatie van stoomgekraakte zware residuen. Bestaat voornamelijk uit in hoge mate gealkyleerde zware aromatische koolwaterstoffen met een kooktraject van ongeveer 250 oC tot 400 oC (482 oF tot 752 oF).] | 309-939-3 | 101631-14-5 | Carc. 1B | H350 | GHS08 Dgr | H350
649-453-00-1 | destillaten (aardolie), zware waterstofgekraakte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een waterstofkraakproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, C15 tot en met C39, met een kooktraject van ongeveer 260 oC tot 600 oC (500 oF tot 1 112 oF).] | 265-077-7 | 64741-76-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-454-00-7 | destillaten (aardolie), oplosmiddelgeraffineerde zware paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als raffinaat van een oplosmiddelextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die ten minste 100 SUS bij 100 oF (19 cSt bij 40 oC) bedraagt. | 265-090-8 | 64741-88-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-455-00-2 | destillaten (aardolie), oplosmiddelgeraffineerde lichte paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als raffinaat van een oplosmiddelextractieproces. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). | 265-091-3 | 64741-89-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-456-00-8 | residuoliën (aardolie), met oplosmiddel gedeasfalteerd; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als de in oplosmiddel oplosbase fractie bij het met C3-C4-oplosmiddel deasfalteren van een residu. Bestaat uit koolwaterstoffen, overwegend groter dan C25, kokend boven ongeveer 400 oC (752 oF).] | 265-096-0 | 64741-95-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-457-00-3 | destillaten (aardolie), met oplosmiddel geraffineerde zware naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als raffinaat van een oplosmiddelextractieproces. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die ten minste 100 SUS bij 100 oF (19 cSt bij 40 oC) bedraagt. Bevat relatief weinig normale paraffinen.] | 265-097-6 | 64741-96-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-458-00-9 | destillaten (aardolie), met oplosmiddel geraffineerde lichte naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als raffinaat van een oplosmiddelextractieproces. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat relatief weinig normale paraffinen.] | 265-098-1 | 64741-97-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-459-00-4 | residuoliën (aardolie), met oplosmiddel geraffineerd; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen als de in oplosmiddel onoplosbare fractie van oplosmiddelraffinering van een residu met behulp van een polair organisch oplosmiddel zoals fenol of furfural. Bestaat uit koolwaterstoffen, overwegend groter dan C25, kokend boven ongeveer 400 oC (752 oF).] | 265-101-6 | 64742-01-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-460-00-X | destillaten (aardolie), met klei behandelde zware paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een percolatieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die ten minste 100 SUS bij 100 oF (19 cSt bij 40 oC) bedraagt. Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.] | 265-137-2 | 64742-36-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-461-00-5 | destillaten (aardolie), met klei behandelde lichte paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een percolatieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat een relatief grote hoeveelheid verzadigde koolwaterstoffen.] | 265-138-8 | 64742-37-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-462-00-0 | residuoliën (aardolie), met klei behandeld; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door behandeling van een residuolie met een natuurlijke of gemodificeerde klei in een contact- of een percolatieproces om sporen van polaire verbindingen en aanwezige onzuiverheden te verwijderen. Bestaat uit koolwaterstoffen, overwegend groter dan C25, kokend boven ongeveer 400 oC (752 oF).] | 265-143-5 | 64742-41-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-463-00-6 | destillaten (aardolie), met klei behandeld zware naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een percolatieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden 
[... 4544 more characters]
```

### eu-clp-regulation-1272-2008 p-1820b60e4ca2ebac5cc5175e (cited by lk-bf284f5c-2b18-45f1-bf56-000000000012; excerpt; retrieve the complete passage with source.passages)

```text
649-472-00-5 | destillaten (aardolie), met oplosmiddel van was ontdane zware naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door oplosmiddelkristallisatie. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie van niet minder dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat relatief weinig normale paraffinen.] | 265-167-6 | 64742-63-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-473-00-0 | destillaten (aardolie), met oplosmiddel van was ontdane lichte naftenische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door oplosmiddelkristallisatie. Bestaat uit koolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit die kleiner is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). Bevat relatief weinig normale paraffinen.] | 265-168-1 | 64742-64-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-474-00-6 | destillaten (aardolie), met oplosmiddel van was ontdane paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door verwijdering van normale paraffinen uit een aardoliefractie door oplosmiddelkristallisatie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die niet minder is dan 100 SUS bij 100 oF (19 cSt bij 40 oC). | 265-169-7 | 64742-65-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-475-00-1 | naftenische oliën (aardolie), katalytisch van was ontdane zware; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit een katalytisch wasverwijderingsproces. Bestaat voornamelijk uit koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie met een viscositeit die ten minste 100 SUS bij 100 oF (19 cSt bij 40 oC) bedraagt. 
[... 8312 characters after]
```

### eu-clp-regulation-1272-2008 p-4e87244e01e700b94f271c79 (context by lk-bf284f5c-2b18-45f1-bf56-000000000012; excerpt; retrieve the complete passage with source.passages)

```text
649-492-00-4 | residuoliën (aardolie), katalytisch van was ontdaan; basisolie — niet gespecifieerd; | 294-843-3 | 91770-57-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-493-00-X | destillaten (aardolie), van was ontdane zware paraffinische, met waterstof behandeld; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit een intensieve behandeling van een van was ontdaan destillaat door hydrogenering in de aanwezigheid van een katalysator. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C25 tot en met C39, en vormt een voltooide olie met een viscositeit van ongeveer 44 cSt bij 50 oC.] | 295-300-3 | 91995-39-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-494-00-5 | destillaten (aardolie), van was ontdane lichte paraffinische, met waterstof behandeld; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit een intensieve behandeling van een van was ontdaan destillaat door hydrogenering in de aanwezigheid van een katalysator. Bestaat voornamelijk uit verzadigde koolwaterstoffen, overwegend C21 tot en met C29, en vormt een voltooide olie met een viscositeit van ongeveer 13 cSt bij 50 oC.] | 295-301-9 | 91995-40-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-495-00-0 | destillaten (aardolie), waterstofgekraakte met oplosmiddel geraffineerde, van was ontdaan; basisolie — niet gespecifieerd; [een complexe verzameling vloeibare koolwaterstoffen die wordt verkregen door herkristallisatie van van was ontdane, waterstofgekraakte, met oplosmiddel geraffineerde aardoliedestillaten.] | 295-306-6 | 91995-45-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-496-00-6 | destillaten (aardolie), oplosmiddelgeraffineerde naftenische lichte, met waterstof behandeld; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een aardoliefractie met waterstof in aanwezigheid van een katalysator en verwijdering van de aromatische koolwaterstoffen door oplosmiddelextractie. Bestaat voornamelijk uit nafteenkoolwaterstoffen, overwegend C15 tot en met C30, en vormt een voltooide olie met een viscositeit tussen 13 cSt en 15 cSt bij 40 oC.] | 295-316-0 | 91995-54-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-497-00-1 | smeeroliën (aardolie), C17-35-, met oplosmiddel geëxtraheerd, van was ontdaan, met waterstof behandeld; basisolie — niet gespecifieerd; | 295-423-2 | 92045-42-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-498-00-7 | smeeroliën (aardolie), waterstofgekraakte niet-aromatische met oplosmiddel gedeparaffineerde; basisolie — niet gespecifieerd; | 295-424-8 | 92045-43-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-499-00-2 | residuoliën (aardolie), waterstofgekraakte met zuur behandelde met oplosmiddel van was ontdane; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door de verwijdering van paraffinen met oplosmiddel uit het residu van de destillatie van met zuur behandelde, waterstofgekraakte zware paraffinen, kokend ongeveer boven 380 oC (716 oF).] | 295-499-7 | 92061-86-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-500-00-6 | paraffineoliën (aardolie), met oplosmiddel geraffineerde van was ontdane zware; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen uit zwavelhoudende paraffinische ruwe olie. Bestaat voornamelijk uit een met oplosmiddel geraffineerde gedeparaffineerde smeerolie met een viscositeit van 65 cSt bij 50 oC.] | 295-810-6 | 92129-09-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-501-00-1 | smeeroliën (aardolie), basisoliën, paraffinische; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen die wordt verkregen door raffinage van ruwe olie. Bestaat voornamelijk uit aromaten, naftenen en paraffinen en vormt een voltooide olie met een viscositeit van 120 SUS bij 100 oF (23 cSt bij 40 oC).] | 297-474-6 | 93572-43-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-502-00-7 | koolwaterstoffen, waterstofgekraakte paraffinische destillatieresiduen, met oplosmiddel van was ontdaan; basisolie — niet gespecifieerd; | 297-857-8 | 93763-38-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-503-00-2 | koolwaterstoffen, C20-50-, residuolie hydrogenering vacuümdestillaat; basisolie — niet gespecifieerd; | 300-257-1 | 93924-61-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-504-00-8 | destillaten (aardolie), met oplosmiddel geraffineerde met waterstof behandelde zware; gehydrogeneerd; basisolie — niet gespecifieerd; | 305-588-5 | 94733-08-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-505-00-3 | destillaten (aardolie), met oplosmiddel gezuiverde waterstofgekraakte lichte; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door dearomatisering met oplosmiddel van het residu van waterstofgekraakte aardolie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C18 tot en met C27, met een kooktraject van ongeveer 370 oC tot 450 oC (698 oF tot 842 oF).] | 305-589-0 | 94733-09-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-506-00-9 | smeeroliën (aardolie), C18-40, met oplosmiddel van was ontdane waterstofgekraakte uit destillaat verkregen; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door deparaffinering met oplosmiddel van het destillatieresidu van waterstofgekraakte aardolie. Bestaat voornamelijk uit koolwaterstoffen, overwegend C18 tot en met C40, met een kooktraject van ongeveer 370 oC tot 550 oC (698 oF tot 1 022 oF).] | 305-594-8 | 94733-15-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-507-00-4 | smeeroliën (aardolie), C18-40-, met oplosmiddel van was ontdane uit gehydrogeneerd raffinaat verkregen; basisolie — niet gespecifieerd; [een complexe verzameling koolwaterstoffen, verkregen door deparaffinering met oplosmiddel van het gehydrogeneerde raffinaat dat wordt verkregen door oplosmiddelextractie van een met w
[... 1127 more characters]
```

### eu-clp-regulation-1272-2008 p-2b2dc15162f8c127c51a8bad (context by lk-bf284f5c-2b18-45f1-bf56-000000000013)

```text
Repr. Cat. 1; R60 | | Repr. 1A | H360F | (4)
Repr. Cat. 2; R60 | | Repr. 1B | H360F | (4)
Repr. Cat. 1; R61 | | Repr. 1A | H360D | (4)
Repr. Cat. 2; R61 | | Repr. 1B | H360D | (4)
Repr. Cat. 3; R62 | | Repr. 2 | H361f | (4)
Repr. Cat. 3; R63 | | Repr. 2 | H361d | (4)
Repr. Cat. 1; R60-61 | | Repr. 1A | H360FD
Repr. Cat. 1; R60 Repr. Cat. 2; R61 | | Repr. 1A | H360FD
Repr. Cat. 2; R60 Repr. Cat. 1; R61 | | Repr. 1A | H360FD
Repr. Cat. 2; R60-61 | | Repr. 1B | H360FD
Repr. Cat. 3; R62-63 | | Repr. 2 | H361fd
Repr. Cat. 1; R60 Repr. Cat. 3; R63 | | Repr. 1A | H360Fd
Repr. Cat. 2; R60 Repr. Cat. 3; R63 | | Repr. 1B | H360Fd
Repr. Cat. 1; R61 Repr. Cat. 3; R62 | | Repr. 1A | H360Df
Repr. Cat. 2; R61 Repr. Cat. 3; R62 | | Repr. 1B | H360Df
N; R50 | | Aquatic Acute 1 | H400
N; R50-53 | | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410
N; R51-53 | | Aquatic Chronic 2 | H411
R52-53 | | Aquatic Chronic 3 | H412
R53 | | Aquatic Chronic 4 | H413
```

### eu-clp-regulation-1272-2008 p-05e4019d6107d24c43f4cea8 (context by lk-fd0237d3-6ebf-40f3-bdf6-7c086f59111e; excerpt; retrieve the complete passage with source.passages)

```text
648-127-00-6 | fenolen, C9-11-; gedestilleerde fenolen | 293-435-2 | 91079-47-9 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-128-00-1 | teerzuren, kresylhoudend; gedestilleerde fenolen; [een complexe verzameling organische verbindingen die wordt verkregen uit bruinkool, met een kooktraject van ongeveer 200 oC tot 230 oC (392 oF tot 446 oF). Bestaat voornamelijk uit fenolen en pyridinebasen.] | 295-540-9 | 92062-26-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-129-00-7 | teerzuren, bruinkool, C2-alkylfenolfractie; gedestilleerde fenolen; [het destillaat van de verzuring van alkalisch gewassen bruinkoolteerdestillaat, met een kooktraject van ongeveer 200 oC tot 230 oC (392 oF tot 446 oF). Bestaat voornamelijk uit m- en p-ethylfenol, alsmede kresolen en xylenolen.] | 302-662-9 | 94114-29-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-130-00-2 | extractieoliën (kool), naftaleenoliën; zuurextract; [het waterige extract dat wordt verkregen door wassen met zuur van alkalisch gewassen naftaleenolie. Bestaat voornamelijk uit zure zouten van uiteenlopende aromatische stikstofbasen, met inbegrip van pyridine, chinoline en alkylderivaten daarvan.] | 292-623-1 | 90641-00-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-131-00-8 | teerbasen, chinolinederivaten; gedestilleerde teerbasen | 271-020-7 | 68513-87-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-132-00-3 | teerbasen, kool, fractie van chinolinederivaten; gedestilleerde teerbasen | 274-560-1 | 70321-67-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-133-00-9 | teerbasen, kool, destillatieresiduen; gedestilleerde teerbasen; [het destillatieresidu dat achterblijft na de destillatie van de geneutraliseerde met zuur geëxtraheerde basehoudende teerfracties die worden verkregen door de destillatie van koolteer. Bevat voornamelijk aniline, collidinen, chinoline, chinolinederivaten en toluïdinen.] | 295-544-0 | 92062-29-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-134-00-4 | koolwaterstofoliën, aromatisch, gemengd met polyethyleen en polypropyleen, gepyrolyseerd, lichte oliefractie; thermisch behandelde producten; [de olie die wordt verkregen uit de thermische behandeling van een reactiemassa van polyethyleen en polypropyleen met koolteerpek of aromatische oliën. Bestaat voornamelijk uit benzeen en homologen daarvan en heeft een kooktraject van ongeveer 70 oC tot 120 oC (158 oF tot 248 oF).] | 309-745-9 | 100801-63-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-135-00-X | koolwaterstofoliën, aromatisch, gemengd met polyethyleen, gepyrolyseerd, lichte oliefractie; thermisch behandelde producten; [de olie die wordt verkregen uit de thermische behandeling van polyethyleen met koolteerpek of aromatische oliën. Bestaat voornamelijk uit benzeen en homologen daarvan en heeft een kooktraject van ongeveer 70 oC tot 120 oC (158 oF tot 248 oF).] | 309-748-5 | 100801-65-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-136-00-5 | koolwaterstofoliën, aromatisch, gemengd met polystyreen, gepyrolyseerd, lichte oliefractie; thermisch behandelde producten; [de olie die wordt verkregen uit de thermische behandeling van polystyreen met koolteerpek of aromatische oliën. Bestaat voornamelijk uit benzeen en homologen daarvan en heeft een kooktraject van ongeveer 70 oC tot 210 oC (158 oF tot 410 oF).] | 309-749-0 | 100801-66-9 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-137-00-0 | extractieresiduen (kool), teerolie, alkalische, naftaleendestillatieresiduen; naftaleenolie, extractieresidu; [het residu dat wordt verkregen uit chemische olie die is geëxtraheerd na verwijdering van naftaleen door destillatie. Bestaat voornamelijk uit aromatische koolwaterstoffen met twee tot vier gecondenseerde ringen en aromatische stikstofbasen.] | 277-567-8 | 73665-18-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-138-00-6 | creosootolie, bij lage temperaturen kokend destillaat; wasolie; [de bij lage temperaturen kokende destillatiefractie die wordt verkregen door bitumineuze kool bij hoge temperatuur te verkooksen, en die verder wordt gezuiverd om een overmaat kristallijne zouten te verwijderen. Bestaat voornamelijk uit creosootolie waaruit enkele normale polycyclische aromatische zouten, bestanddelen van koolteerdestillaten, zijn verwijderd. Kristalvrij bij ongeveer 38 oC (100 oF).] | 274-566-4 | 70321-80-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-139-00-1 | teerzuren, kresyl-, natriumzouten, loogoplossingen; alkalisch extract | 272-361-4 | 68815-21-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-140-00-7 | extractieoliën (kool), teerbasen; zuurextract; [het extract uit het alkalisch extractieresidu van koolteerolie dat wordt verkregen door te wassen met zuur, zoals verdund zwavelzuur, na destillatie om naftaleen te verwijderen. Bestaat voornamelijk uit de zure zouten van verschillende aromatische stikstofbasen zoals pyridine en chinoline en alkylderivaten daarvan.] | 266-020-9 | 65996-86-3 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-141-00-2 | teerbasen, kool, ruw; ruwe teerbasen; [het reactieproduct dat wordt verkregen door extractieolie uit koolteerbase met een alkalische oplossing, zoals verdund natriumhydroxide, te neutraliseren om de vrije basen te verkrijgen. Bestaat voornamelijk uit organische basen zoals acridine, fenantridine, pyridine, chinoline en hun alkylderivaten.] | 266-018-8 | 65996-84-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | JM
648-142-00-8 | residuen (kool), vloeibaar-oplosmiddelextractie; [een coherent poeder, samengesteld uit minerale stoffen uit kool en onopgeloste kool overblijvend na extractie van kool met een vloeibaar oplosmiddel.] | 302-681-2 | 94114-46-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-143-00-3 | koolvloeistoff
[... 2002 more characters]
```

### eu-clp-regulation-1272-2008 p-021d16deb5d31a72ce973017 (cited by lk-fd0237d3-6ebf-40f3-bdf6-7c086f59111e; excerpt; retrieve the complete passage with source.passages)

```text
[... 914 characters before]
 overwegend C4 tot en met C14.] | 302-688-0 | 94114-52-0 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-149-00-6 | destillaten (kool), oplosmiddelextractie, waterstofgekraakt; [het destillaat dat wordt verkregen door het met waterstof kraken van koolextract of de oplossing die wordt verkregen door extractie met vloeibaar oplosmiddel of met superkritisch gas, met een kooktraject van ongeveer 30 oC tot 300 oC (86 oF tot 572 oF). Bestaat voornamelijk uit aromatische, gehydrogeneerde aromatische en nafteenverbindingen, alkylderivaten daarvan en alkanen, overwegend C4 tot en met C14. Bevat eveneens stikstof-, zwavel- en zuurstofhoudende aromatische en gehydrogeneerde aromatische verbindingen.] | 302-689-6 | 94114-53-1 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-150-00-1 | nafta (kool), oplosmiddelextractie, waterstofgekraakt; [fractie van het destillaat dat wordt verkregen door het met waterstof kraken van koolextract of de oplossing die wordt verkregen door extractie met vloeibaar oplosmiddel of met superkritisch gas, met een kooktraject van ongeveer 30 oC tot 180 oC (86 oF tot 356 oF). Bestaat voornamelijk uit aromatische, gehydrogeneerde aromatische en nafteenverbindingen, alkylderivaten daarvan en alkanen, overwegend C4 tot en met C9. Bevat eveneens stikstof-, zwavel- en zuurstofhoudende aromatische en gehydrogeneerde aromatische verbindingen.] | 302-690-1 | 94114-54-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-151-00-7 | benzine, kool-oplosmiddelextractie, waterstofgekraakte nafta; [motorbrandstof, verkregen door het omvormen van de gezuiverde naftafractie van de producten van het met waterstof kraken van koolextract of de oplossing die wordt verkregen door extractie met vloeibaar oplosmiddel of met superkritisch gas, met een kooktraject van ongeveer 30 oC tot 180 oC (86 oF tot 356 oF). Bestaat voornamelijk uit aromatische en nafteenverbindingen en alkylderivaten daarvan en alkylkoolwaterstoffen, overwegend C4 tot en met C9.) | 302-691-7 | 94114-55-3 | Carc. 1B | H350 | GHS08 Dgr | H350
648-152-00-2 | destillaten (kool), oplosmiddelextractie, waterstofgekraakte middenfractie; [het destillaat dat wordt verkregen door het met waterstof kraken van koolextract of de oplossing die wordt verkregen door extractie met vloeibaar oplosmiddel of met superkritisch gas, met een kooktraject van ongeveer 180 oC tot 300 oC (356 oF tot 572 oF). Bestaat voornamelijk uìt bicyclische aromatische, gehydrogeneerde aromatische en nafteenverbindingen, alkylderivaten daarvan en alkanen, overwegend C9 tot en met C14. Bevat eveneens stikstof-, zwavel- en zuurstofhoudende verbindingen.] | 302-692-2 | 94114-56-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-153-00-8 | destillaten (kool), oplosmiddelextractie, waterstofgekraakte gehydrogeneerde middenfractie; [het destillaat dat wordt verkregen door de hydrogenering van waterstofgekraakte middenfractie van koolextract of de oplossing die wordt verkregen door extractie met vloeibaar oplosmiddel of superkritisch gas, met een kooktraject van ongeveer 180 oC tot 280 oC (356 oF tot 536 oF). Bestaat voornamelijk uit gehydrogeneerde bicyclische koolstofverbindingen en alkylderivaten daarvan, overwegend C9 tot en met C14.] | 302-693-8 | 94114-57-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-154-00-3 | brandstoffen voor straalvliegtuigen, kool-oplosmiddelextractie, waterstofgekraakt, gehydrogeneerd; [motorbrandstof, verkregen door hydrogenering van de middendestillaatfractie van de producten van het 
[... 3930 characters after]
```

### eu-clp-regulation-1272-2008 p-3a1e0214b4a51efeb61b132f (context by lk-fd0237d3-6ebf-40f3-bdf6-7c086f59111e; excerpt; retrieve the complete passage with source.passages)

```text
649-011-00-8 | geklaarde oliën (aardolie), katalytisch gekraakt; stookolie; [een complexe verzameling koolwaterstoffen, verkregen als de residufractie van de destillatie van producten uit een katalytisch kraakproces. Bestaat uit koolwaterstoffen, overwegend groter dan C20, kokend boven ongeveer 350 oC (662 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 265-064-6 | 64741-62-4 | Carc. 1B | H350 | GHS08 Dgr | H350
649-012-00-3 | residuen (aardolie), waterstofgekraakt; stookolie; [een complexe verzameling koolwaterstoffen, verkregen als de residufractie uit de destillatie van de producten van een waterstofkraakproces. Bestaat uit koolwaterstoffen, overwegend groter dan C20, kokend boven ongeveer 350 oC (662 oF).] | 265-076-1 | 64741-75-9 | Carc. 1B | H350 | GHS08 Dgr | H350
649-013-00-9 | residuen (aardolie), thermisch gekraakt; stookolie; [een complexe verzameling koolwaterstoffen, verkregen als de residufractie van de destillatie van het product van een thermisch kraakproces. Bestaat voornamelijk uit onverzadigde koolwaterstoffen, overwegend groter dan C20, kokend boven ongeveer 350 oC (662 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 265-081-9 | 64741-80-6 | Carc. 1B | H350 | GHS08 Dgr | H350
649-014-00-4 | destillaten (aardolie), zwaar thermisch gekraakt; stookolie; [een complexe verzameling koolwaterstoffen, verkregen door destillatie van de producten van een thermisch kraakproces. Bestaat voornamelijk uit onverzadigde koolwaterstoffen, overwegend C15 tot en met C36, met een kooktraject van ongeveer 260 oC tot 480 oC (500 oF tot 896 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 265-082-4 | 64741-81-7 | Carc. 1B | H350 | GHS08 Dgr | H350
649-015-00-X | gasoliën (aardolie), met waterstof behandelde vacuümdestillatiefractie; stookolie; [een complexe verzameling koolwaterstoffen, verkregen door het behandelen van een aardoliefractie met waterstof in aanwezigheid van een katalysator. Bestaat uit koolwaterstoffen, overwegend C13 tot en met C50, met een kooktraject van ongeveer 230 oC tot 600 oC (446 oF tot 1 112 oF).] Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 265-162-9 | 64742-59-2 | Carc. 1B | H350 | GHS08 Dgr | H350
649-016-00-5 | residuen (aardolie), met waterstof ontzwaveld, atmosferische destillatietoren; stookolie; [een complexe verzameling koolwaterstoffen, verkregen door behandeling van een residu uit een atmosferische destillatietoren met waterstof in de aanwezigheid van een katalysator onder omstandigheden primair bedoeld om organische zwavelverbindingen te verwijderen. Bestaat uit koolwaterstoffen, overwegend groter dan C20, kokend boven ongeveer 350 oC (662 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 265-181-2 | 64742-78-5 | Carc. 1B | H350 | GHS08 Dgr | H350
649-017-00-0 | gasoliën (aardolie), met waterstof ontzwavelde zware vacuümdestillatiefractie; stookolie; [een complexe verzameling koolwaterstoffen, verkregen door katalytische waterstofontzwaveling. Bestaat uit koolwaterstoffen, overwegend C20 tot en met C50, met een kooktraject van ongeveer 350 oC tot 600 oC (662 oF tot 1 112 oF).] Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 265-189-6 | 64742-86-5 | Carc. 1B | H350 | GHS08 Dgr | H350
649-018-00-6 | residuen (aardolie), stoomgekraakt; stookolie; [een complexe verzameling koolwaterstoffen, verkregen als de residufractie van de destillatie van de producten van een stoomkraakproces (inclusief stoomkraken voor de productie van ethyleen). Bestaat voornamelijk uit onverzadigde koolwaterstoffen, overwegend groter dan C14, kokend boven ongeveer 260 oC (500 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 265-193-8 | 64742-90-1 | Carc. 1B | H350 | GHS08 Dgr | H350
649-019-00-1 | residuen (aardolie), atmosferische destillatie; stookolie; [een complex residu, verkregen uit de atmosferische destillatie van ruwe olie. Bestaat uit koolwaterstoffen, overwegend groter dan C11, kokend boven ongeveer 200 oC (392 oF).] Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 269-777-3 | 68333-22-2 | Carc. 1B | H350 | GHS08 Dgr | H350
649-020-00-7 | geklaarde oliën (aardolie), met waterstof ontzwavelde katalytisch gekraakte; stookolie; [een complexe verzameling koolwaterstoffen, verkregen door de behandeling van katalytisch gekraakte geklaarde olie met waterstof, om organisch zwavel om te zetten in waterstofsulfide dat verwijderd wordt. Bestaat uit koolwaterstoffen, overwegend groter dan C20, kokend boven ongeveer 350 oC (662 oF). Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 269-782-0 | 68333-26-6 | Carc. 1B | H350 | GHS08 Dgr | H350
649-021-00-2 | destillaten (aardolie), met waterstof ontzwavelde katalytisch gekraakte tussenfractie; stookolie; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van de katalytisch gekraakte destillaattussenfracties met waterstof om organisch zwavel om te zetten in waterstofsulfide dat verwijderd wordt. Bestaat uit koolwaterstoffen, overwegend C11 tot en met C30, met een kooktraject van ongeveer 205 oC tot 450 oC (401 oF tot 842 oF). Bevat een relatief grote hoeveelheid tricyclische aromatische koolwaterstoffen.] | 269-783-6 | 68333-27-7 | Carc. 1B | H350 | GHS08 Dgr | H350
649-022-
[... 3244 more characters]
```

