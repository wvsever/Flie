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
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380009

- inputSha256: `2d67abefe9ea833933dbed8f1d3dccf7ddd9250d9a791b9712aefdb979b4c9e9`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-a1b9949b1c0bf041c8693bb7 (context), eu-tachograph-regulation-165-2014/p-a091f9c9a16c30be37ce30f1 (cited), eu-tachograph-regulation-165-2014/p-2b5c6d64d51da012905618e7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380009","kind":"obligation","title":"Withdrawal of noncompliant tachograph type approval","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-a091f9c9a16c30be37ce30f1","quote":"Een lidstaat die de typegoedkeuring heeft verleend, moet deze intrekken indien de goedgekeurde voertuigunit, de bewegingssensor, het registratieblad of de tachograafkaart niet overeenstemt met deze verordening, of indien deze bij het gebruik een gebrek van algemene aard vertoont, met de ongeschiktheid voor het beoogde doel als gevolg."}],"actor":{"text":"Member State that granted approval","evidenceIds":["e1"]},"action":{"text":"Withdraw approval if the approved vehicle unit, motion sensor, record sheet or tachograph card fails to comply with the regulation or exhibits a general defect during use making it unfit for purpose.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Definitions and manufacturer/authority requirements are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90005

- inputSha256: `d09c79381ce97801b63ff25b618337417ba2debe81a7284137aa67e9709cbb5b`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (context), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (cited), eu-tachograph-regulation-165-2014/p-294cc9dde5960e177f8ab085 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90005","kind":"obligation","title":"Two-driver analogue tachograph recording capability","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-6aabadef603f58ecdcb8b14c","quote":"de rijtijd,"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-6aabadef603f58ecdcb8b14c","quote":"de overige werktijden en perioden van beschikbaarheid van de bestuurder(s),"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-6aabadef603f58ecdcb8b14c","quote":"de arbeidsonderbrekingen en dagelijkse rusttijden,"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-6aabadef603f58ecdcb8b14c","quote":"Bij voertuigen die worden gebruikt door twee bestuurders, moeten de onder 3, 4 en 5 van de eerste alinea genoemde gegevens voor twee bestuurders gelijktijdig en onderscheidbaar op twee aparte registratiebladen door het apparaat kunnen worden geregistreerd."}],"actor":{"text":"Analogue tachograph equipment designer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"For two-driver vehicles support simultaneous distinguishable recording of driving time, other work, availability, breaks and daily rests on separate sheets.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000c

- inputSha256: `473a9f2815bc02bc1f0dc197598369e5a6f1777b2da7b13616b16f46f61a15a4`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-3d8d67315d948140dcccb9e4 (context), eu-tachograph-regulation-165-2014/p-5969262064311f44eb63fdb0 (cited), eu-tachograph-regulation-165-2014/p-3fea6d344a7b6b25847aa1f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000c","kind":"obligation","title":"Verification of new or repaired analogue tachographs","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5969262064311f44eb63fdb0","quote":"De goede werking en de nauwkeurigheid van de aanwijzingen en registraties, binnen de in deel III, onder f), punt 1, vastgestelde toleranties, moeten voor elk nieuw of gerepareerd apparaat afzonderlijk worden gewaarmerkt met de in deel V, punt 4, eerste paragraaf, onder f), voorgeschreven verzegeling."}],"actor":{"text":"Analogue tachograph verification operator","evidenceIds":["e1"]},"action":{"text":"Individually certify proper functioning and accuracy of readings and records for every new or repaired unit, within Annex I III(f)(1) tolerances, using the specified seal.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify authentic current law, applicable equipment, vehicle scope, transitional provisions, national procedures and referenced sections. Technical equipment and authority duties are not automatically fleet-operator obligations.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004

- inputSha256: `cd755e6b1deb809664318a678651fe50dde0bdfdddb09e6c13b6813b5383cf98`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-30f12b0b1af3e777525c8464 (context), eu-tachograph-regulation-165-2014/p-39bd6166a100db00c25fe823 (cited), eu-tachograph-regulation-165-2014/p-52564da67d5d14c6b05fa5e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004","kind":"threshold","title":"Tachograph warning duration and acknowledgement","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-39bd6166a100db00c25fe823","quote":"Waarschuwingssignalen zijn visueel en kunnen ook akoestisch zijn. De waarschuwingssignalen moeten ten minste 30 seconden duren, tenzij de bestuurder op het signaal reageert door op een willekeurige toets van de tachograaf te drukken. De reden van de waarschuwing moet worden weergegeven en zichtbaar blijven totdat de gebruiker deze beantwoordt door op een specifieke toets van de tachograaf te drukken of door een opdracht te geven."}],"actor":{"text":"Digital tachograph equipment","evidenceIds":["e1"]},"action":{"text":"Provide visual warnings, optionally audible, lasting at least 30 seconds unless the driver presses any key. Display the reason until acknowledged through a specific key or command.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890007

- inputSha256: `2f56db07f7c5cc62227a504e4ca9f9b0200f10e01b817a277df82b2f5f1be97e`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-94baddaa0727533b62f85bb8 (context), eu-tachograph-regulation-165-2014/p-f8dd934d8f39f7ccd909d402 (cited), eu-tachograph-regulation-165-2014/p-4f16e419cb1c7ee76098a6f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890007","kind":"obligation","title":"Tachograph type approval application certificates","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-f8dd934d8f39f7ccd909d402","quote":"De aanvraag voor een typegoedkeuring gaat vergezeld van de gepaste specificaties, onder meer de noodzakelijke informatie over de verzegelingen, en het beveiligings-, het functionele en het interoperabiliteitscertificaat."}],"actor":{"text":"Manufacturer or agent applying for tachograph type approval","evidenceIds":["e1"]},"action":{"text":"Accompany application with appropriate specifications including necessary seal information and security, functional and interoperability certificates.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000b

