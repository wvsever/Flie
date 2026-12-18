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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 420d6840b5cee2d2f263b84964037e1c9d5747ca"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 420d6840b5cee2d2f263b84964037e1c9d5747ca"
 }
]
```

## lk-7a2e9f4b-a6c2-48f1-9bd3-d1e7a3b20006

- inputSha256: `14862c1fcfb5f820206e2ea92d9c5fb3f4e893cb3f5c0f692fbfd7b2cf63322c`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-8d96c1641e3841350bc57929 (context), eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (cited), eu-driving-times-regulation-561-2006/p-bf7ee8031c289f85a3aba260 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a2e9f4b-a6c2-48f1-9bd3-d1e7a3b20006","kind":"deadline","title":"Commission autonomous driving systems assessment","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-ce5e81358f8ce5add6295ef0","quote":"Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-ce5e81358f8ce5add6295ef0","quote":"In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-ce5e81358f8ce5add6295ef0","quote":"Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening."}],"actor":{"text":"European Commission","evidenceIds":["e1","e2","e3"]},"action":{"text":"Prepare and submit assessment report on autonomous driving systems in Member States, including potential effects on driving and rest times, with legislative proposal if necessary.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"By 31 December 2025; statutory deadline is not evidence that report was published.","evidenceIds":["e1","e2","e3"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-7c9a1e2b-e31c-46a9-8db7-d31a6f2c0004

- inputSha256: `5dd5ab35a4c2ac34e25289fafc12e0dbac2bceb900a9b7075e09020ca5148b12`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-3f4f37bb7faea5ce62cab6e5 (context), eu-driving-times-regulation-561-2006/p-6e49e9dbf11c0907d1d2c350 (cited), eu-driving-times-regulation-561-2006/p-b222749add35cc6ae70cc729 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7c9a1e2b-e31c-46a9-8db7-d31a6f2c0004","kind":"obligation","title":"Regular passenger transport roster retention","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6e49e9dbf11c0907d1d2c350","quote":"alle in lid 2 genoemde gegevens bevatten voor een periode die minimaal de dag van controle en de voorgaande 56 dagen beslaat; die gegevens moeten met regelmatige tussenpozen, die niet langer mogen zijn dan één maand, worden bijgewerkt;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6e49e9dbf11c0907d1d2c350","quote":"worden ondertekend door het hoofd van de vervoersonderneming of diens gevolmachtigde; en"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6e49e9dbf11c0907d1d2c350","quote":"na afloop van de betrokken periode gedurende één jaar worden bewaard door de vervoersonderneming."}],"actor":{"text":"Transport undertaking","evidenceIds":["e1","e2","e3"]},"action":{"text":"Maintain roster for control day and preceding 56 days, update at intervals no longer than one month, obtain signature and retain for one year after period.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Article 16(1) specified regular passenger services without control apparatus.","evidenceIds":["e1","e2","e3"]}],"limitations":["This Article 16 provision concerns specified regular passenger transport without the control apparatus; do not apply generally to construction transport.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a6b1f8d2-e31c-46a9-8db7-d31a6f2c0003

- inputSha256: `9e44a3006f774ea34492c04a631c48cc7b0e58c6a4f3c969e6961a316e121af4`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-3f4f37bb7faea5ce62cab6e5 (context), eu-driving-times-regulation-561-2006/p-6e49e9dbf11c0907d1d2c350 (cited), eu-driving-times-regulation-561-2006/p-b222749add35cc6ae70cc729 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a6b1f8d2-e31c-46a9-8db7-d31a6f2c0003","kind":"obligation","title":"Regular passenger transport duty roster records","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6e49e9dbf11c0907d1d2c350","quote":"De vervoersonderneming stelt een dienstregeling en een dienstrooster op, die voor iedere bestuurder de naam, de standplaats alsmede het vooraf vastgestelde rooster moeten bevatten van de verschillende rijperioden, de andere werkzaamheden, de onderbrekingen en de beschikbaarheid."}],"actor":{"text":"Transport undertaking","evidenceIds":["e1"]},"action":{"text":"Prepare timetable and duty roster listing driver name, base, planned driving, other work, breaks and availability.","evidenceIds":["e1"]},"conditions":[{"text":"Article 16(1) specified regular passenger services without control apparatus.","evidenceIds":["e1"]}],"limitations":["This Article 16 provision concerns specified regular passenger transport without the control apparatus; do not apply generally to construction transport.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a9c2e7b1-a71c-4bd3-9e82-c8d2a7f10003

- inputSha256: `3e638e5aa5da9e13dbc8fbc14e010522727ab1f6f5596f97dd018f4a76fd23a1`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-b76dab1a6ad2312fc7c0fe8a (context), eu-driving-times-regulation-561-2006/p-38a41f253b4574a5a2d21136 (cited), eu-driving-times-regulation-561-2006/p-fe616a4d15027f2ee92e0028 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9c2e7b1-a71c-4bd3-9e82-c8d2a7f10003","kind":"definition","title":"Driving time safe parking delegated act objection period","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-38a41f253b4574a5a2d21136","quote":"Een overeenkomstig artikel 8 bis vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-38a41f253b4574a5a2d21136","quote":"Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd."}],"actor":{"text":"European Parliament and Council","evidenceIds":["e1","e2"]},"action":{"text":"Article 8 bis delegated act enters into force only in absence of objection within two months after notification or earlier no-objection confirmation from both institutions; either may initiate two-month extension.","evidenceIds":["e1","e2"]},"limitations":["Check operation scope, current implementing acts and subsequent amendments; passenger-service derogations are not general construction transport exemptions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-be7a1d23-a71c-4bd3-9e82-c8d2a7f10000

- inputSha256: `703325ba6b99c37f7935bce9d37a8ba035d463c8b73160fe4a7ff5ee435cd057`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6e49e9dbf11c0907d1d2c350 (context), eu-driving-times-regulation-561-2006/p-b222749add35cc6ae70cc729 (cited), eu-driving-times-regulation-561-2006/p-a763577250b12957738127bf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-be7a1d23-a71c-4bd3-9e82-c8d2a7f10000","kind":"obligation","title":"Occasional passenger transport derogation trip documentation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-b222749add35cc6ae70cc729","quote":"Voor controles langs de weg moet de bestuurder, totdat een digitaal reisblad beschikbaar is, het gebruik van de afwijkingen uit hoofde van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, kunnen rechtvaardigen door:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-b222749add35cc6ae70cc729","quote":"aan boord een ingevuld reisblad te hebben met de informatie die vereist is overeenkomstig Verordening (EG) nr. 1073/2009; het is de verantwoordelijkheid van de vervoersonderneming om de bestuurder voorafgaand aan elke reis uit te rusten met ingevulde reisbladen, en"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-b222749add35cc6ae70cc729","quote":"aan boord papieren of elektronische kopieën te hebben van dergelijke reisbladen die informatie bevatten over de voorafgaande 28 dagen en, vanaf 31 december 2024, de voorafgaande 56 dagen."}],"actor":{"text":"Driver and transport undertaking","evidenceIds":["e1","e2","e3"]},"action":{"text":"Until a digital journey form is available, driver relying on the specified derogations must carry completed journey form and preceding 56 days of paper or electronic forms from 31 December 2024; undertaking supplies completed forms before each journey.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Check cessation of copy obligation when the vehicle uses a tachograph able to record the relevant passenger-service type.","evidenceIds":["e1","e2","e3"]}],"limitations":["Check operation scope, current implementing acts and subsequent amendments; passenger-service derogations are not general construction transport exemptions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c8e21a9d-a71c-4bd3-9e82-c8d2a7f10001

- inputSha256: `7c3f77955e6e9b05d45e8b6ae8837182f76643d5c15b66f365e3e16c19d4a0ac`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-b222749add35cc6ae70cc729 (context), eu-driving-times-regulation-561-2006/p-a763577250b12957738127bf (cited), eu-driving-times-regulation-561-2006/p-aad641ce5fcd97275f498a38 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8e21a9d-a71c-4bd3-9e82-c8d2a7f10001","kind":"deadline","title":"Member State biennial driving time implementation reporting","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-a763577250b12957738127bf","quote":"Lidstaten moeten aan de hand van het standaardschema zoals beschreven in Beschikking 93/173/EEG ( 7 ) aan de Commissie de nodige inlichtingen verstrekken zodat zij in staat wordt gesteld om de twee jaar een verslag op te stellen over de toepassing van deze verordening en van Verordening (EEG) nr. 3821/85 en over de ontwikkelingen op de betrokken gebieden."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-a763577250b12957738127bf","quote":"De Commissie moet deze inlichtingen uiterlijk op 30 september van het jaar na afloop van de betrokken tweejarige periode ontvangen."}],"actor":{"text":"Member State","evidenceIds":["e1","e2"]},"action":{"text":"Supply information for the Commission biennial implementation report; Commission must receive information by 30 September of the year after the relevant two-year period.","evidenceIds":["e1","e2"]},"limitations":["Check operation scope, current implementing acts and subsequent amendments; passenger-service derogations are not general construction transport exemptions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d7b1f3a8-a71c-4bd3-9e82-c8d2a7f10002

- inputSha256: `5ef6d91a508ae284a432b986b7859c195d95b28c85e315b13d9b36190a52564c`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-a763577250b12957738127bf (context), eu-driving-times-regulation-561-2006/p-aad641ce5fcd97275f498a38 (cited), eu-driving-times-regulation-561-2006/p-c4e0ba37c246db2f8ff62221 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7b1f3a8-a71c-4bd3-9e82-c8d2a7f10002","kind":"deadline","title":"Commission occasional passenger transport impact report","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad641ce5fcd97275f498a38","quote":"Uiterlijk op 31 december 2028 stelt de Commissie een verslag op waarin de gevolgen worden beoordeeld van de bepalingen van deze verordening die verband houden met de sector van het ongeregeld personenvervoer wat betreft de verkeersveiligheid en de sociale aspecten, met name de arbeidsomstandigheden van de bestuurders."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad641ce5fcd97275f498a38","quote":"De Commissie zendt dat verslag toe aan het Europees Parlement en aan de Raad."}],"actor":{"text":"European Commission","evidenceIds":["e1","e2"]},"action":{"text":"Prepare and submit to Parliament and Council an assessment of occasional passenger transport provisions' road safety and social effects, especially driver working conditions, by 31 December 2028.","evidenceIds":["e1","e2"]},"limitations":["Check operation scope, current implementing acts and subsequent amendments; passenger-service derogations are not general construction transport exemptions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-driving-times-regulation-561-2006 p-8d96c1641e3841350bc57929 (context by lk-7a2e9f4b-a6c2-48f1-9bd3-d1e7a3b20006)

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

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (cited by lk-7a2e9f4b-a6c2-48f1-9bd3-d1e7a3b20006)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-driving-times-regulation-561-2006 p-bf7ee8031c289f85a3aba260 (context by lk-7a2e9f4b-a6c2-48f1-9bd3-d1e7a3b20006)

```text
Artikel 10
▼M3
1.
Een vervoersonderneming mag bestuurders die zij in dienst heeft of die haar ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze verordening aan te moedigen.
▼B
2.
De vervoersonderneming organiseert het werk van de bestuurders zoals bedoeld in lid 1 zodanig dat deze Verordening (EEG) nr. 3821/85 en hoofdstuk II van deze verordening kunnen naleven. De vervoersonderneming instrueert de bestuurder naar behoren, en zij controleert daartoe regelmatig of het bepaalde in Verordening (EEG) nr. 3821/85 en in hoofdstuk II van de onderhavige verordening wordt nageleefd.
3.
De vervoersonderneming is aansprakelijk voor inbreuken van de bestuurders van de onderneming, ook wanneer die inbreuken zijn begaan op het grondgebied van een andere lidstaat of van een derde land.
Onverminderd het recht van de lidstaten om de vervoersondernemingen volledig aansprakelijk te stellen, kunnen de lidstaten die aansprakelijkheid laten afhangen van de vraag of de onderneming een inbreuk tegen de leden 1 en 2 heeft begaan. De lidstaten mogen alle bewijsstukken in overweging nemen die kunnen staven dat de vervoersonderneming redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk.
4.
Ondernemingen, expediteurs, bevrachters, touroperators, hoofd‐ en onderaannemers en uitleenbedrijven voor bestuurders zorgen ervoor dat contractueel overeengekomen tijdschema's voor het vervoer aan deze verordening voldoen.
5.
a)
Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:
i)
zorgt ervoor dat alle relevante gegevens zo vaak als is voorgeschreven door de lidstaat, van de voertuigunit en de bestuurderskaart worden overgebracht. Tevens brengt de vervoersonderneming de relevante gegevens frequenter over om ervoor te zorgen dat alle door of voor die onderneming verrichte activiteiten worden overgebracht;
ii)
zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;
b)
```

### eu-driving-times-regulation-561-2006 p-3f4f37bb7faea5ce62cab6e5 (context by lk-7c9a1e2b-e31c-46a9-8db7-d31a6f2c0004, lk-a6b1f8d2-e31c-46a9-8db7-d31a6f2c0003)

```text
Artikel 15
De lidstaten zorgen ervoor dat bestuurders van de in artikel 3, onder a), omschreven voertuigen onder de toepassing vallen van nationale regels die een adequate bescherming bieden in de vorm van toegestane rijtijden en voorgeschreven onderbrekingen en rusttijden. De lidstaten stellen de Commissie in kennis van de relevante nationale regels die op dergelijke bestuurders van toepassing zijn.
▼B
HOOFDSTUK V
CONTROLEPROCEDURES EN SANCTIES
```

### eu-driving-times-regulation-561-2006 p-6e49e9dbf11c0907d1d2c350 (cited by lk-7c9a1e2b-e31c-46a9-8db7-d31a6f2c0004, lk-a6b1f8d2-e31c-46a9-8db7-d31a6f2c0003, lk-be7a1d23-a71c-4bd3-9e82-c8d2a7f10000)

```text
Artikel 16
1.
Indien er in het voertuig geen controleapparaat is geïnstalleerd overeenkomstig Verordening (EEG) nr. 3821/85, zijn de bepalingen in de leden 2 en 3 van dit artikel van toepassing op:
a)
geregelde diensten van nationaal personenvervoer; en
b)
geregelde diensten van internationaal personenvervoer, indien het begin‐ en het eindpunt van de lijn zich bevinden binnen een afstand van 50 km hemelsbreed van een grens tussen twee lidstaten, en indien het traject niet langer is dan 100 km.
2.
De vervoersonderneming stelt een dienstregeling en een dienstrooster op, die voor iedere bestuurder de naam, de standplaats alsmede het vooraf vastgestelde rooster moeten bevatten van de verschillende rijperioden, de andere werkzaamheden, de onderbrekingen en de beschikbaarheid.
Iedere bestuurder die een in lid 1 bedoelde dienst onderhoudt, moet een uittreksel uit het dienstrooster en een afschrift van de dienstregeling bij zich hebben.
3.
Het dienstrooster moet:
▼M3
a)
alle in lid 2 genoemde gegevens bevatten voor een periode die minimaal de dag van controle en de voorgaande 56 dagen beslaat; die gegevens moeten met regelmatige tussenpozen, die niet langer mogen zijn dan één maand, worden bijgewerkt;
▼B
b)
worden ondertekend door het hoofd van de vervoersonderneming of diens gevolmachtigde; en
c)
na afloop van de betrokken periode gedurende één jaar worden bewaard door de vervoersonderneming. De vervoersonderneming verstrekt de betrokken bestuurders op verzoek een uittreksel uit het rooster; en
```

### eu-driving-times-regulation-561-2006 p-b222749add35cc6ae70cc729 (cited by lk-7c9a1e2b-e31c-46a9-8db7-d31a6f2c0004, lk-a6b1f8d2-e31c-46a9-8db7-d31a6f2c0003, lk-be7a1d23-a71c-4bd3-9e82-c8d2a7f10000, lk-c8e21a9d-a71c-4bd3-9e82-c8d2a7f10001)

```text
d)
op verzoek van een met controle belaste ambtenaar worden getoond en overhandigd.
▼M4
4.
Voor controles langs de weg moet de bestuurder, totdat een digitaal reisblad beschikbaar is, het gebruik van de afwijkingen uit hoofde van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, kunnen rechtvaardigen door:
a)
aan boord een ingevuld reisblad te hebben met de informatie die vereist is overeenkomstig Verordening (EG) nr. 1073/2009; het is de verantwoordelijkheid van de vervoersonderneming om de bestuurder voorafgaand aan elke reis uit te rusten met ingevulde reisbladen, en
b)
aan boord papieren of elektronische kopieën te hebben van dergelijke reisbladen die informatie bevatten over de voorafgaande 28 dagen en, vanaf 31 december 2024, de voorafgaande 56 dagen.
De verplichting in punt b) van de eerste alinea vervalt ten laatste wanneer het voertuig gebruikmaakt van een tachograaf waarmee het in lid 5 bedoelde type personenvervoer kan worden geregistreerd.
Voor binnenlands personenvervoer kan gebruik worden gemaakt van het reisblad voor internationaal personenvervoer, waarbij wordt aangegeven dat het voor binnenlands personenvervoer wordt gebruikt. De Commissie kan een uitvoeringshandeling vaststellen waarbij het model van het reisblad voor binnenlands personenvervoer wordt vastgesteld om de controles op de naleving indien passend te vereenvoudigen. Die uitvoeringshandeling wordt volgens de in artikel 24, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
Uiterlijk op 31 december 2026 beoordeelt de Commissie de opties voor digitalisering van het reisblad voor bestuurders die ongeregeld personenvervoer verrichten in termen van haalbaarheid, kosteneffectiviteit en het effect ervan op de afdwingbaarheid en de arbeidsomstandigheden van de bestuurders, en dient zij indien passend bij het Europees Parlement en de Raad een wetgevingsvoorstel in met betrekking tot die digitalisering.
Die beoordeling omvat de ontwikkeling van een digitaal reisblad met de vereiste informatie overeenkomstig Verordening (EG) nr. 1073/2009, zodat die informatie vóór het begin van de reis elektronisch kan worden geregistreerd in een meertalige interface waartoe de ondernemers toegang hebben. Daartoe kan de Commissie ook de mogelijkheid onderzoeken om een of meer nieuwe modules te ontwikkelen voor het Informatiesysteem interne markt, dat werd ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees Parlement en de Raad ( 5 ).
5.
Om een uniforme toepassing en handhaving van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, te waarborgen, stelt de Commissie bij de eerstvolgende herziening van Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 6 ), of bij de vervanging ervan door een andere uitvoeringshandeling, en uiterlijk op 23 november 2025, uitvoeringshandelingen vast waarbij passende technische specificaties worden vastgesteld die de registratie en opslag in de tachograaf van gegevens over het type personenvervoer, namelijk geregeld of ongeregeld personenvervoer, mogelijk maken. De toepassingsdatum van die uitvoeringshandelingen wordt na raadpleging van de betrokken belanghebbenden vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 24, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

