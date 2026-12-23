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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at ebc2ed23b2432338af79a2d76ac81133a543a7ee"
 }
]
```

## lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a

- inputSha256: `ed6e77676730402abd276d6e8debbc3cfbdb53cf36886edd2b0faa69023c734b`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-692f602701e8a677534ade7b (context), eu-driving-times-regulation-561-2006/p-d4f7fe687f7fd7a1768902ed (cited), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a","kind":"threshold","title":"Weekly and two-week driving time","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d4f7fe687f7fd7a1768902ed","quote":"De wekelijkse rijtijd mag niet meer bedragen dan 56 uur, waarbij de maximale wekelijkse arbeidstijd als gedefinieerd in Richtlijn 2002/15/EG niet mag worden overschreden."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d4f7fe687f7fd7a1768902ed","quote":"De totale bij elkaar opgetelde rijtijd gedurende twee opeenvolgende weken mag niet meer bedragen dan 90 uur."}],"actor":{"text":"Driver subject to the regulation","evidenceIds":["e1","e2"]},"action":{"text":"Keep driving within weekly and two-week limits, without exceeding working-time limit.","evidenceIds":["e1","e2"]},"timing":[{"text":"Maximum 56 hours per week and 90 hours over two consecutive weeks.","evidenceIds":["e1","e2"]}],"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006

- inputSha256: `edb2a60811ae537553362050b293e60d6d94d0a4eaf58a1db54314ea2f758eff`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (context), eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (cited), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006","kind":"deadline","title":"Weekly rest start limit","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-4455dd00a60f7c85e5ad38fe","quote":"Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Start weekly rest no later than end of six 24-hour periods from end of previous weekly rest.","evidenceIds":["e1"]},"timing":[{"text":"Six 24-hour periods; separately check passenger transport derogation.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-8e3b94fa-a39d-4c72-9b56-8e21d4f9a016

- inputSha256: `de6240dccba2478a19198e977d4ab3518521bbc23afede2c7e98353d6ae0d7c3`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-518fcac5968479a321e51743 (context), eu-machinery-directive-2006-42/p-f384700e682c268c8e1cce4b (cited), eu-machinery-directive-2006-42/p-aaf5961641093c7dc6fe1966 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e3b94fa-a39d-4c72-9b56-8e21d4f9a016","kind":"obligation","title":"Machine supply includes safe-use accessories","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-f384700e682c268c8e1cce4b","quote":"De machine moet worden geleverd met alle speciale uitrusting en accessoires die essentieel zijn om deze veilig te kunnen afstellen, onderhouden en gebruiken."}],"actor":{"text":"Machine manufacturer (Annex I design and construction requirement)","evidenceIds":["e1"]},"action":{"text":"Supply special equipment and accessories essential for safe adjustment, maintenance and use.","evidenceIds":["e1"]},"limitations":["Check Belgian implementation and Regulation 2023/1230 transition (general application 20 January 2027, subject to exceptions); product design obligations are not automatically employer inspection duties. https://eur-lex.europa.eu/eli/reg/2023/1230/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006

- inputSha256: `61cec175901d94986a9e2cfe456211360fa8c53f81428e5024606f9bde69620a`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (context), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (cited), eu-driving-times-regulation-561-2006/p-3f4f37bb7faea5ce62cab6e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006","kind":"exception","title":"Urgent temporary driving-time derogation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-71b967d8dfaff042ea5d87b4","quote":"In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"May grant duly justified temporary exception under exceptional urgent circumstances and notify Commission immediately.","evidenceIds":["e1"]},"timing":[{"text":"Maximum 30 days.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001

- inputSha256: `f4075e408e684e9a66576d568f52ad4f162dc8f440a610b975fdb69bf22ef1ba`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (context), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (cited), eu-driving-times-regulation-561-2006/p-89157d453c5f447969795d2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001","kind":"obligation","title":"Weekly rest spanning two weeks","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-031606a623d029d7b553eb17","quote":"Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Count weekly rest spanning two weeks in only one of the two weeks.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a

- inputSha256: `e899e3675c3cd893a74cc65089a567de5f39945b29012d50be495b50b72248d5`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-b8f648b0edf8a653a62b4d25 (context), eu-machinery-directive-2006-42/p-3b7f77a2ad009a379beb969b (cited), eu-machinery-directive-2006-42/p-518fcac5968479a321e51743 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a","kind":"obligation","title":"Machinery assessment of entire Annex I","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3b7f77a2ad009a379beb969b","quote":"De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-3b7f77a2ad009a379beb969b","quote":"Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen."}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1","e2"]},"action":{"text":"Review the entirety of Annex I to ensure all applicable essential requirements are met, considering general and other relevant parts according to risk assessment.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004

- inputSha256: `cec3c852bf1b951016c121498320ef0160df5567d2571ec1a1695570ce85d325`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-a0b6022b364b868c51102e32 (context), eu-machinery-directive-2006-42/p-438178ace560d7657e1cf38e (cited), eu-machinery-directive-2006-42/p-e2d13af7fe20b9a96a8b174a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004","kind":"obligation","title":"Machinery CE marking and multiple directives","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-438178ace560d7657e1cf38e","quote":"Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-438178ace560d7657e1cf38e","quote":"Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-438178ace560d7657e1cf38e","quote":"De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld."}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1","e2","e3"]},"action":{"text":"Where other applicable directives require CE marking, the mark indicates compliance with those directives; where transitional choice applies, it indicates compliance only with directives applied, whose published references must appear in EC declaration.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e

- inputSha256: `68943a66ae69e957c7adf77aff1914d385d3e4d34feae9b404288840456d5af1`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-0ac57ddd7dffb7bcd0f7ed3c (context), eu-machinery-directive-2006-42/p-05c46cf3ffe33895b5a4a6fe (cited), eu-machinery-directive-2006-42/p-ade0229d07a57ae0aa090f7e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e","kind":"obligation","title":"Fixed machinery guards removal","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-05c46cf3ffe33895b5a4a6fe","quote":"Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschappen kunnen worden geopend of verwijderd."}],"actor":{"text":"Machinery designer/manufacturer","evidenceIds":["e1"]},"action":{"text":"Secure fixed guards so they can be opened or removed only using tools.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d4c7a6bf-a16b-46c8-8d3f-7c9e24b10002

- inputSha256: `e6d7b29feb6fa4a64700bfd569da21bedcbaca2f11c122d5d8e2cd0e1b5ed116`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-b4c562f964167e98419e6f45 (context), eu-driving-times-regulation-561-2006/p-8d96c1641e3841350bc57929 (cited), eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d4c7a6bf-a16b-46c8-8d3f-7c9e24b10002","kind":"obligation","title":"Travel to take charge of covered vehicle","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-8d96c1641e3841350bc57929","quote":"Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze verordening valt, of om terug te keren van deze plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en een bed of slaapcabine ter beschikking heeft."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Do not count travel to or from vehicle away from home or normal operating centre as rest or break, except specified ferry/train travel.","evidenceIds":["e1"]},"exceptions":[{"text":"Ferry/train with bed or sleeping cabin available.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f03b241a-e25a-4b13-8c40-8df9b31c0010

- inputSha256: `41a7d47b150824d8ff0261573c08be62020414378800bf3fb50dfabc58c410ad`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-cc9062a57d4296dfcdbbcbec (context), eu-machinery-directive-2006-42/p-375855448035a9765232865d (cited), eu-machinery-directive-2006-42/p-7fe620f9391f7db728309a22 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f03b241a-e25a-4b13-8c40-8df9b31c0010","kind":"obligation","title":"Correct nonconforming machinery marking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-375855448035a9765232865d","quote":"Wanneer een lidstaat een niet-conforme markering vaststelt, is de fabrikant of diens gemachtigde verplicht het product weer met de betreffende bepalingen van deze richtlijn in overeenstemming te brengen en de inbreuk overeenkomstig de door de lidstaat vastgestelde voorwaarden te doen beëindigen."}],"actor":{"text":"Manufacturer or authorised representative","evidenceIds":["e1"]},"action":{"text":"Restore conformity and end infringement when Member State finds nonconforming marking, under conditions set by that State.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-driving-times-regulation-561-2006 p-692f602701e8a677534ade7b (context by lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a)

```text
Artikel 5
1.
De minimumleeftijd van conducteurs wordt vastgesteld op 18 jaar.
2.
De minimumleeftijd van bijrijders wordt vastgesteld op 18 jaar. Lidstaten mogen echter de minimumleeftijd voor bijrijders verlagen tot 16 jaar, op voorwaarde dat:
a)
het wegvervoer plaatsvindt binnen een lidstaat en binnen een straal van 50 km rondom de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen deze straal ligt;
b)
de verlaging geschiedt met het oog op de beroepsopleiding; en
c)
dit plaatsvindt conform de nationale arbeidswetgeving van de betreffende lidstaat.
```

### eu-driving-times-regulation-561-2006 p-d4f7fe687f7fd7a1768902ed (cited by lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a)

```text
Artikel 6
1.
De dagelijkse rijtijd mag niet meer bedragen dan negen uur.
De dagelijkse rijtijd mag echter worden verlengd tot ten hoogste tien uur, doch niet meer dan twee keer in een week.
2.
De wekelijkse rijtijd mag niet meer bedragen dan 56 uur, waarbij de maximale wekelijkse arbeidstijd als gedefinieerd in Richtlijn 2002/15/EG niet mag worden overschreden.
3.
De totale bij elkaar opgetelde rijtijd gedurende twee opeenvolgende weken mag niet meer bedragen dan 90 uur.
4.
De dagelijkse en wekelijkse rijtijd omvat alle rijtijd binnen het grondgebied van de Gemeenschap of van een derde land.
▼M3
5.
De bestuurder registreert als „andere werkzaamheden” alle tijd besteed volgens de omschrijving in artikel 4, onder e), en alle tijd die hij heeft besteed aan het besturen van een voertuig voor commerciële activiteiten die buiten de werkingssfeer van deze verordening vallen, en registreert alle perioden van „beschikbaarheid” volgens de definitie van artikel 3, onder b), van Richtlijn 2002/15/EG overeenkomstig artikel 34, lid 5, onder b), punt iii), van Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad ( 2 ). Deze registratie gebeurt manueel op een registratieblad of een afdruk of door gebruik van handmatige invoerfaciliteiten op het controleapparaat.
▼B
```

### eu-driving-times-regulation-561-2006 p-6bbf35cc84010e87882d6657 (context by lk-0ac29d84-a39d-4c72-9b56-8e21d4f9a00a)

```text
Artikel 7
Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt.
Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan.
▼M4
Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea.
▼M3
Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is.
▼B
```

### eu-driving-times-regulation-561-2006 p-049ebe81938ca8b78a3398aa (context by lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006)

```text
Artikel 8
1.
Een bestuurder moet dagelijkse en wekelijkse rusttijden nemen.
2.
Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben.
Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen doch niet meer dan elf uur bedraagt, wordt deze dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt.
▼M4
2 bis.
Mits de verkeersveiligheid en de arbeidsomstandigheden van de bestuurder niet in gevaar worden gebracht, mag een bestuurder die eenmalig ongeregeld personenvervoer met een duur van ten minste zes opeenvolgende perioden van 24 uur verricht, afwijken van lid 2, eerste alinea, door de dagelijkse rusttijd één keer te nemen binnen maximaal 25 uur na het einde van de vorige dagelijkse of wekelijkse rusttijd, op voorwaarde dat de totale bij elkaar opgetelde rijtijd voor die dag niet meer dan 7 uur bedraagt. Onder dezelfde voorwaarden mag die afwijking twee keer worden gebruikt voor eenmalig ongeregeld personenvervoer met een duur van ten minste acht opeenvolgende perioden van 24 uur. Het gebruik van die afwijking laat de maximale arbeidstijd uit hoofde van het toepasselijke recht onverlet.
▼B
3.
Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd.
4.
Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben.
5.
In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste 9 uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd.
▼M3
6.
Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:
a)
```

### eu-driving-times-regulation-561-2006 p-4455dd00a60f7c85e5ad38fe (cited by lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006)

```text
twee normale wekelijkse rusttijden, of
b)
één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.
Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd.
In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn.
Voor de toepassing van dit lid wordt een bestuurder geacht internationaal vervoer te verrichten indien de bestuurder de twee opeenvolgende verkorte wekelijkse rusttijden begint buiten de lidstaat van de vestiging van de werkgever en buiten het land van de woonplaats van de bestuurder.
▼M1
6 bis.
►M4 In afwijking van lid 6 mag een bestuurder die eenmalig ongeregeld personenvervoer verricht, de wekelijkse rusttijd voor maximaal twaalf opeenvolgende perioden van 24 uur na een vorige normale wekelijkse rusttijd uitstellen, mits: ◄
▼M4 —————
▼M1
b)
de bestuurder na gebruikmaking van de afwijking:
i)
hetzij twee normale wekelijkse rusttijden neemt,
ii)
hetzij één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur. De verkorting moet evenwel worden gecompenseerd door een equivalente ononderbroken periode van rust die voor het einde van de derde week na het einde van de afwijkende periode moet worden genomen;
c)
na 1 januari 2014 het betreffende voertuig is uitgerust met controleapparatuur die voldoet aan de eisen die worden genoemd in bijlage I B bij Verordening (EEG) nr. 3821/85, en
d)
```

### eu-driving-times-regulation-561-2006 p-e617ee7b741313f1d1130d7b (context by lk-3d9ac8e2-0c9d-4ad2-91b5-ade8b4e10006, lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001)

```text
na 1 januari 2014 het betreffende voertuig, indien de rit wordt afgelegd tussen 22.00 en 6.00 uur, dubbel bemand is, of de in artikel 7 bedoelde rijperiode beperkt is tot drie uur.
De Commissie volgt nauwlettend welk gebruik van deze afwijking wordt gemaakt om ervoor te zorgen dat de zeer strikte voorwaarden inzake verkeersveiligheid in acht worden genomen, in het bijzonder door te controleren dat de totale bij elkaar opgetelde rijtijd gedurende de periode die onder de afwijking valt, niet buitensporig is. Uiterlijk op 4 december 2012 stelt de Commissie een verslag op waarin de gevolgen van de afwijking voor de verkeersveiligheid alsmede de sociale aspecten ervan worden geëvalueerd. Als de Commissie dit aangewezen acht, doet zij een voorstel tot desbetreffende wijziging van deze verordening.
▼M4
De Commissie onderzoekt de opties voor digitalisering van het in artikel 16, lid 4, bedoelde reisblad in de context van bredere digitaliseringsinspanningen in de wegvervoerssector.
▼M3
6 ter.
Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen.
Indien twee verkorte wekelijkse rusttijden overeenkomstig de derde alinea van lid 6 opeenvolgend worden genomen, wordt de volgende wekelijkse rusttijd voorafgegaan door een rusttijd ter compensatie van die twee verkorte wekelijkse rusttijden.
▼B
7.
Rust die wordt genomen ter compensatie van een verkorte wekelijkse rusttijd moet aansluitend op een andere rusttijd van ten minste negen uur worden genomen.
▼M3
8.
De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen. Zij worden genomen in een passend gendervriendelijk verblijf met geschikte slaapfaciliteiten en sanitaire voorzieningen.
Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt.
▼M3
8 bis.
Vervoersondernemingen plannen het werk van de bestuurders zodanig dat zij binnen elke periode van vier opeenvolgende weken kunnen terugkeren naar de exploitatievestiging van de werkgever waar de bestuurder normaal gesproken gestationeerd is en waar zijn normale wekelijkse rusttijd begint in de lidstaat van vestiging van de werkgever, of naar zijn woonplaats, zodat hij ten minste één normale wekelijkse rusttijd of een wekelijkse rusttijd van meer dan 45 uur ter compensatie van een verkorte wekelijkse rusttijd kan nemen.
Indien de bestuurder echter twee opeenvolgende verkorte wekelijkse rusttijden heeft genomen overeenkomstig lid 6, plant de vervoersonderneming het werk van de bestuurder zodanig dat de bestuurder vóór het begin van de normale wekelijkse rusttijd van meer dan 45 uur die ter compensatie wordt genomen, kan terugkeren.
De onderneming licht toe hoe zij die verplichting vervult en houdt de documentatie bij op haar zetel om deze op verzoek ter beschikking te kunnen stellen van de controleautoriteiten.
```

### eu-machinery-directive-2006-42 p-518fcac5968479a321e51743 (context by lk-8e3b94fa-a39d-4c72-9b56-8e21d4f9a016, lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

```text
„beveiligingsinrichting”: inrichting (anders dan een afscherming) die, alleen of in combinatie met een afscherming, een risico vermindert;
h)
„beoogd gebruik”: gebruik van een machine overeenkomstig de informatie in de gebruiksaanwijzing;
i)
„redelijkerwijs voorzienbaar verkeerd gebruik”: gebruik van een machine op een manier die niet in de gebruiksaanwijzing staat maar het resultaat kan zijn van gemakkelijk voorspelbaar menselijk gedrag.
1.1.2. Beginselen van geïntegreerde veiligheid
a)
De machine moet zodanig ontworpen en gebouwd zijn dat zij bediend, afgesteld en onderhouden kan worden zonder dat personen aan een risico worden blootgesteld, wanneer deze handelingen onder de vastgestelde omstandigheden worden verricht, tevens rekening houdend met redelijkerwijs voorzienbaar verkeerd gebruik.
De genomen maatregelen moeten erop gericht zijn elk risico gedurende de te verwachten levensduur van de machine, met inbegrip van de fasen van het vervoer, het monteren, het demonteren, de buitenbedrijfstelling en de sloop, uit te sluiten.
b)
Bij het kiezen van de meest geschikte oplossingen moet de fabrikant of diens gemachtigde de volgende beginselen toepassen, in de aangeduide volgorde:
—
de risico's uitsluiten of zoveel mogelijk verminderen (veiligheid in het ontwerp en de bouw van de machine integreren),
—
de noodzakelijke beveiligingsmaatregelen treffen voor risico's die niet kunnen worden uitgesloten,
—
de gebruikers informeren over de restrisico's ten gevolge van een tekortkoming van de getroffen beveiligingsmaatregelen, aangeven of een bijzondere opleiding vereist is en vermelden dat persoonlijke beschermingsmiddelen vereist zijn.
c)
Bij ontwerp en bouw van de machine en bij het opstellen van de gebruiksaanwijzing moet de fabrikant of diens gemachtigde niet alleen het beoogde gebruik van de machine maar ook elk redelijkerwijs voorzienbare verkeerd gebruik voor ogen houden.
De machine moet zo zijn ontworpen en gebouwd om abnormaal gebruik, indien dat een risico zou inhouden, te voorkomen. In voorkomend geval moet de gebruiksaanwijzing de aandacht van de gebruiker vestigen op te ontraden gebruik dat, zoals de ervaring heeft uitgewezen, van de machine kan worden gemaakt.
```

### eu-machinery-directive-2006-42 p-f384700e682c268c8e1cce4b (cited by lk-8e3b94fa-a39d-4c72-9b56-8e21d4f9a016)

```text
d)
Bij ontwerp en bouw van de machine moet rekening worden gehouden met de belemmeringen die de bediener ondervindt door een noodzakelijk of te voorzien gebruik van persoonlijke beschermingsmiddelen.
e)
De machine moet worden geleverd met alle speciale uitrusting en accessoires die essentieel zijn om deze veilig te kunnen afstellen, onderhouden en gebruiken.
1.1.3. Materialen en producten
De materialen gebruikt om de machine te bouwen of producten gebruikt of ontstaan gedurende het gebruik ervan mogen geen gevaar voor de veiligheid of de gezondheid van personen opleveren. Met name bij het gebruik van fluïda moet de machine zijn ontworpen en gebouwd om risico's als gevolg van vullen, gebruiken, opvangen en afvoeren te voorkomen.
1.1.4. Verlichting
De machine moet worden geleverd met een ingebouwde, aan de werkzaamheden aangepaste verlichting indien afwezigheid van die ingebouwde verlichting ondanks een normale ruimteverlichting een risico kan inhouden.
De machine moet zodanig zijn ontworpen en gebouwd dat de verlichting geen hinderlijke schaduwzones, verblinding of gevaarlijke stroboscopische effecten op de bewegende delen veroorzaakt.
Indien bepaalde organen aan de binnenzijde dikwijls moeten worden geïnspecteerd en afgeregeld, moeten zij van een passende verlichting zijn voorzien; dit geldt tevens voor de zones waar afstelling en onderhoud plaatsvinden.
1.1.5. Ontwerp van de machine om het hanteren ervan gemakkelijker te maken
De machine of elk van de componenten moet:
—
veilig kunnen worden gehanteerd en vervoerd,
—
verpakt of ontworpen zijn om veilig en zonder beschadigingen te kunnen worden opgeslagen.
Bij vervoer van de machine en/of onderdelen daarvan mogen zich geen plotselinge verplaatsingen kunnen voordoen of mag geen gevaar ontstaan door gebrek aan stabiliteit, indien de machine en/of onderdelen daarvan volgens de gebruiksaanwijzing worden gehanteerd.
Wanneer het gewicht, de omvang of de vorm van de machine of de verschillende componenten ervan handmatige verplaatsing onmogelijk maakt, moet de machine of elk samenstellend deel:
—
voorzien zijn van bevestigingspunten voor een hefinrichting, of
```

### eu-machinery-directive-2006-42 p-aaf5961641093c7dc6fe1966 (context by lk-8e3b94fa-a39d-4c72-9b56-8e21d4f9a016)

```text
—
zodanig zijn ontworpen dat dergelijke bevestigingspunten kunnen worden aangebracht, of
—
een vorm hebben die gemakkelijke bevestiging van standaard hijs- en hefgereedschap mogelijk maakt.
Wanneer de machine of een van de samenstellende delen daarvan met de hand wordt verplaatst, moeten deze:
—
hetzij gemakkelijk verplaatsbaar zijn,
—
hetzij uitgerust om veilig te kunnen worden opgepakt en verplaatst.
Bijzondere voorzieningen moeten worden getroffen voor het hanteren van gereedschappen en/of onderdelen van machines die gevaarlijk zouden kunnen zijn, zelfs als deze een gering gewicht hebben.
1.1.6. Ergonomie
Onder de beoogde gebruiksomstandigheden moeten hinder, vermoeidheid en fysieke en psychische belasting waarmee de bediener wordt geconfronteerd tot het minimum beperkt blijven, met inachtneming van ergonomische beginselen zoals:
—
het rekening houden met de verscheidenheid aan fysieke afmetingen, kracht en uithoudingsvermogen van de bedieners,
—
het voorhanden zijn van voldoende ruimte opdat de bediener zijn lichaamsdelen vrijelijk kan bewegen,
—
het vermijden dat de machine het werktempo bepaalt,
—
het vermijden dat langdurige concentratie is vereist,
```

### eu-driving-times-regulation-561-2006 p-97ac278373b7685ed5c1a7d8 (context by lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006)

```text
o)
voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslagcentra en spoorwegterminals;
p)
voertuigen die voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd of van de markten naar de plaatselijke slachthuizen gebruikt worden binnen een straal van ten hoogste ►M2 100 km ◄ ;
▼M3
q)
voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;
r)
voertuigen die worden gebruikt voor de levering van stortklaar beton.
▼B
2.
De lidstaten stellen de Commissie in kennis van de uitzonderingen die zij uit hoofde van lid 1 hebben toegestaan en de Commissie brengt deze ter kennis van de andere lidstaten.
3.
Op voorwaarde dat geen afbreuk wordt gedaan aan de doelstellingen van artikel 1 en de bestuurders voldoende worden beschermd, kan een lidstaat na goedkeuring door de Commissie voor voertuigen die worden gebruikt in van tevoren afgebakende gebieden met een bevolkingsdichtheid van minder dan vijf inwoners per vierkante kilometer op zijn grondgebied in de volgende gevallen beperkte uitzonderingen op deze verordening toestaan:
—
voor nationale geregelde diensten van personenvervoer waarvan de dienstregelingen door de autoriteiten zijn bevestigd, uitzonderingen wat betreft de onderbrekingen, en
—
voor binnenlandse goederenvervoersactiviteiten over de weg voor eigen rekening of voor rekening van derden die geen gevolgen hebben voor de interne markt en die nodig zijn om bepaalde sectoren van de industrie op het grondgebied in stand te houden en waarvoor de uitzonderingsbepalingen van deze verordening een straal van maximaal 100 km voorschrijven.
Het wegvervoer waarop deze uitzonderingen van toepassing zijn, kan, uitsluitend om de rit te beginnen of te beëindigen, een rit omvatten naar een gebied met een bevolkingsdichtheid van vijf of meer inwoners per vierkante kilometer. De aard en omvang van dergelijke maatregelen dienen proportioneel te zijn.
```

### eu-driving-times-regulation-561-2006 p-71b967d8dfaff042ea5d87b4 (cited by lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006)

```text
Artikel 14
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, kunnen lidstaten, na machtiging door de Commissie, uitzonderingen toestaan op de toepassing van de artikelen 6 tot en met 9 van deze verordening op onder uitzonderlijke omstandigheden verrichte vervoersactiviteiten.
▼M3
2.
In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht. De Commissie maakt deze informatie onmiddellijk bekend op een openbare website.
▼B
3.
De Commissie brengt elke krachtens dit artikel verleende uitzondering ter kennis van de andere lidstaten.
▼M3
```

### eu-driving-times-regulation-561-2006 p-3f4f37bb7faea5ce62cab6e5 (context by lk-9acb01e6-73d2-48b6-9fa1-fc7ab2e10006)

```text
Artikel 15
De lidstaten zorgen ervoor dat bestuurders van de in artikel 3, onder a), omschreven voertuigen onder de toepassing vallen van nationale regels die een adequate bescherming bieden in de vorm van toegestane rijtijden en voorgeschreven onderbrekingen en rusttijden. De lidstaten stellen de Commissie in kennis van de relevante nationale regels die op dergelijke bestuurders van toepassing zijn.
▼B
HOOFDSTUK V
CONTROLEPROCEDURES EN SANCTIES
```

### eu-driving-times-regulation-561-2006 p-031606a623d029d7b553eb17 (cited by lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001)

```text
▼B
9.
Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide.
▼M3
10.
Uiterlijk 21 augustus 2022 beoordeelt de Commissie of meer passende regels kunnen worden vastgesteld ten aanzien van bestuurders die ongeregeld personenvervoer verrichten, zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, en brengt daarvan verslag uit aan het Parlement en aan de Raad.
```

### eu-driving-times-regulation-561-2006 p-89157d453c5f447969795d2a (context by lk-b5f38d72-a16b-46c8-8d3f-7c9e24b10001)

```text
Artikel 8 bis
1.
De Commissie zorgt ervoor dat informatie over veilige en beveiligde parkeerterreinen gemakkelijk toegankelijk is voor bestuurders die goederen- en personenvervoer over de weg verrichten. De Commissie publiceert e een lijst van alle parkeerterreinen die zijn gecertificeerd, teneinde de bestuurders op adequate wijze het volgende te kunnen bieden:
—
detectie en voorkoming van binnendringing;
—
verlichting en zichtbaarheid;
—
aanspreekpunten en procedures bij noodgevallen;
—
gendervriendelijke sanitaire voorzieningen;
—
opties voor het aankopen van voedsel en drank;
—
aansluitpunten voor communicatie;
—
stroomvoorziening.
De lijst van dergelijke parkeerterreinen wordt beschikbaar gesteld op één officiële website die geregeld wordt bijgewerkt.
2.
De Commissie stelt overeenkomstig artikel 23 bis gedelegeerde handelingen vast om meer gedetailleerde normen op te stellen met betrekking tot het dienstverleningsniveau en de beveiliging met betrekking tot de in lid 1 vermelde terreinen en betreffende de procedures voor de certificering van parkeerterreinen.
```

### eu-machinery-directive-2006-42 p-b8f648b0edf8a653a62b4d25 (context by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

```text
Artikel 29
Adressaten
Deze richtlijn is gericht tot de lidstaten.
BIJLAGE I
Essentiële veiligheids- en gezondheidseisen betreffende het ontwerp en de bouw van machines
ALGEMENE BEGINSELEN
1. De fabrikant van een machine of diens gemachtigde garandeert dat een risicobeoordeling wordt uitgevoerd om na te gaan welke veiligheids- en gezondheidseisen op die machine van toepassing zijn; bij ontwerp en bouw van de machine moet vervolgens rekening worden gehouden met de resultaten van deze risicobeoordeling.
Via het herhalen van bovenbedoelde risicobeoordeling en -beperking dient de fabrikant of diens gemachtigde:
—
de grenzen van de machines te bepalen, zowel uitgaande van het beoogde gebruik als van elk redelijkerwijs voorzienbare verkeerde gebruik daarvan,
—
na te gaan welke gevaren door de machines kunnen worden veroorzaakt en welke gevaarlijke situaties daaraan verbonden zijn,
—
de risico's in te schatten met inachtneming van de ernst van het mogelijke letsel of de aantasting van de gezondheid en de waarschijnlijkheid dat deze zich voordoet,
—
de risico's te beoordelen teneinde, overeenkomstig de doelstelling van deze richtlijn, te bepalen of risicoreductie vereist is,
—
de gevaren weg te nemen of de aan deze gevaren verbonden risico's te verminderen door de toepassing van beschermende maatregelen in de in punt 1.1.2, onder b) vastgestelde volgorde.
2. De verplichtingen die zijn vervat in de essentiële veiligheids- en gezondheidseisen zijn alleen van toepassing indien het gevaar in kwestie bij de betrokken machine aanwezig is wanneer deze op de door de fabrikant of diens gemachtigde bedoelde wijze, dan wel in voorzienbare abnormale omstandigheden wordt gebruikt. De beginselen van geïntegreerde veiligheid van punt 1.1.2 en de voorschriften inzake markering en gebruiksaanwijzing van de punten 1.7.3 en 1.7.4 gelden in ieder geval.
3. De in deze bijlage vermelde essentiële veiligheids- en gezondheidseisen zijn dwingend. Gezien de stand van de techniek is het evenwel mogelijk dat de daarin gestelde doelen niet kunnen worden bereikt. In dat geval moeten die doelstellingen bij het ontwerp en de bouw van de machine zoveel mogelijk worden nagestreefd.
```

### eu-machinery-directive-2006-42 p-3b7f77a2ad009a379beb969b (cited by lk-bc1a73e9-e5a1-4bd7-9c32-a9c7d1b2000a)

```text
▼M2
4. Deze bijlage bestaat uit verschillende delen. Het eerste deel heeft een algemene werkingssfeer en is van toepassing op alle soorten machines. In de andere delen wordt verwezen naar bepaalde soorten meer specifieke gevaren. De gehele bijlage moet evenwel worden bekeken om zeker te zijn dat aan alle toepasselijke essentiële eisen is voldaan. Bij het ontwerpen van machines worden de eisen van het algemene deel en de eisen van een of meer andere delen in aanmerking genomen, naargelang van de resultaten van de risicobeoordeling, uitgevoerd overeenkomstig punt 1 van deze algemene beginselen. Essentiële gezondheids- en veiligheidseisen voor de bescherming van het milieu zijn enkel van toepassing op de machines als bedoeld in afdeling 2.4.
▼B
1. ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN
1.1. ALGEMEEN
1.1.1. Definities
In deze bijlage wordt verstaan onder:
a)
„gevaar”: een mogelijke bron van verwonding of aantasting van de gezondheid;
b)
„gevarenzone”: zone in en/of rondom een machine waar een persoon blootstaat aan gevaar voor zijn veiligheid of gezondheid;
c)
„blootgestelde persoon”: persoon die zich geheel of gedeeltelijk in een gevarenzone bevindt;
d)
„bediener”: persoon die een machine installeert, laat werken, afstelt, onderhoudt, reinigt, herstelt of verplaatst;
e)
„risico”: combinatie van de waarschijnlijkheid en de ernst van een letsel of aantasting van de gezondheid die zich kan voordoen in een gevaarlijke situatie;
f)
„afscherming”: een machineonderdeel dat specifiek wordt gebruikt om te beschermen door middel van een materiële barrière;
g)
```

### eu-machinery-directive-2006-42 p-a0b6022b364b868c51102e32 (context by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

```text
Artikel 5
In de handel brengen en in bedrijf stellen
1.
De fabrikant of diens gemachtigde moet, alvorens een machine in de handel te brengen en/of in bedrijf te stellen:
a)
zich ervan vergewissen dat deze machine in overeenstemming is met de toepasselijke, in bijlage I vermelde essentiële gezondheids- en veiligheidseisen;
b)
zich ervan vergewissen dat het in bijlage VII, afdeling A, bedoelde technisch dossier beschikbaar is;
c)
inzonderheid de noodzakelijke informatie verstrekken, zoals de gebruiksaanwijzing;
d)
de procedures ter beoordeling van de overeenstemming uitvoeren, overeenkomstig artikel 12;
e)
de EG-verklaring van overeenstemming opstellen overeenkomstig bijlage II, deel 1, onder A, en zeker stellen dat deze de machine vergezelt;
f)
overeenkomstig artikel 16 de CE-markering aanbrengen.
2.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat de in artikel 13 bedoelde procedures zijn afgewikkeld.
3.
De fabrikant of diens gemachtigde moet, ten behoeve van de in artikel 12 bedoelde procedure, beschikken over of toegang hebben tot de middelen die nodig zijn om zich ervan te vergewissen dat de machine voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage I.
```

### eu-machinery-directive-2006-42 p-438178ace560d7657e1cf38e (cited by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

```text
4.
Wanneer de machines ook vallen onder andere richtlijnen, die betrekking hebben op andere aspecten en voorzien in het aanbrengen van de CE-markering, wordt door deze markering aangegeven dat de machines ook aan die andere richtlijnen voldoen.
Wanneer de fabrikant of diens gemachtigde op grond van een of meer van die richtlijnen echter gedurende een overgangsperiode de toe te passen regeling kan kiezen, wordt door de CE-markering uitsluitend aangegeven dat de machine in overeenstemming is met de bepalingen van de door de fabrikant of diens gemachtigde toegepaste richtlijnen. De verwijzingen naar de toegepaste richtlijnen, zoals in het Publicatieblad van de Europese Unie bekendgemaakt, moeten in de EG-verklaring van overeenstemming worden vermeld.
```

### eu-machinery-directive-2006-42 p-e2d13af7fe20b9a96a8b174a (context by lk-c4a1f8d7-e5a1-4bd7-9c32-a9c7d1b20004)

```text
Artikel 6
Vrij verkeer
1.
De lidstaten mogen op hun grondgebied het in de handel brengen en/of in bedrijf stellen van machines die aan deze richtlijn voldoen niet verbieden, beperken of verhinderen.
2.
De lidstaten mogen het in de handel brengen van niet voltooide machines die volgens de in bijlage II, deel 1, onder B, bedoelde inbouwverklaring van de fabrikant of diens gemachtigde bestemd zijn om in een machine te worden ingebouwd of met andere niet voltooide machines tot een machine te worden samengebouwd, niet verbieden, beperken of verhinderen.
3.
De lidstaten beletten niet dat op jaarbeurzen, tentoonstellingen, bij demonstraties enzovoort machines en niet voltooide machines die niet met deze richtlijn in overeenstemming zijn, worden tentoongesteld, mits duidelijk zichtbaar is aangegeven dat zij niet met de richtlijn in overeenstemming zijn en niet te verkrijgen zijn voordat zij met de richtlijn in overeenstemming zijn gebracht. Bij het demonstreren van dergelijke machines of niet voltooide machines die niet met de richtlijn in overeenstemming zijn gebracht, moeten bovendien toereikende veiligheidsmaatregelen worden genomen om de bescherming van personen te waarborgen.
```

### eu-machinery-directive-2006-42 p-0ac57ddd7dffb7bcd0f7ed3c (context by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e)

```text
instelbare afschermingen als bedoeld in punt 1.4.2.3, waardoor de toegang beperkt wordt tot de bij de werkzaamheden gebruikte bewegende delen waarvan de toegang nodig is.
1.3.9. Risico's ten gevolge van niet-gecontroleerde bewegingen
Wanneer een machinedeel tot stilstand is gebracht, moet iedere verschuiving vanuit die stilstandpositie door ongeacht welke andere oorzaak dan het hanteren van de bedieningsorganen, worden voorkomen of dusdanig zijn dat ze geen enkel gevaar oplevert.
1.4. VEREISTE KENMERKEN VAN DE AFSCHERMINGEN EN BEVEILIGINGSINRICHTINGEN
1.4.1. Algemene eisen
Afschermingen en beveiligingsinrichtingen:
—
moeten stevig zijn uitgevoerd,
—
moeten stevig op hun plaats worden gehouden,
—
mogen geen bijkomende gevaren met zich brengen,
—
mogen niet op eenvoudige wijze omzeild of buiten werking gesteld kunnen worden,
—
moeten voldoende ver van de gevarenzone verwijderd zijn,
—
moeten het zicht op het verloop van het werk zo min mogelijk belemmeren, en
—
moeten de noodzakelijke werkzaamheden voor het aanbrengen en/of vervangen van de gereedschappen en voor de onderhoudswerkzaamheden mogelijk maken, waarbij de toegang nauwlettend wordt beperkt tot de sector waar het werk moet worden verricht, zo mogelijk zonder dat de afscherming moet worden verwijderd of de beveiligingsinrichting moet worden uitgeschakeld.
```

### eu-machinery-directive-2006-42 p-05c46cf3ffe33895b5a4a6fe (cited by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e)

```text
Tevens moeten de afschermingen, voorzover mogelijk, bescherming bieden tegen het wegspringen of vallen van materialen of voorwerpen en tegen de emissies voortgebracht door de machine.
1.4.2. Bijzondere eisen voor afschermingen
1.4.2.1. Vaste afschermingen
Vaste afschermingen moeten zodanig zijn bevestigd dat zij alleen met behulp van gereedschappen kunnen worden geopend of verwijderd.
Bij demontage moeten de bevestigingsmiddelen met de afschermingen of de machine verbonden blijven.
Waar mogelijk, mogen afschermingen niet zonder hun bevestigingsmiddelen op hun plaats kunnen blijven.
1.4.2.2. Beweegbare afschermingen met blokkeervoorziening
Beweegbare afschermingen met blokkeervoorziening moeten:
—
wanneer geopend, zoveel mogelijk met de machine verbonden blijven,
—
zodanig worden ontworpen en gebouwd dat ze enkel met een opzettelijke handeling kunnen worden afgesteld.
Beweegbare afschermingen met blokkeervoorziening moeten gecombineerd zijn met een vergrendelinrichting die:
—
voorkomt dat gevaarlijke machinefuncties in werking treden totdat de afscherming gesloten is, en
—
een opdracht tot stopzetting geeft wanneer de afscherming niet meer gesloten is.
Wanneer het mogelijk is dat een bediener de gevarenzone bereikt voordat het risico dat voortvloeit uit de gevaarlijke machinefuncties is geweken, moeten de beweegbare afschermingen met blokkeervoorziening niet alleen met een vergrendelinrichting, maar ook met een voorziening voor het vergrendelen van de afscherming worden gecombineerd die:
—
voorkomt dat gevaarlijke machinefuncties in werking treden voordat de afscherming gesloten en vergrendeld is, en
```

### eu-machinery-directive-2006-42 p-ade0229d07a57ae0aa090f7e (context by lk-c6e71a24-0c9d-4ad2-91b5-ade8b4e1000e)

```text
—
de afscherming gesloten en vergrendeld houdt totdat het risico van verwonding door de gevaarlijke machinefuncties is geweken.
Beweegbare afschermingen met blokkeervoorziening moeten zodanig worden ontworpen dat het ontbreken van of een defect aan een van de onderdelen het op gang brengen van gevaarlijke machinefuncties verhindert of gevaarlijke machinefuncties tot stilstand brengt.
1.4.2.3. Instelbare afschermingen die de toegang beperken
Instelbare afschermingen die de toegang beperken tot de bewegende delen die voor de werkzaamheden strikt noodzakelijk zijn, moeten:
—
afhankelijk van de aard van de te verrichten werkzaamheden, met de hand of automatisch instelbaar zijn,
—
gemakkelijk kunnen worden ingesteld zonder het gebruik van gereedschap.
1.4.3. Bijzondere eisen voor beveiligingsinrichtingen
Beveiligingsinrichtingen moeten zodanig worden ontworpen en ingebouwd in het besturingssysteem dat:
—
de bewegende delen niet in beweging kunnen worden gesteld zolang zij binnen het bereik van de bediener zijn;
—
personen de bewegende delen tijdens de beweging niet kunnen bereiken, en
—
het ontbreken van of een defect aan een van de onderdelen het op gang brengen verhindert of de bewegende delen tot stilstand brengt.
De veiligheidsvoorzieningen moeten enkel met een opzettelijke handeling kunnen worden ingesteld.
1.5. RISICO'S INGEVOLGE ANDERE GEVAREN
1.5.1. Risico ten gevolge van de elektriciteitsvoorziening
```

### eu-driving-times-regulation-561-2006 p-b4c562f964167e98419e6f45 (context by lk-d4c7a6bf-a16b-46c8-8d3f-7c9e24b10002)

```text
3.
Alle gecertificeerde parkeerterreinen kunnen aangeven dat zij volgens de normen en procedures van de Unie zijn gecertificeerd.
Overeenkomstig artikel 39, lid 2, onder c), van Verordening (EU) nr. 1315/2013 van het Europees Parlement en de Raad ( 3 ) moedigen de lidstaten het aanleggen van parkeergelegenheid voor het commerciële wegverkeer aan.
4.
Uiterlijk 31 december 2024 dient de Commissie bij het Europees Parlement en de Raad een verslag in over de beschikbaarheid van geschikte rustfaciliteiten voor bestuurders en van beveiligde parkeerfaciliteiten, evenals over de aanleg van veilige en beveiligde parkeerterreinen, die gecertificeerd zijn overeenkomstig de in lid 2 bedoelde gedelegeerde handelingen. In dat verslag kunnen maatregelen worden opgesomd om het aantal en de kwaliteit van veilige en beveiligde parkeerterreinen te verhogen.
▼B
```

### eu-driving-times-regulation-561-2006 p-8d96c1641e3841350bc57929 (cited by lk-d4c7a6bf-a16b-46c8-8d3f-7c9e24b10002)

```text
Artikel 9
▼M3
1.
In afwijking van artikel 8 mag, wanneer een bestuurder een voertuig begeleidt dat per veerboot of trein wordt vervoerd, en op voorwaarde dat hij een normale dagelijkse rusttijd of een verkorte wekelijkse rusttijd neemt, die rusttijd hooguit tweemaal worden onderbroken door andere activiteiten die samen niet langer dan één uur duren. Tijdens die normale dagelijkse rusttijd of verkorte wekelijkse rusttijd moet de bestuurder kunnen beschikken over een slaapcabine, bed of slaapbank.
Wat de normale wekelijkse rusttijden betreft, geldt die afwijking alleen voor veerboot- of treinreizen indien:
a)
de geplande reis ten minste 8 uur zal duren, en
b)
de bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein.
2.
Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze verordening valt, of om terug te keren van deze plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en een bed of slaapcabine ter beschikking heeft.
▼B
3.
Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze verordening valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze verordening valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als „andere werkzaamheden”.
▼M3
```

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-d4c7a6bf-a16b-46c8-8d3f-7c9e24b10002)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-machinery-directive-2006-42 p-cc9062a57d4296dfcdbbcbec (context by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 16
CE-markering
1.
De CE-markering van overeenstemming bestaat uit de letters „CE” overeenkomstig het in bijlage III opgenomen model.
2.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op de machine aangebracht overeenkomstig bijlage III.
3.
Op machines mogen geen merktekens, tekens of opschriften worden aangebracht die derden kunnen misleiden omtrent de betekenis of de grafische vorm, of beide, van de CE-markering. Op de machines mogen wel andere merktekens worden aangebracht, mits dit niet ten koste gaat van de zichtbaarheid, de leesbaarheid en de betekenis van de CE-markering.
```