- inputSha256: `3ffa4586e00b9e919365eec589b483b33c5d06723963103aaab52aefcfdcb070`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-9b32640bb1a85ab643bd6d48 (context), eu-tachograph-regulation-165-2014/p-cd6fd9aa815113bafdbb4531 (cited), eu-tachograph-regulation-165-2014/p-bc3c3ecdbbd73986fa61c972 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000b","kind":"prohibition","title":"Vulnerable tachograph components market restriction","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-cd6fd9aa815113bafdbb4531","quote":"Indien bij de testen, bedoeld in lid 1, zwakke punten in systeemonderdelen (voertuigunits, bewegingssensoren en tachograafkaarten) aan het licht komen, worden die onderdelen niet in de handel gebracht."}],"actor":{"text":"Manufacturer of vehicle units, motion sensors and tachograph cards","evidenceIds":["e1"]},"action":{"text":"Do not place components on the market when testing under Article 20(1) reveals vulnerabilities.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000d

- inputSha256: `2210be53ec476931b0d2e30d9234d62589f6621b776dd0024096880834ed5116`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-4b98d25b4a6a092ebf6d8ce8 (context), eu-tachograph-regulation-165-2014/p-794a0325051288fede525700 (cited), eu-tachograph-regulation-165-2014/p-0ea0fb9729258b33f787ddd2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000d","kind":"threshold","title":"Unannounced tachograph workshop technical audits","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-794a0325051288fede525700","quote":"Erkende installateurs en werkplaatsen worden voorts onderworpen aan onaangekondigde technische audits, met het oog op controle van de ijkingen, inspecties en installaties. Die controles vinden jaarlijks in ten minste 10 % van de erkende installateurs en werkplaatsen plaats."}],"actor":{"text":"Member State oversight of approved installers and workshops","evidenceIds":["e1"]},"action":{"text":"Conduct unannounced technical audits of calibrations, inspections and installations, covering at least 10 percent of approved installers and workshops annually.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, equipment generation, derogations and cross-references. Equipment/manufacturer/authority duties are not automatically fleet-operator duties.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0001

- inputSha256: `5888196d1b6289ac575b9371cca881f24a73982753baf2b1aead2a95c1201b9e`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-0ea0fb9729258b33f787ddd2 (context), eu-tachograph-regulation-165-2014/p-88d6af229c06efae5dd03e33 (cited), eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0001","kind":"threshold","title":"Workshop card validity","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-88d6af229c06efae5dd03e33","quote":"De geldigheidsduur van de werkplaatskaart is ten hoogste één jaar."}],"actor":{"text":"Tachograph workshop card","evidenceIds":["e1"]},"action":{"text":"Validity is limited to one year.","evidenceIds":["e1"]},"timing":[{"text":"Maximum validity one year.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of 31 December 2024. Verify current law, Regulation 561/2006 scope, national procedures, derogations, amendments and cross-references; this proposition does not establish that a specific construction journey is in scope.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-a1b9949b1c0bf041c8693bb7 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380009)

```text
Artikel 15
Goedkeuring of weigering
De bevoegde autoriteiten van de lidstaat waar de typegoedkeuringsaanvraag is ingediend, bezorgen de autoriteiten van de andere lidstaten voor elk type voertuigunit, bewegingssensor, modelregistratieblad of tachograafkaart dat zij goedkeuren, binnen een maand een afschrift van het typegoedkeuringscertificaat, samen met de afschriften van de documenten met de geldende specificaties, onder meer die met betrekking tot verzegeling. Indien de bevoegde autoriteiten de aanvraag niet goedkeuren, brengen zij de autoriteiten van de andere lidstaten, met opgave van de redenen, ervan op de hoogte dat de typegoedkeuring is geweigerd.
```

### eu-tachograph-regulation-165-2014 p-a091f9c9a16c30be37ce30f1 (cited by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380009)

```text
Artikel 16
Overeenstemming van apparatuur met typegoedkeuring
1.
Indien de lidstaat die de in artikel 13 bedoelde typegoedkeuring heeft verleend, vaststelt dat voertuigunits, bewegingssensoren, registratiebladen of tachograafkaarten, voorzien van het door hem toegekende goedkeuringsmerk, niet overeenstemmen met het door hem goedgekeurde type, neemt hij de nodige maatregelen teneinde te bewerkstelligen dat de productie overeenstemt met het goedgekeurde type. Deze maatregelen omvatten, in voorkomend geval, tevens de intrekking van de typegoedkeuring.
2.
Een lidstaat die de typegoedkeuring heeft verleend, moet deze intrekken indien de goedgekeurde voertuigunit, de bewegingssensor, het registratieblad of de tachograafkaart niet overeenstemt met deze verordening, of indien deze bij het gebruik een gebrek van algemene aard vertoont, met de ongeschiktheid voor het beoogde doel als gevolg.
3.
Indien een lidstaat die de typegoedkeuring heeft verleend, door een andere lidstaat ervan in kennis wordt gesteld dat een van de in de leden 1 of 2 bedoelde gevallen zich voordoet, neemt hij, onverminderd lid 5, na overleg met de in kennis stellende lidstaat de in die leden bedoelde maatregelen.
4.
Een lidstaat die heeft vastgesteld dat een van de in lid 2 bedoelde gevallen zich voordoet, kan het in de handel brengen en het in gebruik nemen van de voertuigunits, de bewegingssensoren, de registratieblad of de betreffende tachograafkaart tot nader order opschorten. Hetzelfde geldt in de in lid 1 bedoelde gevallen voor voertuigunits, bewegingssensoren, registratiebladen of tachograafkaarten die van de eerste EU-ijking zijn vrijgesteld, indien de fabrikant na ontvangen waarschuwing deze niet in overeenstemming brengt met het goedgekeurde type of met de voorschriften van deze verordening.
In alle gevallen stellen de bevoegde autoriteiten van de lidstaten elkaar en de Commissie binnen één maand vanaf dergelijke intrekking, met opgave van redenen, ervan in kennis dat de verleende typegoedkeuring of een andere overeenkomstig de leden 1, 2 of 3 getroffen maatregel is ingetrokken.
5.
Indien een lidstaat die de typegoedkeuring heeft verleend, betwist dat een van de gevallen, bedoeld in de leden 1 en 2, zich voordoet, trachten de betrokken lidstaten het geschil bij te leggen. De Commissie wordt op de hoogte gehouden.
Indien de betrokken lidstaten er niet in zijn geslaagd tot overeenstemming te komen binnen een termijn van vier maanden te rekenen vanaf de datum van de in lid 3 bedoelde kennisgeving, neemt de Commissie, na raadpleging van de deskundigen van alle lidstaten en na bestudering van alle desbetreffende, onder meer economische en technische; factoren, binnen een termijn van zes maanden na het verstrijken van die termijn van vier maanden een besluit, dat ter kennis wordt gebracht van de betrokken lidstaten en dat tegelijkertijd aan de andere lidstaten wordt medegedeeld. De Commissie stelt per geval de termijn voor het toepassen van haar besluit vast.
```