### eu-driving-times-regulation-561-2006 p-b76dab1a6ad2312fc7c0fe8a (context by lk-a9c2e7b1-a71c-4bd3-9e82-c8d2a7f10003)

```text
Artikel 23
De Gemeenschap opent onderhandelingen met derde landen wanneer dit nodig is voor de toepassing van deze verordening.
▼M3
```

### eu-driving-times-regulation-561-2006 p-38a41f253b4574a5a2d21136 (cited by lk-a9c2e7b1-a71c-4bd3-9e82-c8d2a7f10003)

```text
Artikel 23 bis
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2.
De in artikel 8 bis bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een periode van vijf jaar vanaf 20 augustus 2020.
De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 8 bis bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven ( 9 ).
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6.
Een overeenkomstig artikel 8 bis vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼B
```

### eu-driving-times-regulation-561-2006 p-fe616a4d15027f2ee92e0028 (context by lk-a9c2e7b1-a71c-4bd3-9e82-c8d2a7f10003)

```text
Artikel 24
1.
De Commissie wordt bijgestaan door een comité ingesteld bij artikel 18, lid 1, van Verordening (EEG) nr. 3821/85.
▼M3
2.
Indien naar dit lid wordt verwezen, is artikel 4 van Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad ( 10 ) van toepassing.
2 bis.
Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
▼B
3.
Het comité stelt zijn reglement van orde vast.
```

