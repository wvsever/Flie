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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-71a42ec0-181d-4ac7-a3b6-833a5294fd3f

- inputSha256: `943406fdad732d1007f41edb6da3dec649aaf0e9f2e99b9483954a00665fdfbc`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-72602028116e9e7a445f44d9 (context), eu-regulation-2017-1151/p-7e976a27d2349b42ef19fbbd (cited), eu-regulation-2017-1151/p-1f51c80df06a3778df5e2e41 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71a42ec0-181d-4ac7-a3b6-833a5294fd3f","kind":"reference","title":"Regulation 2017/1151 Annex I Appendix 3b: engine durability not sufficient for defeat-device exemption","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7e976a27d2349b42ef19fbbd","quote":"Duurzaamheid en de bescherming op de lange termijn van de motor of onderdelen van het emissiebeheersingssysteem tegen slijtage en defecten is geen aanvaardbare motivering voor het verlenen van een vrijstelling van het verbod op manipulatie-instrumenten."}],"actor":{"text":"Type-approval authority assessing an auxiliary emissions strategy.","evidenceIds":["e1"]},"action":{"text":"Do not accept durability and long-term protection from wear or defects as justification for exemption from the defeat-device prohibition.","evidenceIds":["e1"]},"limitations":["Annex I Appendix 3b point 2(c). Other conditions and legally specified exceptions must be assessed separately; no finding about any particular vehicle.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8cf512ae-5adc-47b6-a57c-94c5427cf07a