### eu-machinery-directive-2006-42 p-375855448035a9765232865d (cited by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 17
Niet-conforme markering
1.
De lidstaten beschouwen als een niet-conforme markering:
a)
het aanbrengen van de CE-markering uit hoofde van deze richtlijn op producten waarop deze richtlijn geen betrekking heeft,
b)
het ontbreken van de CE-markering en/of het ontbreken van de EG-verklaring van overeenstemming bij een machine,
c)
het aanbrengen op een machine van een ander merkteken dan de CE-markering dat krachtens artikel 16, lid 3, verboden is.
2.
Wanneer een lidstaat een niet-conforme markering vaststelt, is de fabrikant of diens gemachtigde verplicht het product weer met de betreffende bepalingen van deze richtlijn in overeenstemming te brengen en de inbreuk overeenkomstig de door de lidstaat vastgestelde voorwaarden te doen beëindigen.
3.
Indien het gebrek aan overeenstemming blijft bestaan, treft de lidstaat de nodige maatregelen om het in de handel brengen van het betrokken product te beperken of te verbieden dan wel zeker te stellen dat dit uit de handel wordt genomen, volgens de procedure van artikel 11.
```

### eu-machinery-directive-2006-42 p-7fe620f9391f7db728309a22 (context by lk-f03b241a-e25a-4b13-8c40-8df9b31c0010)

```text
Artikel 18
Vertrouwelijkheid
1.
Onverminderd de bestaande nationale bepalingen en gebruiken op het gebied van geheimhouding, waarborgen de lidstaten dat alle bij de toepassing van deze richtlijn betrokken partijen en personen verplicht worden het vertrouwelijke karakter in acht te nemen van de bij de uitvoering van hun taak verkregen informatie. Met name industriële, beroeps- en bedrijfsgeheimen worden vertrouwelijk behandeld, behalve indien de bekendmaking ervan noodzakelijk is om de veiligheid en gezondheid van personen te beschermen.
2.
Het in de eerste alinea bepaalde laat de verplichtingen van de lidstaten en de aangemelde instanties ten aanzien van de onderlinge uitwisseling van informatie en de verspreiding van waarschuwingen onverlet.
3.
De beslissingen die de lidstaten en de Commissie overeenkomstig de artikelen 9 en 11 nemen, moeten openbaar worden gemaakt.
```

