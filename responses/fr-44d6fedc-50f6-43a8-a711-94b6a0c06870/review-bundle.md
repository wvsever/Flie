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
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58

- inputSha256: `eee327ef9f9c992c73c451971bd1ffe3ebefc1c6f9642abeee7323b6d48a366b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-cba08d1badd0503cace5f551 (cited), eu-reach-regulation-1907-2006/p-736cec6fbf22529b53010540 (cited), eu-reach-regulation-1907-2006/p-879cce99687c45e438f1ae11 (context), eu-reach-regulation-1907-2006/p-d3577b4ca0b9a45932bc6a66 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58","kind":"obligation","title":"REACH Annex II 8.2.2.2(b)(i): the safety data sheet specifies the gloves to be worn","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"Specificeer — afhankelijk van het gevaar dat met de stof of het mengsel verbonden is en het risico van contact, alsook met betrekking tot de hoeveelheid en de duur van blootstelling van de huid — duidelijk het soort handschoenen dat bij het werken met de stof of het mengsel moet worden gedragen, met inbegrip van:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"het soort materiaal en de dikte,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"de typische of minimumdoorbraaktijd van het handschoenmateriaal."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cba08d1badd0503cace5f551","quote":"De informatie waarnaar in dit punt wordt gevraagd, moet worden verstrekt tenzij een blootstellingsscenario met die informatie bij het veiligheidsinformatieblad is gevoegd."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"Vermeld zo nodig extra maatregelen voor de bescherming van de handen."}],"actor":{"text":"Supplier compiling the safety data sheet.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must clearly specify the type of gloves to be worn when handling the substance or mixture, including the type and thickness of the material and the typical or minimum breakthrough time of the glove material, and must state additional hand protection measures where necessary.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Depends on hazard, contact risk and amount and duration of skin exposure.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"The information need not be given in section 8.2 itself if an exposure scenario that contains this information is attached to the safety data sheet. An attached scenario that lacks the information does not meet the condition.","evidenceIds":["e4"]}],"limitations":["Annex II section 8.2.2.2(b)(i), not Article 135. Information requirement on the supplier, not a universal glove specification; site PPE selection requires a separate workplace assessment. Sections 8.2.2.1 and 8.2.2.2 also set general requirements for all PPE information (good occupational hygiene practice, use together with other control measures, Regulation (EU) 2016/425 and CEN standards); they are not repeated here.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-2aecf1f9-ced3-45a9-a852-10dad86c9f64

- inputSha256: `85198079f3d6ed811e87cb67a46cdaa74015f8cd4a5520598ae3caeeb55e9b66`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-9be2b9da16221fcdbe63e7d3 (context), eu-reach-regulation-1907-2006/p-7bcb613fb53ea509d4aa879b (cited), eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2aecf1f9-ced3-45a9-a852-10dad86c9f64","kind":"obligation","title":"REACH Annex II section 10: the safety data sheet describes stability and reactivity and gives reasons for missing properties","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7bcb613fb53ea509d4aa879b","quote":"In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7bcb613fb53ea509d4aa879b","quote":"Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven."}],"actor":{"text":"Supplier compiling the safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Must describe the stability of the substance or mixture and the possibility of hazardous reactions occurring under certain conditions of use and also if released into the environment, with reference to the test methods used where appropriate. Must give the reasons if the sheet states that a particular property does not apply or that no information on it is available.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Test methods: reference where appropriate.","evidenceIds":["e1"]},{"text":"Reasons: required when it is stated that a particular property does not apply or that information on a particular property is not available.","evidenceIds":["e2"]}],"limitations":["Introduction of Annex II section 10 only. The detailed content of subsections 10.1 to 10.6 (reactivity, chemical stability, hazardous reactions, conditions to avoid, incompatible materials, decomposition products) is not represented here. Not a site-specific hazard assessment.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-2d26baee-df96-453a-88ee-2652b5b67ee1

- inputSha256: `04d8cac1b1fffd7b48523834f10588ba63306ea0e68ba8fec671665ebbba9f05`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (context), eu-reach-regulation-1907-2006/p-127c37fec4b6ef97ddaf44bc (cited), eu-reach-regulation-1907-2006/p-445f1858b1bc87a4159a881d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d26baee-df96-453a-88ee-2652b5b67ee1","kind":"obligation","title":"REACH Annex II 1.3: the safety data sheet identifies its supplier and gives the contact details","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-127c37fec4b6ef97ddaf44bc","quote":"De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-127c37fec4b6ef97ddaf44bc","quote":"Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-127c37fec4b6ef97ddaf44bc","quote":"Wanneer de verstrekker niet gevestigd is in de lidstaat waar de stof of het mengsel in de handel wordt gebracht en hij voor die lidstaat een verantwoordelijke persoon heeft aangewezen, moet ook het volledige adres en het telefoonnummer van die verantwoordelijke persoon worden vermeld."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-127c37fec4b6ef97ddaf44bc","quote":"Wanneer een enige vertegenwoordiger werd aangewezen, mogen eveneens de contactgegevens van de fabrikant of formuleerder van buiten de Unie worden verstrekt."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-127c37fec4b6ef97ddaf44bc","quote":"Voor registranten moet de informatie over de leverancier van het veiligheidsinformatieblad en, in voorkomend geval, over de leverancier van de stof of het mengsel overeenkomen met de in de registratie gegeven informatie over de identiteit van de fabrikant, de importeur of de enige vertegenwoordiger."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Must identify the supplier of the safety data sheet, whether manufacturer, importer, only representative, downstream user or distributor; must state the full address and telephone number of that supplier, and an email address of a competent person responsible for the safety data sheet.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If the supplier is not established in the Member State where the substance or mixture is placed on the market and has designated a responsible person for that Member State, the full address and telephone number of that responsible person must also be given. The passage does not itself require a designation.","evidenceIds":["e3"]},{"text":"For registrants, the information on the supplier of the safety data sheet and, where applicable, on the supplier of the substance or mixture must match the information on the identity of the manufacturer, importer or only representative given in the registration.","evidenceIds":["e5"]},{"text":"Where an only representative has been designated, the contact details of the manufacturer or formulator from outside the Union may also be given. This is a permission, not a duty.","evidenceIds":["e4"]}],"limitations":["Do not treat contact validation as legal approval. The emergency telephone number is governed by Annex II 1.4 and is not part of this record.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-596c8184-ccab-4527-9e90-d5cf23b79eb5

- inputSha256: `4ecd37434c16a36ad5dafd1aabfe1ad0f5f9c0f793bb591a17fd97e595085f2b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ed4bf9216d9c5365b9f37521 (context), eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (cited), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-596c8184-ccab-4527-9e90-d5cf23b79eb5","kind":"obligation","title":"REACH Annex II 0.2.5: date, revision marking and change notice on the safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging."}],"actor":{"text":"Supplier compiling or revising a safety data sheet.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must state on the first page the date on which the safety data sheet was compiled. For a revised safety data sheet, must state on the first page the date of compilation marked as \"Revision: (date)\" and one or more indications of which version is replaced, such as a version number, a revision number or the date of supersession. When a revised version is provided to recipients, must bring the changes to their attention in section 16.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Revision date, revision marking and indication of the replaced version: only for revised safety data sheets.","evidenceIds":["e3"]},{"text":"Notice of the changes: when the sheet has been revised and the new, revised version is provided to recipients.","evidenceIds":["e2"]}],"exceptions":[{"text":"The changes need not be brought to attention in section 16 if they are indicated elsewhere.","evidenceIds":["e2"]}],"limitations":["The version metadata alone does not establish that the SDS is legally current. Article 31(9) governs update triggers and distribution.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c

- inputSha256: `894eedb163e1a57e442e672b9102e917dca22f46eb9558c42ab2e23b05d24126`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4b7d5d067e659e4a83ca8807 (context), eu-reach-regulation-1907-2006/p-5bd50b8d2ba24ae9a01b9f17 (cited), eu-reach-regulation-1907-2006/p-6ad8524fd6d2f9c172137e73 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c","kind":"obligation","title":"REACH Annex II section 6: the safety data sheet recommends measures for accidental release","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5bd50b8d2ba24ae9a01b9f17","quote":"In deze rubriek van het veiligheidsinformatieblad moeten aanbevelingen worden opgenomen voor passende maatregelen wanneer de stof of het mengsel wordt geloosd, lekt of vrijkomt, om schadelijke gevolgen voor personen, eigendommen en het milieu te voorkomen of tot een minimum te beperken."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5bd50b8d2ba24ae9a01b9f17","quote":"Wanneer het gevaar in aanzienlijke mate afhangt van de geloosde hoeveelheid moet voor de maatregelen ook een onderscheid worden gemaakt tussen grote en kleine lozingen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5bd50b8d2ba24ae9a01b9f17","quote":"Wanneer volgens de procedures voor insluiting en terugwinning verschillende praktijken vereist zijn, moeten die in het veiligheidsinformatieblad worden vermeld."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Must include recommendations for the appropriate response to spills, leaks or releases, to prevent or minimise adverse effects on persons, property and the environment. Must distinguish between responses to large and small spills where the spill volume has a significant impact on the hazard. Must state the different practices where the procedures for containment and recovery require them.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Large and small spills: only where the hazard depends to a significant extent on the quantity spilled. The text gives no numerical limit.","evidenceIds":["e2"]},{"text":"Different practices: only where the containment and recovery procedures indicate that they are required.","evidenceIds":["e3"]}],"limitations":["Introduction of Annex II section 6 only; the detailed content of the subsections of section 6 is separate. This is a document-content requirement, not an actual emergency-response instruction. Follow the substance-specific SDS and qualified safety procedures.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3

- inputSha256: `27ab5d5285abe500af4e9ef92892e8bfe9ac2294125e634701f2edbc0053b9b1`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-9c882505038fc60521b4c28c (context), eu-reach-regulation-1907-2006/p-d3577b4ca0b9a45932bc6a66 (cited), eu-reach-regulation-1907-2006/p-cba08d1badd0503cace5f551 (cited), eu-reach-regulation-1907-2006/p-736cec6fbf22529b53010540 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3","kind":"obligation","title":"REACH Annex II 8.1.1: the safety data sheet lists the national occupational and biological limit values and their legal basis","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"Indien beschikbaar moeten voor de stof of voor elk van de stoffen in het mengsel de volgende nationale grenswaarden, alsook de rechtsgrondslag van elk van die grenswaarden, worden vermeld die momenteel van toepassing zijn in de lidstaat waar het veiligheidsinformatieblad wordt verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"Bij de vermelding van de grenswaarden voor beroepsmatige blootstelling moet de in rubriek 3 gespecificeerde chemische identiteit worden gebruikt."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie voor beroepsmatige blootstelling overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU van de Commissie ( 37 );"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie overeenkomstig Richtlijn 2004/37/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"alle andere nationale grenswaarden voor beroepsmatige blootstelling;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cba08d1badd0503cace5f551","quote":"de nationale biologische grenswaarden die overeenstemmen met de biologische grenswaarden van de Unie overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cba08d1badd0503cace5f551","quote":"alle andere nationale biologische grenswaarden."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Must list, where available, for the substance or for each of the substances in the mixture, the national limit values currently applicable in the Member State where the safety data sheet is provided, together with the legal basis of each: (1) national occupational exposure limit values corresponding to Union limit values under Directive 98/24/EC, with the notations; (2) those corresponding to Union limit values under Directive 2004/37/EC, with the notations; (3) any other national occupational exposure limit values; (4) national biological limit values corresponding to Union biological limit values under Directive 98/24/EC, with the notations; (5) any other national biological limit values. For occupational exposure limit values, the chemical identity specified in section 3 must be used.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Only limit values that are available and currently apply in the Member State where the safety data sheet is provided.","evidenceIds":["e1"]},{"text":"The notations are those referred to in Article 2(3) of Commission Decision 2014/113/EU.","evidenceIds":["e3","e4","e6"]}],"limitations":["No Belgian limit value is stated or implied; the values and their legal basis must be read in current Belgian law. Sections 8.1.2 to 8.1.5 (monitoring procedures, air contaminants formed in use, DNEL/PNEC, control banding) are separate requirements.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7

- inputSha256: `e8657545f82bee30de51a9378423e082282df027016bddc42ad5a92495570a7a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-81bb997819a7f96ab48ebc8f (context), eu-reach-regulation-1907-2006/p-34dc636b313514263b5e8708 (cited), eu-reach-regulation-1907-2006/p-ccac7937966882ee11c6cfd9 (context), eu-reach-regulation-1907-2006/p-65f2623ec3dc20d2a28e8910 (context), eu-reach-regulation-1907-2006/p-4b433aad6f1dd344db8bc976 (cited), eu-reach-regulation-1907-2006/p-c36173b0c84fdfb4754a2c3a (context), eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7","kind":"prohibition","title":"REACH Annex XVII entry 2: vinyl chloride may not be used as aerosol propellant, and aerosols containing it as propellant may not be placed on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Mag niet worden gebruikt als drijfgas in spuitbussen voor welk gebruik dan ook."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Spuitbussen die de stof als drijfgas bevatten, mogen niet in de handel worden gebracht."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"2. Chlooretheen (vinylchloride)"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"CAS-nr. 75-01-4"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"EG-nr. 200-831-0"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4b433aad6f1dd344db8bc976","quote":"Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn."}],"actor":{"text":"Any person who uses vinyl chloride as an aerosol propellant or places aerosol dispensers containing it as propellant on the market.","evidenceIds":["e1","e2"]},"action":{"text":"Must not use vinyl chloride as propellant in aerosols for any use. Must not place on the market aerosol dispensers that contain vinyl chloride as propellant.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Substance: chloroethene (vinyl chloride), CAS No 75-01-4, EC No 200-831-0, in the function of aerosol propellant. The entry does not restrict PVC or other uses of vinyl chloride.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Scientific research and development (Article 67(1)): the restriction does not apply to the manufacture, placing on the market or use of a substance in scientific research and development, which Article 3(23) defines as scientific experimentation, analysis or chemical research carried out under controlled conditions in a volume of less than 1 tonne per year.","evidenceIds":["e7","e8"]},{"text":"Export handling (introduction to Annex XVII, entries 1 to 58): the restrictions do not apply to storage, keeping, treatment, filling into containers or transfer from one container to another of these substances for export, unless manufacture of the substances is prohibited. This does not permit use as a propellant or placing such aerosols on the market.","evidenceIds":["e6"]},{"text":"Cosmetic products (Article 67(2)): paragraph 1 does not apply to the use of substances in cosmetic products as defined in Directive 76/768/EEC, with regard to restrictions addressing risks to human health within the scope of that directive.","evidenceIds":["e10"]},{"text":"Product and process orientated research and development is exempt only if Annex XVII says so and up to the maximum quantity it specifies; entry 2 as archived contains no such exemption.","evidenceIds":["e9","e1","e2"]}],"limitations":["Annex XVII entry 2 only. The two prohibitions (use, and placing on the market) share the same substance and propellant condition. The general exclusions of Article 2 were not assessed for this entry. This does not prohibit every use of PVC or vinyl-containing products. Directive 76/768/EEC is cited as in the archived text; whether a later act replaces that reference is not established here.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bab95e9a-bd04-452a-8da5-d61079ef3482

- inputSha256: `28f331a9c496845516c7b2ed4988aa577587c39dc9afe1067c9147d7e77ca0fa`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (context), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (cited), eu-reach-regulation-1907-2006/p-127c37fec4b6ef97ddaf44bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bab95e9a-bd04-452a-8da5-d61079ef3482","kind":"obligation","title":"REACH Annex II 1.1(b): a supplier who omits part of the registration number answers an authority request within seven days","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en"}],"actor":{"text":"Supplier who is a distributor or downstream user and who omits from the safety data sheet the part of the registration number that refers to the individual registrant of a joint submission.","evidenceIds":["e1","e2"]},"action":{"text":"Must provide the full registration number to the enforcement authority of the Member State on request or, if the supplier does not have the full number, forward the request to its own supplier and at the same time inform the enforcement authority of this.","evidenceIds":["e1"]},"conditions":[{"text":"The omission is allowed only for the part of the number that refers to the individual registrant of a joint submission, only for a supplier who is a distributor or downstream user, and without prejudice to the obligations of downstream users under Article 39.","evidenceIds":["e2"]},{"text":"Both conditions of the permission apply together: (a) the supplier assumes the responsibility to provide the full registration number on request for enforcement purposes or, if the full number is not available, to forward the request to its supplier in line with point (b); and (b) the supplier responds or forwards within the time limits.","evidenceIds":["e3","e1"]},{"text":"The request comes directly from the enforcement authority or is forwarded by the recipient of the supplier.","evidenceIds":["e1"]}],"timing":[{"text":"Full number available: provide it to the enforcement authority within seven days of receipt of the request.","evidenceIds":["e1"]},{"text":"Full number not available: forward the request to the supplier within seven days of the request, and inform the enforcement authority at the same time.","evidenceIds":["e1"]}],"limitations":["Not a universal seven-day deadline for all REACH requests, and not a duty of a contractor who only receives a safety data sheet. The text says \"seven days\" and does not specify calendar or working days. Article 39 obligations are separate.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0

- inputSha256: `1e6056d373dec81656c54ec16e93164881eafb2ac13b6f89f1c78801d3d3807a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (context), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (cited), eu-reach-regulation-1907-2006/p-127c37fec4b6ef97ddaf44bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0","kind":"obligation","title":"REACH Annex II 1.2: the safety data sheet describes the relevant identified uses and the uses advised against","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen)."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Must give at least a brief description of the identified uses of the substance or mixture that are relevant for the recipient or recipients. Must state, where applicable, the uses that the supplier advises against and why; this need not be an exhaustive list.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where a chemical safety report is required, the information in this subsection must be consistent with the identified uses in the chemical safety report and with the exposure scenarios from that report set out in the annex to the safety data sheet. Without a required report this consistency condition does not apply.","evidenceIds":["e3"]},{"text":"Uses advised against: only where applicable.","evidenceIds":["e2"]}],"limitations":["When a chemical safety report is required follows from other provisions of REACH and is not decided here.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48

- inputSha256: `044d7c1e3ba06bb74b7c1219953c2932ea78fb58d0c04b3dc5a99388c1dc2a08`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-cba08d1badd0503cace5f551 (cited), eu-reach-regulation-1907-2006/p-736cec6fbf22529b53010540 (cited), eu-reach-regulation-1907-2006/p-879cce99687c45e438f1ae11 (context), eu-reach-regulation-1907-2006/p-d3577b4ca0b9a45932bc6a66 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48","kind":"obligation","title":"REACH Annex II 8.2.2.2(c): the safety data sheet specifies respiratory protection","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"Specificeer voor gassen, dampen, nevel of stof, afhankelijk van het gevaar en het risico van blootstelling, het soort te gebruiken beschermingsmiddel, zoals luchtzuiverende ademhalingstoestellen met vermelding van het eigenlijke zuiverende element (patroon of filterbus), doeltreffende deeltjesfilters en doeltreffende maskers, of onafhankelijke ademhalingsapparatuur."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cba08d1badd0503cace5f551","quote":"De informatie waarnaar in dit punt wordt gevraagd, moet worden verstrekt tenzij een blootstellingsscenario met die informatie bij het veiligheidsinformatieblad is gevoegd."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Must specify, for gases, vapours, mist or dust, the type of protective equipment to be used, such as air-purifying respirators with the proper purifying element (cartridge or canister), adequate particulate filters and adequate masks, or self-contained breathing apparatus.","evidenceIds":["e1"]},"conditions":[{"text":"Based on hazard and exposure risk.","evidenceIds":["e1"]}],"exceptions":[{"text":"The information need not be given in section 8.2 itself if an exposure scenario that contains this information is attached to the safety data sheet. An attached scenario that lacks the information does not meet the condition.","evidenceIds":["e2"]}],"limitations":["Annex II 8.2.2.2(c), not Article 135. This is a supplier information duty; actual worker protection depends on the workplace assessment.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-cba08d1badd0503cace5f551 (cited by lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58, lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48)

```text
8.1.1.4. de nationale biologische grenswaarden die overeenstemmen met de biologische grenswaarden van de Unie overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.5. alle andere nationale biologische grenswaarden.
8.1.2. Verstrek minstens voor de meest relevante stoffen informatie over de huidige aanbevolen monitoringprocedures.
8.1.3. Indien bij het beoogde gebruik van de stof of het mengsel luchtvervuilende stoffen worden gevormd, moeten daarvoor toepasselijke grenswaarden voor beroepsmatige blootstelling en/of biologische grenswaarden worden vermeld.
8.1.4. Indien een chemischeveiligheidsrapport vereist is, of een DNEL overeenkomstig punt 1.4 van bijlage I dan wel een PNEC overeenkomstig punt 3.3 van bijlage I beschikbaar is, moeten de relevante DNEL’s en PNEC’s voor de stof worden gegeven voor de blootstellingsscenario’s van het chemischeveiligheidsrapport die in de bijlage bij het veiligheidsinformatieblad zijn beschreven.
8.1.5. Indien de stoffen of mengsels voor beheersingsdoeleinden in groepen worden ingedeeld (“control banding”) om beslissingen te nemen over risicobeheersmaatregelen in verband met specifiek gebruik, moeten voldoende details worden verstrekt om een doeltreffend risicobeheer mogelijk te maken. De context en de beperkingen van de specifieke aanbeveling om de stoffen of mengsels voor beheersingsdoeleinden in groepen in te delen, moeten worden toegelicht.
8.2. Maatregelen ter beheersing van blootstelling
De informatie waarnaar in dit punt wordt gevraagd, moet worden verstrekt tenzij een blootstellingsscenario met die informatie bij het veiligheidsinformatieblad is gevoegd.
Wanneer de leverancier heeft afgezien van een test krachtens rubriek 3 van bijlage XI, moet hij de specifieke gebruiksomstandigheden vermelden die verantwoorden waarom van de test werd afgezien.
Wanneer een stof is geregistreerd als een (locatiegebonden of vervoerd) geïsoleerd tussenproduct, moet de leverancier verklaren dat dit veiligheidsinformatieblad in overeenstemming is met de specifieke voorwaarden die de registratie overeenkomstig artikel 17 of 18 rechtvaardigen.
8.2.1. Passende technische maatregelen
De beschrijving van passende maatregelen ter beheersing van blootstelling moet verband houden met het geïdentificeerde gebruik van de stof of het mengsel bedoeld in punt 1.2. Deze informatie moet volstaan om het de werkgever mogelijk te maken in voorkomend geval een beoordeling uit te voeren van het risico voor de veiligheid van de gezondheid van de werknemers ingevolge de aanwezigheid van de stof of het mengsel overeenkomstig de artikelen 4 tot en met 6 van Richtlijn 98/24/EG en de artikelen 3 tot en met 5 van Richtlijn 2004/37/EG.
Deze informatie moet een aanvulling vormen op de reeds in rubriek 7 verstrekte gegevens.
8.2.2. Individuele beschermingsmaatregelen, zoals persoonlijke beschermingsmiddelen
8.2.2.1. De informatie over het gebruik van persoonlijke beschermingsmiddelen moet in overeenstemming zijn met goede beroepsmatige hygiënepraktijken en samengaan met andere beheersingsmaatregelen, zoals technische maatregelen, ventilatie en isolatie. In voorkomend geval moet worden verwezen naar rubriek 5 voor specifiek advies inzake persoonlijke beschermingsmiddelen tegen vuur/chemische stoffen.
8.2.2.2. Rekening houdend met Verordening (EU) 2016/425 van het Europees Parlement en de Raad ( 38 ) en verwijzend naar de desbetreffende CEN-normen, moeten gedetailleerde specificaties worden verstrekt over welk beschermingsmiddel doeltreffende en geschikte bescherming biedt, zoals:
a)
Bescherming van de ogen/het gezicht
Het vereiste soort bescherming van de ogen/het gezicht moet worden vastgesteld op grond van het gevaar dat de stof of het mengsel inhoudt en van het risico van contact, zoals veiligheidsbrillen, veiligheidsstofbrillen, gezichtsschermen.
b)
```

### eu-reach-regulation-1907-2006 p-736cec6fbf22529b53010540 (cited by lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58, lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48)

```text
Bescherming van de huid
i)
Bescherming van de handen
Specificeer — afhankelijk van het gevaar dat met de stof of het mengsel verbonden is en het risico van contact, alsook met betrekking tot de hoeveelheid en de duur van blootstelling van de huid — duidelijk het soort handschoenen dat bij het werken met de stof of het mengsel moet worden gedragen, met inbegrip van:
—
het soort materiaal en de dikte,
—
de typische of minimumdoorbraaktijd van het handschoenmateriaal.
Vermeld zo nodig extra maatregelen voor de bescherming van de handen.
ii)
Andere maatregelen
Specificeer, indien andere lichaamsdelen dan de handen moeten worden beschermd, het soort en de kwaliteit van de vereiste beschermingsmiddelen — zoals kaphandschoenen, laarzen, overalls — afhankelijk van de gevaren die met de stof of het mengsel verbonden zijn en het risico van contact.
Vermeld zo nodig extra maatregelen voor de bescherming van de huid en specifieke hygiënische maatregelen.
c)
Bescherming van de ademhalingswegen
Specificeer voor gassen, dampen, nevel of stof, afhankelijk van het gevaar en het risico van blootstelling, het soort te gebruiken beschermingsmiddel, zoals luchtzuiverende ademhalingstoestellen met vermelding van het eigenlijke zuiverende element (patroon of filterbus), doeltreffende deeltjesfilters en doeltreffende maskers, of onafhankelijke ademhalingsapparatuur.
d)
Thermische gevaren
Wanneer wordt vermeld dat voor materialen die een thermisch gevaar inhouden beschermingsmiddelen moeten worden gedragen, moet bijzondere aandacht worden besteed aan de constructie van het persoonlijke beschermingsmiddel.
8.2.3. Beheersing van milieublootstelling
```

### eu-reach-regulation-1907-2006 p-879cce99687c45e438f1ae11 (context by lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48)

```text
Verstrek de informatie die de werkgever nodig heeft om zijn verplichtingen in verband met de Uniewetgeving inzake milieubescherming na te komen.
Indien een chemischeveiligheidsrapport vereist is, moet voor de blootstellingsscenario’s als beschreven in de bijlage bij het veiligheidsinformatieblad een samenvatting worden verstrekt van de risicobeheersmaatregelen die de blootstelling van het milieu aan de stof naar behoren beheersen.
9. RUBRIEK 9: Fysische en chemische eigenschappen
Vermeld indien relevant in deze rubriek van het veiligheidsinformatieblad de empirische gegevens met betrekking tot de stof of het mengsel. Artikel 8, lid 2, van Verordening (EG) nr. 1272/2008 is van toepassing.
Verstrek, opdat de juiste beheersingsmaatregelen kunnen worden genomen, alle relevante informatie over de stof of het mengsel. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
Ingeval de informatie niet geldt voor het mengsel als geheel, moet duidelijk worden vermeld op welke stof in het mengsel de informatie betrekking heeft.
De gerapporteerde eigenschappen moeten duidelijk worden geïdentificeerd en gerapporteerd in de passende meeteenheden. De bepalingsmethode moet worden vermeld, met inbegrip van de meet- en referentieomstandigheden, indien dat relevant is voor de interpretatie van de getalwaarde. Tenzij anders bepaald, zijn de standaardomstandigheden van temperatuur en druk respectievelijk 20 °C en 101,3 kPa.
De in de punten 9.1 en 9.2 genoemde eigenschappen kunnen in de vorm van een lijst worden gepresenteerd. Indien dat passend wordt geacht, kan de volgorde van de eigenschappen in de punten verschillend zijn.
9.1. Informatie over fysische en chemische basiseigenschappen
Elk veiligheidsinformatieblad moet de hieronder genoemde eigenschappen vermelden. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moet dat duidelijk worden aangegeven, zo mogelijk met vermelding van de redenen daarvoor.
a)
Fysische toestand
Vermeld de fysische toestand (gas, vloeistof of vaste stof), bij voorkeur onder standaardomstandigheden van temperatuur en druk.
De definities van de termen gas, vloeistof en vaste stof in punt 1.0 van bijlage I bij Verordening (EG) nr. 1272/2008 zijn van toepassing.
b)
Kleur
Vermeld de kleur van de stof of het mengsel zoals geleverd.
Wanneer één veiligheidsinformatieblad wordt gebruikt voor varianten van een mengsel die verschillende kleuren kunnen hebben, kan de term “verschillende” worden gebruikt om de kleur te beschrijven.
c)
Geur
```

### eu-reach-regulation-1907-2006 p-d3577b4ca0b9a45932bc6a66 (cited by lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58, lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3, lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48)

```text
d)
Ander advies zoals:
i)
ventilatievereisten;
ii)
specifieke ontwerpen voor opslagruimten of -vaten (inclusief tussenschotten en ventilatie);
iii)
indien relevant, maximale hoeveelheid die in bepaalde omstandigheden mag worden opgeslagen, en
iv)
compatibele verpakkingen.
7.3. Specifiek eindgebruik
Voor stoffen en mengsels die voor specifiek eindgebruik zijn ontworpen, moeten gedetailleerde en praktische aanbevelingen worden geformuleerd voor het in punt 1.2 bedoelde geïdentificeerde gebruik. Indien een blootstellingsscenario is bijgevoegd, kan daarnaar worden verwezen; zo niet moet de informatie overeenkomstig de punten 7.1 en 7.2 worden verstrekt. Indien een actor in de toeleveringsketen voor het mengsel een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat het veiligheidsinformatieblad en de blootstellingsscenario’s overeenkomen met het chemischeveiligheidsrapport voor het mengsel in plaats van met de chemischeveiligheidsrapporten voor elke stof in het mengsel. Wanneer er specifieke richtsnoeren voor de industrie of de sector bestaan, kan daarnaar in detail worden verwezen (met vermelding van de bron en de datum van afgifte van de richtsnoeren).
8. RUBRIEK 8: Maatregelen ter beheersing van blootstelling/persoonlijke bescherming
In deze rubriek van het veiligheidsinformatieblad moeten de toepasselijke grenswaarden voor beroepsmatige blootstelling en de nodige risicobeheersingsmaatregelen worden beschreven.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in deze rubriek van het veiligheidsinformatieblad overeenstemmen met de informatie die in het chemischeveiligheidsrapport voor het geïdentificeerde gebruik is gegeven en met de blootstellingsscenario’s met de beschrijving van de risicobeheersing van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
8.1. Controleparameters
8.1.1. Indien beschikbaar moeten voor de stof of voor elk van de stoffen in het mengsel de volgende nationale grenswaarden, alsook de rechtsgrondslag van elk van die grenswaarden, worden vermeld die momenteel van toepassing zijn in de lidstaat waar het veiligheidsinformatieblad wordt verstrekt. Bij de vermelding van de grenswaarden voor beroepsmatige blootstelling moet de in rubriek 3 gespecificeerde chemische identiteit worden gebruikt.
8.1.1.1. de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie voor beroepsmatige blootstelling overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU van de Commissie ( 37 );
8.1.1.2. de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie overeenkomstig Richtlijn 2004/37/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.3. alle andere nationale grenswaarden voor beroepsmatige blootstelling;
```

### eu-reach-regulation-1907-2006 p-9be2b9da16221fcdbe63e7d3 (context by lk-2aecf1f9-ced3-45a9-a852-10dad86c9f64)

```text
9.2.2. Andere veiligheidskenmerken
De hieronder vermelde eigenschappen, veiligheidskenmerken en testresultaten kunnen nuttig zijn om ten aanzien van een stof of mengsel het volgende aan te geven:
a)
mechanische gevoeligheid;
b)
temperatuur van zelfversnellende polymerisatie;
c)
ontstaan van explosieve mengsels van stof en lucht;
d)
zuur/alkalireserve;
e)
verdampingssnelheid;
f)
mengbaarheid;
g)
geleidingsvermogen;
h)
corroderend vermogen;
i)
gasgroep;
```

### eu-reach-regulation-1907-2006 p-7bcb613fb53ea509d4aa879b (cited by lk-2aecf1f9-ced3-45a9-a852-10dad86c9f64)

```text
j)
redoxpotentiaal;
k)
mogelijkheid tot radicaalvorming;
l)
fotokatalytische eigenschappen.
Vermeld andere fysische en chemische parameters indien dat relevant is voor het veilige gebruik van de stof of het mengsel.
10. RUBRIEK 10: Stabiliteit en reactiviteit
In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven.
10.1. Reactiviteit
10.1.1. Beschrijf de reactiviteitsgevaren van de stof of het mengsel. Verstrek specifieke testgegevens voor de stof of het hele mengsel wanneer die beschikbaar zijn. De informatie kan echter ook op algemene gegevens voor de categorie of soort stof of mengsel zijn gebaseerd wanneer dergelijke gegevens het verwachte gevaar van de stof of het mengsel correct weergeven.
10.1.2. Wanneer voor mengsels geen gegevens beschikbaar zijn, moeten gegevens over de stoffen in het mengsel worden verstrekt. Bij de vaststelling van incompatibele producten moet rekening worden gehouden met de stoffen, recipiënten en verontreinigingen waaraan de stof of het mengsel tijdens het vervoer, de opslag of het gebruik kan worden blootgesteld.
10.2. Chemische stabiliteit
Vermeld of de stof of het mengsel bij normale atmosferische omstandigheden en verwachte temperatuur en druk bij opslag en hantering stabiel of onstabiel is. Beschrijf stabilisatoren die worden of misschien moeten worden gebruikt om de stof of het mengsel chemisch stabiel te houden. Vermeld de mogelijke implicatie voor de veiligheid van een verandering in fysisch voorkomen van de stof of het mengsel. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de houdbaarheid en instructies over de wijze waarop de desensibilisatie moet worden gecontroleerd, en vermeld dat het verwijderen van het ongevoeligheidsagens het product tot een ontplofbare stof maakt.
10.3. Mogelijke gevaarlijke reacties
Vermeld in voorkomend geval of de stof of het mengsel kan reageren of polymeriseren, waarbij overdruk of overtollige hitte vrijkomt of andere gevaarlijke omstandigheden worden gecreëerd. Beschrijf de omstandigheden waarin zich gevaarlijke reacties kunnen voordoen.
10.4. Te vermijden omstandigheden
Vermeld omstandigheden zoals temperatuur, druk, licht, schokken, ontladingen van statische elektriciteit, trillingen of andere vormen van fysische belasting die tot een gevaarlijke situatie kunnen leiden (“te vermijden omstandigheden”), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de maatregelen die moeten worden genomen om de onbedoelde verwijdering van het ongevoeligheidsagens te voorkomen, en vermeld de te vermijden omstandigheden indien de stof of het mengsel onvoldoende ongevoelig is gemaakt.
10.5. Chemisch op elkaar inwerkende materialen
Vermeld groepen van stoffen of mengsels of specifieke stoffen, zoals water, lucht, zuren, basen of oxiderende stoffen, waarmee de stof of het mengsel kan reageren waardoor een gevaarlijke situatie ontstaat (zoals een ontploffing, het vrijkomen van giftige of ontvlambare materialen, of het vrijkomen van zeer grote hitte), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren.
```

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (context by lk-2aecf1f9-ced3-45a9-a852-10dad86c9f64)

```text
10.6. Gevaarlijke ontledingsproducten
Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad.
11. RUBRIEK 11: Toxicologische informatie
Deze rubriek van het veiligheidsinformatieblad is hoofdzakelijk bedoeld voor gebruik door medici, professionals inzake veiligheid en gezondheid op het werk en toxicologen. Verstrek een beknopte maar volledige en begrijpelijke beschrijving van de verschillende toxicologische (gezondheids)effecten, alsook de beschikbare gegevens die voor de vaststelling van die effecten werden gebruikt, en in voorkomend geval eveneens informatie over toxicokinetiek, metabolisme en verspreiding. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008
Verstrek informatie over de volgende relevante gevarenklassen:
a)
acute toxiciteit;
b)
huidcorrosie/-irritatie;
c)
ernstig oogletsel/oogirritatie;
d)
sensibilisatie van de luchtwegen/de huid;
e)
mutageniteit in geslachtscellen;
f)
carcinogeniteit;
g)
giftigheid voor de voortplanting;
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (cited by lk-2d26baee-df96-453a-88ee-2652b5b67ee1, lk-596c8184-ccab-4527-9e90-d5cf23b79eb5, lk-bab95e9a-bd04-452a-8da5-d61079ef3482, lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0)

```text
1. RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
In deze rubriek van het veiligheidsinformatieblad wordt voorgeschreven hoe de stof of het mengsel moet worden geïdentificeerd en hoe de geïdentificeerde vormen van gebruik, de naam van de leverancier van de stof of het mengsel en de contactgegevens van de leverancier van de stof of het mengsel, inclusief contactgegevens voor noodgevallen, in het veiligheidsinformatieblad moeten worden verstrekt.
1.1. Productidentificatie
Verstrek de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008 wanneer het een stof betreft, en overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008 wanneer het een mengsel betreft, en zoals vermeld op het etiket in de officiële taal/talen van de lidstaat/lidstaten wanneer de stof of het mengsel in de handel is gebracht, tenzij de betrokken lidstaat/lidstaten anders bepaalt/bepalen.
Voor registratieplichtige stoffen moet de productidentificatie overeenkomen met de in de registratie opgegeven productidentificatie en moet het krachtens artikel 20, lid 3, van deze verordening toegekende registratienummer eveneens worden vermeld. Er mogen aanvullende identificaties worden verstrekt, ook als ze niet zijn gebruikt in de registratie.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Er mag één veiligheidsinformatieblad worden verstrekt voor meer dan één stof of mengsel wanneer de informatie in dat veiligheidsinformatieblad voldoet aan de voorschriften van deze bijlage voor elk van die stoffen of mengsels.
Wanneer verschillende vormen van een stof worden behandeld in één veiligheidsinformatieblad, wordt de desbetreffende informatie voor elke vorm opgenomen, waarbij duidelijk wordt aangegeven welke informatie verband houdt met welke vorm. Als alternatief kan per vorm of per groep vormen een afzonderlijk veiligheidsinformatieblad worden opgesteld.
Als het veiligheidsinformatieblad betrekking heeft op een of meer nanovormen of stoffen die nanovormen omvatten, wordt dit aangegeven met het woord “nanovorm”.
Andere identificatiemiddelen
Eventueel mogen ook andere namen of synoniemen waarmee de stof of het mengsel is geëtiketteerd of waaronder het algemeen bekend is, worden verstrekt.
Wanneer het mengsel een unieke formule-identificatie (UFI) heeft overeenkomstig deel A, punt 5, van bijlage VIII bij Verordening (EG) nr. 1272/2008 en die UFI in het veiligheidsinformatieblad wordt vermeld, wordt de UFI in dit punt vermeld.
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen).
Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-127c37fec4b6ef97ddaf44bc (cited by lk-2d26baee-df96-453a-88ee-2652b5b67ee1, lk-bab95e9a-bd04-452a-8da5-d61079ef3482, lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0)

