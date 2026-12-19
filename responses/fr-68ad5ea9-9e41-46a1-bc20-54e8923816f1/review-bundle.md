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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at db2e55392178a1224c643ed58c28f041cebb4ca9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at db2e55392178a1224c643ed58c28f041cebb4ca9"
 }
]
```

## lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63

- inputSha256: `1adb84e5135098ecb995e568b976ff5e07d51dc92219716475069c7cf2b53f96`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-2c201bc6717476bea12388a2 (context), eu-regulation-2017-1151/p-2e5220d1c50b8882a341b64c (cited), eu-regulation-2017-1151/p-94fcce970da7b60693133074 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63","kind":"exception","title":"Regulation 2017/1151 article 15: Euro 6e to Euro 6e-bis transition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-2e5220d1c50b8882a341b64c","quote":"is geen nieuwe typegoedkeuring vereist indien de fabrikant aan de typegoedkeuringsinstantie verklaart dat de naleving van de voorschriften van emissienorm „Euro 6e-bis” gewaarborgd wordt."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-2e5220d1c50b8882a341b64c","quote":"Er zijn voorschriften die geen verband houden met het testen van het voertuig, waaronder vereiste verklaringen en gegevensvoorschriften, die van toepassing zijn."}],"actor":{"text":"Manufacturer applying for Euro 6e-bis approval of a type with existing valid Euro 6e type approval.","evidenceIds":["e1"]},"action":{"text":"Apply the specific exemption from new type approval if the manufacturer declares compliance to the authority; non-testing requirements remain applicable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Existing valid Euro 6e approval and application under Euro 6e-bis; manufacturer declaration of compliance.","evidenceIds":["e1"]}],"limitations":["Article 15(13). Do not use this as evidence that an individual vehicle automatically changes emissions class or meets a Belgian low-emission zone rule. Verify exact type approval and registration documents.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e24d9d3-508a-469b-9193-2b12f13e2d03

- inputSha256: `559338412ed86bdd8b75b1c8f39ed824c2574f74f6457a0e16cca1d5f2ce86d3`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7b6188dc5f929b40aaa90f4f (context), eu-regulation-2017-1151/p-c00f0f8b5b1752291a78121a (cited), eu-regulation-2017-1151/p-bdf17718585285035a3e3f53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e24d9d3-508a-469b-9193-2b12f13e2d03","kind":"obligation","title":"Regulation 2017/1151 article 3: lifetime emission control design","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-c00f0f8b5b1752291a78121a","quote":"De fabrikant neemt technische maatregelen om ervoor te zorgen dat de uitlaat- en verdampingsemissies overeenkomstig deze verordening tijdens de normale levensduur van het voertuig en onder normale gebruiksomstandigheden effectief worden beperkt."}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Take technical measures for effective limitation of exhaust and evaporative emissions in accordance with the regulation.","evidenceIds":["e1"]},"conditions":[{"text":"Normal vehicle lifetime and normal conditions of use.","evidenceIds":["e1"]}],"limitations":["Article 3(5). Manufacturer design duty, not a maintenance obligation imposed by this paragraph on a construction company operating a fleet.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e102

- inputSha256: `cd0279f6139d6b69b87ffbb3a1a5e855fd7f9fdd2c3546a1fb4f27b68e61abe7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-32f1957a2b8bb5fb1b66459d (context), eu-regulation-2017-1151/p-f8d61ee6c98e226edc5dbc1d (cited), eu-regulation-2017-1151/p-d0747c2c4a81aae742ca7182 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e102","kind":"reference","title":"Regulation 2017/1151 Article 2: test vehicle maintenance condition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-f8d61ee6c98e226edc5dbc1d","quote":"dat het voertuig voldoet aan de criteria voor aanvaarding van een geselecteerd voertuig, zoals vastgesteld in aanhangsel 1 van bijlage II;"}],"actor":{"text":"Actor assessing an in-service conformity test vehicle.","evidenceIds":["e1"]},"action":{"text":"Interpret the defined condition of proper maintenance and use by reference to the Annex II Appendix 1 acceptance criteria.","evidenceIds":["e1"]},"limitations":["Article 2 point 17. This definition concerns test vehicle selection, not the general Belgian maintenance duties of vehicle owners.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e103

- inputSha256: `58e18ed0f8a4f7e4a99d394455b179b4c4068dd95fc993b6556941eaed1b7784`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-f8d61ee6c98e226edc5dbc1d (context), eu-regulation-2017-1151/p-d0747c2c4a81aae742ca7182 (cited), eu-regulation-2017-1151/p-b5e8517c9ba9d4b27ca53a99 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e103","kind":"reference","title":"Regulation 2017/1151 Article 2: non-fuel exhaust-treatment reagent","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d0747c2c4a81aae742ca7182","quote":"elk ander product dan brandstof dat aan boord van het voertuig is opgeslagen en op vraag van het systeem voor emissiebeheersing aan het uitlaatgasnabehandelingssysteem wordt verstrekt;"}],"actor":{"text":"Actor identifying an exhaust-treatment reagent.","evidenceIds":["e1"]},"action":{"text":"Distinguish a non-fuel product stored on board and supplied to exhaust aftertreatment on demand from the emissions control system.","evidenceIds":["e1"]},"limitations":["Article 2 point 27. Definition only; assess separately any warnings, replenishment, emissions or maintenance obligations.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e104

