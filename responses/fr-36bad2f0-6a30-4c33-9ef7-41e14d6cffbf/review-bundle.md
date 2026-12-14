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
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 209a072319a487b16472bfba49b78b6533bac7e7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.8,
  "detail": "run by the remote factory executor at 209a072319a487b16472bfba49b78b6533bac7e7"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000007

- inputSha256: `67cbed2c8358229f23d2109cdb61fe23b1ff2c57161c7e65a1e9742e4bd096a0`
- dependencyDigests: `{}`
- passages: p-a290cdeb6720ac1966c51ff3 (context), p-a9b65c6ec9719ac8c8ab3f92 (cited), p-4b9f36719eadb8d0b2521d03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000007","kind":"definition","title":"VLAREM archived environmental quality standards territory","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9b65c6ec9719ac8c8ab3f92","quote":"§ 1. De in dit deel vastgestelde milieukwaliteitsnormen bepalen, tenzij uitdrukkelijk anders aangegeven, de kwaliteitseisen waaraan het betrokken onderdeel van het milieu in heel het Vlaamse Gewest moet voldoen."}],"actor":{"text":"Environmental component addressed by part 2.","evidenceIds":["e1"]},"action":{"text":"Quality standards apply across the Flemish Region unless otherwise indicated.","evidenceIds":["e1"]},"exceptions":[{"text":"Express contrary provision.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000009

- inputSha256: `78fe89e3cef3260a8e3c0db6ff06904bc55d0ce283429f4c74c3a6aebafc182d`
- dependencyDigests: `{}`
- passages: p-da61c8f00bf927f7bcbc6c11 (context), p-c462901c78f480a5c0c5d1bb (cited), p-e48b40d80accd9d9809b12ba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000009","kind":"obligation","title":"VLAREM archived smog emission mitigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c462901c78f480a5c0c5d1bb","quote":"Maatregelen bij smog\nGedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:\n1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;\n2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;\n3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;\n4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan."}],"actor":{"text":"Operator of installation referred to in article 4.4.5.1.","evidenceIds":["e1"]},"action":{"text":"Take all possible measures to minimise pollution emissions during temporary elevated pollution.","evidenceIds":["e1"]},"conditions":[{"text":"Unfavourable meteorological conditions and elevated air pollution.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000010

- inputSha256: `ec79da29326f0c58efc8ab5e88bdd2c2ce307311df1cf346d0a90814e3c3e4bc`
- dependencyDigests: `{}`
- passages: p-cc1edb91d0521585de39fe60 (context), p-5fa8e4ff17fe098aee9c9b2f (cited), p-920af34b715216ac1b42a88e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000010","kind":"deadline","title":"VLAREM archived experiment advance notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5fa8e4ff17fe098aee9c9b2f","quote":"De datum en de aard van ieder experiment moet minstens één week op voorhand gemeld worden aan de toezichthoudende overheid. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]"}],"actor":{"text":"Operator conducting experiment covered by article 5.2.3bis.2.2.","evidenceIds":["e1"]},"action":{"text":"Notify supervisory authority of date and nature of each experiment.","evidenceIds":["e1"]},"timing":[{"text":"At least one week beforehand.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000011