```text
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd. Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is.
Wanneer de verstrekker niet gevestigd is in de lidstaat waar de stof of het mengsel in de handel wordt gebracht en hij voor die lidstaat een verantwoordelijke persoon heeft aangewezen, moet ook het volledige adres en het telefoonnummer van die verantwoordelijke persoon worden vermeld.
Wanneer een enige vertegenwoordiger werd aangewezen, mogen eveneens de contactgegevens van de fabrikant of formuleerder van buiten de Unie worden verstrekt.
Voor registranten moet de informatie over de leverancier van het veiligheidsinformatieblad en, in voorkomend geval, over de leverancier van de stof of het mengsel overeenkomen met de in de registratie gegeven informatie over de identiteit van de fabrikant, de importeur of de enige vertegenwoordiger.
1.4. Telefoonnummer voor noodgevallen
Verwijs naar diensten voor informatie in noodgevallen. Wanneer er een officieel adviesorgaan bestaat in de lidstaat waar de stof of het mengsel in de handel wordt gebracht (dat kan het orgaan zijn dat verantwoordelijk is voor het ontvangen van informatie in verband met de gezondheid van artikel 45 van Verordening (EG) nr. 1272/2008), moet het telefoonnummer daarvan worden vermeld, en kan dat volstaan. Wanneer de beschikbaarheid van dergelijke diensten om eender welke reden beperkt is, zoals bijvoorbeeld door openingstijden, of wanneer er beperkingen zijn wat het soort informatie betreft dat wordt verstrekt, moet dat duidelijk worden vermeld.
2. RUBRIEK 2: Identificatie van de gevaren
In deze rubriek van het veiligheidsinformatieblad worden de gevaren van de stof of het mengsel en de passende waarschuwingen voor die gevaren beschreven.
2.1. Indeling van de stof of het mengsel
Voor de indeling van een stof of een mengsel moeten de indelingscriteria van Verordening (EG) nr. 1272/2008 worden toegepast. Wanneer de leverancier voor opname in de inventaris van indelingen en etiketteringen informatie over de stof heeft verstrekt overeenkomstig artikel 40 van Verordening (EG) nr. 1272/2008 of die informatie heeft verstrekt als onderdeel van een registratie op grond van deze verordening, moet in het veiligheidsinformatieblad dezelfde indeling worden vermeld.
Indien het mengsel niet voldoet aan de indelingscriteria overeenkomstig Verordening (EG) nr. 1272/2008, moet dat duidelijk worden vermeld.
Informatie over de stoffen in het mengsel moet in punt 3.2 worden vermeld.
Indien de indeling, met inbegrip van de gevarenaanduidingen, niet volledig is uitgeschreven, moet worden verwezen naar rubriek 16, waar de volledige tekst van elke indeling, met inbegrip van elke gevarenaanduiding, moet worden vermeld.
De belangrijkste nadelige fysische, gezondheids- en milieueffecten moeten in de rubrieken 9 tot en met 12 van het veiligheidsinformatieblad worden opgenomen en zodanig worden geformuleerd dat een leek de gevaren van de stof of het mengsel kan identificeren.
2.2. Etiketteringselementen
Overeenkomstig Verordening (EG) nr. 1272/2008 moeten, volgens de indeling, minstens de volgende elementen op het etiket voorkomen: gevarenpictogram(men), signaalwoord(en), gevarenaanduiding(en) en veiligheidsaanbeveling(en). Een grafische reproductie van het hele gevarenpictogram in zwart-wit of een grafische reproductie van alleen het symbool mag worden gebruikt in de plaats van het kleurenpictogram van Verordening (EG) nr. 1272/2008.
De passende etiketteringselementen moeten overeenkomstig artikel 25, leden 1 tot en met 6, en artikel 32, lid 6, van Verordening (EG) nr. 1272/2008 worden verstrekt.
2.3. Andere gevaren
Vermeld informatie over het feit of de stof voldoet aan de criteria voor persistente, bioaccumulerende en toxische of zeer persistente en zeer bioaccumulerende stoffen overeenkomstig bijlage XIII, of de stof is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst van stoffen met hormoonontregelende eigenschappen, en of de stof een stof is die overeenkomstig de criteria van Gedelegeerde Verordening (EU) 2017/2100 van de Commissie ( 35 ) of Verordening (EU) 2018/605 van de Commissie ( 36 ) als een stof met hormoonontregelende eigenschappen is aangemerkt. Vermeld voor mengsels informatie voor elke stof die in het mengsel aanwezig is in een concentratie die gelijk is aan of hoger is dan 0,1 gewichtsprocent.
```