- inputSha256: `0d04f3694feff355a57d59591e62d9e00d8bbbb652752a55119a724cf92f9a57`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d0747c2c4a81aae742ca7182 (context), eu-regulation-2017-1151/p-b5e8517c9ba9d4b27ca53a99 (cited), eu-regulation-2017-1151/p-8f3061e41f0f1113c1244c60 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e104","kind":"reference","title":"Regulation 2017/1151 Article 2: small manufacturer definition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b5e8517c9ba9d4b27ca53a99","quote":"een fabrikant die wereldwijd minder dan 10 000 eenheden heeft geproduceerd voor het jaar voorafgaand aan dat waarvoor de typegoedkeuring is verleend, en:"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-b5e8517c9ba9d4b27ca53a99","quote":"geen deel uitmaakt van een groep onderling verbonden fabrikanten, of"},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-b5e8517c9ba9d4b27ca53a99","quote":"deel uitmaakt van een groep onderling verbonden fabrikanten die wereldwijd minder dan 10 000 eenheden heeft geproduceerd voor het jaar voorafgaand aan dat waarvoor de typegoedkeuring is verleend, of"},{"id":"e4","sourceId":"eu-regulation-2017-1151","passageId":"p-b5e8517c9ba9d4b27ca53a99","quote":"deel uitmaakt van een groep onderling verbonden fabrikanten, maar zijn eigen productiefaciliteiten en een eigen ontwerpcentrum beheert;"}],"actor":{"text":"Actor assessing manufacturer status for type approval.","evidenceIds":["e1"]},"action":{"text":"Apply the worldwide production threshold and at least one of the specified group-status conditions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"No connected manufacturer group, qualifying group production below the threshold, or group membership with own production facilities and design centre.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Year preceding the year for which approval is granted.","evidenceIds":["e1"]}],"quantities":[{"text":"Fewer than 10,000 units worldwide.","evidenceIds":["e1"]}],"limitations":["Article 2 point 32; definitions of own production facilities and design centre also apply. A small construction company is not thereby a small vehicle manufacturer.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e105

- inputSha256: `91dde4fbbf853a782ba6078b3bf85729a944a955b2a6c0ed7ddb6033aaf566ed`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b5e8517c9ba9d4b27ca53a99 (context), eu-regulation-2017-1151/p-8f3061e41f0f1113c1244c60 (cited), eu-regulation-2017-1151/p-35843028f4aa60c138c1b6cc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e105","kind":"reference","title":"Regulation 2017/1151 Article 2: very small manufacturer definition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-8f3061e41f0f1113c1244c60","quote":"een kleine fabrikant in de zin van punt 32 die voor het jaar voorafgaand aan dat waarvoor typegoedkeuring wordt verleend, minder dan 1 000 voertuigen in de Unie heeft geregistreerd;"}],"actor":{"text":"Actor determining whether a vehicle manufacturer qualifies as very small.","evidenceIds":["e1"]},"action":{"text":"Apply both the small manufacturer definition and the additional Union vehicle registration threshold.","evidenceIds":["e1"]},"conditions":[{"text":"Must qualify as small manufacturer under point 32.","evidenceIds":["e1"]}],"timing":[{"text":"Year preceding the year for which type approval is granted.","evidenceIds":["e1"]}],"quantities":[{"text":"Fewer than 1,000 vehicles registered in the Union.","evidenceIds":["e1"]}],"limitations":["Article 2 point 32quater. This is a manufacturer classification, not a fleet-size exemption for a construction company.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e107

- inputSha256: `da4f9dd292c6a2f542cbf6db0978f38d9cfcc0e8ffd9237de07699594627148a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c00f0f8b5b1752291a78121a (context), eu-regulation-2017-1151/p-bdf17718585285035a3e3f53 (cited), eu-regulation-2017-1151/p-e1e9dcb427c56e27e5053c97 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e107","kind":"obligation","title":"Regulation 2017/1151 Article 3: validated PEMS test family","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-bdf17718585285035a3e3f53","quote":"Een typegoedkeuring krachtens Verordening (EG) nr. 715/2007 mag slechts worden afgegeven indien het voertuig deel uitmaakt van een gevalideerde PEMS-testfamilie overeenkomstig punt 3.3 van bijlage IIIA."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-bdf17718585285035a3e3f53","quote":"De voorschriften van bijlage IIIA zijn niet van toepassing op krachtens Verordening (EG) nr. 715/2007 aan zeer kleine fabrikanten met betrekking tot emissies verleende typegoedkeuringen."}],"actor":{"text":"Type-approval authority assessing a covered vehicle type.","evidenceIds":["e1"]},"action":{"text":"Require membership in a validated PEMS test family under Annex IIIA point 3.3, subject to applicable scope exceptions.","evidenceIds":["e1"]},"exceptions":[{"text":"Annex IIIA does not apply to the specified emissions approvals granted to very small manufacturers.","evidenceIds":["e2"]}],"limitations":["Article 3(11). Read the entire provision, applicable amendments, manufacturer definition and other approval conditions; no general exemption from all emissions rules.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e108

- inputSha256: `1a75a39fe56b9d5334b58efa2c36e1a2c5b0e32b9035909c75298b51362f0581`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-8470037994d9c71bd5bd07ce (context), eu-regulation-2017-1151/p-f548c9657348e5a26b4c7ae7 (cited), eu-regulation-2017-1151/p-261b5efcac6535c19b980920 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e108","kind":"reference","title":"Regulation 2017/1151 Article 15: historical nonconforming new vehicle restrictions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-f548c9657348e5a26b4c7ae7","quote":"beschouwen de nationale instanties de certificaten van overeenstemming van nieuwe voertuigen die niet aan de voorschriften van deze verordening voldoen, als niet langer geldig voor de toepassing van artikel 26 van Richtlijn 2007/46/EG, en verbieden zij de registratie, de verkoop of het in het verkeer brengen van dergelijke voertuigen, om redenen die verband houden met emissies of brandstofgebruik."}],"actor":{"text":"National authority applying the historical transition for new vehicles.","evidenceIds":["e1"]},"action":{"text":"Distinguish the transitional prohibition on registration, sale or entry into service of nonconforming new vehicles from a general ban on existing vehicles.","evidenceIds":["e1"]},"limitations":["Article 15(3), historical transition beginning in 2018 or 2019 depending on category. The dates and superseding framework must be verified before applying to a particular vehicle; not a current blanket ban.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e109

- inputSha256: `744febd347aa88de7a2f4ca13a8270f5e01b58661b51a47ca03f866d86317089`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-261b5efcac6535c19b980920 (context), eu-regulation-2017-1151/p-2c201bc6717476bea12388a2 (cited), eu-regulation-2017-1151/p-2e5220d1c50b8882a341b64c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e109","kind":"reference","title":"Regulation 2017/1151 Article 15: historical OBFCM type approval transition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-2c201bc6717476bea12388a2","quote":"weigeren de nationale instanties EG-typegoedkeuring of nationale typegoedkeuring te verlenen voor nieuwe voertuigtypen die niet aan artikel 4 bis voldoen, om redenen die verband houden met emissies of brandstofverbruik."}],"actor":{"text":"National authority applying the historical Article 4bis transition.","evidenceIds":["e1"]},"action":{"text":"Distinguish the requirement to refuse type approval of covered new vehicle types not meeting Article 4bis from owner-level obligations.","evidenceIds":["e1"]},"limitations":["Article 15(9), category-dependent dates beginning 2020 or 2021; separate new-vehicle registration and sale transitions beginning 2021 or 2022. Verify scope and operative date in the original, not an automatic duty to retrofit existing fleet vehicles.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b

- inputSha256: `922d328b701fb0b9cec6e7806fc3aadfa90a57e3ad68f50395be011dabec9dc4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-bdf17718585285035a3e3f53 (context), eu-regulation-2017-1151/p-e1e9dcb427c56e27e5053c97 (cited), eu-regulation-2017-1151/p-6c0c7adaef059283fb6f4001 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b","kind":"obligation","title":"EU 2017/1151 article 4: manufacturer equips vehicles with OBD","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e1e9dcb427c56e27e5053c97","quote":"De fabrikant zorgt ervoor dat alle voertuigen met een OBD-systeem zijn uitgerust."}],"actor":{"text":"Vehicle manufacturer within the regulation's type-approval scope.","evidenceIds":["e1"]},"action":{"text":"Ensure vehicles are equipped with an OBD system.","evidenceIds":["e1"]},"limitations":["Article 4(1). This is a type-approval obligation, not a requirement for a construction employer to purchase a scan tool or monitor workers.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-2c201bc6717476bea12388a2 (cited by lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63, lk-8e5c4d2a-b671-4af0-9c12-134aa490e109)

```text
worden duurzaamheidsdemonstraties waarbij de eerste test van type 1/I tot drie jaar na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 vastgestelde data overeenkomstig bijlage VII bij Verordening (EG) nr. 692/2008 is verricht en afgerond, door de goedkeuringsinstanties als gelijkwaardig erkend voor de naleving van de voorschriften van bijlage VII bij deze verordening.
▼M3
Voor de toepassing van dit punt geldt de mogelijkheid om testresultaten van overeenkomstig Verordening (EG) nr. 692/2008 verrichte en afgeronde procedures te gebruiken, alleen voor voertuigen van een WLTP-interpolatiefamilie die aan de uitbreidingsvoorschriften van punt 3.3.1 van bijlage I bij Verordening (EG) nr. 692/2008 voldoen.
▼B
6.
Om een eerlijke behandeling van eerder bestaande typegoedkeuringen te waarborgen, onderzoekt de Commissie welke gevolgen hoofdstuk V van Richtlijn 2007/46/EG heeft voor de toepassing van deze verordening.
▼M1
7.
Tot vijf jaar en vier maanden na de in artikel 10, leden 4 en 5, van Verordening (EG) nr. 715/2007 vermelde data zijn de voorschriften van bijlage IIIA, punt 2.1, niet van toepassing op typegoedkeuringen met betrekking tot emissies die krachtens Verordening (EG) nr. 715/2007 zijn verleend aan kleine fabrikanten zoals gedefinieerd in artikel 2, punt 32. In de periode tussen drie jaar en vijf jaar en vier maanden na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 vermelde data en tussen vier jaar en vijf jaar en vier maanden na de in artikel 10, lid 5, van Verordening (EG) nr. 715/2007 vermelde data houden kleine fabrikanten toezicht op de RDE-waarden van hun voertuigen en brengen zij daarover verslag uit.
▼M3
8.
Deel B van bijlage II is van toepassing op voertuigen van de categorieën M1 en M2 en categorie N1, klasse I, die zijn gebaseerd op typen die zijn goedgekeurd vanaf 1 januari 2019, en op voertuigen van categorie N1, klassen II en III, en categorie N2 die zijn gebaseerd op typen die zijn goedgekeurd vanaf 1 september 2019. Dat deel is ook van toepassing op alle voertuigen die zijn geregistreerd vanaf 1 september 2019 voor de categorieën M1 en M2 en categorie N1, klasse I, en op alle voertuigen die zijn geregistreerd vanaf 1 september 2020 voor categorie N1, klassen II en III, en categorie N2. In alle andere gevallen is deel A van bijlage II van toepassing.
9.
Met ingang van 1 januari 2020 voor de in artikel 4 bis bedoelde voertuigen van categorie M1, en categorie N1, klasse I, en met ingang van 1 januari 2021 voor de in artikel 4 bis bedoelde voertuigen van categorie N1, klassen II en III, weigeren de nationale instanties EG-typegoedkeuring of nationale typegoedkeuring te verlenen voor nieuwe voertuigtypen die niet aan artikel 4 bis voldoen, om redenen die verband houden met emissies of brandstofverbruik.
Met ingang van 1 januari 2021 voor de in artikel 4 bis bedoelde voertuigen van categorie M1, en categorie N1, klasse I, en met ingang van 1 januari 2022 voor de in artikel 4 bis bedoelde voertuigen van categorie N1, klassen II en III, verbieden de nationale instanties de registratie, de verkoop of het in het verkeer brengen van nieuwe voertuig die niet aan dat artikel voldoen.
10.
Met ingang van 1 september 2019 verbieden de nationale instanties de registratie, de verkoop of het in het verkeer brengen van nieuwe voertuigen die niet voldoen aan bijlage IX bij Richtlijn 2007/46/EG, zoals gewijzigd bij Verordening (EU) 2018/1832 ( 8 ).
Voor alle voertuigen die tussen 1 januari en 31 augustus 2019 worden geregistreerd op basis van nieuwe typegoedkeuringen die in dezelfde periode zijn verleend en waarvoor de in bijlage IX bij Richtlijn 2007/46/EG, zoals gewijzigd bij Verordening (EU) 2018/1832, vermelde informatie nog niet in het conformiteitscertificaat is opgenomen, stelt de fabrikant deze informatie op verzoek van een geaccrediteerd laboratorium of een technische dienst binnen vijf werkdagen kosteloos ter beschikking voor de doeleinden van tests overeenkomstig bijlage II.
11.
De voorschriften van artikel 4 bis zijn niet van toepassing op typegoedkeuringen die zijn verleend aan kleine fabrikanten.
```

### eu-regulation-2017-1151 p-2e5220d1c50b8882a341b64c (cited by lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63, lk-8e5c4d2a-b671-4af0-9c12-134aa490e109)

```text
▼M5
12.
Voor voertuigtypen met een bestaande geldige typegoedkeuring afgegeven vóór 1 september 2023 is geen nieuwe typegoedkeuring vereist indien de fabrikant aan de typegoedkeuringsinstantie verklaart dat de naleving van de voorschriften van deze verordening wordt gewaarborgd. Er zijn voorschriften die geen verband houden met het testen van het voertuig, waaronder vereiste verklaringen en gegevensvoorschriften, die van toepassing zijn.
13.
Voor voertuigtypen met een bestaande overeenkomstig emissienorm „Euro 6e” ( 9 ) afgegeven geldige typegoedkeuring waarvoor een fabrikant goedkeuring aanvraagt overeenkomstig emissienorm „Euro 6e-bis” (9) is geen nieuwe typegoedkeuring vereist indien de fabrikant aan de typegoedkeuringsinstantie verklaart dat de naleving van de voorschriften van emissienorm „Euro 6e-bis” gewaarborgd wordt. Er zijn voorschriften die geen verband houden met het testen van het voertuig, waaronder vereiste verklaringen en gegevensvoorschriften, die van toepassing zijn.
14.
Voor voertuigtypen met een bestaande overeenkomstig emissienorm „Euro 6e-bis” afgegeven geldige typegoedkeuring waarvoor een fabrikant goedkeuring aanvraagt overeenkomstig emissienorm „Euro 6e-bis-FCM” (9) is geen nieuwe typegoedkeuring vereist indien de fabrikant aan de typegoedkeuringsinstantie verklaart dat de naleving van de voorschriften van emissienorm „Euro 6e-bis-FCM” gewaarborgd wordt. Er zijn voorschriften die geen verband houden met het testen van het voertuig, waaronder vereiste verklaringen en gegevensvoorschriften, die van toepassing zijn.
▼B
```

### eu-regulation-2017-1151 p-94fcce970da7b60693133074 (context by lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63)

```text
Artikel 16
Wijziging van Richtlijn 2007/46/EG
Richtlijn 2007/46/EG wordt gewijzigd overeenkomstig bijlage XVII bij deze verordening.
```

### eu-regulation-2017-1151 p-7b6188dc5f929b40aaa90f4f (context by lk-8e24d9d3-508a-469b-9193-2b12f13e2d03)

```text
Artikel 3
Typegoedkeuringsvoorschriften
▼M5
1.
Om EG-typegoedkeuring te verkrijgen wat emissies betreft, toont de fabrikant aan dat de voertuigen aan de voorschriften van deze verordening voldoen wanneer zij overeenkomstig de testprocedures in de bijlagen IIIA tot en met VIII, XI, XVI, XX, XXI en XXII worden getest. De fabrikant waarborgt tevens dat de referentiebrandstoffen aan de specificaties in bijlage IX voldoen.
▼B
2.
Voertuigen worden onderworpen aan de tests in figuur I.2.4 van bijlage I.
▼M5
In alle verwijzingen naar VN-Reglement nr. 154 zijn alleen de met de Europese Unie verband houdende voorschriften zoals gekenmerkt door niveau 1A van toepassing. Verwijzingen in VN-Reglement nr. 154 naar„gereguleerde emissies” worden begrepen als verwijzingen naar„verontreinigende emissies” in deze verordening.
▼B
3.
Als alternatief voor de voorschriften van de bijlagen II, V tot en met VIII, XI, XVI en XXI kunnen kleine fabrikanten EG-typegoedkeuring aanvragen voor een voertuigtype dat door een instantie van een derde land werd goedgekeurd op basis van de wetgevingshandelingen in punt 2.1 van bijlage I.
▼M5
De emissietests met het oog op de technische keuring van bijlage IV en de tests van het brandstofverbruik en de CO2-emissies van bijlage XXI zijn vereist om uit hoofde van dit lid EG-typegoedkeuring te verkrijgen wat emissies van het voertuig betreft.
▼B
De goedkeuringsinstantie stelt de Commissie in kennis van de omstandigheden van elke typegoedkeuring die uit hoofde van dit lid is verleend.
4.
In de punten 2.2 en 2.3 van bijlage I zijn specifieke voorschriften voor brandstoftankinlaten en elektronische systeembeveiliging opgenomen.
5.
```

### eu-regulation-2017-1151 p-c00f0f8b5b1752291a78121a (cited by lk-8e24d9d3-508a-469b-9193-2b12f13e2d03, lk-8e5c4d2a-b671-4af0-9c12-134aa490e107)

```text
De fabrikant neemt technische maatregelen om ervoor te zorgen dat de uitlaat- en verdampingsemissies overeenkomstig deze verordening tijdens de normale levensduur van het voertuig en onder normale gebruiksomstandigheden effectief worden beperkt.
Deze maatregelen houden onder meer in dat de in de emissiebeheersingssystemen gebruikte slangen, dichtingen en verbindingen zodanig zijn geconstrueerd dat zij beantwoorden aan de doelstellingen van het originele ontwerp.
6.
De fabrikant zorgt ervoor dat de resultaten van de emissietest onder de in deze verordening gespecificeerde testomstandigheden aan de toepasselijke grenswaarde voldoen.
▼M5
7.
Monofuelvoertuigen op gas worden bij de test van type 1 op variaties in de samenstelling van hetzij lpg, hetzij aardgas/biomethaan getest zoals beschreven in bijlage B6 bij VN-Reglement nr. 154 betreffende verontreinigende emissies, met de brandstof die gebruikt wordt voor de meting van het nettovermogen overeenkomstig bijlage XX bij deze verordening.
Bifuelvoertuigen op gas worden getest met benzine en hetzij lpg, hetzij aardgas/biomethaan. De tests op lpg of aardgas/biomethaan worden uitgevoerd op variaties in de samenstelling van het lpg of aardgas/biomethaan, zoals beschreven in bijlage B6 bij VN-Reglement nr. 154 betreffende verontreinigende emissies, met de brandstof die gebruikt wordt voor de meting van het nettovermogen overeenkomstig bijlage XX bij deze verordening.
▼B
8.
Voor de in aanhangsel 1 van bijlage IV beschreven test van type 2, bij normaal stationair motortoerental, wordt het maximaal toelaatbare koolmonoxidegehalte van de uitlaatgassen opgegeven door de voertuigfabrikant. Dat gehalte mag echter niet meer dan 0,3 vol. % bedragen.
Bij hoog stationair motortoerental mag het koolmonoxidegehalte van de uitlaatgassen niet meer dan 0,2 vol. % bedragen, waarbij het toerental ten minste 2 000 min–1 bedraagt en Lambda gelijk is aan 1 ± 0,03 of in overeenstemming is met de fabrieksopgave.
9.
Voor de in bijlage V beschreven test van type 3 zorgt de fabrikant ervoor dat het ventilatiesysteem van de motor geen emissie van cartergassen in de atmosfeer toelaat.
10.
De in bijlage VIII beschreven test van type 6 om emissies bij lage temperatuur te meten, is niet van toepassing op dieselvoertuigen.
▼M5 —————
▼B
De fabrikant verstrekt de goedkeuringsinstantie tevens informatie over de werkingsstrategie van het uitlaatgasrecirculatiesysteem (EGR), inclusief de werking bij lage temperatuur.
Deze informatie bevat een beschrijving van de eventuele effecten op de emissies.
```

### eu-regulation-2017-1151 p-bdf17718585285035a3e3f53 (cited by lk-8e24d9d3-508a-469b-9193-2b12f13e2d03, lk-8e5c4d2a-b671-4af0-9c12-134aa490e107, lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b)

```text
▼M5 —————
▼B
Op verzoek van de Commissie verstrekt de goedkeuringsinstantie informatie over de prestaties van de NOx-nabehandelingssystemen en het EGR-systeem bij lage temperatuur.
▼M5
11.
De fabrikant zorgt ervoor dat, tijdens de normale levensduur van een voertuig waarvoor typegoedkeuring is verleend krachtens Verordening (EG) nr. 715/2007, de uiteindelijke RDE-emissieresultaten zoals bepaald overeenkomstig bijlage IIIA en uitgestoten tijdens eender welke test van type 1a die overeenkomstig die bijlage is verricht, de daarin vastgelegde emissiegrenswaarden voor NOx en PN niet overschrijden.
Een typegoedkeuring krachtens Verordening (EG) nr. 715/2007 mag slechts worden afgegeven indien het voertuig deel uitmaakt van een gevalideerde PEMS-testfamilie overeenkomstig punt 3.3 van bijlage IIIA.
▼M1
De voorschriften van bijlage IIIA zijn niet van toepassing op krachtens Verordening (EG) nr. 715/2007 aan zeer kleine fabrikanten met betrekking tot emissies verleende typegoedkeuringen.
▼B
```

### eu-regulation-2017-1151 p-32f1957a2b8bb5fb1b66459d (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e102)

```text
afmetingen en vorm;
h)
thermische beveiliging;
▼M5
i)
vereist reagens (indien van toepassing);
▼B
9)
„monofuelvoertuig” : voertuig dat ontworpen is om in de eerste plaats op één type brandstof rijden;
▼M5
10)
„monofuelvoertuig op gas” : monofuelvoertuig dat in de eerste plaats op lpg, aardgas/biomethaan of waterstof rijdt, maar dat ook een benzinetank mag hebben voor noodgevallen of alleen voor het starten van de motor, op voorwaarde dat de inhoud van deze tank niet meer dan 15 l bedraagt;
11)
„bifuelvoertuig” : voertuig met twee afzonderlijke brandstofopslagsystemen dat volgens het ontwerp meestal in de eerste plaats op slechts één brandstof tegelijkertijd rijdt;
▼M3
12)
„bifuelvoertuig op gas” : bifuelvoertuig met als twee brandstoffen benzine (benzinemodus) en hetzij lpg, hetzij aardgas/biomethaan, hetzij waterstof;
▼B
13)
„flexfuelvoertuig” : voertuig met één brandstofopslagsysteem dat op verschillende mengsels van twee of meer brandstoffen kan rijden;
```

### eu-regulation-2017-1151 p-f8d61ee6c98e226edc5dbc1d (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e102, lk-8e5c4d2a-b671-4af0-9c12-134aa490e103)

```text
14)
„flexfuelvoertuig op ethanol” : flexfuelvoertuig dat zowel op benzine als op een mengsel van benzine en ethanol met maximaal 85 % ethanol (E85) kan rijden;
15)
„flexfuelvoertuig op biodiesel” : flexfuelvoertuig dat zowel op minerale diesel als op een mengsel van minerale diesel en biodiesel kan rijden;
16)
„hybride elektrisch voertuig” (HEV) : een hybride voertuig waarbij een van de energieomzetters voor de aandrijving een elektrische machine is;
▼M5
17)
„in goede staat van onderhoud en gebruik” : betekent, in verband met een testvoertuig, dat het voertuig voldoet aan de criteria voor aanvaarding van een geselecteerd voertuig, zoals vastgesteld in aanhangsel 1 van bijlage II;
▼B
18)
„systeem voor emissiebeheersing” : in verband met het OBD-systeem, het elektronische motormanagement en alle emissiegerelateerde onderdelen van het uitlaat- en het verdampingssysteem die ingangssignalen leveren aan of uitgangssignalen ontvangen van het motormanagement;
19)
„storingsindicator” (MI) : optische of akoestische indicator die de bestuurder van het voertuig duidelijk op de hoogte brengt van een storing in een van de emissiegerelateerde onderdelen die op het OBD-systeem zijn aangesloten, of in het OBD-systeem zelf;
▼M5
20)
„storing” : een fout in een emissiegerelateerd onderdeel of systeem die ertoe kan leiden dat de emissies de drempelwaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154 overschrijden of een situatie waarin het OBD-systeem niet aan de fundamentele bewakingsvoorschriften van bijlage C5 bij VN-Reglement nr. 154 kan voldoen;
▼B
21)
„secundaire lucht” : lucht die door middel van een pomp, aanzuigklep of ander systeem in het uitlaatsysteem wordt gebracht en die de oxidatie van koolwaterstoffen en CO in de uitlaatgasstroom moet bevorderen;
```

### eu-regulation-2017-1151 p-d0747c2c4a81aae742ca7182 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e102, lk-8e5c4d2a-b671-4af0-9c12-134aa490e103, lk-8e5c4d2a-b671-4af0-9c12-134aa490e104)

```text
▼M5
22)
„rijcyclus” : in verband met OBD-systemen van voertuigen, contact aan, een rijmodus waarin een eventuele storing aan het licht zou komen, en contact uit;
▼M5 —————
▼M5
23 bis)
„derde” : een derde die voldoet aan de voorschriften van Uitvoeringsverordening (EU) 2022/163 van de Commissie ( 3 );
▼B
24)
„gebrek” : betekent, in verband met het OBD-systeem, dat een of twee afzonderlijke onderdelen of systemen die worden bewaakt, tijdelijke of permanente bedrijfskenmerken vertonen die afbreuk doen aan de voor het overige doelmatige OBD-bewaking van die onderdelen of systemen, of niet aan alle andere nader beschreven voorschriften voor OBD-systemen voldoen;
▼M5
25)
„verslechterde vervangingsvoorziening voor verontreinigingsbeheersing” : een voorziening voor verontreinigingsbeheersing zoals gedefinieerd in artikel 3, punt 11, van Verordening (EG) nr. 715/2007, die in zulke mate verouderd of kunstmatig verslechterd is dat zij aan de voorschriften van punt 1 van aanhangsel 1 van bijlage C4 bij VN-Reglement nr. 154 voldoet;
▼B
26)
„OBD-informatie van het voertuig” : informatie met betrekking tot een boorddiagnosesysteem voor een elektronisch systeem in het voertuig;
27)
„reagens” : elk ander product dan brandstof dat aan boord van het voertuig is opgeslagen en op vraag van het systeem voor emissiebeheersing aan het uitlaatgasnabehandelingssysteem wordt verstrekt;
28)
„massa in rijklare toestand” : de massa van het voertuig met de brandstoftank(s) gevuld tot ten minste 90 % van zijn (hun) inhoud, met inbegrip van de massa van de bestuurder, brandstof en vloeistoffen, voorzien van de standaarduitrusting volgens de specificaties van de fabrikant en, wanneer het voertuig daarmee is uitgerust, de massa van de carrosserie, de cabine, de koppelinrichting, het (de) reservewiel(en) en het gereedschap;
```

### eu-regulation-2017-1151 p-b5e8517c9ba9d4b27ca53a99 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e103, lk-8e5c4d2a-b671-4af0-9c12-134aa490e104, lk-8e5c4d2a-b671-4af0-9c12-134aa490e105)

```text
29)
„ontstekingsfout” : het niet ontbranden van het mengsel in de cilinder van een elektrische-ontstekingsmotor door het ontbreken van een vonk, gebrekkige brandstofdosering, slechte compressie of andere oorzaken;
30)
„koudstartsysteem of -voorziening” : systeem dat het lucht-brandstofmengsel in de motor tijdelijk verrijkt om het starten te vergemakkelijken;
31)
„vermogensafnamehandeling of -voorziening” : een door de motor aangedreven voorziening waarmee in het voertuig gemonteerde hulpapparatuur van energie wordt voorzien;
▼M1
32)
„kleine fabrikant” :
een fabrikant die wereldwijd minder dan 10 000 eenheden heeft geproduceerd voor het jaar voorafgaand aan dat waarvoor de typegoedkeuring is verleend, en:
a)
geen deel uitmaakt van een groep onderling verbonden fabrikanten, of
b)
deel uitmaakt van een groep onderling verbonden fabrikanten die wereldwijd minder dan 10 000 eenheden heeft geproduceerd voor het jaar voorafgaand aan dat waarvoor de typegoedkeuring is verleend, of
c)
deel uitmaakt van een groep onderling verbonden fabrikanten, maar zijn eigen productiefaciliteiten en een eigen ontwerpcentrum beheert;
▼M1
32 bis)
„eigen productiefaciliteiten” : een productie- of assemblagefabriek die door de fabrikant wordt gebruikt voor het voor die fabrikant produceren of assembleren van nieuwe voertuigen, met inbegrip van voor de uitvoer bestemde voertuigen;
32 ter)
```

### eu-regulation-2017-1151 p-8f3061e41f0f1113c1244c60 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e104, lk-8e5c4d2a-b671-4af0-9c12-134aa490e105)

```text
„eigen ontwerpcentrum” : een faciliteit waar het volledige voertuig wordt ontworpen en ontwikkeld en die door de fabrikant wordt beheerd en gebruikt;
32 quater)
„zeer kleine fabrikant” : een kleine fabrikant in de zin van punt 32 die voor het jaar voorafgaand aan dat waarvoor typegoedkeuring wordt verleend, minder dan 1 000 voertuigen in de Unie heeft geregistreerd;
▼M2 —————
▼M3
33)
„puur-ICE-voertuig” : voertuig waarbij alle aandrijfenergieomzetters interne verbrandingsmotoren (internal combustion engines — ICE's) zijn;
▼B
34)
„puur elektrisch voertuig” (PEV) : een voertuig met een aandrijflijn die uitsluitend elektrische machines als aandrijfenergieomzetters en uitsluitend oplaadbare elektrische-energieopslagsystemen als aandrijfenergieopslagsystemen omvat;
35)
„brandstofcel” : een energieomzetter die chemische energie (input) omzet in elektrische energie (output) of omgekeerd;
36)
„brandstofcelvoertuig” (FCV) : een voertuig met een aandrijflijn die uitsluitend een of meer brandstofcellen en elektrische machines als aandrijfenergieomzetters omvat;
37)
„nettovermogen” : het vermogen dat op een testbank wordt vastgesteld aan het uiteinde van de krukas of het equivalent ervan bij het overeenkomstige motortoerental, met hulpapparatuur, getest overeenkomstig bijlage XX (Meting van het nettovermogen en het maximumvermogen gedurende 30 minuten van de elektrische aandrijflijn) en bepaald onder atmosferische referentieomstandigheden;
▼M3
38)
„nominaal motorvermogen” (Prated) : maximaal nettovermogen van de motor in kW, gemeten volgens de voorschriften van bijlage XX;
▼B
```

### eu-regulation-2017-1151 p-35843028f4aa60c138c1b6cc (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e105)

```text
39)
„maximumvermogen gedurende 30 minuten” : het maximale nettovermogen, vastgesteld overeenkomstig punt 5.3.2 van VN/ECE-Reglement nr. 85 ( 4 ), dat een elektrische aandrijving bij gelijkstroomspanning kan leveren;
40)
„koudstart” : in het kader van de bewaking van de verhouding van de prestaties tijdens het gebruik van OBD-bewakingsfuncties, een motorkoelmiddeltemperatuur (of gelijkwaardige temperatuur) bij het starten van de motor van 35 °C of minder en maximaal 7 °C hoger dan de omgevingstemperatuur, indien bekend;
41)
„emissies onder reële rijomstandigheden” (RDE) : de emissies van een voertuig onder normale gebruiksomstandigheden;
42)
„draagbaar emissiemeetsysteem” (PEMS) : draagbaar emissiemeetsysteem dat voldoet aan de voorschriften van aanhangsel 1 van bijlage IIIA;
43)
„primaire emissiestrategie” : een emissiestrategie die over het hele toerental- en belastingsbereik van het voertuig actief is, tenzij een aanvullende emissiestrategie is geactiveerd;
44)
„aanvullende emissiestrategie” : een emissiestrategie die naar aanleiding van een specifieke reeks omgevings- of bedrijfsomstandigheden actief wordt en een primaire emissiestrategie vervangt of wijzigt met een specifiek doeleinde, en die alleen operationeel blijft zolang deze omstandigheden zich voordoen;
▼M3
45)
„brandstoftanksysteem” : systeem voor de opslag van brandstof, bestaande uit de brandstoftank, de brandstofvuller, de tankdop en de brandstofpomp, wanneer die in of op de brandstoftank gemonteerd is;
46)
„permeabiliteitsfactor” (PF) : de factor die bepaald wordt op basis van de koolwaterstofverliezen gedurende een periode en die gebruikt wordt om de definitieve verdampingsemissies te bepalen;
47)
„eenlagige niet-metalen tank” : een brandstoftank gebouwd met één laag niet-metalen materiaal, met inbegrip van gefluoreerde/gesulfoneerde materialen;
48)
```

### eu-regulation-2017-1151 p-e1e9dcb427c56e27e5053c97 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e107, lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b)

```text
Artikel 4
Voorschriften voor typegoedkeuring wat het OBD-systeem betreft
1.
De fabrikant zorgt ervoor dat alle voertuigen met een OBD-systeem zijn uitgerust.
2.
Het OBD-systeem is zo ontworpen, geconstrueerd en in het voertuig geïnstalleerd dat het tijdens de hele levensduur van het voertuig typen verslechteringen of storingen kan identificeren.
3.
Het OBD-systeem voldoet onder normale gebruiksomstandigheden aan de voorschriften van deze verordening.
▼M5
4.
Bij een test met een defect onderdeel overeenkomstig bijlage C5, aanhangsel 1, bij VN-Reglement nr. 154 moet de storingsindicator van het OBD-systeem worden geactiveerd.
De storingsindicator van het OBD-systeem kan tijdens deze test ook actief worden bij emissieniveaus onder de in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154 aangegeven OBD-drempelwaarden.
5.
De fabrikant zorgt ervoor dat het OBD-systeem onder alle redelijkerwijs te verwachten rijomstandigheden aan de prestatievoorschriften tijdens het gebruik in punt 1 van aanhangsel 1 van bijlage XI voldoet.
6.
Gegevens over de prestaties tijdens het gebruik die overeenkomstig punt 1 van aanhangsel 1 van bijlage XI door een OBD-systeem van het voertuig moeten worden opgeslagen en gerapporteerd, worden door de fabrikant ongecodeerd ter beschikking gesteld van nationale autoriteiten en onafhankelijke marktdeelnemers.
▼M3
```

### eu-regulation-2017-1151 p-8470037994d9c71bd5bd07ce (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e108)

```text
Artikel 12
Bestuursrechtelijke bepalingen voor de EG-typegoedkeuring van een vervangingsvoorziening voor verontreinigingsbeheersing als technische eenheid
1.
Wanneer aan alle desbetreffende voorschriften is voldaan, verleent de goedkeuringsinstantie EG-typegoedkeuring voor een vervangingsvoorziening voor verontreinigingsbeheersing als technische eenheid en kent zij een typegoedkeuringsnummer toe volgens het in bijlage VII bij Richtlijn 2007/46/EG beschreven nummeringssysteem.
De goedkeuringsinstantie mag hetzelfde nummer niet aan een ander type vervangingsvoorziening voor verontreinigingsbeheersing toekennen.
Het goedgekeurde type vervangingsvoorziening voor verontreinigingsbeheersing mag wel onder hetzelfde typegoedkeuringsnummer op een aantal verschillende voertuigtypen worden gebruikt.
2.
Voor de toepassing van lid 1 geeft de goedkeuringsinstantie een EG-typegoedkeuringscertificaat af, dat is opgesteld volgens het model in aanhangsel 2 van bijlage XIII.
3.
Indien de aanvrager van de typegoedkeuring aan de goedkeuringsinstantie of de technische dienst kan aantonen dat de vervangingsvoorziening voor verontreinigingsbeheersing van een type is dat in punt 2.3 van het addendum bij aanhangsel 4 van bijlage I is aangegeven, hoeft voor het verlenen van een typegoedkeuring de naleving van de voorschriften van punt 4 van bijlage XIII niet te worden gecontroleerd.
▼M5 —————
▼B
```

### eu-regulation-2017-1151 p-f548c9657348e5a26b4c7ae7 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e108)

```text
Artikel 15
Overgangsbepalingen
1.
Fabrikanten mogen tot en met 31 augustus 2017 voor voertuigen van de categorieën M1, M2 en N1, klasse I, en tot en met 31 augustus 2018 voor voertuigen van categorie N1, klassen II en III, en van categorie N2, verzoeken om typegoedkeuring krachtens deze verordening. Indien een dergelijk verzoek niet wordt ingediend, is Verordening (EG) nr. 692/2008 van toepassing.
▼M2
2.
Met ingang van 1 september 2017 voor voertuigen van de categorieën M1, M2 en N1, klasse I, en met ingang van 1 september 2018 voor voertuigen van categorie N1, klassen II en III, en van categorie N2, weigeren de nationale instanties EG-typegoedkeuring of nationale typegoedkeuring te verlenen voor nieuwe voertuigtypen die niet aan de voorschriften van deze verordening voldoen, om redenen die verband houden met emissies of brandstofverbruik.
▼M3
Met ingang van 1 september 2019 weigeren de nationale instanties EG-typegoedkeuring of nationale typegoedkeuring te verlenen voor nieuwe voertuigtypen die niet aan de voorschriften van bijlage VI voldoen, om redenen die verband houden met emissies of brandstofverbruik. Op verzoek van de fabrikant mag tot en met 31 augustus 2019 de in bijlage 7 bij VN/ECE-Reglement nr. 83 beschreven testprocedure voor verdampingsemissies of de in bijlage VI bij Verordening (EG) nr. 692/2008 beschreven testprocedure voor verdampingsemissies nog worden gebruikt met het oog op typegoedkeuring krachtens deze verordening.
▼M2
3.
Met ingang van 1 september 2018 voor voertuigen van de categorieën M1, M2 en N1, klasse I, en met ingang van 1 september 2019 voor voertuigen van categorie N1, klassen II en III, en van categorie N2, beschouwen de nationale instanties de certificaten van overeenstemming van nieuwe voertuigen die niet aan de voorschriften van deze verordening voldoen, als niet langer geldig voor de toepassing van artikel 26 van Richtlijn 2007/46/EG, en verbieden zij de registratie, de verkoop of het in het verkeer brengen van dergelijke voertuigen, om redenen die verband houden met emissies of brandstofgebruik.
Voor nieuwe voertuigen die vóór 1 september 2019 worden geregistreerd, kan op verzoek van de fabrikant de testprocedure voor verdampingsemissies zoals vastgesteld in bijlage 7 bij VN/ECE-Reglement nr. 83, in plaats van de procedure zoals vastgesteld in bijlage VI bij deze verordening, worden toegepast met het oog op de bepaling van de verdampingsemissies van het voertuig.
▼M3
Met uitzondering van voertuigen die overeenkomstig de procedure van bijlage VI bij Verordening (EG) nr. 692/2008 zijn goedgekeurd voor verdampingsemissies, verbieden de nationale instanties met ingang van 1 september 2019 de registratie, de verkoop of het in het verkeer brengen van nieuwe voertuigen die niet aan bijlage VI bij deze verordening voldoen.
▼B
4.
De volgende bepalingen gelden tot drie jaar na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 genoemde data voor nieuwe voertuigtypen en tot vier jaar na in artikel 10, lid 5, van die verordening genoemde data voor nieuwe voertuigen:
▼M1
a)
```

### eu-regulation-2017-1151 p-261b5efcac6535c19b980920 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e108, lk-8e5c4d2a-b671-4af0-9c12-134aa490e109)

```text
de voorschriften van bijlage IIIA, punt 2.1, zijn niet van toepassing, met uitzondering van de voorschriften voor het deeltjesaantal (PN);
▼B
b)
de voorschriften van bijlage IIIA met uitzondering van die van punt 2.1, met inbegrip van de voorschriften inzake de uit te voeren RDE-tests en de te registreren en beschikbaar te maken gegevens, zijn alleen van toepassing op nieuwe typegoedkeuringen die krachtens Verordening (EG) nr. 715/2007 zijn verleend vanaf 27 juli 2017;
c)
de voorschriften van bijlage IIIA zijn niet van toepassing op typegoedkeuringen die zijn verleend aan kleine fabrikanten.
▼M3 —————
▼M1
Indien voor een voertuig vóór 1 september 2017, bij voertuigen van categorie M en categorie N1, klasse I, of vóór 1 september 2018 bij voertuigen van categorie N1, klassen II en III, en categorie N2, typegoedkeuring is verleend krachtens de voorschriften van Verordening (EG) nr. 715/2007 en de uitvoeringshandelingen daarvan, wordt dat voertuig niet geacht onder een nieuw type te vallen voor de toepassing van de eerste alinea. Dit geldt ook voor nieuwe typen die uit het oorspronkelijke type zijn gecreëerd, indien dat uitsluitend is gebeurd vanwege de toepassing van de nieuwe definitie van het type in artikel 2, punt 1, van deze verordening. In die gevallen wordt de toepassing van deze alinea vermeld in deel II.5 Opmerkingen van het EG-typegoedkeuringscertificaat, zoals vastgesteld in bijlage I, aanhangsel 4, van Verordening (EU) 2017/1151, met een verwijzing naar de vorige typegoedkeuring;
▼B
5.
Tot 8 jaar na de data in artikel 10, lid 4, van Verordening (EG) nr. 715/2007:
▼M2
a)
worden tests van type 1/I die tot drie jaar na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 vastgestelde data overeenkomstig bijlage III bij Verordening (EG) nr. 692/2008 zijn verricht, door de goedkeuringsinstantie erkend voor de productie van slecht functionerende of defecte onderdelen voor het nabootsen van storingen om de voorschriften van bijlage XI bij deze verordening te beoordelen;
▼M3
b)
worden, ten aanzien van voertuigen van een WLTP-interpolatiefamilie die aan de uitbreidingsvoorschriften van punt 3.1.4 van bijlage I bij Verordening (EG) nr. 692/2008 voldoen, procedures die tot 3 jaar na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 vermelde data overeenkomstig punt 3.13 van bijlage III bij Verordening (EG) nr. 692/2008 zijn verricht, door de goedkeuringsinstantie aanvaard voor de naleving van de voorschriften van bijlage XXI, subbijlage 6, aanhangsel 1, bij deze verordening;
▼M2
c)
```

### eu-regulation-2017-1151 p-6c0c7adaef059283fb6f4001 (context by lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b)

```text
Artikel 4 bis
Voorschriften voor typegoedkeuring wat instrumenten voor de meting van het brandstof- en/of elektriciteitsverbruik betreft
▼M5
De fabrikant zorgt ervoor dat de volgende voertuigen van de categorieën M1, N1 en N2 zijn uitgerust met een instrument voor het bepalen, opslaan en ter beschikking stellen van gegevens over de hoeveelheid brandstof en/of elektriciteit die voor de werking van het voertuig wordt gebruikt:
▼M3
1.
puur-ICE-voertuigen en niet-extern oplaadbare hybride elektrische voertuigen NOVC-HEV's) die uitsluitend door minerale diesel, biodiesel, benzine of ethanol of door een combinatie van die brandstoffen worden aangedreven;
2.
extern oplaadbare hybride elektrische voertuigen (OCV-HEV's) die door elektriciteit en een van de onder 1) genoemde brandstoffen worden aangedreven.
Het instrument voor de meting van het brandstof- en/of elektriciteitsverbruik moet voldoen aan bijlage XXII.
▼B
```