### eu-tachograph-regulation-165-2014 p-2b5c6d64d51da012905618e7 (context by lk-4f82cbb1-3d1a-4a64-a8b2-ef71cd380009)

```text
Artikel 17
Goedkeuring van registratiebladen
1.
De aanvrager van een typegoedkeuring voor een model van registratieblad vermeldt op de aanvraag op welke types analoge tachograaf het registratieblad zal worden gebruikt, en moet voor het testen van het registratieblad een adequaat apparaat van die types beschikbaar stellen.
2.
De bevoegde autoriteiten van elke lidstaat vermelden op het goedkeuringscertificaat van het model van een registratieblad op welke types van de analoge tachografen het model van registratieblad kan worden gebruikt.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90005)

```text
Artikel 48
Inwerkingtreding
Deze verordening treedt in werking op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CONSTRUCTIE-, BEPROEVINGS-, INSTALLATIE- EN CONTROLEVOORSCHRIFTEN VOOR ANALOGE TACHOGRAFEN
I. DEFINITIES
In deze bijlage wordt verstaan onder:
a)
„controleapparaat” of „analoge tachograaf” : in wegvoertuigen in te bouwen apparaat om gegevens betreffende het rijden van deze voertuigen en bepaalde werktijden van hun bestuurders te tonen en automatisch of semi-automatisch te registreren;
b)
„constante van het controleapparaat” : het getal dat de waarde aangeeft van het ingangssignaal dat nodig is ter aan wijzing en registratie van een afgelegde afstand van één kilometer; deze constante moet hetzij in omwentelingen per kilometer (k = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) worden uitgedrukt;
c)
„kenmerkende coëfficiënten” : getal dat de waarde aangeeft van het uitgangssignaal van het op het voertuig aangebrachte onderdeel voor de aansluiting op het controleapparaat (uitgaande as van de versnellingsbak of wiel van het voertuig), wanneer het voertuig de afstand van één kilometer aflegt, gemeten onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage). De kenmerkende coëfficiënt wordt hetzij in omwentelingen per kilometer (w = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) uitgedrukt;
d)
„effectieve omtrek der wielbanden” : gemiddelde der afstanden, afgelegd door elk der het voertuig aandrijvende wielen (aandrijfwielen) bij een volledige omwenteling. Het meten van deze afstanden moet plaats vinden onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage) en wordt als volgt uitgedrukt: 1 = … mm.
II. ALGEMENE KENMERKERN EN FUNCTIES VAN HET CONTROLEAPPARAAT
Het apparaat moet onderstaande gegevens registreren:
1.
```

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90005)

```text
de afstand, afgelegd door het voertuig,
2.
de snelheid van het voertuig,
3.
de rijtijd,
4.
de overige werktijden en perioden van beschikbaarheid van de bestuurder(s),
5.
de arbeidsonderbrekingen en dagelijkse rusttijden,
6.
het openen van de kast die het registratieblad bevat,
7.
voor elektronische controleapparaten, zijnde apparaten die functioneren via signalen die vanaf de afstands- en snelheidsopnemer elektronisch worden overgebracht, elke onderbreking van meer dan 100 milliseconden in de stroomvoorziening van een controleapparaat (verlichting uitgezonderd) en in de stroomvoorziening van de afstands- en snelheidsopnemer, en elke onderbreking van de signaalverbinding naar de afstands- en snelheidsopnemer.
Bij voertuigen die worden gebruikt door twee bestuurders, moeten de onder 3, 4 en 5 van de eerste alinea genoemde gegevens voor twee bestuurders gelijktijdig en onderscheidbaar op twee aparte registratiebladen door het apparaat kunnen worden geregistreerd.
III. CONSTRUCTIE-EISEN VAN HET CONTROLEAPPARAAT
a) Algemeen
1. De volgende inrichtingen zijn voor het controleapparaat voorgeschreven:
1.1.
Afleesinstrumenten die het volgende aangeven:
—
```

### eu-tachograph-regulation-165-2014 p-294cc9dde5960e177f8ab085 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90005)

```text
de afgelegde afstand (totaalteller),
—
de snelheid (snelheidsmeter),
—
de tijd (uurwerk).
1.2.
Registreerinrichtingen, te weten:
—
een registreerorgaan voor de afgelegde afstand,
—
een registreerorgaan voor de snelheid,
—
een of meer registreerorganen voor de tijd, die voldoen aan de in punt c), 4, gestelde eisen.
1.3.
Een merkorgaan dat afzonderlijk op het registratieblad aangeeft:
—
ieder openen van de kast die het registratieblad bevat;
—
voor de in deel II, eerste paragraaf, punt 7, bedoelde elektronische controleapparaten: elke onderbreking van meer dan 100 milliseconden van de stroomvoorziening van het controleapparaat (verlichting uitgezonderd), uiterlijk bij het opnieuw inschakelen van de stroomvoorziening;
—
```

### eu-tachograph-regulation-165-2014 p-3d8d67315d948140dcccb9e4 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000c)

```text
het installatieplaatje, tenzij het zodanig is aangebracht dat het niet kan worden verwijderd zonder de daarop aangebrachte aanduidingen te vernietigen;
b)
de uiteinden van de verbinding tussen het eigenlijke controleapparaat en het voertuig;
c)
de adapter zelf en de aansluiting ervan op het circuit;
d)
het schakelorgaan voor voertuigen met verschillende brugoverbrengingen;
e)
de verbindingen van de adapter en het schakelorgaan met de overige delen van de installatie;
f)
de in deel III, onder a), punt 7.2, genoemde omhulsels;
g)
ieder omhulsel dat toegang verschaft tot de middelen om de constante van het controleapparaat aan de kenmerkende coëfficiënt van het voertuig aan te passen.
In bijzondere gevallen kunnen andere verzegelingen worden geëist bij de goedkeuring van het model van het apparaat en de plaats van deze verzegelingen moet op het goedkeuringscertificaat worden vermeld.
De onder b), c) en e) van de eerste alinea genoemde verzegelingen mogen worden verwijderd:
—
in noodgevallen;
—
voor het plaatsen, afstellen of repareren van een snelheidsbegrenzer of om het even welke andere tot de verkeersveiligheid bijdragende inrichting;
op voorwaarde dat het controleapparaat op betrouwbare en juiste wijze blijft functioneren en door een erkende installateur of werkplaats onmiddellijk na het plaatsen van de snelheidsbegrenzer dan wel om het even welke andere tot de verkeersveiligheid bijdragende inrichting of in andere gevallen binnen zeven dagen opnieuw wordt verzegeld. Iedere verbreking van deze zegels moet schriftelijk worden gemotiveerd; deze motivering dient ter beschikking van het bevoegde gezag te worden gehouden.
```

### eu-tachograph-regulation-165-2014 p-5969262064311f44eb63fdb0 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000c)

```text
5.
De kabels waarmee de impulsoverbrenger op het controleapparaat wordt aangesloten, moeten worden beschermd met een naadloos met kunststof bekleed roestvrij stalen omhulsel met krimpverbindingen, tenzij een zelfde mate van bescherming tegen manipulatie wordt verkregen met een andere methode (zoals elektronische beveiliging van de kabels door bijvoorbeeld signaalencryptie), waarmee de aanwezigheid kan worden gedetecteerd van elke inrichting die niet noodzakelijk is voor de goede werking van het controleapparaat en die tot doel heeft de juiste werking van het controleapparaat te verhinderen door kortsluiting, onderbreking of wijziging van de elektronische signalen afkomstig van de snelheids- en afstandsopnemer. Een uit verzegelde verbindingen bestaande aansluiting wordt als naadloos in de zin van deze verordening beschouwd.
Bovengenoemde elektronische beveiliging mag worden vervangen door een elektronische voorziening die ervoor zorgt dat het controleapparaat alle bewegingen van het voertuig, onafhankelijk van het signaal van de snelheids- en afstandsopnemer kan vastleggen.
Voor de toepassing van dit punt zijn voertuigen van de categorieën M1- en N1-voertuigen in de zin van bijlage II, deel A, bij Richtlijn 2007/46/EG van het Europees Parlement en de Raad ( 12 ). Voor dergelijke voertuigen die overeenkomstig deze verordening zijn uitgerust met tachografen en niet zijn ontworpen op de installatie van een gepantserde kabel tussen de afstands- en snelheidssensoren en het controleapparaat, wordt een adapter zo dicht mogelijk bij de afstands- en snelheidssensoren gemonteerd.
De gepantserde kabel wordt gemonteerd tussen de adapter en het controleapparaat.
VI. IJKINGEN EN CONTROLES
De lidstaten wijzen de autoriteiten aan die de ijkingen en controles moeten verrichten.
1. Waarmerking van nieuwe of gerepareerde apparaten
De goede werking en de nauwkeurigheid van de aanwijzingen en registraties, binnen de in deel III, onder f), punt 1, vastgestelde toleranties, moeten voor elk nieuw of gerepareerd apparaat afzonderlijk worden gewaarmerkt met de in deel V, punt 4, eerste paragraaf, onder f), voorgeschreven verzegeling.
De lidstaten kunnen daartoe de eerste ijk invoeren, die de controle en de vaststelling van de overeenstemming van een nieuw of vernieuwd apparaat met het goedgekeurde model en/of met de eisen van deze verordening omvat, of het waarmerken delegeren aan de fabrikanten of hun gemachtigden.
2. Installatie
Bij de installatie in een voertuig moeten het apparaat en de installatie in haar geheel voldoen aan de voorschriften betreffende de maximaal toelaatbare fouten vastgesteld in deel III, onder f), punt 2.
De desbetreffende controleproeven worden door de erkende installateur of werkplaats op hun eigen verantwoordelijkheid uitgevoerd.
3. Periodieke controles
a) Periodieke controles van de in de voertuigen geïnstalleerde apparaten dienen minstens om de twee jaar te geschieden en kunnen onder andere worden uitgevoerd in het kader van de technische inspecties van auto’s.
Deze inspectie omvatten de volgende controles:
—
de goede werking van het apparaat,
—
de aanwezigheid van het goedkeuringsteken op het apparaat,
```

### eu-tachograph-regulation-165-2014 p-3fea6d344a7b6b25847aa1f6 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000c)

```text
—
de aanwezigheid van het installatieplaatje,
—
de ongeschonden staat van de zegels van het apparaat en van de andere installatieonderdelen,
—
de effectieve omtrek van de banden.
b) Een controle op de naleving van de voorschriften van deel III, onder f), punt 3, betreffende de maximaal toelaatbare fouten in gebruik moet ten minste eens in de zes jaar worden uitgevoerd; iedere lidstaat kan echter voor de op zijn grondgebied ingeschreven voertuigen een kortere controle termijn voorschrijven. Bij deze controle moet het installatieplaatje worden vervangen.
4. Vaststelling van afwijkingen
De vaststelling van de afwijkingen bij installatie en gebruik geschiedt onder de volgende omstandigheden, die beschouwd moeten worden als normale beproevingsvoorwaarden:
—
onbelast voertuig, in normale rij-omstandigheden,
—
bandenspanning overeenkomstig de door de fabrikant verstrekte gegevens,
—
slijtage van de banden binnen de door de geldende voorschriften toegestane grenzen,
—
voortbeweging van het voertuig: het voertuig moet zich, aangedreven door zijn eigen motor, in rechte lijn over een plat vlak bewegen met een snelheid van 50 ± 5 km/h; de controle kan ook plaatsvinden op een daartoe geschikte proefbank, op voorwaarde dat de uitslag ervan een vergelijkbare nauwkeurigheid bezit.
BIJLAGE II
GOEDKEURINGSMERK EN GOEDKEURINGSCERTIFICAAT
I. GOEDKEURINGSMERK
```

### eu-tachograph-regulation-165-2014 p-30f12b0b1af3e777525c8464 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004)

```text
Artikel 6
Gegevens tonen en waarschuwen
1.
Informatie in digitale tachografen en tachograafkaarten betreffende voertuigactiviteiten en betreffende de bestuurder en de bijrijder worden op een duidelijke, ondubbelzinnig en ergonomische wijze getoond.
2.
De volgende informatie wordt getoond:
a)
tijd;
b)
werkwijze;
c)
bestuurdersactiviteit:
—
indien zijn lopende activiteit rijden is: de bestuurder zijn lopende rijtijdperiode en zijn lopende cumulatieve rusttijd;
—
indien zijn lopende activiteit beschikbaarheid/ander werk/rustpauze is: de lopende duur van deze activiteit (sinds deze geselecteerd werd) en de lopende cumulatieve rusttijd;
d)
gegevens met betrekking tot waarschuwingssignalen;
e)
gegevens met betrekking tot de toegang tot het menu.
```

### eu-tachograph-regulation-165-2014 p-39bd6166a100db00c25fe823 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004)

```text
Aanvullende informatie kan worden weergegeven, mits deze duidelijk is te onderscheiden van de in dit lid vermelde vereiste informatie.
3.
Wanneer de digitale tachografen een voorval en/of fout detecteren, en voorafgaand aan en op het tijdstip van overschrijding van de maximaal toegestane rijtijdperiode, wordt de bestuurder gewaarschuwd zodat hij de toepasselijke wetgeving beter kan naleven.
4.
Waarschuwingssignalen zijn visueel en kunnen ook akoestisch zijn. De waarschuwingssignalen moeten ten minste 30 seconden duren, tenzij de bestuurder op het signaal reageert door op een willekeurige toets van de tachograaf te drukken. De reden van de waarschuwing moet worden weergegeven en zichtbaar blijven totdat de gebruiker deze beantwoordt door op een specifieke toets van de tachograaf te drukken of door een opdracht te geven.
5.
Om zeker te stellen dat tachografen voldoen aan de vereisten in dit artikel inzake het tonen en het waarschuwen, stelt de Commissie, via uitvoeringshandelingen, gedetailleerde bepalingen voor de eenvormige toepassing van dit artikel vast. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
▼M1
```

### eu-tachograph-regulation-165-2014 p-52564da67d5d14c6b05fa5e6 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890004)

```text
Artikel 7
Gegevensbescherming
1.
De lidstaten zien erop toe dat persoonsgegevens in het kader van deze verordening alleen worden verwerkt om te controleren of voldaan wordt aan deze verordening en aan Verordeningen (EG) nr. 561/2006, (EG) nr. 1071/2009, (EG) nr. 1072/2009, (EG) nr. 1073/2009, Richtlijnen 2002/15/EG, 92/6/EEG en 92/106/EEG en voor wat de detachering van werknemers in het wegvervoer betreft, Richtlijnen 96/71/EG, 2014/67/EU en (EU) 2020/1057.
2.
De lidstaten zien er met name op toe dat persoonsgegevens worden beschermd tegen ander gebruik dan het gebruik dat strikt verbonden is met de in lid 1 vermelde Unierechtshandelingen met betrekking tot:
a)
het gebruik van een wereldwijd navigatiesatellietsysteem (GNSS) voor de registratie van locatiegegevens, als bedoeld in artikel 8;
b)
het gebruik van telecommunicatie voor controledoeleinden, als bedoeld in artikel 9; het gebruik van tachografen met een interface, als bedoeld in artikel 10, de elektronische uitwisseling van informatie over bestuurderskaarten, als bedoeld in artikel 31, en in het bijzonder grensoverschrijdende uitwisseling van die gegevens met derde landen, en
c)
de registratie van gegevens door vervoersondernemingen zoals bedoeld in artikel 33.
3.
Digitale tachografen worden zodanig ontworpen dat de privacy wordt gegarandeerd. Alleen de gegevens die nodig zijn voor de in lid 1 vermelde doeleinden worden verwerkt.
4.
Eigenaren van voertuigen, vervoersondernemingen en elke andere betrokken entiteit nemen, indien van toepassing, de toepasselijke voorschriften inzake de bescherming van persoonsgegevens in acht.
▼B
HOOFDSTUK II
SLIMME TACHOGRAAF
```

### eu-tachograph-regulation-165-2014 p-94baddaa0727533b62f85bb8 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890007)

```text
Artikel 11
Gedetailleerde bepalingen voor de slimme tachograaf
▼M1
Om te waarborgen dat de slimme tachografen voldoen aan de beginselen en vereisten van deze verordening stelt de Commissie, via uitvoeringshandelingen, gedetailleerde bepalingen vast die nodig zijn voor de eenvormige uitvoering van de artikelen 8, 9 en 10, maar geen bepalingen die de registratie van aanvullende gegevens door de tachograaf mogelijk maken.
Uiterlijk 21 augustus 2021 stelt de Commissie uitvoeringshandelingen vast met gedetailleerde bepalingen voor de eenvormige toepassing van de verplichting om te zorgen voor de registratie en de opslag van gegevens in verband met elke grensoverschrijding van het voertuig en activiteiten als bedoeld in artikel 8, lid 1, tweede en derde streepje, en in artikel 8, lid 1, tweede alinea.
Uiterlijk 21 februari 2022 stelt de Commissie uitvoeringshandelingen vast met gedetailleerde bepalingen die nodig zijn voor de eenvormige toepassing van voorschriften inzake gegevens en functies, met inbegrip van de artikelen 8, 9 en 10 van deze verordening, en de installatie van tachografen voor voertuigen als bedoeld in artikel 2, lid 1, onder a bis), van Verordening (EG) nr. 561/2006.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 42, lid 3, bedoelde onderzoeksprocedure.
Voor de gedetailleerde bepalingen als bedoeld in de eerste, tweede en derde alinea’s van dit artikel geldt:
▼B
a)
met betrekking tot de uitvoering van de in dit hoofdstuk genoemde functies van de slimme tachograaf, moeten zij de noodzakelijke vereisten bevatten om de veiligheid, nauwkeurigheid en betrouwbaarheid te waarborgen van de gegevens die aan de tachograaf worden geleverd door de satellietpositioneringsdienst en de technologie voor communicatie op afstand, bedoeld in de artikelen 8 en 9;
b)
zij moeten de verschillende voorwaarden en vereisten specificeren voor de satellietpositioneringsdienst en de technologie voor communicatie op afstand, bedoeld in de artikelen 8 en 9, die zich in of buiten de tachograaf moeten bevinden, en als ze zich buiten de tachograaf bevinden, moeten zij de voorwaarden voor het gebruik van het satellietpositioneringssignaal als tweede bewegingssensor specificeren;
c)
ze moeten de noodzakelijke normen specificeren voor de in artikel 10 bedoelde interface. Die normen kunnen een bepaling omvatten over de verdeling van toegangsrechten voor bestuurders, werkplaatsen en vervoersondernemingen, en controlerollen voor de door de tachograaf geregistreerde gegevens, welke controlerollen gebaseerd zijn op een authenticatie-/toestemmingsmechanisme voor de interface, zoals een certificaat voor ieder toegangsniveau, afhankelijk van de technische haalbaarheid daarvan.
HOOFDSTUK III
TYPEGOEDKEURING
```

### eu-tachograph-regulation-165-2014 p-f8dd934d8f39f7ccd909d402 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890007)

```text
Artikel 12
Verzoeken
1.
De fabrikant of zijn agent dient de aanvraag voor typegoedkeuring van een voertuigunit, bewegingssensor, modelregistratieblad of tachograafkaart in bij de typegoedkeuringsautoriteiten die elke lidstaat daartoe heeft ingesteld.
2.
De lidstaten delen de naam en de contactgegevens van de in lid 1 bedoelde aangewezen autoriteiten tegen 2 maart 2015 mee aan de Commissie, en stelt vervolgens indien nodig, aanpassingen, vast. De Commissie publiceert een lijst van de voor de typegoedkeuring aangewezen autoriteiten op haar website en houdt deze lijst bij.
3.
De aanvraag voor een typegoedkeuring gaat vergezeld van de gepaste specificaties, onder meer de noodzakelijke informatie over de verzegelingen, en het beveiligings-, het functionele en het interoperabiliteitscertificaat. Het beveiligingscertificaat wordt afgegeven door een door de Commissie aangewezen erkende certificeringsautoriteit.
Functionele certificaten worden aan de fabrikant uitgereikt door de autoriteit die de typegoedkeuring doet.
Het interoperabiliteitscertificaat wordt in opdracht en onder verantwoordelijkheid van de Commissie door een enkel laboratorium uitgereikt.
4.
Met betrekking tot tachografen, de relevante onderdelen ervan, en tachograafkaarten geldt het volgende:
a)
het veiligheidscertificaat certificeert voor de voertuigunit, tachograafkaarten, bewegingssensor en aansluiting op de GNSS-ontvanger wanneer de GNSS niet in de voertuigunits zit:
i)
naleving van de veiligheidsdoelstellingen;
ii)
uitvoering van onderstaande veiligheidsfuncties: identificatie en authenticatie, toestemming, vertrouwelijkheid, verantwoording, integriteit, audit, nauwkeurigheid en betrouwbaarheid van de dienst;
b)
het functionele certificaat certificeert dat het geteste apparaat voldoet aan de nodige vereisten op het gebied van verrichte functies, milieukenmerken, kenmerken inzake elektromagnetische compatibiliteit, naleving van fysieke vereisten en andere geldende normen;
```

### eu-tachograph-regulation-165-2014 p-4f16e419cb1c7ee76098a6f3 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f890007)

```text
c)
het interoperabiliteitscertificaat certificeert dat het geteste apparaat volledig interoperabel is met de noodzakelijke modellen tachografen of tachograafkaarten.
5.
De autoriteit die de typegoedkeuring voor het apparaat heeft verleend, moet voorafgaande aan de toepassing daarvan op de hoogte worden gesteld van elke wijziging in de software of hardware van de tachograaf of in de aard van de voor de fabricage gebruikte materialen. Die autoriteit moet de verlenging van de typegoedkeuring aan de fabrikant bevestigen of kan een actualisering of een bevestiging van de relevante functie-, veiligheids- en/of interoperabiliteitscertificaten eisen.
6.
Voor een gegeven type van voertuigunit, bewegingssensor, modelregistratieblad of tachograafkaart kan slechts in één lidstaat een aanvraag worden ingediend.
7.
De Commissie stelt, via uitvoeringshandelingen, de gedetailleerde bepalingen voor de uniforme toepassing van dit artikel vast. Die uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
```

### eu-tachograph-regulation-165-2014 p-9b32640bb1a85ab643bd6d48 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000b)

```text
Artikel 19
Erkenning van tachografen waarvoor een typegoedkeuring is verleend
De lidstaten mogen de inschrijving niet weigeren en het in het verkeer brengen of het gebruik van voertuigen, voorzien van een tachograaf, niet verbieden om redenen die verband houden met het apparaat indien dit is voorzien van het typegoedkeuringsmerk, bedoeld in artikel 14, en van het installatieplaatje, bedoeld in artikel 22, lid 4.
```

### eu-tachograph-regulation-165-2014 p-cd6fd9aa815113bafdbb4531 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000b)

```text
Artikel 20
Veiligheid
1.
De fabrikant ontwerpt, test en controleert de geproduceerde voertuigunits, bewegingssensoren en tachograafkaarten dusdanig dat eventuele zwakke punten, in alle fasen van de levensduur van het product, worden opgespoord en mogelijk misbruik daarvan wordt voorkomen en bestreden. De frequentie van de testen, die ten minste eenmaal om de twee jaar worden uitgevoerd, wordt vastgesteld door de lidstaat die het goedkeuringscertificaat heeft verleend.
2.
Hiertoe dienen fabrikanten bij de in artikel 12, lid 3, bedoelde certificeringsautoriteit, de voor een kwetsbaarheidsanalyse benodigde documentatie in.
3.
Voor de toepassing van lid 1 voert de in artikel 12, lid 3, bedoelde certificeringsautoriteit testen uit op voertuigunits, bewegingssensoren en tachograafkaarten om te bevestigen dat bekende zwakke punten niet kunnen worden misbruikt door personen die over algemeen toegankelijke kennis beschikken.
4.
Indien bij de testen, bedoeld in lid 1, zwakke punten in systeemonderdelen (voertuigunits, bewegingssensoren en tachograafkaarten) aan het licht komen, worden die onderdelen niet in de handel gebracht. Indien er tijdens de in lid 3 bedoelde testen zwakke punten worden ontdekt bij reeds in de handel zijnde onderdelen, stellen de fabrikant of de certificeringsautoriteit de bevoegde autoriteiten van de lidstaat die de typegoedkeuring heeft afgegeven, op de hoogte. Die bevoegde autoriteiten nemen alle noodzakelijke maatregelen om ervoor te zorgen dat het probleem wordt aangepakt, met name door de fabrikant, en informeert de Commissie onverwijld over de opgespoorde zwakke punten en de beoogde of getroffen maatregelen, met inbegrip van, indien nodig, de intrekking van de typegoedkeuring overeenkomstig artikel 16, lid 2.
```

### eu-tachograph-regulation-165-2014 p-bc3c3ecdbbd73986fa61c972 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000b)

```text
Artikel 21
Praktijktests
1.
De lidstaten kunnen praktijktesten toestaan met betrekking tot tachografen waarvoor nog geen typegoedkeuring is verleend. De lidstaten moeten de door hen toegestane praktijktesten wederzijds erkennen.
2.
Bestuurders en vervoersondernemingen die aan een praktijktest deelnemen, moeten aan de eisen van Verordening (EG) nr. 561/2006 voldoen. Om aan te tonen dat zij aan deze eisen voldoen, volgen de bestuurders de in artikel 35, lid 2, van deze verordening bepaalde procedure.
3.
De Commissie kan door middel van uitvoeringshandelingen bepalen welke procedures bij het uitvoeren van die praktijktesten moeten worden gevolgd en welke formulieren voor het toezicht op deze testen moeten worden gebruikt. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK IV
INSTALLATIE EN CONTROLE
```

### eu-tachograph-regulation-165-2014 p-4b98d25b4a6a092ebf6d8ce8 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000d)

```text
3.
De werkplaats stelt een inspectierapport op ingeval onregelmatigheden in de werking van de tachograaf moesten worden verholpen, onafhankelijk of dit plaatsvond als gevolg van een periodieke inspectie of van een inspectie op specifiek verzoek van de bevoegde nationale autoriteit. Zij houden een lijst van alle inspectierapporten bij.
4.
Inspectierapporten worden minstens twee jaar nadat ze zijn opgesteld, bewaard. De lidstaten besluiten of tijdens die periode inspectierapporten moeten worden bewaard of aan de bevoegde autoriteit worden gestuurd. In het eerste geval worden de rapporten van de gedurende de bewaartermijn uitgevoerde inspecties en ijkingen op verzoek ter inzage gegeven aan de bevoegde instantie.
```

### eu-tachograph-regulation-165-2014 p-794a0325051288fede525700 (cited by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000d)

```text
Artikel 24
Erkenning van installateurs, werkplaatsen en voertuigfabrikanten
1.
Installateurs, werkplaatsen en voertuigfabrikanten die tachografen installeren, controleren, inspecteren en repareren, worden door de lidstaten erkend, regelmatig gecontroleerd, en gecertificeerd.
2.
Om de bevoegdheid en betrouwbaarheid van de installateurs, werkplaatsen en voertuigfabrikanten te waarborgen, bepalen en publiceren de lidstaten een aantal duidelijke nationale procedures en zorgen zij ervoor dat aan de volgende minimumcriteria wordt voldaan:
a)
het personeel is goed opgeleid;
b)
de apparatuur om de testen en taken uit te voeren is beschikbaar;
c)
de installateurs, werkplaatsen en voertuigfabrikanten hebben een goede reputatie.
3.
Erkende installateurs of werkplaatsen worden als volgt aan een audit onderworpen:
a)
Ten minste om de twee jaar worden de procedures die de erkende installateurs of werkplaatsen toepassen om met de tachografen om te gaan, aan een audit onderworpen. De audit betreft voornamelijk de genomen beveiligingsmaatregelen en het gebruik van de werkplaatskaarten. Voor de uitvoering van de audit is een bezoek ter plaatse niet vereist.
b)
Erkende installateurs en werkplaatsen worden voorts onderworpen aan onaangekondigde technische audits, met het oog op controle van de ijkingen, inspecties en installaties. Die controles vinden jaarlijks in ten minste 10 % van de erkende installateurs en werkplaatsen plaats.
4.
De lidstaten en hun bevoegde autoriteiten nemen passende maatregelen om belangenconflicten tussen installateurs of werkplaatsen en vervoersondernemingen te voorkomen. In het bijzonder, wanneer sprake is van ernstig risico op belangenconflict, worden aanvullende specifieke maatregelen genomen om ervoor te zorgen dat de installateur of de werkplaats aan de bepalingen van deze verordening voldoet.
```

### eu-tachograph-regulation-165-2014 p-0ea0fb9729258b33f787ddd2 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000d, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0001)

```text
▼M2
5.
De bevoegde autoriteiten van de lidstaten publiceren de lijsten van erkende werkplaatsen en de aan hen afgegeven kaarten op een voor het publiek toegankelijke website, en zorgen ervoor dat die lijsten waar nodig worden geactualiseerd.
De Commissie publiceert de lijst van die nationale websites ook op haar website.
▼B
6.
De bevoegde autoriteiten trekken, tijdelijk of definitief, de erkenning in van installateurs, werkplaatsen en voertuigfabrikanten die niet voldoen aan de hun bij deze verordening opgelegde verplichtingen.
```

### eu-tachograph-regulation-165-2014 p-88d6af229c06efae5dd03e33 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0001)

```text
Artikel 25
Werkplaatskaarten
1.
De geldigheidsduur van de werkplaatskaart is ten hoogste één jaar. In geval van verlenging ziet de bevoegde autoriteit erop toe dat de installateur, werkplaats of voertuigfabrikant voldoet aan de in artikel 24, lid 2, bepaalde criteria.
2.
De bevoegde autoriteit vernieuwt de werkplaatskaart binnen 15 werkdagen na ontvangst van een geldig verzoek daartoe en van alle noodzakelijke documentatie. In geval van beschadiging, defect, verlies of diefstal van de werkplaatskaart wordt door de bevoegde autoriteit, binnen vijf werkdagen na ontvangst van een gemotiveerd verzoek, een nieuwe kaart verstrekt. De bevoegde autoriteiten die de kaart uitreiken, houden een register bij van de verloren, gestolen of defecte kaarten.
3.
Indien een lidstaat de in artikel 24 bedoelde erkenning van een installateur, werkplaats of voertuigfabrikant intrekt, trekt hij tevens de daarna uitgegeven werkplaatskaarten in.
4.
De lidstaten nemen alle noodzakelijke maatregelen om te voorkomen dat de aan de erkende installateur, werkplaats en voertuigfabrikanten verstrekte werkplaatskaarten worden vervalst.
HOOFDSTUK V
BESTUURDERSKAART
```

### eu-tachograph-regulation-165-2014 p-93c49f6942fd4bcef9ac5fa6 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0001)

```text
Artikel 26
Afgifte van de bestuurderskaart
1.
De bestuurderskaart wordt op verzoek van de bestuurder afgegeven door de bevoegde autoriteit van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft. Zij wordt binnen één maand na ontvangst van het verzoek en mits alle nodige documenten binnengekomen zijn, door de bevoegde autoriteit afgegeven.
2.
In dit artikel wordt onder „gewone verblijfplaats” verstaan, de plaats waar een natuurlijke persoon gewoonlijk, dat wil zeggen ten minste 185 dagen per kalenderjaar, verblijft omdat hij daar persoonlijk en beroepsmatig mee verbonden is, of omdat hij er niet beroepsmatig mee verbonden is, doch wel in persoonlijk opzicht kennelijk sterke banden mee heeft.
De gewone verblijfplaats van een natuurlijke persoon die beroepsmatig verbonden is met een andere plaats dan die waar hij in persoonlijk opzicht mee verbonden is en die dientengevolge afwisselend in twee of meer lidstaten verblijft, wordt geacht de plaats te zijn waarmee hij in persoonlijk opzicht verbonden is, op voorwaarde dat hij er regelmatig terugkeert. Deze laatste voorwaarde vervalt ingeval de betrokkene in een lidstaat verblijft om een opdracht van bepaalde duur te vervullen.
3.
De gewone verblijfplaats van de bestuurder wordt aangetoond met passende middelen, met name zijn identiteitskaart of een andere legitimatie. De bevoegde autoriteiten van de lidstaat waar de bestuurderskaart is afgegeven, kunnen, in geval van twijfel aangaande de juistheid van een verklaring inzake de gewone verblijfplaats, of met het oog op specifieke controles, om aanvullende inlichtingen of bewijsstukken verzoeken.
4.
De lidstaten kunnen op goede gronden en in uitzonderlijke gevallen een tijdelijke, niet-vernieuwbare bestuurderskaart afgeven voor een termijn van ten hoogste 185 dagen aan een bestuurder die niet zijn gewone verblijfplaats heeft in een lidstaat of een staat die partij is bij AETR-overeenkomst, op voorwaarde dat tussen de bestuurder en een in de lidstaat van afgifte gevestigde vervoersonderneming een arbeidsrechtelijke verhouding bestaat, en, voor zover Verordening (EG) nr. 1072/2009 van het Europees Parlement en de Raad ( 11 ) van toepassing is, over een bestuurdersattest in de zin van die verordening voorlegt.
Op basis van door de lidstaten verstrekte gegevens ziet de Commissie nauwlettend toe op de toepassing van dit lid. De Commissie doet iedere twee jaar verslag van haar bevindingen aan het Europees Parlement en de Raad en gaat met name na of de tijdelijke bestuurderskaarten negatieve effecten hebben op de arbeidsmarkt en of de tijdelijke kaarten gewoonlijk worden uitgegeven aan genoemde bestuurders bij meer dan één gelegenheid. De Commissie kan een passend wetgevingsvoorstel maken om dit lid te herzien.
5.
De bevoegde autoriteiten van de lidstaat van afgifte nemen passende maatregelen om zich ervan te vergewissen dat een aanvrager niet reeds houder is van een geldige bestuurderskaart en personaliseren de bestuurderskaart en zorgen ervoor dat de gegevens zichtbaar en nauwkeurig zijn.
6.
De bestuurderskaart is ten hoogste vijf jaar geldig.
7.
Een geldige bestuurderskaart wordt uitsluitend ingetrokken of geschorst als de bevoegde autoriteiten van een lidstaat vaststellen dat de kaart is vervalst of de bestuurder een kaart gebruikt waarvan hij niet de houder is, of dat de kaart is verkregen aan de hand van valse verklaringen en/of vervalste documenten. Indien de kaart door een andere lidstaat dan de lidstaat van afgifte wordt geschorst of ingetrokken, zendt de lidstaat die de kaart schorst of intrekt deze met opgave van redenen zo spoedig mogelijk terug naar de autoriteiten van de lidstaat van afgifte. Indien terugzending van de kaart vermoedelijk meer dan twee weken in beslag neemt, deelt de lidstaat die de kaart schorst of intrekt de lidstaat van afgifte binnen die termijn de redenen voor de schorsing of de intrekking mee.
▼M1
7 bis.
```