### eu-reach-regulation-1907-2006 p-445f1858b1bc87a4159a881d (context by lk-2d26baee-df96-453a-88ee-2652b5b67ee1)

```text
Verstrek informatie over andere gevaren die geen indeling tot gevolg hebben, maar die het algemene gevaar van de stof of het mengsel kunnen vergroten, zoals de vorming van luchtvervuilende stoffen tijdens het harden of verwerken, stofvorming, explosieve eigenschappen die niet voldoen aan de indelingscriteria van deel 2, punt 2.1, van bijlage I bij Verordening (EG) nr. 1272/2008, gevaar van stofexplosie, kruisgevoeligheid, verstikking, bevriezing, eventuele hoge geur- of smaakkracht, of milieueffecten zoals gevaren voor in de bodem levende organismen of het fotochemische vermogen tot ozonvorming. Bij gevaar voor een stofexplosie is de vermelding “Kan een explosief mengsel van stof en lucht vormen” gepast.
3. RUBRIEK 3: Samenstelling en informatie over de bestanddelen
In deze rubriek van het veiligheidsinformatieblad wordt de chemische identiteit van het (de) ingrediënt(en) van de stof of het mengsel beschreven, alsook de onzuiverheden en stabiliserende additieven zoals hieronder uiteengezet. Vermeld passende en beschikbare veiligheidsinformatie over oppervlaktechemie.
3.1. Stoffen
Verstrek de chemische identiteit van het hoofdbestanddeel van de stof door ten minste de productidentificatie of een van de andere identificatiemiddelen uit punt 1.1 te vermelden.
De chemische identiteit van eventuele onzuiverheden, stabiliserende additieven, of individuele bestanddelen die niet het hoofdbestanddeel zijn, en die zelf zijn ingedeeld en tot de indeling van de stof bijdragen, moet als volgt worden verstrekt:
a)
de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008;
b)
wanneer de productidentificatie niet beschikbaar is, een van de andere namen (triviale naam, handelsnaam, afkorting) of identificatienummers.
De specifieke concentratiegrens, de M-factor en de acute toxiciteitsschatting voor stoffen die zijn opgenomen in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 of zijn vastgesteld overeenkomstig bijlage I bij die verordening, moeten worden vermeld indien zij beschikbaar zijn.
Als de stof geregistreerd is en een nanovorm omvat, moeten de deeltjeskenmerken die de in bijlage VI beschreven nanovorm specificeren, worden vermeld.
Als de stof niet geregistreerd is, maar het veiligheidsinformatieblad nanovormen bestrijkt waarvan de deeltjeskenmerken gevolgen hebben voor de veiligheid van de stof, moeten die kenmerken worden vermeld.
Leveranciers van stoffen kunnen ervoor kiezen daarnaast ook alle bestanddelen, waaronder ook niet-ingedeelde bestanddelen, te vermelden.
In dit punt kan ook informatie over stoffen met meerdere bestanddelen worden verstrekt.
3.2. Mengsels
Voor ten minste alle stoffen waarnaar in de punten 3.2.1 of 3.2.2 wordt verwezen, moet de productidentificatie worden vermeld, alsook de concentratie of het concentratiebereik en de indeling. Leveranciers van mengsels kunnen ervoor kiezen daarnaast alle stoffen in het mengsel te vermelden, waaronder ook stoffen die niet aan de indelingscriteria voldoen. Aan de hand van deze informatie moet de afnemer gemakkelijk de gevaren van de stoffen in het mengsel kunnen identificeren. De gevaren van het mengsel zelf moeten in rubriek 2 worden vermeld.
De concentraties van de stoffen in een mengsel moeten op een van de volgende wijzen worden beschreven:
a)
exacte percentages in afnemende volgorde per massa of volume, wanneer dat technisch mogelijk is;
```

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (context by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5)