- inputSha256: `489da1ea98f0bc3eef34b7ea86851749b3e7fff49cff5345f9829af0dfc97dfb`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7c9b4f124719722a61a96563 (context), eu-regulation-2017-1151/p-9dff4d2693524dc6cf85b54d (cited), eu-regulation-2017-1151/p-85783ed42aa1cfc36409d8cf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8cf512ae-5adc-47b6-a57c-94c5427cf07a","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 3a: amended AES package review","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-9dff4d2693524dc6cf85b54d","quote":"Bij iedere wijziging die aan de aanvullende emissiestrategie wordt aangebracht, dient de fabrikant een nieuwe versie van het uitgebreide documentatiepakket in bij de typegoedkeuringsinstantie."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-9dff4d2693524dc6cf85b54d","quote":"De nieuwe versie van de aanvullende emissiestrategie moet worden beoordeeld en goedgekeurd door de typegoedkeuringsinstantie."}],"actor":{"text":"Vehicle manufacturer and type-approval authority.","evidenceIds":["e1","e2"]},"action":{"text":"Submit a new extended documentation package version on each AES change; the authority assesses and approves the new strategy version.","evidenceIds":["e1","e2"]},"limitations":["Annex I Appendix 3a. Read full package format, scope and other approval requirements. Not an ordinary vehicle owner's reporting duty.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0002

- inputSha256: `05cbf50140479abeca77ba48908561bd7691b7d330221aa969fdaff9b4c901a4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-90341eceecaa701051c4fe16 (context), eu-regulation-2017-1151/p-4921378d4d4d070203ba8974 (cited), eu-regulation-2017-1151/p-75306e194111175ca4fd90df (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0002","kind":"obligation","title":"Regulation 2017/1151 Annex I: production conformity with approved eco-innovations","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-4921378d4d4d070203ba8974","quote":"wordt de conformiteit van de productie wat de eco-innovaties betreft aangetoond door de aanwezigheid van de juiste, desbetreffende eco-innovatie(s) te controleren."}],"actor":{"text":"Actor assessing production conformity of covered vehicle types.","evidenceIds":["e1"]},"action":{"text":"Demonstrate conformity for eco-innovations by checking that the correct eco-innovations are present.","evidenceIds":["e1"]},"limitations":["Annex I point 4.2.6.1 applies to the specified M1 or N1 vehicle type with eco-innovations under Regulation 2019/631 Article 11. Not proof of a Belgian tax benefit.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-aa43834e-5a11-48ca-830a-f772b8668394

- inputSha256: `73fa2f59ef48be4255b305b43151cc6e9fc65f0cfbb52957fb89220b4903b644`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-911a3bc8009fd29ed1b8b0d4 (context), eu-regulation-2017-1151/p-7c9b4f124719722a61a96563 (cited), eu-regulation-2017-1151/p-9dff4d2693524dc6cf85b54d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa43834e-5a11-48ca-830a-f772b8668394","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 3a: software version evidence updates","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7c9b4f124719722a61a96563","quote":"na elke nieuwe softwareversie die gevolgen heeft voor de emissiestrategieën, moet de verklaring worden geactualiseerd en worden toegezonden aan de typegoedkeuringsinstantie die dit uitgebreide documentatiepakket bewaart;"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-7c9b4f124719722a61a96563","quote":"Fabrikanten kunnen verzoeken om een alternatief te gebruiken voor een controlesom mits die een gelijkwaardig traceerbaarheidsniveau biedt voor wijzigingen van de softwareversie;"}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Update the software declaration and send it to the type-approval authority holding the extended documentation package.","evidenceIds":["e1"]},"conditions":[{"text":"New software version affecting emissions strategies.","evidenceIds":["e1"]}],"exceptions":[{"text":"An alternative to a checksum may be requested if it provides equivalent traceability of software-version changes.","evidenceIds":["e2"]}],"limitations":["Annex I Appendix 3a extended documentation package point (c). Not permission to modify a vehicle or bypass emission controls.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-c5c26848-0a6e-4ab7-bb7e-41c9d3142b7f

- inputSha256: `5c3f9a1c90c33bd02fd9b8a1b3c1173552a048686a0a39c84c3509e033c5ae4c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7e976a27d2349b42ef19fbbd (context), eu-regulation-2017-1151/p-1f51c80df06a3778df5e2e41 (cited), eu-regulation-2017-1151/p-31835b31c2d24372781639aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5c26848-0a6e-4ab7-bb7e-41c9d3142b7f","kind":"obligation","title":"Regulation 2017/1151 Annex I Appendix 3b: safety justification for auxiliary emissions strategy","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-1f51c80df06a3778df5e2e41","quote":"De fabrikant moet bewijs verstrekken waaruit blijkt dat er een verhoogd risico bestaat voor de veilige werking van het voertuig, alsmede een risicobeoordeling en een evaluatie van de waarschijnlijkheid dat het risico optreedt en de ernst van de mogelijke gevolgen ervan, met inbegrip van de op dat gebied verrichte tests en testresultaten."}],"actor":{"text":"Vehicle manufacturer relying on vehicle safety to justify an auxiliary emissions strategy.","evidenceIds":["e1"]},"action":{"text":"Provide evidence of increased safe-operation risk, risk assessment, likelihood and severity evaluation, and relevant tests and results.","evidenceIds":["e1"]},"limitations":["Annex I Appendix 3b point 3(a). Other verification conditions, including alternative technology, apply. No permission for fleet operators to disable emission controls.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-da649856-f430-4ab8-812c-88a8926ae80e

- inputSha256: `37ae5163ae88f70778b0d1ca5ab80d8756b25048bf23c8fa5f9a30532c52c67c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3e480160755ef0750f0615be (context), eu-regulation-2017-1151/p-036ce154cb80fb2afdbfa67a (cited), eu-regulation-2017-1151/p-90341eceecaa701051c4fe16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-da649856-f430-4ab8-812c-88a8926ae80e","kind":"obligation","title":"Regulation 2017/1151 Annex I: production conformity test record retention","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-036ce154cb80fb2afdbfa67a","quote":"De typegoedkeuringsinstantie houdt gedurende ten minste vijf jaar een register bij van alle documentatie in verband met de testresultaten van de conformiteit van de productie en stelt dit register op verzoek ter beschikking aan de Commissie."}],"actor":{"text":"Type-approval authority.","evidenceIds":["e1"]},"action":{"text":"Maintain a register of documentation relating to production-conformity test results and make it available to the Commission on request.","evidenceIds":["e1"]},"timing":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["Annex I production conformity provisions. This retention duty belongs to the authority, not the vehicle owner.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f8474a8d-4c64-4d9d-9f63-c2d8dfe3b0a7

- inputSha256: `ccba9dfb18b0bc67de9cfb977483fa1d162808183adc66d8f0595aebee23c342`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-9f1f36d3443fbd67328fcee9 (context), eu-regulation-2017-1151/p-3e480160755ef0750f0615be (cited), eu-regulation-2017-1151/p-036ce154cb80fb2afdbfa67a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8474a8d-4c64-4d9d-9f63-c2d8dfe3b0a7","kind":"obligation","title":"Regulation 2017/1151 Annex I: production conformity control plans","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3e480160755ef0750f0615be","quote":"De fabrikant stelt behoorlijke afspraken en gedocumenteerde controleplannen op en verricht met de in deze verordening bepaalde tussenpozen de nodige emissie-, OBFCM- en OBD-tests om de voortdurende conformiteit met het goedgekeurde type te controleren."}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Establish documented control plans and undertake the required emissions, OBFCM and OBD tests at the specified intervals to check continued conformity with the approved type.","evidenceIds":["e1"]},"limitations":["Annex I point 4.1.1. Actual testing intervals and applicability must be resolved from the surrounding production-conformity provisions. Not routine fleet inspection.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-72602028116e9e7a445f44d9 (context by lk-71a42ec0-181d-4ac7-a3b6-833a5294fd3f)

```text
Hiërarchische verhoudingen tussen AES: beschrijving en motivering (bv. veiligheid, betrouwbaarheid, enz.)
3.x
AES x
3.x.1 motivering AES
3.x.2 gemeten en/of gemodelleerde parameters voor AES-karakterisering
3.x.3 actiemodus van AES — toegepaste parameters
3.x.4 effect van AES op verontreinigende stoffen en CO2
3.y
AES y
3.y.1
3.y.2
enz.
tot hier beperking tot 100 blz.
Bijlage
Lijst van typen waarop deze BES-AES van toepassing is: inclusief TG-referentie, software-referentie, kalibratienummer, controlesommen van elke versie en van elke regeleenheid (motor en/of nabehandeling indien aanwezig)
Bijgevoegde documenten
Technische noot voor AES-motivering nr. xxx
Risicobeoordeling of motivering door tests of voorbeeld van eventuele plotselinge schade
Technische noot voor AES-motivering nr. yyy
Technisch rapport voor specifieke AES-impactkwantificering
```

### eu-regulation-2017-1151 p-7e976a27d2349b42ef19fbbd (cited by lk-71a42ec0-181d-4ac7-a3b6-833a5294fd3f, lk-c5c26848-0a6e-4ab7-bb7e-41c9d3142b7f)

```text
testrapport van alle specifieke tests voor AES-motivering, details van testomstandigheden, beschrijving van het voertuig, testdata, effect op emissie/CO2 met/zonder activatie van AES
▼M3
Aanhangsel 3b
Methodologie voor de beoordeling van de aanvullende emissiestrategie
De beoordeling van de aanvullende emissiestrategie (AES) door de typegoedkeuringsinstantie moet ten minste de volgende verificaties omvatten:
1)
De door de AES veroorzaakte emissiestijging moet tot een minimum worden beperkt:
a)
de stijging van de totale emissies bij gebruik van een AES moet gedurende de normale gebruiks- en levensduur van de voertuigen tot een minimum worden beperkt;
b)
wanneer een technologie of ontwerp die of dat betere emissiebeheersing mogelijk maakt, ten tijde van de voorlopige beoordeling van de aanvullende emissiestrategie in de handel verkrijgbaar is, moet die technologie of dat ontwerp zonder ongerechtvaardigde aanpassingen worden gebruikt.
2)
Wanneer het risico op plotselinge en onherstelbare schade aan de „aandrijfenergieomzetter en de aandrijving”, zoals gedefinieerd in gemeenschappelijke resolutie nr. 2 (G.R.2) betreffende definities van de aandrijflijn van voertuigen van de overeenkomsten van de VN/ECE van 1958 en 1998 ( 12 ), als motivering voor het gebruik van een AES wordt aangevoerd, moet dat risico naar behoren wordt aangetoond en gedocumenteerd, met inbegrip van de volgende informatie:
a)
De fabrikant verstrekt bewijs van catastrofale (d.w.z. plotselinge en onherstelbare) motorschade, alsmede een risicobeoordeling en een evaluatie van de waarschijnlijkheid dat het risico optreedt en de ernst van de mogelijke gevolgen ervan, met inbegrip van de op dat gebied verrichte tests en testresultaten.
b)
Wanneer ten tijde van de aanvraag van de AER een technologie of ontwerp in de handel verkrijgbaar is die of dat het desbetreffende risico wegneemt of vermindert, moet die technologie of dat ontwerp zoveel mogelijk worden gebruikt (d.w.z. zonder ongerechtvaardigde aanpassingen).
c)
Duurzaamheid en de bescherming op de lange termijn van de motor of onderdelen van het emissiebeheersingssysteem tegen slijtage en defecten is geen aanvaardbare motivering voor het verlenen van een vrijstelling van het verbod op manipulatie-instrumenten.
3)
```

### eu-regulation-2017-1151 p-1f51c80df06a3778df5e2e41 (cited by lk-71a42ec0-181d-4ac7-a3b6-833a5294fd3f, lk-c5c26848-0a6e-4ab7-bb7e-41c9d3142b7f)

```text
Door middel van een toereikende technische beschrijving moet worden gedocumenteerd waarom het gebruik van een AES noodzakelijk is voor een veilige werking van het voertuig:
a)
De fabrikant moet bewijs verstrekken waaruit blijkt dat er een verhoogd risico bestaat voor de veilige werking van het voertuig, alsmede een risicobeoordeling en een evaluatie van de waarschijnlijkheid dat het risico optreedt en de ernst van de mogelijke gevolgen ervan, met inbegrip van de op dat gebied verrichte tests en testresultaten.
b)
Wanneer ten tijde van de aanvraag van de AER een andere technologie of een ander ontwerp in de handel verkrijgbaar is waarmee het veiligheidsrisico kan worden verlaagd, moet die technologie of dat ontwerp zoveel mogelijk worden gebruikt (d.w.z. zonder ongerechtvaardigde aanpassingen).
4)
Door middel van een toereikende technische beschrijving moet worden gedocumenteerd waarom het gebruik van een AES noodzakelijk is tijdens het starten van de motor:
a)
De fabrikant moet bewijs verstrekken waaruit blijkt dat het nodig is tijdens het starten van de motor een AES te gebruiken, alsmede een risicobeoordeling en een evaluatie van de waarschijnlijkheid dat het risico optreedt en de ernst van de mogelijke gevolgen ervan, met inbegrip van de op dat gebied verrichte tests en testresultaten.
b)
Wanneer ten tijde van de aanvraag van de AER een andere technologie of een ander ontwerp in de handel verkrijgbaar is waarmee de emissiebeheersing bij de het starten van de motor kan worden verbeterd, moet die technologie of dat ontwerp zoveel mogelijk worden gebruikt (d.w.z. zonder ongerechtvaardigde aanpassingen).
▼M3 —————
▼B
Aanhangsel 4
▼M5
MODEL VAN HET EG-TYPEGOEDKEURINGSCERTIFICAAT
(maximumformaat: A4 (210 × 297 mm))
EG-TYPEGOEDKEURINGSCERTIFICAAT
Stempel van de administratie
Mededeling betreffende de:
```

### eu-regulation-2017-1151 p-7c9b4f124719722a61a96563 (cited by lk-8cf512ae-5adc-47b6-a57c-94c5427cf07a, lk-aa43834e-5a11-48ca-830a-f772b8668394)

```text
AES x
— beschrijving en motivering AES
— gemeten en/of gemodelleerde parameters voor AES-activering
— andere parameters die worden gebruikt om de AES te activeren
— toename van verontreinigende stoffen en CO2 tijdens het gebruik van AES in vergelijking met BES
AES y
Zie hierboven
Uitgebreid documentatiepakket
Het uitgebreide documentatiepakket bevat de volgende informatie voor alle aanvullende emissiestrategieën:
a)
een verklaring van de fabrikant dat het voertuig niet beschikt over manipulatie-instrumenten die niet onder een van de uitzonderingen van artikel 5, lid 2, van Verordening (EG) nr. 715/2007 vallen;
b)
een beschrijving van de motor en van de toegepaste emissiebeheersingsstrategieën en -voorzieningen, zowel software als hardware, en eventuele omstandigheden waarin de strategieën en voorzieningen anders functioneren dan tijdens de typegoedkeuringstests;
c)
een verklaring van de softwareversies die worden gebruikt om deze AES/BES te regelen, met inbegrip van de passende controlesommen of referentiewaarden van deze softwareversies en instructies voor de autoriteit voor het lezen van de controlesommen of referentiewaarden; na elke nieuwe softwareversie die gevolgen heeft voor de emissiestrategieën, moet de verklaring worden geactualiseerd en worden toegezonden aan de typegoedkeuringsinstantie die dit uitgebreide documentatiepakket bewaart; Fabrikanten kunnen verzoeken om een alternatief te gebruiken voor een controlesom mits die een gelijkwaardig traceerbaarheidsniveau biedt voor wijzigingen van de softwareversie;
d)
gedetailleerde technische beschrijving van alle aanvullende emissiestrategieën waarin een schatting wordt gemaakt van het risico met en zonder de aanvullende emissiestrategie, en informatie over het volgende:
i)
waarom eventuele uitzonderingen van het verbod op manipulatie-instrumenten van artikel 5, lid 2, van Verordening (EG) nr. 715/2007 van toepassing zijn;
ii)
```

### eu-regulation-2017-1151 p-9dff4d2693524dc6cf85b54d (cited by lk-8cf512ae-5adc-47b6-a57c-94c5427cf07a, lk-aa43834e-5a11-48ca-830a-f772b8668394)

```text
eventuele hardware-elementen die door de aanvullende emissiestrategie moeten worden beschermd;
iii)
bewijs van plotselinge en onherstelbare motorschade die niet kan worden voorkomen door regelmatig onderhoud en die zou optreden bij het ontbreken van de aanvullende emissiestrategie, in voorkomend geval;
iv)
een beredeneerde uitleg van de eventuele noodzaak om een aanvullende emissiestrategie te gebruiken voor het starten van de motor, in voorkomend geval;
e)
een beschrijving van de besturingslogica, de timingstrategieën en de schakelpunten van het brandstofsysteem in alle werkingsmodi;
f)
een beschrijving van de hiërarchische verhoudingen tussen de aanvullende emissiestrategieën (d.w.z. wanneer er gelijktijdig meerdere aanvullende emissiestrategieën actief kunnen zijn), een indicatie van welke aanvullende emissiestrategie het eerst reageert, de methoden waarmee de strategieën met elkaar communiceren, met inbegrip van gegevensstroomschema’s en besluitvormingslogica en een beschrijving van de manier waarop de hiërarchie ervoor zorgt dat de emissies van alle aanvullende emissiestrategieën tot het laagst mogelijke praktische niveau worden beperkt;
g)
een lijst van parameters die door de aanvullende emissiestrategieën worden gemeten en/of berekend, met vermelding van het doel van elke gemeten en/of berekende parameter en welk verband er bestaat tussen elk van die parameters enerzijds en motorschade anderzijds; met inbegrip van de berekeningsmethode en hoe goed deze berekende parameters correleren met de werkelijke staat van de parameter die wordt geregeld, en elke eventuele daaruit voortvloeiende tolerantie of veiligheidsfactor die in de analyse is meegenomen;
h)
een lijst van motor-/emissiebeheersingsparameters die worden gemoduleerd als functie van de gemeten of berekende parameter(s) en het modulatiebereik voor elke motor-/emissiebeheersingsparameter; naast de verhouding tussen de motor-/emissiebeheersingsparameters en gemeten of berekende parameters;
i)
een beoordeling van de wijze waarop de aanvullende emissiestrategieën de emissies onder reële rijomstandigheden tot het laagst mogelijke praktische niveau beperken, met inbegrip van een gedetailleerde analyse van de verwachte toename van het totaal aan emissies van gereguleerde verontreinigende stoffen en CO2 als gevolg van het gebruik van de aanvullende emissiestrategieën ten opzichte van de primaire emissiestrategieën.
Het uitgebreide documentatiepakket wordt beperkt tot 100 bladzijden en moet alle voorname elementen omvatten waarmee de typegoedkeuringsinstantie de aanvullende emissiestrategie kan beoordelen. Indien nodig kan het pakket worden aangevuld met bijlagen en andere bijgevoegde documenten, met aanvullende en complementaire informatie. Bij iedere wijziging die aan de aanvullende emissiestrategie wordt aangebracht, dient de fabrikant een nieuwe versie van het uitgebreide documentatiepakket in bij de typegoedkeuringsinstantie. De nieuwe versie wordt beperkt tot de wijzigingen en de gevolgen daarvan. De nieuwe versie van de aanvullende emissiestrategie moet worden beoordeeld en goedgekeurd door de typegoedkeuringsinstantie.
De structuur van het uitgebreide documentatiepakket is als volgt:
Uitgebreid documentatiepakket voor aanvraag nr. YYY/OEM voor een aanvullende emissiestrategie krachtens Verordening (EU) 2017/1151
Delen
Punt
```

### eu-regulation-2017-1151 p-85783ed42aa1cfc36409d8cf (context by lk-8cf512ae-5adc-47b6-a57c-94c5427cf07a)

```text
Punt
Toelichting
Inleiding documenten
Introductiebrief aan de typegoedkeuringsinstantie
Referentie van het document met de versie, datum van afgifte, ondertekening door de betrokkene in de organisatie van de fabrikant
Inhoudstabel van de verschillende versies
Inhoud van de wijzigingen van elke versie, en welk deel is gewijzigd
Beschrijving van de desbetreffende (emissie)typen
Tabel bijgevoegde documenten
Lijst van alle bijgevoegde documenten
Kruisverwijzingen
link naar de punten a) tot en met i) van aanhangsel 3a (waar elk voorschrift van de verordening kan worden gevonden)
Verklaring van afwezigheid van manipulatie-instrument
+ ondertekening
Kerndocument
0
Acroniemen/afkortingen
1
ALGEMENE BESCHRIJVING
1.1
```

### eu-regulation-2017-1151 p-90341eceecaa701051c4fe16 (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0002, lk-da649856-f430-4ab8-812c-88a8926ae80e)

```text
OVC-HEV’s
Ja:
CD (1) en CS
: alleen CS
Ja: alleen CD
Ja: CS
PEV’s
Niet van toepassing
Niet van toepassing
Ja
Niet van toepassing
NOVC-FCHV’s
Niet van toepassing
Niet van toepassing
Niet van toepassing
Niet van toepassing
OVC-FCHV’s
Niet van toepassing
Niet van toepassing
Vrijgesteld
```

### eu-regulation-2017-1151 p-4921378d4d4d070203ba8974 (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0002)

```text
Niet van toepassing
(1)
Alleen als er een verbrandingsmotor in werking is tijdens een geldige test van type 1 bij ontlading voor de controle van de conformiteit van de productie.
De berekening van de vereiste aanvullende waarden voor het controleren van de conformiteit van de productie van het elektriciteitsverbruik van PEV’s en OVC-HEV’s is beschreven in aanhangsel 8 van bijlage B8 bij VN-Reglement nr. 154.
4.1.8. In geval van non-conformiteit is artikel 51 van Verordening (EU) 2018/858 van toepassing.
4.2.6. Voertuigen uitgerust met eco-innovaties
4.2.6.1. In het geval van een voertuigtype dat uitgerust is met een of meer eco-innovaties in de zin van artikel 11 van Verordening (EU) 2019/631 ( 11 ) voor voertuigen van categorie M1 of N1 wordt de conformiteit van de productie wat de eco-innovaties betreft aangetoond door de aanwezigheid van de juiste, desbetreffende eco-innovatie(s) te controleren.
4.5. Controle van de conformiteit van het voertuig voor een test van type 3
4.5.1. Een eventuele controle van de test van type 3 moet worden uitgevoerd volgens de volgende voorschriften:
4.5.1.1. Wanneer de goedkeuringsinstantie constateert dat de productiekwaliteit onvoldoende lijkt, wordt een willekeurig voertuig uit de familie genomen en aan de in bijlage V beschreven tests onderworpen.
4.5.1.2. De productie wordt geacht in conformiteit te zijn indien dit voertuig voldoet aan de voorschriften van de in bijlage V beschreven tests.
4.5.1.3. Indien het geteste voertuig niet voldoet aan de voorschriften van punt 4.5.1.1 worden nog eens vier willekeurige voertuigen uit dezelfde familie genomen en onderworpen aan de in bijlage V beschreven tests. De tests kunnen worden uitgevoerd op voertuigen die niet meer dan 15 000 km zijn ingereden en waaraan geen aanpassingen zijn aangebracht.
4.5.1.4. De productie wordt geacht in conformiteit te zijn indien ten minste drie voertuigen voldoen aan de voorschriften van de in bijlage V beschreven tests.
▼M6 —————
▼M5 —————
▼M5
Aanhangsel 3
MODEL
INLICHTINGENFORMULIER Nr. …
BETREFFENDE EG-TYPEGOEDKEURING VAN EEN VOERTUIG WAT EMISSIES BETREFT
```

### eu-regulation-2017-1151 p-75306e194111175ca4fd90df (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0002)

```text
De onderstaande gegevens moeten, voor zover van toepassing, in drievoud worden verstrekt en vergezeld gaan van een inhoudsopgave. Eventuele tekeningen worden op een passende schaal met voldoende details in A4-formaat of tot dat formaat gevouwen verstrekt. Op eventuele foto’s moeten voldoende details te zien zijn.
Indien de systemen, onderdelen of technische eenheden elektronisch gestuurde functies hebben, moeten gegevens over de prestaties worden verstrekt.
0
ALGEMEEN
0.1.
Merk (handelsnaam van de fabrikant): ……
0.2.
Type: ……
0.2.1.
Handelsbenaming(en) (indien beschikbaar): ……
0.2.2.1.
Toegestane parameterwaarden voor het gebruik van de emissie-, verbruik- en/of bereikwaarden van het basisvoertuig bij meerfasentypegoedkeuring (bereik vermelden, indien van toepassing):
Feitelijke massa van het uiteindelijke voertuig (in kg): ……
Technisch toelaatbare maximummassa van het uiteindelijke voertuig in beladen toestand (in kg): ……
Frontale oppervlak van het uiteindelijke voertuig (in cm2): ……
Rolweerstand (kg/t): ……
Dwarsdoorsnede van de luchtinlaat van de grille aan de voorkant (in cm2): ……….
0.2.3.
Identificatienummers van de familie:
0.2.3.1.
```

### eu-regulation-2017-1151 p-911a3bc8009fd29ed1b8b0d4 (context by lk-aa43834e-5a11-48ca-830a-f772b8668394)

```text
(w5) Som van de CO2-emissiebesparingen van alle afzonderlijke eco-innovaties.
Aanhangsel 3a
DOCUMENTATIEPAKKETTEN
Formeel documentatiepakket
De fabrikant kan een formeel documentatiepakket gebruiken voor meerdere emissietypegoedkeuringen. Het formele documentatiepakket bevat de volgende informatie:
Punt
Toelichting
1. Emissietypegoedkeuringsnummer(s)
Lijst van emissietypegoedkeuringsnummer(s) waarop deze BES-AES-verklaring betrekking heeft:
inclusief TG-referentie, software-referentie, kalibratienummer, controlesommen van elke versie en van elke relevante regeleenheid, bijvoorbeeld voor motor en/of nabehandeling.
Methode van lezing van software en kalibratieversie
Bv. uitleg van scaninstrument
2. Basisemissiestrategieën (BES)
BES x
Beschrijving van strategie x
BES y
Beschrijving van strategie y
3. Aanvullende emissiestrategieën (AES)
Beschrijving van AES
Hiërarchische verhoudingen tussen AES: welke AES voorrang heeft indien er meer dan één is
```

### eu-regulation-2017-1151 p-31835b31c2d24372781639aa (context by lk-c5c26848-0a6e-4ab7-bb7e-41c9d3142b7f)

```text
—
EG-typegoedkeuring (1),
—
uitbreiding van de EG-typegoedkeuring (1),
—
weigering van de EG-typegoedkeuring (1),
—
intrekking van de EG-typegoedkeuring (1),
—
van een type systeem/type voertuig met betrekking tot een systeem (1), krachtens Verordening (EG) nr. 715/2007 (2) en Verordening (EU) 2017/1151 (3)
EG-typegoedkeuringsnummer: …
Reden van de uitbreiding: …
DEEL I
0.1. Merk (handelsnaam van de fabrikant): …
0.2. Type: …
0.2.1. Handelsbenaming(en) (indien beschikbaar): …
0.3. Middel tot identificatie van het type, indien op het voertuig aangebracht (4)
0.3.1. Plaats van dat merkteken: …
0.4. Voertuigcategorie (5):
0.4.2. Basisvoertuig (5a) (1): ja/nee (1)
```

### eu-regulation-2017-1151 p-3e480160755ef0750f0615be (cited by lk-da649856-f430-4ab8-812c-88a8926ae80e, lk-f8474a8d-4c64-4d9d-9f63-c2d8dfe3b0a7)

```text
3.4.1. De typegoedkeuring wordt uitgebreid naar voertuigen die tot een goedgekeurde OBD-familie behoren zoals gedefinieerd in punt 6.8.1 van VN-Reglement nr. 154.
3.5. Uitbreiding in verband met de test bij lage temperatuur (test van type 6)
3.5.1. Voertuigen met een verschillende referentiemassa
3.5.1.1. De typegoedkeuring wordt alleen uitgebreid tot voertuigen met een referentiemassa waarop de twee onmiddellijk hogere traagheidsequivalenten of een lager traagheidsequivalent moeten worden toegepast.
3.5.1.2. Bij voertuigen van categorie N wordt de goedkeuring alleen uitgebreid tot voertuigen met een lagere referentiemassa indien de emissies van het reeds goedgekeurde voertuig binnen de grenswaarden liggen die voorgeschreven zijn voor het voertuig waarvoor om uitbreiding van de goedkeuring wordt verzocht.
3.5.2. Voertuigen met verschillende totale overbrengingsverhoudingen
3.5.2.1. De typegoedkeuring wordt alleen onder bepaalde voorwaarden uitgebreid tot voertuigen met verschillende overbrengingsverhoudingen.
3.5.2.2. Om te bepalen of de typegoedkeuring kan worden uitgebreid, wordt voor elk van de bij de test van type 6 gebruikte overbrengingsverhoudingen, de verhouding
▼M6
(E) = | (V2-V1) | /V1
▼M5
bepaald, waarin bij een motortoerental van 1 000 min–1, V1 de snelheid van het goedgekeurde voertuigtype is en V2 de snelheid van het voertuigtype waarvoor om uitbreiding van de goedkeuring wordt verzocht.
3.5.2.3. Indien bij elke overbrengingsverhouding E ≤ 8 % is, wordt de uitbreiding toegestaan zonder dat de test van type 6 wordt herhaald.
3.5.2.4. Indien bij ten minste één overbrengingsverhouding E > 8 % is en indien bij elke overbrengingsverhouding E ≤ 13 % is, moet de test van type 6 worden herhaald. De tests kunnen met toestemming van de technische dienst worden verricht in een door de fabrikant gekozen laboratorium. Het testrapport wordt aan de met de typegoedkeuringstests belaste technische dienst toegezonden.
3.5.3. Voertuigen met verschillende referentiemassa’s en overbrengingsverhoudingen
De typegoedkeuring wordt uitgebreid tot voertuigen met verschillende referentiemassa’s en verschillende overbrengingsverhoudingen op voorwaarde dat aan alle voorwaarden van de punten 3.5.1 en 3.5.2 is voldaan.
4. CONFORMITEIT VAN DE PRODUCTIE
4.1. Inleiding
4.1.1. Elk voertuig dat onder een typegoedkeuring overeenkomstig deze verordening valt, moet zo worden gebouwd dat het voldoet aan de typegoedkeuringsvoorschriften van deze verordening. De fabrikant stelt behoorlijke afspraken en gedocumenteerde controleplannen op en verricht met de in deze verordening bepaalde tussenpozen de nodige emissie-, OBFCM- en OBD-tests om de voortdurende conformiteit met het goedgekeurde type te controleren. De goedkeuringsinstantie verifieert de afspraken en controleplannen van de fabrikant en stemt ermee in, en verricht met de in deze verordening bepaalde tussenpozen controles en emissie-, OBFCM- en OBD-tests in de bedrijfsgebouwen van de fabrikant, inclusief de productie- en testfaciliteiten, als onderdeel van de in bijlage IV bij Verordening (EU) 2018/858 beschreven maatregelen betreffende de conformiteit van de productie en vervolgmaatregelen aangaande de controle.
4.1.2. De fabrikant controleert de conformiteit van de productie door de emissies van verontreinigende stoffen (vermeld in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007), de CO2-emissies (samen met een meting van het elektriciteitsverbruik en, in voorkomend geval, monitoring van de nauwkeurigheid van de OBFCM-voorziening), de carteremissies, de verdampingsemissies en de OBD te testen volgens de in de bijlagen V, VI, XI, XXI en XXII beschreven testprocedures. De controle omvat derhalve de tests van de typen 1, 3 en 4 en de test voor de OBFCM en de OBD, zoals beschreven in punt 2.4.
```

### eu-regulation-2017-1151 p-036ce154cb80fb2afdbfa67a (cited by lk-da649856-f430-4ab8-812c-88a8926ae80e, lk-f8474a8d-4c64-4d9d-9f63-c2d8dfe3b0a7)

```text
De typegoedkeuringsinstantie houdt gedurende ten minste vijf jaar een register bij van alle documentatie in verband met de testresultaten van de conformiteit van de productie en stelt dit register op verzoek ter beschikking aan de Commissie.
De specifieke procedures voor de conformiteit van de productie zijn beschreven in de punten 8 en 9 en aanhangsels 1 tot en met 4 van VN-Reglement nr. 154, met de volgende uitzondering:
Tabel 8/1 in punt 8.1.2. van VN-Reglement nr. 154 wordt vervangen door:
Tabel 8/1
Type 1 Toepasselijke productieconformiteitsvoorschriften van type 1 voor de verschillende voertuigtypen
Voertuigtype
Emissies van verontreinigende stoffen
CO2-emissies
Elektriciteitsverbruik (EC)
Nauwkeurigheid OBFCM
Puur-ICE
Ja
Ja
Niet van toepassing
Ja
NOVC-HEV’s
Ja
Ja
Niet van toepassing
Ja
```

### eu-regulation-2017-1151 p-9f1f36d3443fbd67328fcee9 (context by lk-f8474a8d-4c64-4d9d-9f63-c2d8dfe3b0a7)

```text
Als het voertuig op waterstof loopt, wordt alleen het brandstofverbruik bepaald.
(10)
Het meten van CO2-emissies is niet vereist.
3. UITBREIDING VAN TYPEGOEDKEURINGEN
3.1. Uitbreidingen in verband met de uitlaatemissies (tests van type 1 en type 2 en OBFCM)
3.1.1. De typegoedkeuring wordt uitgebreid tot voertuigen die voldoen aan de voorschriften van punt 7.4 van VN-Reglement nr. 154. De verontreinigende emissies voldoen aan de in bijlage I, tabel 2, bij Verordening (EG) nr. 715/2007 vastgestelde grenswaarden.
3.2. Uitbreiding in verband met verdampingsemissies (test van type 4)
3.2.1. Voor overeenkomstig bijlage 6 bij VN/ECE-Reglement nr. 83 [NEDC, 1 dag] of de bijlage bij Verordening (EU) 2017/1221 [NEDC, 2 dagen] verrichte tests wordt de typegoedkeuring uitgebreid tot voertuigen met een systeem ter beheersing van de verdampingsemissies die aan de volgende voorwaarden voldoen:
3.2.1.1. het basisprincipe van de dosering van het brandstof/luchtmengsel is gelijk;
3.2.1.2. de vorm van de brandstoftank is identiek en het materiaal van de brandstoftank en vloeibare-brandstofslangen zijn technisch equivalent;
3.2.1.3. het meest ongunstige voertuig met betrekking tot de dwarsdoorsnede en de approximatieve lengte van de slangen wordt getest. De technische dienst die met de typegoedkeuringstests is belast, beslist of niet-identieke damp/vloeistofscheiders worden geaccepteerd;
3.2.1.4. de inhoud van de brandstoftank mag ten hoogste ± 10 % variëren;
3.2.1.5. de afstelling van de tankontlastklep is identiek;
3.2.1.6. de opslagmethode voor de brandstofdamp is identiek, d.w.z. vorm en inhoud van het opvangapparaat, opslagmedium, luchtfilter (voor zover dit wordt gebruikt ter beheersing van de verdampingsemissie) enz.;
3.2.1.7. de methode voor het afzuigen van de opgeslagen damp is identiek (bv. luchtstroom, beginpunt of afzuigvolume gedurende de voorconditioneringscyclus);
3.2.1.8. de methode voor het dichten en ontluchten van het brandstofdoseersysteem is identiek.
3.2.2. Voor overeenkomstig bijlage VI [WLTP, 2 dagen] verrichte tests wordt de typegoedkeuring uitgebreid tot voertuigen die tot een goedgekeurde verdampingsemissiefamilie behoren zoals gedefinieerd in punt 6.6.3 van VN-Reglement nr. 154.
3.3. Uitbreiding in verband met de duurzaamheid van voorzieningen voor verontreinigingsbeheersing (test van type 5)
3.3.1. De verslechteringsfactoren worden uitgebreid tot verschillende voertuigen en voertuigtypen, mits aan de voorschriften van punt 7.6. van VN-Reglement nr. 154 is voldaan.
3.4. Uitbreiding in verband met OBD
```