- inputSha256: `a0d090ef796732cdc6772469f172d284a77ffbeb8c27b3371ad1df5e920a3465`
- dependencyDigests: `{}`
- passages: p-11f2cb39cdf57584964c7aad (context), p-3a10c6297f73ff6c6d3f2a16 (cited), p-1f3aa5cf59605956421f68a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000011","kind":"obligation","title":"VLAREM archived landfill siting and design","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3a10c6297f73ff6c6d3f2a16","quote":"[§ 1. Een stortplaats moet qua ligging en ontwerp voldoen aan de noodzakelijke voorwaarden ter voorkoming van verontreiniging van bodem, grondwater of oppervlaktewater, alsmede aan de voorwaarden waarmee een doeltreffende opvang van percolaat wordt gewaarborgd in de gevallen en volgens de voorschriften zoals verder voorzien. De bescherming van bodem, grondwater en oppervlaktewater moet gedurende de exploitatiefase worden gewaarborgd door de combinatie van een geologische barrière en een bodemafdichting en gedurende de na-zorgfase of na de sluiting door een combinatie van een geologische barrière en een isolerende deklaag. De geologische barrière wordt bepaald door de geologische en hydrogeologische gesteldheid onder en in de nabijheid van de stortplaats, die een dusdanige retentiecapaciteit moet hebben dat potentieel gevaar voor bodem en grondwater wordt voorkomen."}],"actor":{"text":"Operator or designer of covered landfill.","evidenceIds":["e1"]},"action":{"text":"Site and design landfill to prevent soil and water pollution and ensure effective leachate capture under prescribed cases.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000018

- inputSha256: `091db5990e9f066b16a3b17b6d2f3f1257b636421482e147da804ea0d29d4036`
- dependencyDigests: `{}`
- passages: p-bb7256d6c8feda7d253c82e4 (context), p-e13b3a949dc3ca8a10e5c902 (cited), p-28cbb781a82f7a0a7fb645b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000018","kind":"obligation","title":"VLAREM archived permanent manure storage closure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e13b3a949dc3ca8a10e5c902","quote":"Bij definitieve buitengebruikstelling van een mestopslagplaats dient deze volledig leeggemaakt. Hierbij worden de nodige maatregelen getroffen inzake explosiebeveiliging en voorkoming van bodem-, oppervlakte- en grondwaterverontreiniging."}],"actor":{"text":"Party permanently decommissioning manure storage.","evidenceIds":["e1"]},"action":{"text":"Empty the storage completely and take explosion and pollution prevention measures.","evidenceIds":["e1"]},"conditions":[{"text":"Permanent decommissioning.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000026

- inputSha256: `e885a81b13b78e1c31ebd5887b4e9c053f9996ddc24585805959ec5dfceb7336`
- dependencyDigests: `{}`
- passages: p-5af6cfb3d03e79ae17c7e034 (context), p-303e22ebaae68b0d9f36b0b8 (cited), p-b7e54881b080186d47e31de4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000026","kind":"deadline","title":"VLAREM archived dry-cleaning machine annual service","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-303e22ebaae68b0d9f36b0b8","quote":"[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd."}],"actor":{"text":"Operator of covered textile-cleaning machine.","evidenceIds":["e1"]},"action":{"text":"Ensure thorough maintenance and inspection.","evidenceIds":["e1"]},"timing":[{"text":"At least annually.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000027

- inputSha256: `6dc410b7c336b30e958bdbe9e0057aa5e86a0878e6df76ee15f253dd5099b660`
- dependencyDigests: `{}`
- passages: p-303e22ebaae68b0d9f36b0b8 (context), p-b7e54881b080186d47e31de4 (cited), p-ea97776fc408fac88d796327 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000027","kind":"deadline","title":"VLAREM archived dry-cleaning machine weekly leak checks","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b7e54881b080186d47e31de4","quote":"§ 2. Wekelijks moet elke reinigingsmachine op lek­ken gecontroleerd worden.\nDie kwalitatieve meting moet gebeuren met een draag­baar elektronisch lekzoektoestel."}],"actor":{"text":"Operator of covered cleaning machine.","evidenceIds":["e1"]},"action":{"text":"Check for leaks using portable electronic leak detector.","evidenceIds":["e1"]},"timing":[{"text":"Weekly.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000028

- inputSha256: `24d0f6f36fe1e24120bc91b524157c95f083b2354a41de7ed9ff3dc9381abf1d`
- dependencyDigests: `{}`
- passages: p-b7e54881b080186d47e31de4 (context), p-ea97776fc408fac88d796327 (cited), p-3b91de74d0deebbff439b449 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000028","kind":"obligation","title":"VLAREM archived dry-cleaning logbook retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea97776fc408fac88d796327","quote":"§ 3. De exploitant registreert alle storingen, calami­teiten en de resultaten van de voorgeschreven metin­gen en controles van de machines, zoals bepaald in dit artikel, in een logboek. Dat logboek wordt voor een periode van minstens 5 jaar na de laatste regis­tratie bewaard en ter inzage van de toezichthoudende overheid gehouden. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004)]"}],"actor":{"text":"Operator of covered textile-cleaning installation.","evidenceIds":["e1"]},"action":{"text":"Record disruptions, incidents, prescribed measurements and controls; keep log available to authority.","evidenceIds":["e1"]},"timing":[{"text":"At least five years after last entry.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000029