```text
10.2.1.1. Werknemers
10.2.1.2. Consumenten
10.2.1.3. Indirecte blootstelling van mensen via het milieu
10.2.2. Milieu
10.2.2.1. Aquatisch compartiment (inclusief sediment)
10.2.2.2. Terrestrisch compartiment
10.2.2.3. Luchtcompartiment
10.2.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
enz.
10.x. Algehele blootstelling (gecombineerd voor alle relevante bronnen waar de stof wordt uitgestoten/vrijkomt)
10.x.1 Gezondheid van de mens (gecombineerd voor alle blootstellingsrouten)
10.x.1.1.
10.x.2 Milieu (gecombineerd voor alle emissiebronnen)
10.x.2.1.
▼M58
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
DEEL A
0.1. Inleiding
0.1.1. Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt.
```

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (cited by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5, lk-bab95e9a-bd04-452a-8da5-d61079ef3482, lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0; excerpt; retrieve the complete passage with source.passages)

```text
[... 1120 characters before]
voorlichten over de gevaren van een stof of mengsel en informatie moet verstrekken over hoe de stof of het mengsel veilig kan worden opgeslagen, gehanteerd en verwijderd.
0.2.2. De informatie die in veiligheidsinformatiebladen wordt verstrekt, moet ook voldoen aan de voorschriften van Richtlijn 98/24/EG. Het veiligheidsinformatieblad moet met name werkgevers in staat stellen na te gaan of er gevaarlijke chemische agentia op de werkplek aanwezig zijn en de eventuele risico’s van het gebruik ervan voor de veiligheid en de gezondheid van de werknemers te beoordelen.
0.2.3. De informatie in het veiligheidsinformatieblad moet duidelijk en beknopt zijn. Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn. Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen.
0.2.4. In het veiligheidsinformatieblad moet eenvoudige, duidelijke en precieze taal worden gebruikt en moeten jargon, acroniemen en afkortingen worden vermeden. Vermeldingen zoals “kan gevaarlijk zijn”, “geen gevolgen voor de gezondheid”, “veilig in de meeste gebruiksomstandigheden”, “ongevaarlijk” of andere vermeldingen die erop wijzen dat de stof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, met inbegrip van de bijlagen, moeten worden genummerd en moeten ofwel een aanduiding bevatten van de lengte van het veiligheidsinformatieblad (zoals “blz. 1 van 3”) ofwel een aanduiding of er nog een bladzijde volgt (zoals “Vervolg op de volgende bladzijde” of “Einde van het veiligheidsinformatieblad”).
0.4. Inhoud van het veiligheidsinformatieblad
De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd. Het veiligheidsinformatieblad mag geen blanco punten bevatten.
0.5. Andere informatievoorschriften
In bepaalde gevallen kan het, gezien de zeer diverse eigenschappen van stoffen en mengsels, nodig zijn in de desbetreffende punten aanvullende relevante en beschikbare informatie te vermelden.
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of
[... 1327 characters after]
```

