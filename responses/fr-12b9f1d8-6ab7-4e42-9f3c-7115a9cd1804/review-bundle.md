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
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 188db5b8b1583c4389ee0ed095fa7843f45e8a08"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 188db5b8b1583c4389ee0ed095fa7843f45e8a08"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000026

- inputSha256: `e885a81b13b78e1c31ebd5887b4e9c053f9996ddc24585805959ec5dfceb7336`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (cited), flemish-vlarem-ii-1995/p-b7e54881b080186d47e31de4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000026","kind":"deadline","title":"VLAREM archived dry-cleaning machine annual service","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-303e22ebaae68b0d9f36b0b8","quote":"[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd."}],"actor":{"text":"Operator of covered textile-cleaning machine.","evidenceIds":["e1"]},"action":{"text":"Ensure thorough maintenance and inspection.","evidenceIds":["e1"]},"timing":[{"text":"At least annually.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000027

- inputSha256: `6dc410b7c336b30e958bdbe9e0057aa5e86a0878e6df76ee15f253dd5099b660`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995/p-b7e54881b080186d47e31de4 (cited), flemish-vlarem-ii-1995/p-ea97776fc408fac88d796327 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000027","kind":"deadline","title":"VLAREM archived dry-cleaning machine weekly leak checks","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b7e54881b080186d47e31de4","quote":"§ 2. Wekelijks moet elke reinigingsmachine op lek­ken gecontroleerd worden.\nDie kwalitatieve meting moet gebeuren met een draag­baar elektronisch lekzoektoestel."}],"actor":{"text":"Operator of covered cleaning machine.","evidenceIds":["e1"]},"action":{"text":"Check for leaks using portable electronic leak detector.","evidenceIds":["e1"]},"timing":[{"text":"Weekly.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000028

- inputSha256: `24d0f6f36fe1e24120bc91b524157c95f083b2354a41de7ed9ff3dc9381abf1d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b7e54881b080186d47e31de4 (context), flemish-vlarem-ii-1995/p-ea97776fc408fac88d796327 (cited), flemish-vlarem-ii-1995/p-3b91de74d0deebbff439b449 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000028","kind":"obligation","title":"VLAREM archived dry-cleaning logbook retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea97776fc408fac88d796327","quote":"§ 3. De exploitant registreert alle storingen, calami­teiten en de resultaten van de voorgeschreven metin­gen en controles van de machines, zoals bepaald in dit artikel, in een logboek. Dat logboek wordt voor een periode van minstens 5 jaar na de laatste regis­tratie bewaard en ter inzage van de toezichthoudende overheid gehouden. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004)]"}],"actor":{"text":"Operator of covered textile-cleaning installation.","evidenceIds":["e1"]},"action":{"text":"Record disruptions, incidents, prescribed measurements and controls; keep log available to authority.","evidenceIds":["e1"]},"timing":[{"text":"At least five years after last entry.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000029

- inputSha256: `b4b694c1b8714947c43d481a1ee4fc904b4fe748d51dcb5df16fa2aca4e57552`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ea97776fc408fac88d796327 (context), flemish-vlarem-ii-1995/p-3b91de74d0deebbff439b449 (cited), flemish-vlarem-ii-1995/p-f8f7015df33a2b48f3c79199 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000029","kind":"obligation","title":"VLAREM archived dry-cleaning drainage closure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b91de74d0deebbff439b449","quote":"[§ 1. Als de ruimtes waarin zich tex­tielrei­nigingsmachines bevinden, uitgerust zijn met een goot of afvoerput moet die goot of afvoerput hermetisch afgesloten zijn tijdens de droogreinigings­activiteiten."}],"actor":{"text":"Operator of covered dry-cleaning room with drain or gutter.","evidenceIds":["e1"]},"action":{"text":"Hermetically close drain or gutter during dry-cleaning activities.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000032

- inputSha256: `16acf59df1ef45c333c87d5e86500aabf15eee4ceef94e083fbd53eba3ccdfb2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2194a96fb76d17f33f682f5 (context), flemish-vlarem-ii-1995/p-d22c8a5d97dfd38b3af9aef5 (cited), flemish-vlarem-ii-1995/p-dfaa317b901e488ed384be4e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000032","kind":"prohibition","title":"VLAREM archived dry-cleaning smoking prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d22c8a5d97dfd38b3af9aef5","quote":"§ 5. Het is verboden te roken in ruimtes waar reini­gings­machines staan, voorontvlekking plaatsvindt of oplosmiddel opgeslagen wordt."}],"actor":{"text":"Persons in covered cleaning, stain-removal or solvent storage rooms.","evidenceIds":["e1"]},"action":{"text":"Do not smoke in those rooms.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000078

- inputSha256: `c44c29b45e7f5d4fc701b31903a26e8540977b559b7963543c47f7bdcc8ea35d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f8f7015df33a2b48f3c79199 (context), flemish-vlarem-ii-1995/p-8dcdf78ef133e1eddc58e6b9 (cited), flemish-vlarem-ii-1995/p-a2194a96fb76d17f33f682f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000078","kind":"obligation","title":"VLAREM archived Dry-cleaning solvent containment tray","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dcdf78ef133e1eddc58e6b9","quote":"§ 3. Elke reinigingsmachine heeft een opvangbak die hittebestendig, onbrandbaar en geschikt is voor de opvang van het oplosmiddel. Het volume van deze opvangbak moet minstens gelijk zijn aan de helft van de inhoud van de reservoirs of aan de inhoud van het grootste reser­voir, als de inhoud van het grootste reser­voir groter is dan de helft van de inhoud van alle reser­voirs. Deze opvangbak moet duidelijk afhel­len naar een goed zichtbare plaats, zodat een visuele controle van mogelijk uitgelo­pen oplosmiddel steeds mogelijk is. De opvangbak moet ook een druip­zone voor de machine en een behandelingsruimte achter de machine omvatten. De behandelingsruimte achter de machine moet vol­doende groot zijn zodat alle in gebruik zijnde hulpmid­delen en recipiënten voor contactwater erin opgesteld kunnen worden."}],"actor":{"text":"Dry-cleaning operator","evidenceIds":["e1"]},"action":{"text":"Provide a heat-resistant noncombustible solvent-compatible containment tray of the required capacity and layout.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (context by lk-7016b71a-2f4a-42a2-af92-000000000026)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-303e22ebaae68b0d9f36b0b8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000026, lk-7016b71a-2f4a-42a2-af92-000000000027)

```text
ART. 5.41.2.3. (vanaf )
[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd.
```

### flemish-vlarem-ii-1995 p-b7e54881b080186d47e31de4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000026, lk-7016b71a-2f4a-42a2-af92-000000000027, lk-7016b71a-2f4a-42a2-af92-000000000028)

```text
§ 2. Wekelijks moet elke reinigingsmachine op lek­ken gecontroleerd worden.
Die kwalitatieve meting moet gebeuren met een draag­baar elektronisch lekzoektoestel.
```

### flemish-vlarem-ii-1995 p-ea97776fc408fac88d796327 (cited by lk-7016b71a-2f4a-42a2-af92-000000000027, lk-7016b71a-2f4a-42a2-af92-000000000028, lk-7016b71a-2f4a-42a2-af92-000000000029)

```text
§ 3. De exploitant registreert alle storingen, calami­teiten en de resultaten van de voorgeschreven metin­gen en controles van de machines, zoals bepaald in dit artikel, in een logboek. Dat logboek wordt voor een periode van minstens 5 jaar na de laatste regis­tratie bewaard en ter inzage van de toezichthoudende overheid gehouden. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004)]
```

### flemish-vlarem-ii-1995 p-3b91de74d0deebbff439b449 (cited by lk-7016b71a-2f4a-42a2-af92-000000000028, lk-7016b71a-2f4a-42a2-af92-000000000029)

```text
ART. 5.41.2.4. (vanaf )
[§ 1. Als de ruimtes waarin zich tex­tielrei­nigingsmachines bevinden, uitgerust zijn met een goot of afvoerput moet die goot of afvoerput hermetisch afgesloten zijn tijdens de droogreinigings­activiteiten.
```

### flemish-vlarem-ii-1995 p-f8f7015df33a2b48f3c79199 (context by lk-7016b71a-2f4a-42a2-af92-000000000029, lk-7016b71a-2f4a-42a2-af92-000000000078)

```text
§ 2. Leidingen die tetrachlooretheendampen kunnen bevatten, moeten gasdicht zijn uitgevoerd en van een materiaal zijn dat bestand is tegen tetrachlooretheen­dampen.
```

### flemish-vlarem-ii-1995 p-a2194a96fb76d17f33f682f5 (context by lk-7016b71a-2f4a-42a2-af92-000000000032, lk-7016b71a-2f4a-42a2-af92-000000000078)

```text
§ 4. De vloer van lokalen waar oplosmiddel in vloeiba­re vorm aanwezig is, moet vloeistofdicht en oplosmid­delbestendig uitgevoerd worden.
```

### flemish-vlarem-ii-1995 p-d22c8a5d97dfd38b3af9aef5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000032)

```text
§ 5. Het is verboden te roken in ruimtes waar reini­gings­machines staan, voorontvlekking plaatsvindt of oplosmiddel opgeslagen wordt.
```

### flemish-vlarem-ii-1995 p-dfaa317b901e488ed384be4e (context by lk-7016b71a-2f4a-42a2-af92-000000000032)

```text
§ 6. Machines mogen enkel bediend worden door de exploitant of door de schriftelijk door hem aangestel­de personen die de noodzakelijke opleiding gekregen heb­ben, en die ook alle instructies hebben gekregen met betrek­king tot hun verplichtingen in verband met de controle van de machine en van de emissies in het milieu. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004)]
```

### flemish-vlarem-ii-1995 p-8dcdf78ef133e1eddc58e6b9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000078)

```text
§ 3. Elke reinigingsmachine heeft een opvangbak die hittebestendig, onbrandbaar en geschikt is voor de opvang van het oplosmiddel. Het volume van deze opvangbak moet minstens gelijk zijn aan de helft van de inhoud van de reservoirs of aan de inhoud van het grootste reser­voir, als de inhoud van het grootste reser­voir groter is dan de helft van de inhoud van alle reser­voirs. Deze opvangbak moet duidelijk afhel­len naar een goed zichtbare plaats, zodat een visuele controle van mogelijk uitgelo­pen oplosmiddel steeds mogelijk is. De opvangbak moet ook een druip­zone voor de machine en een behandelingsruimte achter de machine omvatten. De behandelingsruimte achter de machine moet vol­doende groot zijn zodat alle in gebruik zijnde hulpmid­delen en recipiënten voor contactwater erin opgesteld kunnen worden.
```