- inputSha256: `b4b694c1b8714947c43d481a1ee4fc904b4fe748d51dcb5df16fa2aca4e57552`
- dependencyDigests: `{}`
- passages: p-ea97776fc408fac88d796327 (context), p-3b91de74d0deebbff439b449 (cited), p-f8f7015df33a2b48f3c79199 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000029","kind":"obligation","title":"VLAREM archived dry-cleaning drainage closure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b91de74d0deebbff439b449","quote":"[§ 1. Als de ruimtes waarin zich tex­tielrei­nigingsmachines bevinden, uitgerust zijn met een goot of afvoerput moet die goot of afvoerput hermetisch afgesloten zijn tijdens de droogreinigings­activiteiten."}],"actor":{"text":"Operator of covered dry-cleaning room with drain or gutter.","evidenceIds":["e1"]},"action":{"text":"Hermetically close drain or gutter during dry-cleaning activities.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000030

- inputSha256: `ce6ccaef0c3615bf218e4ac185ee8e89186720f330825c8c06ec1e95cf2fccf4`
- dependencyDigests: `{}`
- passages: p-3b91de74d0deebbff439b449 (context), p-f8f7015df33a2b48f3c79199 (cited), p-8dcdf78ef133e1eddc58e6b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000030","kind":"obligation","title":"VLAREM archived solvent vapour pipe construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8f7015df33a2b48f3c79199","quote":"§ 2. Leidingen die tetrachlooretheendampen kunnen bevatten, moeten gasdicht zijn uitgevoerd en van een materiaal zijn dat bestand is tegen tetrachlooretheen­dampen."}],"actor":{"text":"Party responsible for pipes that may contain tetrachloroethylene vapours.","evidenceIds":["e1"]},"action":{"text":"Construct gas-tight pipes from material resistant to the vapours.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000031

- inputSha256: `a800c7c9dec16c3a48be1d950a6ad901c79530449b68d37e97d14e90d9a70915`
- dependencyDigests: `{}`
- passages: p-8dcdf78ef133e1eddc58e6b9 (context), p-a2194a96fb76d17f33f682f5 (cited), p-d22c8a5d97dfd38b3af9aef5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000031","kind":"obligation","title":"VLAREM archived solvent room floor construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a2194a96fb76d17f33f682f5","quote":"§ 4. De vloer van lokalen waar oplosmiddel in vloeiba­re vorm aanwezig is, moet vloeistofdicht en oplosmid­delbestendig uitgevoerd worden."}],"actor":{"text":"Party responsible for rooms containing liquid solvent.","evidenceIds":["e1"]},"action":{"text":"Construct liquid-tight solvent-resistant floors.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000032

- inputSha256: `16acf59df1ef45c333c87d5e86500aabf15eee4ceef94e083fbd53eba3ccdfb2`
- dependencyDigests: `{}`
- passages: p-a2194a96fb76d17f33f682f5 (context), p-d22c8a5d97dfd38b3af9aef5 (cited), p-dfaa317b901e488ed384be4e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000032","kind":"prohibition","title":"VLAREM archived dry-cleaning smoking prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d22c8a5d97dfd38b3af9aef5","quote":"§ 5. Het is verboden te roken in ruimtes waar reini­gings­machines staan, voorontvlekking plaatsvindt of oplosmiddel opgeslagen wordt."}],"actor":{"text":"Persons in covered cleaning, stain-removal or solvent storage rooms.","evidenceIds":["e1"]},"action":{"text":"Do not smoke in those rooms.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-a290cdeb6720ac1966c51ff3 (context by lk-7016b71a)

```text
ART. 2.1.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-a9b65c6ec9719ac8c8ab3f92 (cited by lk-7016b71a)

```text
§ 1. De in dit deel vastgestelde milieukwaliteitsnormen bepalen, tenzij uitdrukkelijk anders aangegeven, de kwaliteitseisen waaraan het betrokken onderdeel van het milieu in heel het Vlaamse Gewest moet voldoen.
```

### flemish-vlarem-ii-1995 p-4b9f36719eadb8d0b2521d03 (context by lk-7016b71a)

```text
§ 2. De in dit deel opgenomen beleidstaken hebben betrekking op een aantal van de taken die de overheid moet waarnemen om de gestelde kwaliteitsnormen te handhaven of te realiseren (zoals op het vlak van het vergunningen-beleid), op gegevensinventarisatie, op informatieverstrekking en op communicatie aan de EU-commissie of aan andere lid-staten.
```

### flemish-vlarem-ii-1995 p-da61c8f00bf927f7bcbc6c11 (context by lk-7016b71a)

```text
ART. 4.4.1.2. (vanaf )
In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:
a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]
b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;
c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht.
```

### flemish-vlarem-ii-1995 p-c462901c78f480a5c0c5d1bb (cited by lk-7016b71a)

```text
ART. 4.4.5.2. (vanaf )
Maatregelen bij smog
Gedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:
1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;
2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;
3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;
4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan.
```

### flemish-vlarem-ii-1995 p-e48b40d80accd9d9809b12ba (context by lk-7016b71a)

```text
ART. 4.4.5.4. (vanaf )
Alarmfase
```

### flemish-vlarem-ii-1995 p-cc1edb91d0521585de39fe60 (context by lk-7016b71a)

```text
ART. 5.2.3bis.2.1. (vanaf )
Deze voorwaarden zijn van toepassing op inrichtingen, ingedeeld volgens rubriek 2.3.4.3 van de indelingslijst. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-5fa8e4ff17fe098aee9c9b2f (cited by lk-7016b71a)