### eu-reach-regulation-1907-2006 p-4b7d5d067e659e4a83ca8807 (context by lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

```text
4.1.2. Geef aan:
a)
of onmiddellijke medische verzorging vereist is en of na een blootstelling uitgestelde effecten kunnen worden verwacht;
b)
of het wenselijk is de blootgestelde persoon in de frisse lucht te brengen;
c)
of het wenselijk is kleding en schoenen van de blootgestelde persoon te verwijderen en te hanteren, en
d)
of persoonlijke beschermingsmiddelen wenselijk zijn voor de personen die de eerste hulp verlenen.
4.2. Belangrijkste acute en uitgestelde symptomen en effecten
Verstrek kort samengevatte informatie over de belangrijkste acute en uitgestelde symptomen en effecten van blootstelling.
4.3. Vermelding van eventueel noodzakelijke onmiddellijke medische verzorging en speciale behandeling
Verstrek zo nodig informatie over klinische proeven en medische monitoring voor uitgestelde effecten, alsook specifieke details over tegengiffen (wanneer die bekend zijn) en contra-indicaties.
Voor sommige stoffen of mengsels kan het van belang zijn nadrukkelijk te vermelden dat speciale voorzieningen voor specifieke en onmiddellijke verzorging op de werkplek beschikbaar moeten zijn.
5. RUBRIEK 5: Brandbestrijdingsmaatregelen
Beschrijf in deze rubriek van het veiligheidsinformatieblad de voorschriften voor de bestrijding van een brand veroorzaakt door of in de nabijheid van de stof of het mengsel.
5.1. Blusmiddelen
Geschikte blusmiddelen:
verstrek informatie over de geschikte blusmiddelen.
Ongeschikte blusmiddelen:
```