### eu-driving-times-regulation-561-2006 p-a763577250b12957738127bf (cited by lk-be7a1d23-a71c-4bd3-9e82-c8d2a7f10000, lk-c8e21a9d-a71c-4bd3-9e82-c8d2a7f10001, lk-d7b1f3a8-a71c-4bd3-9e82-c8d2a7f10002)

```text
Artikel 17
1.
Lidstaten moeten aan de hand van het standaardschema zoals beschreven in Beschikking 93/173/EEG ( 7 ) aan de Commissie de nodige inlichtingen verstrekken zodat zij in staat wordt gesteld om de twee jaar een verslag op te stellen over de toepassing van deze verordening en van Verordening (EEG) nr. 3821/85 en over de ontwikkelingen op de betrokken gebieden.
2.
De Commissie moet deze inlichtingen uiterlijk op 30 september van het jaar na afloop van de betrokken tweejarige periode ontvangen.
3.
In dit verslag wordt aangegeven in welke mate van de uitzonderingsbepalingen in artikel 13 gebruik is gemaakt.
4.
De Commissie legt dit verslag binnen dertien maanden na afloop van de betrokken tweejarige periode voor aan het Europees Parlement en de Raad.
▼M4
```

### eu-driving-times-regulation-561-2006 p-aad641ce5fcd97275f498a38 (cited by lk-c8e21a9d-a71c-4bd3-9e82-c8d2a7f10001, lk-d7b1f3a8-a71c-4bd3-9e82-c8d2a7f10002)

```text
Artikel 17 bis
Uiterlijk op 31 december 2028 stelt de Commissie een verslag op waarin de gevolgen worden beoordeeld van de bepalingen van deze verordening die verband houden met de sector van het ongeregeld personenvervoer wat betreft de verkeersveiligheid en de sociale aspecten, met name de arbeidsomstandigheden van de bestuurders. De Commissie zendt dat verslag toe aan het Europees Parlement en aan de Raad. Indien zij dat passend acht, dient de Commissie wetgevingsvoorstellen ter zake in.
▼B
```

### eu-driving-times-regulation-561-2006 p-c4e0ba37c246db2f8ff62221 (context by lk-d7b1f3a8-a71c-4bd3-9e82-c8d2a7f10002)

```text
Artikel 18
De lidstaten stellen de nodige maatregelen voor de uitvoering van deze verordening vast.
```