```text
ART. 5.2.3bis.2.2. (vanaf )
De datum en de aard van ieder experiment moet minstens één week op voorhand gemeld worden aan de toezichthoudende overheid. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-920af34b715216ac1b42a88e (context by lk-7016b71a)

```text
ART. 5.2.3bis.3.2. (vanaf )
De exploitant van de installatie treft in samenhang met de aflevering en inontvangst-neming van de krengen alle nodige voorzorgsmaatregelen om negatieve gevolgen voor het milieu, in het bijzonder de verontreiniging van lucht, bodem, oppervlaktewater en grondwater, alsmede stankoverlast en geluidshinder, en directe risico's voor de menselijke gezondheid te voorkomen of, voor zover dat haalbaar is, te beperken. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-11f2cb39cdf57584964c7aad (context by lk-7016b71a)

```text
ART. 5.2.4.0.2. (vanaf )
[Kosten van het storten
De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats:
- alle kosten voor de inrichting en de exploitatie van de stortplaats;
- de kosten voor het stellen van de financiële zeker­heid;
- de kosten voor het sluiten en de nazorg. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001)]
```

### flemish-vlarem-ii-1995 p-3a10c6297f73ff6c6d3f2a16 (cited by lk-7016b71a)

```text
ART. 5.2.4.3.1. (vanaf )
[§ 1. Een stortplaats moet qua ligging en ontwerp voldoen aan de noodzakelijke voorwaarden ter voorkoming van verontreiniging van bodem, grondwater of oppervlaktewater, alsmede aan de voorwaarden waarmee een doeltreffende opvang van percolaat wordt gewaarborgd in de gevallen en volgens de voorschriften zoals verder voorzien. De bescherming van bodem, grondwater en oppervlaktewater moet gedurende de exploitatiefase worden gewaarborgd door de combinatie van een geologische barrière en een bodemafdichting en gedurende de na-zorgfase of na de sluiting door een combinatie van een geologische barrière en een isolerende deklaag. De geologische barrière wordt bepaald door de geologische en hydrogeologische gesteldheid onder en in de nabijheid van de stortplaats, die een dusdanige retentiecapaciteit moet hebben dat potentieel gevaar voor bodem en grondwater wordt voorkomen.
```

### flemish-vlarem-ii-1995 p-1f3aa5cf59605956421f68a5 (context by lk-7016b71a)

```text
§ 2. Het storten van afvalstoffen mag slechts worden begonnen nadat de toezichthoudende overheid het terrein heeft geïnspecteerd en zich ervan heeft vergewist dat het voldoet aan de desbetreffende voorwaarden van de vergunning. De voormelde vaststellingen worden schriftelijk vastgelegd in het proces-verbaal houdende oplevering van de stortplaats en uitdrukkelijke toelating tot het beginnen van de stortactiviteiten. Een en ander doet op geen enkele wijze af aan de verantwoordelijkheid van de exploitant uit hoofde van de vergunningsvoorwaarden. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-bb7256d6c8feda7d253c82e4 (context by lk-7016b71a)

```text
ART. 5.9.9.1. (vanaf )
De exploitant zorgt voor de goede staat van de inrichting inzonderheid van de stallen, opslag-plaatsen voor dierlijke mest en mengmest en toebehoren, door een regelmatig onderhoud en controle.
```

### flemish-vlarem-ii-1995 p-e13b3a949dc3ca8a10e5c902 (cited by lk-7016b71a)

```text
ART. 5.9.9.3. (vanaf )
Bij definitieve buitengebruikstelling van een mestopslagplaats dient deze volledig leeggemaakt. Hierbij worden de nodige maatregelen getroffen inzake explosiebeveiliging en voorkoming van bodem-, oppervlakte- en grondwaterverontreiniging.
```

### flemish-vlarem-ii-1995 p-28cbb781a82f7a0a7fb645b0 (context by lk-7016b71a)

```text
ART. 5.9.11.2. (vanaf 2003-10-20)
De uitbating van de mestverwerkings- en mestbewerkingsinstallaties dient te voldoen aan de bepalingen vermeld onder artikel 5.28.3.4.2, 5.28.3.5.1, 5.28.3.5.2 en 5.28.3.5.3 (ing. B.V.R. 19 september 2003, art. 19, I: 20 oktober 2003)].
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (context by lk-7016b71a)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-303e22ebaae68b0d9f36b0b8 (cited by lk-7016b71a, lk-7016b71a)