### eu-reach-regulation-1907-2006 p-5bd50b8d2ba24ae9a01b9f17 (cited by lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

```text
geef aan of bepaalde blusmiddelen ongeschikt zijn in een specifieke situatie waarbij de stof of het mengsel betrokken is (bv. vermijd middelen onder hoge druk, die zouden kunnen leiden tot het ontstaan van een potentieel explosief mengsel van stof en lucht).
5.2. Speciale gevaren die door de stof of het mengsel worden veroorzaakt
Verstrek informatie over gevaren die door de stof of het mengsel kunnen worden veroorzaakt, zoals gevaarlijke verbrandingsproducten die zich vormen wanneer de stof of het mengsel brandt, bijvoorbeeld: “kan bij brand giftige koolmonoxidedampen produceren” of “produceert bij verbranding zwavel- en stikstofoxiden”.
5.3. Advies voor brandweerlieden
Geef advies over beschermende maatregelen die bij de bluswerkzaamheden moeten worden genomen, zoals “recipiënten met een waterstraal koel houden”, en over speciale beschermende uitrusting voor brandweerlieden, zoals laarzen, overalls, handschoenen, oog- en gezichtsmaskers en ademhalingsapparatuur.
6. RUBRIEK 6: Maatregelen bij het accidenteel vrijkomen van de stof of het mengsel
In deze rubriek van het veiligheidsinformatieblad moeten aanbevelingen worden opgenomen voor passende maatregelen wanneer de stof of het mengsel wordt geloosd, lekt of vrijkomt, om schadelijke gevolgen voor personen, eigendommen en het milieu te voorkomen of tot een minimum te beperken. Wanneer het gevaar in aanzienlijke mate afhangt van de geloosde hoeveelheid moet voor de maatregelen ook een onderscheid worden gemaakt tussen grote en kleine lozingen. Wanneer volgens de procedures voor insluiting en terugwinning verschillende praktijken vereist zijn, moeten die in het veiligheidsinformatieblad worden vermeld.
6.1. Persoonlijke voorzorgsmaatregelen, beschermingsmiddelen en noodprocedures
6.1.1. Voor andere personen dan de hulpdiensten
Verstrek advies in verband met het onopzettelijk lozen of vrijkomen van de stof of het mengsel, zoals:
a)
het dragen van passende beschermende uitrusting (met inbegrip van de persoonlijke beschermingsmiddelen in rubriek 8 van het veiligheidsinformatieblad) om besmetting van de huid, de ogen en de eigen kleding te voorkomen;
b)
verwijdering van ontstekingsbronnen, maatregelen voor voldoende ventilatie, tegengaan van stofvorming, en
c)
noodprocedures zoals de noodzaak om de gevarenzone te evacueren of een deskundige te raadplegen.
6.1.2. Voor de hulpdiensten
Verstrek advies over de geschiktheid van stoffen voor persoonlijke beschermende kleding (zoals “geschikt: butyleen”; “niet geschikt: pvc”).
6.2. Milieuvoorzorgsmaatregelen
Verstrek advies over milieuvoorzorgsmaatregelen die moeten worden genomen in verband met het onopzettelijk lozen of vrijkomen van de stof of het mengsel, zoals vermijden dat het product in afvoerkanalen, oppervlaktewater of grondwater terechtkomt.
```

