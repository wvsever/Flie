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
  "seconds": 8.2,
  "detail": "run by the remote factory executor at bceff40893313f8355f2c2b998ae6d5418345e96"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at bceff40893313f8355f2c2b998ae6d5418345e96"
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

## lk-92c318f5-00e7-4b79-9af7-e6821ea95a22

- inputSha256: `9ea40f3eb3bd2d7c47ac51106b0223c24bdb74845f321cf138715723c0dfc93b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (context), eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (cited), eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92c318f5-00e7-4b79-9af7-e6821ea95a22","kind":"obligation","title":"CLP Annex VIII B 3.2.2: mixture-in-mixture identification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"Informatie over de stoffen in een MIM wordt verstrekt overeenkomstig het bepaalde in punt 3.2.1, tenzij de indiener geen toegang heeft tot informatie over de volledige samenstelling van het MIM. In het laatste geval:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"a) moet, indien een UFI voor het MIM is gecreëerd en het aangewezen orgaan de informatie over het MIM in een eerdere indiening heeft ontvangen, het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de UFI;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"b) moet, indien een UFI voor het MIM is gecreëerd, maar het aangewezen orgaan de informatie over het MIM niet in een eerdere indiening heeft ontvangen, het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de UFI en de informatie over de samenstelling op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 van het MIM en alle andere bekende bestanddelen, alsmede de naam, het e‐mailadres en het telefoonnummer van de leverancier van het MIM;"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-31a00508d5afcac584a17756","quote":"c) bij gebrek aan een UFI moet het MIM worden geïdentificeerd aan de hand van de productidentificatie ervan overeenkomstig artikel 18, lid 3, onder a), samen met de concentratie en de informatie over de samenstelling op het veiligheidsinformatieblad overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 van het MIM en alle andere bekende bestanddelen, alsmede de naam, het e‐mailadres en het telefoonnummer van de leverancier van het MIM."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Supply substance-level data for a mixture in mixture unless the submitter lacks access to its full composition; in that case use the applicable identification route.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Distinguish UFI with previous submission, UFI without previous submission, and absence of UFI; latter two routes require SDS composition, other known constituents and supplier contact details.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a23684f1-b723-4bdb-b7a1-2db884f2e721

- inputSha256: `b6389f6f7654b3ac6497b050cce83e7b92797024d2f46005161a76d8dab70bef`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-9e3dfd11e100fe82dab3ff41 (context), eu-clp-regulation-1272-2008/p-67cc19028c4b748098ba99da (cited), eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a23684f1-b723-4bdb-b7a1-2db884f2e721","kind":"obligation","title":"CLP Annex VIII B 2.3: toxicological information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-67cc19028c4b748098ba99da","quote":"De indiening moet de informatie over de toxicologische effecten van het mengsel of de bestanddelen daarvan bevatten die overeenkomstig bijlage II bij Verordening (EG) nr. 1907/2006 vereist is in rubriek 11 van het veiligheidsinformatieblad van het mengsel."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1"]},"action":{"text":"Include mixture or constituent toxicological-effect information required in SDS section 11.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b

- inputSha256: `e6a71bea69fb97ab52f9a7e8be69977286b9b1acc680e99e445c3beeed76567d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (context), eu-clp-regulation-1272-2008/p-c68f64c35e52606cc7ef3cf5 (cited), eu-clp-regulation-1272-2008/p-f9252e1618283756e02b3c0a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b","kind":"obligation","title":"CLP Annex VIII B 3.4.2: other component concentrations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c68f64c35e52606cc7ef3cf5","quote":"De concentratie van de gevaarlijke bestanddelen in het mengsel die niet in een van de in punt 3.4.1 vermelde gevarencategorieën zijn ingedeeld, en de concentratie van de geïdentificeerde bestanddelen die niet als gevaarlijk zijn ingedeeld, worden overeenkomstig tabel 2 uitgedrukt als een percentagebereik in afnemende volgorde per massa of volume. Als alternatief mogen exacte percentages worden verstrekt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c68f64c35e52606cc7ef3cf5","quote":"In afwijking van de eerste alinea hoeven de indieners voor geurbestanddelen in een gegroepeerde indiening die niet zijn ingedeeld of alleen voor sensibilisatie van de huid categorie 1, 1A of 1B of aspiratietoxiciteit zijn ingedeeld, geen informatie te verstrekken over de concentratie."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2"]},"action":{"text":"Report other hazardous and identified non-hazardous component concentrations using Table 2 ranges or exact percentages.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Exception: grouped-submission fragrance components meeting the classification conditions in the second paragraph do not require concentration information.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-da1a9832-492a-46a8-aea3-c62eccb1c6e8

- inputSha256: `b109e995d4c9bb06649ead8dc618e67f9aaaa0a16eccdaf820977293ae1c4ddd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-31a00508d5afcac584a17756 (context), eu-clp-regulation-1272-2008/p-afa9120fb21f51564dd37399 (cited), eu-clp-regulation-1272-2008/p-c68f64c35e52606cc7ef3cf5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-da1a9832-492a-46a8-aea3-c62eccb1c6e8","kind":"obligation","title":"CLP Annex VIII B 3.4.1: concentration reporting for high-priority hazards","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"Wanneer mengselbestanddelen overeenkomstig deze verordening in ten minste één van de volgende gevarencategorieën zijn ingedeeld, moet hun concentratie in het mengsel worden uitgedrukt in exacte percentages, in afnemende volgorde per massa of volume:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-afa9120fb21f51564dd37399","quote":"Als alternatief voor de indiening van concentraties in exacte percentages mag een percentagebereik in overeenstemming met tabel 1 worden ingediend."}],"actor":{"text":"Mixture notification submitter","evidenceIds":["e1","e2"]},"action":{"text":"Provide exact percentages in descending mass or volume order for the listed high-priority hazard categories, or use Table 1 ranges.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only the categories listed in point 3.4.1; inspect the full category list and Table 1 before selecting a range.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced provisions, exemptions and actor-specific applicability before use.","Annex VIII wording is not Article 62 despite inherited index labels. No verified effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-cb3ba1487dcce670beb8c29f (context by lk-0239c51a-606f-4630-9c76-83a564289c92, lk-1bba6d84-4b10-4a05-aa46-20aecb927f69, lk-2d01b8de-c049-4e4b-9c61-7ff960f63207)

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

### eu-clp-regulation-1272-2008 p-56d8365323c9ccec7e27dc9e (cited by lk-0239c51a-606f-4630-9c76-83a564289c92, lk-1bba6d84-4b10-4a05-aa46-20aecb927f69, lk-2d01b8de-c049-4e4b-9c61-7ff960f63207)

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

### eu-clp-regulation-1272-2008 p-9e3dfd11e100fe82dab3ff41 (context by lk-0239c51a-606f-4630-9c76-83a564289c92, lk-1bba6d84-4b10-4a05-aa46-20aecb927f69, lk-2d01b8de-c049-4e4b-9c61-7ff960f63207, lk-a23684f1-b723-4bdb-b7a1-2db884f2e721)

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

### eu-clp-regulation-1272-2008 p-c68f64c35e52606cc7ef3cf5 (cited by lk-07e935be-1f91-45f1-8d58-a8d2ba3706f0, lk-63ea2d02-7d5c-4c0e-b68a-a24b2b9ee3d6, lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b, lk-da1a9832-492a-46a8-aea3-c62eccb1c6e8)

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

### eu-clp-regulation-1272-2008 p-f9252e1618283756e02b3c0a (context by lk-cf893bbb-dcc9-40d1-99ef-5d19c15e390b)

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

