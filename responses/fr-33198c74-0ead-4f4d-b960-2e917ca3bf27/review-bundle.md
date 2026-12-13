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
  "seconds": 19.1,
  "detail": "run by the remote factory executor at 86d2b3a20c7b1037adfa36c189209fa0634c0625"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.7,
  "detail": "run by the remote factory executor at 86d2b3a20c7b1037adfa36c189209fa0634c0625"
 }
]
```

## lk-a6b0f73e-d5a8-4efb-9480-5b271b139872

- inputSha256: `677a8bc1863f4e49f889c1c6d9df5155f80ea0c9b067aae61b5a872052d54d72`
- dependencyDigests: `{}`
- passages: p-24609967f83c1cfcca4b56ac (context), p-2c07e7517fbd8b506c025bb2 (cited), p-a3c7d6537782822f2fabb8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a6b0f73e-d5a8-4efb-9480-5b271b139872","kind":"obligation","title":"REACH Article 31(1)(a) — safety data sheet for hazardous substances and mixtures","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of"}],"actor":{"text":"Supplier of a substance or mixture classified as hazardous under CLP.","evidenceIds":["e1","e2"]},"action":{"text":"Provide the recipient with a safety data sheet prepared in accordance with Annex II.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance or mixture meets CLP hazardous classification criteria.","evidenceIds":["e1","e2"]}],"limitations":["Article 31(4) contains a public-sale exception with a downstream-user or distributor request condition. Check CLP classification and all Article 31 triggers.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3

- inputSha256: `1c5dbaf9e6c514d83581b6e117918864437a2c31d90e1cc84e1ad6a42e85dd03`
- dependencyDigests: `{}`
- passages: p-2c07e7517fbd8b506c025bb2 (context), p-a3c7d6537782822f2fabb8b0 (cited), p-e5d0a9e4b11877d83c9fb178 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3","kind":"exception","title":"REACH Article 31(4) — public sales and requested safety data sheets","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."}],"actor":{"text":"Supplier of hazardous substances or mixtures offered or sold to the general public.","evidenceIds":["e1"]},"action":{"text":"May omit the safety data sheet in the stated public-sale circumstances.","evidenceIds":["e1"]},"conditions":[{"text":"Sufficient information accompanies the product to enable necessary health, safety and environmental protection measures.","evidenceIds":["e1"]}],"exceptions":[{"text":"A downstream user or distributor requests the sheet.","evidenceIds":["e1"]}],"limitations":["Do not generalise this exception to professional supplies; verify Articles 31(1) and 31(3).","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-7270102b-30f4-4c97-928b-cb322d346b4f

- inputSha256: `6dba9e29a1b3218d9c90a5626f8951828acdca2539e45d3d5b6f59a1614a0fba`
- dependencyDigests: `{}`
- passages: p-24609967f83c1cfcca4b56ac (context), p-2c07e7517fbd8b506c025bb2 (cited), p-a3c7d6537782822f2fabb8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7270102b-30f4-4c97-928b-cb322d346b4f","kind":"obligation","title":"REACH Article 31(2) — safety data sheet consistency","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling."}],"actor":{"text":"Supply-chain actor required to carry out a chemical safety assessment under Article 14 or 37.","evidenceIds":["e1"]},"action":{"text":"Ensure the safety data sheet information is consistent with the assessment.","evidenceIds":["e1"]},"conditions":[{"text":"A chemical safety assessment is required for the substance under Article 14 or 37.","evidenceIds":["e1"]}],"limitations":["Read the remainder of Article 31(2), including its mixture-specific alternative.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44

- inputSha256: `3f7470f4c80b573fe8fb9e32cfd265f45da0383df69cca9d919f5114642a84f5`
- dependencyDigests: `{}`
- passages: p-2c07e7517fbd8b506c025bb2 (cited), p-a3c7d6537782822f2fabb8b0 (cited), p-e5d0a9e4b11877d83c9fb178 (context), p-24609967f83c1cfcca4b56ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44","kind":"obligation","title":"REACH Article 31(3)(c) — requested safety sheet for mixture with occupational exposure limit substance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:"}],"actor":{"text":"Supplier of a mixture not classified as hazardous within Article 31(3).","evidenceIds":["e1","e2"]},"action":{"text":"Provide an Annex II safety data sheet on the recipient's request if the mixture contains a substance with a Community occupational exposure limit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Recipient requests the sheet; mixture contains a substance with a Community occupational exposure limit; mixture meets Article 31(3) introductory conditions.","evidenceIds":["e1","e2"]}],"limitations":["The introductory conditions and request are in Article 31(3), preceding passage; check applicable exposure limits and the full paragraph. Other triggers in points (a) and (b) are separate.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039

- inputSha256: `eb577a72a04f591cb361248b4ec7de8accbf965c71a58dd40cb5627dc2fd485d`
- dependencyDigests: `{}`
- passages: p-24609967f83c1cfcca4b56ac (context), p-2c07e7517fbd8b506c025bb2 (cited), p-a3c7d6537782822f2fabb8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-18532d6e-4e8d-4ed1-8c56-b5baf8290039","kind":"obligation","title":"REACH Article 31(1)(c) — Candidate List safety data sheet trigger","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst."}],"actor":{"text":"Supplier of a substance listed under Article 59(1) for reasons other than Article 31(1)(a) or (b).","evidenceIds":["e1","e2"]},"action":{"text":"Provide the recipient with an Annex II safety data sheet.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance included in the Article 59(1) list on the stated grounds.","evidenceIds":["e1","e2"]}],"limitations":["Verify the applicable Candidate List version and substance identity. Do not equate Candidate List inclusion with Annex XIV authorisation status.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b

- inputSha256: `be55e844cddb29301cff158c1a8ae8e00dad50eb74291d12b2bf6518f0ada65f`
- dependencyDigests: `{}`
- passages: p-24609967f83c1cfcca4b56ac (context), p-2c07e7517fbd8b506c025bb2 (cited), p-a3c7d6537782822f2fabb8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b","kind":"obligation","title":"REACH Article 31(1)(b) — safety data sheet for PBT or vPvB substances","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of"}],"actor":{"text":"Supplier of a substance meeting the Annex XIII PBT or vPvB criteria.","evidenceIds":["e1","e2"]},"action":{"text":"Provide the recipient with an Annex II safety data sheet.","evidenceIds":["e1","e2"]},"conditions":[{"text":"PBT or vPvB substance under Annex XIII.","evidenceIds":["e1","e2"]}],"limitations":["Verify the substance and applicable Annex XIII criteria; distinguish substance and mixture requirements.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-a6b0f73e, lk-7270102b, lk-8f7e14cd, lk-18532d6e, lk-b362e9cb)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-a6b0f73e, lk-52b26fdd, lk-7270102b, lk-8f7e14cd, lk-18532d6e, lk-b362e9cb)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-a6b0f73e, lk-52b26fdd, lk-7270102b, lk-8f7e14cd, lk-18532d6e, lk-b362e9cb)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-52b26fdd, lk-8f7e14cd)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