### eu-reach-regulation-1907-2006 p-6ad8524fd6d2f9c172137e73 (context by lk-6c50c814-9bdd-4476-8ca1-6f7a310d531c)

```text
6.3. Insluitings- en reinigingsmethoden en -materiaal
6.3.1. Verstrek passend advies over hoe het geloosde product moet worden ingesloten. Passende insluitingsmethoden kunnen onder meer zijn:
a)
het afdammen of afdekken van afvoerkanalen;
b)
procedures om het geloosde product af te dekken.
6.3.2. Verstrek passend advies over hoe het geloosde product moet worden gereinigd. Passende reinigingsprocedures kunnen onder meer zijn:
a)
neutralisatietechnieken;
b)
decontaminatietechnieken;
c)
adsorberende materialen;
d)
reinigingstechnieken;
e)
aanzuigingstechnieken;
f)
benodigd insluitings- en reinigingsmateriaal (in voorkomend geval het gebruik van vonkvrij gereedschap en vonkvrije uitrusting).
6.3.3. Verstrek alle andere passende informatie met betrekking tot het lozen of vrijkomen van het product, inclusief advies over ongeschikte insluitings- of reinigingstechnieken (zoals vermeldingen: “gebruik nooit …”).
```

### eu-reach-regulation-1907-2006 p-9c882505038fc60521b4c28c (context by lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3)

```text
b)
Maatregelen voor het beheersen van de gevolgen van:
i)
weersomstandigheden;
ii)
omgevingsdruk;
iii)
temperatuur;
iv)
zonlicht;
v)
vochtgehalte, en
vi)
trillingen;
c)
Hoe de stof of het mengsel intact te houden door gebruik te maken van:
i)
stabilisatoren, en
ii)
antioxidanten;
```

### eu-reach-regulation-1907-2006 p-81bb997819a7f96ab48ebc8f (context by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
Deze bijlage beschrijft de informatie die aan bod kan komen in een sociaaleconomische analyse (SEA) als bedoeld in artikel 62, lid 5, onder a), die ingediend wordt samen met een aanvraag voor autorisatie of in verband met een voorgestelde beperking als bedoeld in artikel 68, lid 6, onder b).
Het Agentschap stelt richtsnoeren op voor de opstelling van SEA's. SEA's, of bijdragen daartoe, worden ingediend in de overeenkomstig artikel 111 door het Agentschap gespecificeerde indeling.
De mate waarin de SEA ingaat op details en het toepassingsgebied van de SEA, of van de bijdragen daartoe, is een verantwoordelijkheid van de aanvrager voor autorisatie of, in het geval van een voorgestelde beperking, van de belanghebbende partij. In de verstrekte informatie kunnen de sociaaleconomisch gevolgen op elk niveau aan bod komen.
Een SEA kan betrekking hebben op:
—
de gevolgen van het toekennen of het weigeren van een autorisatie voor de aanvragers, of, in het geval van een voorgestelde beperking, voor het bedrijfsleven (bijvoorbeeld fabrikanten en importeurs). De gevolgen voor alle andere actoren in de toeleveringsketen, de downstreamgebruikers en de gelieerde bedrijven, de commerciële gevolgen voor investeringen, onderzoek en ontwikkeling, innovatie, eenmalige en exploitatiekosten (naleving, overgangsregelingen, wijzigingen in bestaande processen, rapportage- en toezichtsystemen, installatie van nieuwe technologie, enz.), rekening houdend met algemene trends op de markt en in de technologie;
—
de gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking, voor de consument. Voorbeelden zijn: productprijzen, wijzigingen van de samenstelling, kwaliteit of prestaties van een product, productaanbod, keuze voor de consument en gevolgen voor de gezondheid en het milieu, voor zover die voor de consument relevant zijn;
—
de sociale gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Bijvoorbeeld: werkzekerheid en werkgelegenheid;
—
beschikbaarheid, geschiktheid en technische haalbaarheid van alternatieve stoffen en/of technieken, en de economische gevolgen daarvan, informatie over het tempo van en de kans op technologische veranderingen in de betrokken sectoren. Voor een aanvraag voor autorisatie: de sociale en/of economische gevolgen van het gebruik van beschikbare alternatieven;
—
ruimere gevolgen voor de handel, het concurrentievermogen en de economische ontwikkeling (met name voor kleine en middelgrote ondernemingen en voor derde landen) door het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Hierbij kunnen plaatselijke, regionale, nationale of internationale aspecten worden bekeken;
—
voor een voorgestelde beperking, de voorstellen voor andere al dan niet regelgevende maatregelen waarmee het doel van de voorgestelde beperking zou kunnen worden bereikt (rekening houdend met de bestaande wetgeving). Dit houdt een beoordeling in van de doeltreffendheid en van de kosten van alternatieve risicobeheersmaatregelen;
—
voor een voorgestelde beperking of geweigerde autorisatie, de voordelen voor de gezondheid en het milieu en de sociale en economische baten van de voorgestelde beperking. Bijvoorbeeld: gezondheid van de werknemers, milieuprestaties en spreiding van deze voordelen, vanuit bijvoorbeeld geografisch oogpunt of per bevolkingsgroep;
—
in een SEA kunnen ook andere kwesties aan bod komen die aanvragers of belanghebbende partijen relevant vinden.
```

### eu-reach-regulation-1907-2006 p-34dc636b313514263b5e8708 (cited by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
BIJLAGE XVII
▼M5
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is.
Kolom 1
Benaming van de stof of groep van stoffen of van het mengsel
Kolom 2
Beperkingsvoorwaarden
1. Polychloorterfenylen (pct’s)
Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— in mengsels, met inbegrip van afgewerkte oliën, of in apparaten, in een concentratie van meer dan 50 mg/kg (0,005 gewichtsprocent).
2. Chlooretheen (vinylchloride)
CAS-nr. 75-01-4
EG-nr. 200-831-0
Mag niet worden gebruikt als drijfgas in spuitbussen voor welk gebruik dan ook.
Spuitbussen die de stof als drijfgas bevatten, mogen niet in de handel worden gebracht.
▼M6
►M3
3. Vloeibare stoffen of mengsels ►M3 — ◄ of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
```

### eu-reach-regulation-1907-2006 p-ccac7937966882ee11c6cfd9 (context by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1. ◄
1. Mogen niet worden gebruikt:
— in siervoorwerpen bestemd om licht- of kleureffecten te verkrijgen door verschillende fasen, bijvoorbeeld in sfeerlampen en asbakken,
— in scherts- en fopartikelen,
— in spelen voor een of meer personen of in alle voorwerpen die bestemd zijn om als zodanig te worden gebruikt, zelfs als deze fungeren als siervoorwerp.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht. ►M61
3. Mogen niet in de handel worden gebracht als zij een kleurstof bevatten, tenzij dat om fiscale redenen vereist is, of een geurstof of beide, en als zij:
— als brandstof kunnen worden gebruikt in decoratieve olielampen die bestemd zijn voor het grote publiek, en
— gevaarlijk zijn bij inademing en met H304 worden gekenmerkt.
◄
4. Decoratieve olielampen die voor het grote publiek bestemd zijn mogen slechts in de handel worden gebracht indien zij voldoen aan de door het Europees Comité voor Normalisatie (CEN) vastgestelde Europese norm inzake decoratieve olielampen (EN 14059). ►M61
5. Onverminderd de toepassing van andere bepalingen van de Unie inzake de indeling, etikettering en verpakking van stoffen en mengsels moeten de leveranciers ervoor zorgen dat de producten, voordat zij in de handel worden gebracht, aan de volgende voorschriften voldoen:
a) lampoliën die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten zichtbaar, leesbaar en onuitwisbaar de volgende vermeldingen dragen: “Lampen die met deze vloeistof gevuld zijn buiten het bereik van kinderen houden”; en, uiterlijk op 1 december 2010, “Een klein slokje lampolie — of nog maar zuigen aan de pit van lampen — kan levensbedreigende longschade tot gevolg hebben”;
b) aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten uiterlijk op 1 december 2010 leesbaar en onuitwisbaar de volgende vermelding dragen: “Een klein slokje aanmaakvloeistof kan levensbedreigende longschade tot gevolg hebben”;
c) lampoliën en aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, worden uiterlijk op 1 december 2010 verpakt in zwarte ondoorzichtige recipiënten van maximaal 1 liter. ◄ ►M61 ◄ ►M61 ◄
▼M5
4. Tris(2,3-dibroompropyl)fosfaat
```

### eu-reach-regulation-1907-2006 p-65f2623ec3dc20d2a28e8910 (context by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
Artikel 66
Downstreamgebruikers
1.
Downstreamgebruikers die een stof overeenkomstig artikel 56, lid 2, gebruiken, stellen het Agentschap daarvan binnen drie maanden na de eerste levering van de stof op de hoogte.
2.
Het Agentschap stelt een register op van de downstreamgebruikers die overeenkomstig lid 1 een mededeling hebben gedaan en houdt dit bij. Het Agentschap verleent de bevoegde instanties van de lidstaten toegang tot dit register.
TITEL VIII
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN EN ►M3 MENGSELS ◄
HOOFDSTUK 1
Algemene aspecten
```