```text
ART. 5.41.2.3. (vanaf )
[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd.
```

### flemish-vlarem-ii-1995 p-b7e54881b080186d47e31de4 (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
§ 2. Wekelijks moet elke reinigingsmachine op lek­ken gecontroleerd worden.
Die kwalitatieve meting moet gebeuren met een draag­baar elektronisch lekzoektoestel.
```

### flemish-vlarem-ii-1995 p-ea97776fc408fac88d796327 (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
§ 3. De exploitant registreert alle storingen, calami­teiten en de resultaten van de voorgeschreven metin­gen en controles van de machines, zoals bepaald in dit artikel, in een logboek. Dat logboek wordt voor een periode van minstens 5 jaar na de laatste regis­tratie bewaard en ter inzage van de toezichthoudende overheid gehouden. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004)]
```

### flemish-vlarem-ii-1995 p-3b91de74d0deebbff439b449 (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
ART. 5.41.2.4. (vanaf )
[§ 1. Als de ruimtes waarin zich tex­tielrei­nigingsmachines bevinden, uitgerust zijn met een goot of afvoerput moet die goot of afvoerput hermetisch afgesloten zijn tijdens de droogreinigings­activiteiten.
```

### flemish-vlarem-ii-1995 p-f8f7015df33a2b48f3c79199 (cited by lk-7016b71a, lk-7016b71a)

```text
§ 2. Leidingen die tetrachlooretheendampen kunnen bevatten, moeten gasdicht zijn uitgevoerd en van een materiaal zijn dat bestand is tegen tetrachlooretheen­dampen.
```

### flemish-vlarem-ii-1995 p-8dcdf78ef133e1eddc58e6b9 (context by lk-7016b71a, lk-7016b71a)

```text
§ 3. Elke reinigingsmachine heeft een opvangbak die hittebestendig, onbrandbaar en geschikt is voor de opvang van het oplosmiddel. Het volume van deze opvangbak moet minstens gelijk zijn aan de helft van de inhoud van de reservoirs of aan de inhoud van het grootste reser­voir, als de inhoud van het grootste reser­voir groter is dan de helft van de inhoud van alle reser­voirs. Deze opvangbak moet duidelijk afhel­len naar een goed zichtbare plaats, zodat een visuele controle van mogelijk uitgelo­pen oplosmiddel steeds mogelijk is. De opvangbak moet ook een druip­zone voor de machine en een behandelingsruimte achter de machine omvatten. De behandelingsruimte achter de machine moet vol­doende groot zijn zodat alle in gebruik zijnde hulpmid­delen en recipiënten voor contactwater erin opgesteld kunnen worden.
```

### flemish-vlarem-ii-1995 p-a2194a96fb76d17f33f682f5 (cited by lk-7016b71a, lk-7016b71a)

```text
§ 4. De vloer van lokalen waar oplosmiddel in vloeiba­re vorm aanwezig is, moet vloeistofdicht en oplosmid­delbestendig uitgevoerd worden.
```

### flemish-vlarem-ii-1995 p-d22c8a5d97dfd38b3af9aef5 (cited by lk-7016b71a, lk-7016b71a)

```text
§ 5. Het is verboden te roken in ruimtes waar reini­gings­machines staan, voorontvlekking plaatsvindt of oplosmiddel opgeslagen wordt.
```

### flemish-vlarem-ii-1995 p-dfaa317b901e488ed384be4e (context by lk-7016b71a)

```text
§ 6. Machines mogen enkel bediend worden door de exploitant of door de schriftelijk door hem aangestel­de personen die de noodzakelijke opleiding gekregen heb­ben, en die ook alle instructies hebben gekregen met betrek­king tot hun verplichtingen in verband met de controle van de machine en van de emissies in het milieu. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004)]
```