### eu-reach-regulation-1907-2006 p-4b433aad6f1dd344db8bc976 (cited by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
Artikel 67
Algemene bepalingen
1.
Een stof als zodanig of in een ►M3 mengsel ◄ of voorwerp waarvoor in bijlage XVII een beperking is opgenomen, mag niet worden vervaardigd, in de handel worden gebracht of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging, het in de handel brengen en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximumhoeveelheid gespecificeerd.
2.
Lid 1 is niet van toepassing op het gebruik van stoffen in cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG, wat betreft beperkingen die betrekking hebben op de risico's voor de gezondheid van de mens binnen het toepassingsgebied van die richtlijn.
3.
Tot 1 juni 2013 kan een lidstaat bestaande en strengere met bijlage XVII verband houdende beperkingen van de vervaardiging, het in de handel brengen en het gebruik van een stof handhaven, mits van die beperkingen kennis is gegeven overeenkomstig het Verdrag. De Commissie stelt een overzicht van deze beperkingen op publiceert dit uiterlijk op 1 juni 2009.
HOOFDSTUK 2
Procedure voor beperkingen
```

### eu-reach-regulation-1907-2006 p-c36173b0c84fdfb4754a2c3a (context by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
Artikel 68
Invoering van nieuwe beperkingen en wijziging van bestaande beperkingen
1.
Wanneer aan de vervaardiging, het gebruik of het in de handel brengen van stoffen een onaanvaardbaar risico voor de gezondheid van de mens of voor het milieu is verbonden dat een aanpak op Gemeenschapsniveau vereist, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure zodanig gewijzigd dat aan de vervaardiging, het gebruik of het in de handel brengen van de stoffen, als zodanig of in ►M3 mengsels ◄ of voorwerpen, nieuwe beperkingen worden gesteld of bestaande beperkingen van die bijlage worden gewijzigd volgens de procedure van de artikelen 69 tot en met 73. Voor een dergelijk besluit wordt rekening gehouden met het sociaaleconomische effect van de beperking, met inbegrip van de beschikbaarheid van alternatieven.
De eerste alinea is niet van toepassing op het gebruik van een stof als locatiegebonden geïsoleerd tussenproduct.
▼M3
2.
Voor een stof als zodanig, in een mengsel of in een voorwerp, die aan de criteria voor indeling in de gevarenklassen kankerverwekkendheid, mutageniteit in geslachtscellen of giftig voor de voortplanting, categorie 1A of 1B, voldoet en die door consumenten zou kunnen worden gebruikt, en waarvoor de Commissie beperkingen op het gebruik door consumenten voorstelt, wordt bijlage XVII volgens de in artikel 133, lid 4, bedoelde procedure gewijzigd. De artikelen 69 tot en met 73 zijn niet van toepassing.
▼C1
```

### eu-reach-regulation-1907-2006 p-f70fd7dd5ed4571056025155 (context by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
b)
„locatiegebonden geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervaardigd op de locatie waar een of meer andere stoffen uit dat tussenproduct worden gesynthetiseerd, door een of meer rechtspersonen;
c)
„vervoerd geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervoerd tussen of wordt geleverd aan andere locaties;
16.
„locatie”: één plaats waar, indien er meer dan een fabrikant is van een of meer stoffen, bepaalde infrastructuur en faciliteiten worden gedeeld;
17.
„actoren in de toeleveringsketen”: alle fabrikanten en/of importeurs en/of downstreamgebruikers in een toeleveringsketen;
18.
„Agentschap”: het bij deze verordening opgerichte Europees Agentschap;
19.
„bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
20.
„geleidelijk geïntegreerde stof”: een stof die ten minste aan een van de volgende criteria voldoet:
a)
de stof is in de Europese inventaris van bestaande chemische handelsstoffen (EINECS) opgenomen;
▼M23
b)
de stof is vervaardigd in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, maar niet door de fabrikant of de importeur ten minste eenmaal in de handel gebracht in de 15 jaar vóór de inwerkingtreding van deze verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd;
c)
```

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (cited by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
de stof is in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, in de handel gebracht door de fabrikant of importeur vóór de inwerkingtreding van deze verordening en zij werd beschouwd als een stof waarvan kennisgeving was gedaan overeenkomstig het eerste streepje van artikel 8, lid 1, van Richtlijn 67/548/EEG, in de versie van artikel 8, lid 1, die voortvloeit uit de wijziging aangebracht bij Richtlijn 79/831/EEG, maar de stof voldoet niet aan de definitie van een polymeer zoals bepaald in de onderhavige verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd, waaronder bewijsstukken waaruit blijkt dat de stof door enige fabrikant of importeur in de handel is gebracht tussen 18 september 1981 en 31 oktober 1993 (laatste dag inbegrepen);
▼C1
21.
„aangemelde stof”: een stof waarvan kennisgeving is gedaan en die in de handel kan worden gebracht overeenkomstig Richtlijn 67/548/EEG;
22.
„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;
23.
„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;
24.
„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;
25.
„eigen gebruik van de registrant”: industrieel of beroepsmatig gebruik door de registrant;
26.
„geïdentificeerd gebruik”: gebruik van een stof als zodanig of in een ►M3 mengsel ◄ , of gebruik van een ►M3 mengsel ◄ , dat door een actor in de toeleveringsketen wordt beoogd, met inbegrip van zijn eigen gebruik, of waarvan hij door een directe downstreamgebruiker schriftelijk op de hoogte is gesteld;
27.
„volledig onderzoeksverslag”: een volledige, alomvattende beschrijving van de wijze waarop de gegevens zijn verkregen. Dit omvat het volledige wetenschappelijke artikel, zoals in de literatuur gepubliceerd, waarin het uitgevoerde onderzoek wordt beschreven, of het volledige door het testlaboratorium opgestelde verslag waarin het uitgevoerde onderzoek wordt beschreven;
28.
„uitgebreide onderzoekssamenvatting”: een gedetailleerde samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag waarin voldoende informatie wordt gegeven om een onafhankelijke beoordeling van de studie mogelijk te maken, waarbij de noodzaak om het volledige onderzoeksverslag te raadplegen tot een minimum wordt beperkt;
29.
„onderzoekssamenvatting”: een samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag die voldoende informatie verstrekt voor beoordeling van de relevantie van de bij het onderzoek behorende studie;
```

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (context by lk-ab1a8be4-052d-4778-b6fd-bcd35a1094b7)

```text
30.
„per jaar”: per kalenderjaar, tenzij anders is bepaald. Voor geleidelijk geïntegreerde stoffen die al ten minste drie opeenvolgende jaren zijn geïmporteerd of gefabriceerd, worden de hoeveelheden per jaar berekend op basis van de gemiddelde productie- of invoervolumes gedurende de drie voorafgaande kalenderjaren;
31.
„beperking”: elke voorwaarde voor of elk verbod op de vervaardiging, het gebruik of het in de handel brengen;
32.
„leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;
33.
„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;
34.
„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;
35.
„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;
36.
„kleine en middelgrote ondernemingen”: kleine en middelgrote ondernemingen volgens de definitie in de Aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 13 );
37.
„blootstellingsscenario”: de reeks voorwaarden, met inbegrip van operationele voorwaarden en risicobeheersmaatregelen, waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze blootstellingsscenario's kunnen, naargelang het geval, één specifiek proces of gebruik, dan wel meerdere processen of gebruiken betreffen;
38.
„gebruiks- en blootstellingscategorie”: blootstellingsscenario dat een groot aantal verschillende processen of gebruiken omvat, waarbij tenminste een korte, algemene gebruiksbeschrijving van de processen of toepassingen wordt gegeven;
39.
„stof die in de natuur voorkomt”: van nature voorkomende stof als zodanig, onbewerkt of enkel bewerkt met de hand, met mechanische hulpmiddelen of met behulp van de zwaartekracht; door oplossing in water, door extractie met water, door stoomdistillatie, door flotatie of door verhitting uitsluitend om water te onttrekken, of die met enig hulpmiddel aan de lucht wordt onttrokken;
```

