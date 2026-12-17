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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-4d73521c-d58e-4211-8067-6f05146359c3

- inputSha256: `7f593048963718ee59869e88209cd5ac027dfa5b34f86885b9b44ca16d1a974b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ed1d7e72b8e18afafc2d8b8d (context), flemish-vlarem-ii-1995/p-2c556eeecbebdf4e631b0135 (cited), flemish-vlarem-ii-1995/p-8715f897616a558e7d5273fd (cited), flemish-vlarem-ii-1995/p-adee974d881f76337baa10bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d73521c-d58e-4211-8067-6f05146359c3","kind":"obligation","title":"VLAREM archived foil basin fencing and use restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2c556eeecbebdf4e631b0135","versionStart":"2019-10-01","quote":"Het foliebassin dient te worden omringd met een omheining of een gelijkwaardige beveiliging om te voorkomen dat personen in het foliebassin terechtkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8715f897616a558e7d5273fd","versionStart":"2019-10-01","quote":"Foliebassins en mestzakken mogen niet gebruikt worden voor de opslag van mengmest afkomstig van gevogelte."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8715f897616a558e7d5273fd","versionStart":"2019-10-01","quote":"Het gebruik van mixers om de inhoud van het foliebassin te mengen, is slechts toegelaten indien de mixer voorzien is van een beschermkooi."}],"actor":{"text":"Builder and user of a foil basin or manure bag.","evidenceIds":["e1","e2"]},"action":{"text":"Surround a foil basin with a fence or equivalent protection, do not store poultry slurry in foil basins or manure bags, and only use mixers fitted with a protective cage.","evidenceIds":["e1","e2","e3"]},"limitations":["Annex 5.28 sets 'regels van goed vakmanschap' for manure storage; how these rules are made binding (through chapter 5.28 or 5.9 and the permit) was not verified in this batch.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition rejected by Fable; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000007

- inputSha256: `67cbed2c8358229f23d2109cdb61fe23b1ff2c57161c7e65a1e9742e4bd096a0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a290cdeb6720ac1966c51ff3 (context), flemish-vlarem-ii-1995/p-a9b65c6ec9719ac8c8ab3f92 (cited), flemish-vlarem-ii-1995/p-4b9f36719eadb8d0b2521d03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000007","kind":"definition","title":"VLAREM archived environmental quality standards territory","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9b65c6ec9719ac8c8ab3f92","quote":"§ 1. De in dit deel vastgestelde milieukwaliteitsnormen bepalen, tenzij uitdrukkelijk anders aangegeven, de kwaliteitseisen waaraan het betrokken onderdeel van het milieu in heel het Vlaamse Gewest moet voldoen."}],"actor":{"text":"Environmental component addressed by part 2.","evidenceIds":["e1"]},"action":{"text":"Quality standards apply across the Flemish Region unless otherwise indicated.","evidenceIds":["e1"]},"exceptions":[{"text":"Express contrary provision.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000010

- inputSha256: `ec79da29326f0c58efc8ab5e88bdd2c2ce307311df1cf346d0a90814e3c3e4bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cc1edb91d0521585de39fe60 (context), flemish-vlarem-ii-1995/p-5fa8e4ff17fe098aee9c9b2f (cited), flemish-vlarem-ii-1995/p-920af34b715216ac1b42a88e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000010","kind":"deadline","title":"VLAREM archived experiment advance notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5fa8e4ff17fe098aee9c9b2f","quote":"De datum en de aard van ieder experiment moet minstens één week op voorhand gemeld worden aan de toezichthoudende overheid. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]"}],"actor":{"text":"Operator conducting experiment covered by article 5.2.3bis.2.2.","evidenceIds":["e1"]},"action":{"text":"Notify supervisory authority of date and nature of each experiment.","evidenceIds":["e1"]},"timing":[{"text":"At least one week beforehand.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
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

## lk-7016b71a-2f4a-42a2-af92-000000000042

- inputSha256: `58e789b0021d4704ad3efc7eace8dabe1f70018ddf611227590123cf9072618d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3ce4eae29028adb0add9c853 (context), flemish-vlarem-ii-1995/p-c174062e5b07f8af4264e05b (cited), flemish-vlarem-ii-1995/p-0ef173b0a81be784b12918ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000042","kind":"obligation","title":"VLAREM archived containment pit emptying","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c174062e5b07f8af4264e05b","quote":"§ 3. De opvangputten en de afzonderlijke opvangin­richtingen van de gecom­partimen­teerde opslag moe­ten regelmatig, en ten­minste na elke kalamiteit, ge­ledigd worden. De bekomen afval­stroom moet op een aan­gepaste manier verwij­derd worden."}],"actor":{"text":"Operator of covered compartmentalised storage.","evidenceIds":["e1"]},"action":{"text":"Empty containment pits regularly and at least after every incident; remove resulting waste appropriately.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000044

- inputSha256: `f438722624b5b2771c44741a8d872f69cc1e6f57e0a70e6f695f3c1549444027`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9c4ae9cc0c7da38292741a63 (context), flemish-vlarem-ii-1995/p-49daffc1c7d3019685fb0d13 (cited), flemish-vlarem-ii-1995/p-5e2d1913d574576e538f2e48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000044","kind":"obligation","title":"VLAREM archived filling floor and drainage safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49daffc1c7d3019685fb0d13","quote":"§ 3. De vullingsvloer dient geheel horizontaal te zijn en mag geen verbin­dingen met een lager gelegen lokaal hebben. De openingen van de mangaten en van de riolerings­putten zijn voor­zien van goed pas­sen­de volle deksels. Iedere rioolopening en iedere verbin­ding van de rio­lering van het vulcen­trum met de riolering erbui­ten zijn voorzien van doeltreffende luchtaf­snij­ders."}],"actor":{"text":"Party responsible for covered filling floor.","evidenceIds":["e1"]},"action":{"text":"Ensure horizontal floor, no connections to lower rooms, suitable covers and effective air traps on sewer openings and connections.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000045

- inputSha256: `2dc26a4a7ffb787c824cb0511ed7fc858ba59e93be116c06d9c1486c37a8db58`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-49daffc1c7d3019685fb0d13 (context), flemish-vlarem-ii-1995/p-5e2d1913d574576e538f2e48 (cited), flemish-vlarem-ii-1995/p-8d21f5c966161a61a523646b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000045","kind":"obligation","title":"VLAREM archived filling floor cleanliness","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e2d1913d574576e538f2e48","quote":"§ 4. De vullingsvloer dient in voortdurende staat van rein­heid gehouden en dient volkomen ontdaan van overblijfsels van lompen, papier, hout, droog gras of andere brandbare elemen­ten."}],"actor":{"text":"Operator of covered filling floor.","evidenceIds":["e1"]},"action":{"text":"Keep floor continuously clean and free from combustible remnants.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000046

- inputSha256: `3cfd9907bc39ad6e48248b9222c27c2278a72e6bf83a5162fca4822364ab5d9c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8d21f5c966161a61a523646b (context), flemish-vlarem-ii-1995/p-4eba319d286dc849dd181f2a (cited), flemish-vlarem-ii-1995/p-fc026732957521ad150359ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000046","kind":"obligation","title":"VLAREM archived filling operation supervision","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4eba319d286dc849dd181f2a","quote":"§ 1. Iedere toegang tot de in artikel 5.16.4.3.3. be­doelde omheinde zone, iedere beweging, ieder laden en los­sen van voertui­gen gebeurt onder toelating of onder het toezicht van de exploi­tant of een bevoeg­de persoon daartoe schrif­telijk aangewezen door de exploitant. Deze bevoegde persoon is vol­ledig op de hoogte van de maatregelen die in geval van brand of ander incident moeten getroffen worden en is tijdens alle vul-, laad- en losope­raties voort­durend aanwezig, om alle verrich­tin­gen in de inrichting te leiden."}],"actor":{"text":"Operator or competent person designated in writing.","evidenceIds":["e1"]},"action":{"text":"Supervise or authorise access, movements, loading and unloading; competent person knows emergency measures and is present during operations.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000047

- inputSha256: `a2693a7e09e0e2f093f81f4455a454762c98130b7adb282b6b9355b2f0ddbb9e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4eba319d286dc849dd181f2a (context), flemish-vlarem-ii-1995/p-fc026732957521ad150359ac (cited), flemish-vlarem-ii-1995/p-942ebcec335f664339c7979d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000047","kind":"prohibition","title":"VLAREM archived defective receptacle filling prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fc026732957521ad150359ac","quote":"§ 2. De recipiënten welke een dichtheidsdefect, een vervor­ming of welke bescha­diging ook vertonen die een risico inhouden mogen niet worden gevuld."}],"actor":{"text":"Party filling covered receptacles.","evidenceIds":["e1"]},"action":{"text":"Do not fill receptacles with leakage defects, deformation or other damage posing risk.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000050

- inputSha256: `4d4a0f402485def6633e1ad6e850d0baa3472b7d5e5b7e0c646da2d4dd50977c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5b77dd987ded557b1e8e7b5e (context), flemish-vlarem-ii-1995/p-b62049e0be772a31f9ba7d97 (cited), flemish-vlarem-ii-1995/p-d29f503520e3f72ef8464995 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000050","kind":"obligation","title":"VLAREM archived fire extinguisher near filling installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b62049e0be772a31f9ba7d97","quote":"§ 5. Een aangepast blustoestel met poeder of kool­zuuranhydride dient ge­plaatst in de omgeving van de vulinstallatie."}],"actor":{"text":"Operator of covered filling installation.","evidenceIds":["e1"]},"action":{"text":"Place suitable powder or carbon dioxide extinguisher near filling installation.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000051

- inputSha256: `d085786f9dd8798dff9e51fe97a52d5fb7278c4c1e7eac6d2fa11db540a5d906`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b62049e0be772a31f9ba7d97 (context), flemish-vlarem-ii-1995/p-d29f503520e3f72ef8464995 (cited), flemish-vlarem-ii-1995/p-b0690e7a52b18834fcf84a8f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000051","kind":"prohibition","title":"VLAREM archived filling installation smoking and open flame exclusion","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d29f503520e3f72ef8464995","quote":"§ 6. Het is verboden te roken of onbeschermd vuur te maken op minder dan 5 m afstand van de vulin­stalla­tie. Dit verbod dient op in 't oog springen­de wijze en goed leesbaar of met reglementaire picto­grammen aange­bracht aan de buitenwand van elke toegangsdeur tot de in artikel 5.16.4.3.3. bedoelde omheinde zone."}],"actor":{"text":"Persons near covered filling installation.","evidenceIds":["e1"]},"action":{"text":"No smoking or unprotected fire within the stated distance; display prohibition on outside of each access door to fenced zone.","evidenceIds":["e1"]},"quantities":[{"text":"Less than 5 m.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000052

- inputSha256: `7799fe2505ca8ff84ed3df266a26e96c1d3887d5c3b436b9ee33e1121509f197`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d29f503520e3f72ef8464995 (context), flemish-vlarem-ii-1995/p-b0690e7a52b18834fcf84a8f (cited), flemish-vlarem-ii-1995/p-cb3965d2587a8cf8956257ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000052","kind":"prohibition","title":"VLAREM archived expired inspection filling prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b0690e7a52b18834fcf84a8f","quote":"§ 7. De recipiënten waarvan de keuringsdatum ver­streken is mogen niet worden gevuld."}],"actor":{"text":"Party filling covered receptacles.","evidenceIds":["e1"]},"action":{"text":"Do not fill receptacles past inspection date.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000053

- inputSha256: `79a63ad0e98f9bace73efad8aa72234c5912ab79d739f5238fa03b1ece392f69`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b0690e7a52b18834fcf84a8f (context), flemish-vlarem-ii-1995/p-cb3965d2587a8cf8956257ce (cited), flemish-vlarem-ii-1995/p-8d8861b4192ed970de25f680 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000053","kind":"obligation","title":"VLAREM archived cylinder post-fill leak check","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cb3965d2587a8cf8956257ce","quote":"§ 8. Na het vullen moet iedere fles gecontroleerd wor­den op lekdicht­heid van zowel de kraanuit­laat als de verbin­ding kraan-flessenhals om iedere fles te ver­wij­deren die een lek zou vertonen."}],"actor":{"text":"Party filling covered cylinders.","evidenceIds":["e1"]},"action":{"text":"Check valve outlet and valve-neck connection for leaks after filling and remove leaking cylinders.","evidenceIds":["e1"]},"timing":[{"text":"After filling.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000056

- inputSha256: `a3d22b9d5bb573a3c68774f5fceca4989ba347cd8bee8a525b6500b893bfce52`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bee5d592b3ba3cabc6d2973d (context), flemish-vlarem-ii-1995/p-7f29f60cf0f2ba87fcb0f9d0 (cited), flemish-vlarem-ii-1995/p-aa5868bd5d9e10f96952581a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000056","kind":"obligation","title":"VLAREM archived Environmental noise mapping and action plans","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f29f60cf0f2ba87fcb0f9d0","versionStart":"2017-02-27","quote":"Deze afdeling heeft als doelstelling het omgevingslawaai en de hieruit voortkomende geluidshinder en schadelijke effecten te vermijden, te voorkomen of te verminderen en een goede geluidskwaliteit te bewaren.\nTer evaluatie en beheersing van het omgevingslawaai worden de volgende maatregelen getroffen:\n1° het opstellen van geluidsbelastingkaarten en strategische geluidsbelastingkaarten;\n2° het opmaken van geluidsactieplannen op basis van de geluidsbelastingkaarten;\n3° het voorlichten van het publiek.\n[uitvoering: uitvoering ]"}],"actor":{"text":"Competent authorities","evidenceIds":["e1"]},"action":{"text":"Prepare noise maps and action plans and provide information to the public.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000057

- inputSha256: `b42bb451fca85228a75379a4cbf5a215457c014fd4e326d34cfa1ea771346694`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f29f60cf0f2ba87fcb0f9d0 (context), flemish-vlarem-ii-1995/p-aa5868bd5d9e10f96952581a (cited), flemish-vlarem-ii-1995/p-7484ce193177c35f8f6172a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000057","kind":"reference","title":"VLAREM archived Drinking-water surface-water quality annex","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aa5868bd5d9e10f96952581a","quote":"De fysische, chemische en microbiologische eigenschappen waaraan het oppervlaktewater, be-stemd voor de produktie van drinkwater op de winplaats dient te voldoen zijn opgenomen in de tabel onder art. 1 van bijlage 2.3.2."}],"actor":{"text":"Surface water intended for drinking-water production","evidenceIds":["e1"]},"action":{"text":"Refer to article 1 of annex 2.3.2 for quality standards.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000069

- inputSha256: `1e2effcb9e0da3fc40edf12d058617850e55148cbbf51a5e2c3b55a8b9d4e011`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1032570fe74bb941bc617f1b (context), flemish-vlarem-ii-1995/p-b356fe8ab7af5cb2e192e273 (cited), flemish-vlarem-ii-1995/p-bf7d5349b166700860bf3e9a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000069","kind":"prohibition","title":"VLAREM archived Article 5.11.0.1 protected siting restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b356fe8ab7af5cb2e192e273","quote":"§ 2. Het is verboden een inrichting als bedoeld in § 1 te exploiteren die geheel of gedeeltelijk gelegen is in een waterwingebied en/of beschermingszone I, II of III."}],"actor":{"text":"Installation operator within article 5.11.0.1 scope","evidenceIds":["e1"]},"action":{"text":"Observe the listed protected-area siting prohibition.","evidenceIds":["e1"]},"conditions":[{"text":"Determine the scope from paragraph 1 before applying.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000070

- inputSha256: `bd70dfa448daa6c4e769ac9bba1812332039789c3b5834fcd6051b14ea6bd4fd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5a629975f54bd86fda811d7b (context), flemish-vlarem-ii-1995/p-8a8144ce5bcbe8be0c551e90 (cited), flemish-vlarem-ii-1995/p-f9fa26506596a8e69f35bbed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000070","kind":"prohibition","title":"VLAREM archived Article 5.13.0.1 protected siting restriction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8144ce5bcbe8be0c551e90","quote":"§ 2. Het is verboden een inrichting als bedoeld in § 1 te exploiteren die geheel of gedeeltelijk gelegen is in een waterwingebied en/of beschermingszone I, II of III."}],"actor":{"text":"Installation operator within article 5.13.0.1 scope","evidenceIds":["e1"]},"action":{"text":"Observe the listed protected-area siting prohibition.","evidenceIds":["e1"]},"conditions":[{"text":"Determine the scope from paragraph 1 before applying.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000078

- inputSha256: `c44c29b45e7f5d4fc701b31903a26e8540977b559b7963543c47f7bdcc8ea35d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f8f7015df33a2b48f3c79199 (context), flemish-vlarem-ii-1995/p-8dcdf78ef133e1eddc58e6b9 (cited), flemish-vlarem-ii-1995/p-a2194a96fb76d17f33f682f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000078","kind":"obligation","title":"VLAREM archived Dry-cleaning solvent containment tray","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dcdf78ef133e1eddc58e6b9","quote":"§ 3. Elke reinigingsmachine heeft een opvangbak die hittebestendig, onbrandbaar en geschikt is voor de opvang van het oplosmiddel. Het volume van deze opvangbak moet minstens gelijk zijn aan de helft van de inhoud van de reservoirs of aan de inhoud van het grootste reser­voir, als de inhoud van het grootste reser­voir groter is dan de helft van de inhoud van alle reser­voirs. Deze opvangbak moet duidelijk afhel­len naar een goed zichtbare plaats, zodat een visuele controle van mogelijk uitgelo­pen oplosmiddel steeds mogelijk is. De opvangbak moet ook een druip­zone voor de machine en een behandelingsruimte achter de machine omvatten. De behandelingsruimte achter de machine moet vol­doende groot zijn zodat alle in gebruik zijnde hulpmid­delen en recipiënten voor contactwater erin opgesteld kunnen worden."}],"actor":{"text":"Dry-cleaning operator","evidenceIds":["e1"]},"action":{"text":"Provide a heat-resistant noncombustible solvent-compatible containment tray of the required capacity and layout.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000083

- inputSha256: `7b83b2870af036c31a193703761d3c871aaba0e67b284e1995e1373aa0da2618`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-975950b2b7e1a87b7266f5b3 (context), flemish-vlarem-ii-1995/p-4ecfa637802a4f8ae9fdb906 (cited), flemish-vlarem-ii-1995/p-ea11bda3ba178ffc31c71bd5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000083","kind":"obligation","title":"VLAREM archived Food infection prevention and hygiene","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ecfa637802a4f8ae9fdb906","quote":"§ 1. Onverminderd de van toepassing zijnde hyginische voedselnormen, dienen de nodige maatregelen getroffen om voedsel-toxi-infecties te voorkomen. Daartoe dienen inzonderheid:\n1° groenten en aardappelen in een afzonderlijke uitsluitend daartoe bestemde ruimte worden opgeslagen en in een afzonderlijke keuken bereid;\n2° rauw vlees afzonderlijk en koel bewaard en afzonderlijk bewerkt;\n3° nauwgezette controles op de temperatuur van de koele ruimten, koelkasten, diepvriestoestellen, opwarmings- en warmhoudtoestellen uitgevoerd;\n4° strenge handhygiëne toegepast."}],"actor":{"text":"Operator within the specified food preparation scope","evidenceIds":["e1"]},"action":{"text":"Separate specified ingredients and raw meat, maintain chilled storage and monitor temperatures and hand hygiene.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000085

- inputSha256: `e1114a11a52d9bc9d8d7424be89f3d6b169e7e45ad28ee29dbcc98ffcde8219f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3699cbd865f3197c6e49a45e (context), flemish-vlarem-ii-1995/p-9342f6cbf9120538a36195bd (cited), flemish-vlarem-ii-1995/p-8eb7ee90e4deea06c8defd90 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000085","kind":"definition","title":"VLAREM archived Contained use risk classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9342f6cbf9120538a36195bd","quote":"§ 2. De analyse, bedoeld in § 1, moet leiden tot een indeling in risiconiveaus.\nDe risiconiveaus zijn als volgt bepaald:\n1° risiconiveau 1: activiteiten die geen of een ver­waar­loosbaar risico inhouden, dat wil zeggen waarbij inper­kingsniveau 1 een passende bescherming biedt voor de menselijke gezondheid en het milieu;\n2° risiconiveau 2: activiteiten die weinig risico inhou­den, dat wil zeggen waarbij inperkingsniveau 2 een passende bescherming biedt voor de menselijke ge­zond­heid en het milieu;\n3° risiconiveau 3: activiteiten die enig risico inhou­den, dat wil zeggen waarbij inperkingsniveau 3 een passende bescherming biedt voor de menselijke ge­zondheid en het milieu;\n4° risiconiveau 4: activiteiten die een groot risico in­houden, dat wil zeggen waarbij inperkingsniveau 4 een passende be­scherming biedt voor de menselijke gezond­heid en het milieu."}],"actor":{"text":"Operator conducting contained use","evidenceIds":["e1"]},"action":{"text":"Classify the activity into risk class 1 through 4 according to its risk.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000091

- inputSha256: `bc72c496361d3194486051c706ff856b09ed4c7a49a9274c013bed43759c5801`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-727940890039b373b6d4df4a (context), flemish-vlarem-ii-1995/p-4aabc5bcb93aa74a011a0be1 (cited), flemish-vlarem-ii-1995/p-8feabe27c0ae47842754295d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000091","kind":"threshold","title":"VLAREM archived Fine chemicals and pharmaceuticals small batch solvent emissions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aabc5bcb93aa74a011a0be1","quote":"Voor processen in de fijnchemie en de farmacie worden de voorwaarden voor de emis­sie­grens­waarde in mg/Nm3 voor batchprocessen die niet groter zijn dan 500 kg zuiver eindproduct per batch, vervan­gen door de volgende regelgeving:\nhet proces moet voldoen aan een maximale totale emissie van maximum 15 % van de solventinput. (ing. B.V.R. 19 januari 1999, art. 106, I: 1 mei 1999)]"}],"actor":{"text":"Operator under the fine-chemical or pharmaceutical batch provision","evidenceIds":["e1"]},"action":{"text":"Apply the stated total emission limit relative to solvent input for the specified small batches.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-ed1d7e72b8e18afafc2d8b8d (context by lk-4d73521c-d58e-4211-8067-6f05146359c3)

```text
§4. Plaatsing van de folies
De folie moet vooraf in vorm gelast zijn of ter plaatse in vorm gelast worden en moet zo vlak mogelijk en spanningsloos aangebracht worden.
De folie van een foliebassin moet aan de bovenzijde voldoende zijn ingegraven in de kruin van het dijklichaam, over een lengte van tenminste 500 mm.
Indien voor het foliebassin geen UV-bestendige folie wordt gebruikt, dient deze vanaf de kruin tot op 1/3 van de hoogte vanaf de bodem van het bassin bedekt te worden met een UV-bestendige beschermfolie. Deze beschermfolie moet tegen opwaaien beschermd zijn.
Indien de mengmest of de vloeibare andere meststof in het foliebassin gemengd worden met een mixer, dan moet de folie ter hoogte van de mixeropstelling beschermd zijn tegen het beschadigd raken.
```

### flemish-vlarem-ii-1995 p-2c556eeecbebdf4e631b0135 (cited by lk-4d73521c-d58e-4211-8067-6f05146359c3)

```text
§5. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming moet de constructie van een foliebassin en van een mestzak zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Het foliebassin dient te worden omringd met een omheining of een gelijkwaardige beveiliging om te voorkomen dat personen in het foliebassin terechtkomen.
```

### flemish-vlarem-ii-1995 p-8715f897616a558e7d5273fd (cited by lk-4d73521c-d58e-4211-8067-6f05146359c3)

```text
§6. Gebruik
Foliebassins en mestzakken mogen niet gebruikt worden voor de opslag van mengmest afkomstig van gevogelte.
Het gebruik van mixers om de inhoud van het foliebassin te mengen, is slechts toegelaten indien de mixer voorzien is van een beschermkooi.
HOOFDSTUK IV AANBEVELINGEN VOOR HET AFDEKKEN VAN OPSLAGPLAATSEN VOOR MENGMEST OF VLOEIBARE ANDERE MESTSTOFFEN
```

### flemish-vlarem-ii-1995 p-adee974d881f76337baa10bc (context by lk-4d73521c-d58e-4211-8067-6f05146359c3)

```text
§1. Algemeen
Levensduur
Een afdekking inclusief de verbindingsmiddelen en bevestiging aan de opslagplaats voor mengmest of vloeibare andere meststoffen moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste:
20 jaar voor een betonnen, metalen en houten afdekking;
10 jaar voor een folieconstructie;
10 jaar voor een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
10 jaar voor overige types afdekking.
Een afdekking moet volledig op of tegen de randen van de opslagplaats voor mengmest of vloeibare andere meststoffen aansluiten. Openingen in de afdekking moeten tot een minimum beperkt zijn.
```

### flemish-vlarem-ii-1995 p-a290cdeb6720ac1966c51ff3 (context by lk-7016b71a-2f4a-42a2-af92-000000000007)

```text
ART. 2.1.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-a9b65c6ec9719ac8c8ab3f92 (cited by lk-7016b71a-2f4a-42a2-af92-000000000007)

```text
§ 1. De in dit deel vastgestelde milieukwaliteitsnormen bepalen, tenzij uitdrukkelijk anders aangegeven, de kwaliteitseisen waaraan het betrokken onderdeel van het milieu in heel het Vlaamse Gewest moet voldoen.
```

### flemish-vlarem-ii-1995 p-4b9f36719eadb8d0b2521d03 (context by lk-7016b71a-2f4a-42a2-af92-000000000007)

```text
§ 2. De in dit deel opgenomen beleidstaken hebben betrekking op een aantal van de taken die de overheid moet waarnemen om de gestelde kwaliteitsnormen te handhaven of te realiseren (zoals op het vlak van het vergunningen-beleid), op gegevensinventarisatie, op informatieverstrekking en op communicatie aan de EU-commissie of aan andere lid-staten.
```

### flemish-vlarem-ii-1995 p-cc1edb91d0521585de39fe60 (context by lk-7016b71a-2f4a-42a2-af92-000000000010)

```text
ART. 5.2.3bis.2.1. (vanaf )
Deze voorwaarden zijn van toepassing op inrichtingen, ingedeeld volgens rubriek 2.3.4.3 van de indelingslijst. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-5fa8e4ff17fe098aee9c9b2f (cited by lk-7016b71a-2f4a-42a2-af92-000000000010)

```text
ART. 5.2.3bis.2.2. (vanaf )
De datum en de aard van ieder experiment moet minstens één week op voorhand gemeld worden aan de toezichthoudende overheid. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

### flemish-vlarem-ii-1995 p-920af34b715216ac1b42a88e (context by lk-7016b71a-2f4a-42a2-af92-000000000010)

```text
ART. 5.2.3bis.3.2. (vanaf )
De exploitant van de installatie treft in samenhang met de aflevering en inontvangst-neming van de krengen alle nodige voorzorgsmaatregelen om negatieve gevolgen voor het milieu, in het bijzonder de verontreiniging van lucht, bodem, oppervlaktewater en grondwater, alsmede stankoverlast en geluidshinder, en directe risico's voor de menselijke gezondheid te voorkomen of, voor zover dat haalbaar is, te beperken. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004) ]
```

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

### flemish-vlarem-ii-1995 p-3ce4eae29028adb0add9c853 (context by lk-7016b71a-2f4a-42a2-af92-000000000042)

```text
§ 2. De globale opvanginrichting van de volledige installa­tie, de afzonder­lijke opvanginrichtingen van de gecompar­timen­teerde opslag, de inkuipingen, de com­parti­menten voor bulkaf­valstof­fen, de overlopen of veiligheidsuitla­ten van de tanks, alsmede het op­slag­ge­bouw voor stoffen en produkten met buiten­gewo­ne risico's mogen op geen enkele manier in verbinding staan met een openbare riolering, een grondwa­terlaag, een oppervlaktewa­ter of een verza­melbekken voor oppervlakte­water.
```

### flemish-vlarem-ii-1995 p-c174062e5b07f8af4264e05b (cited by lk-7016b71a-2f4a-42a2-af92-000000000042)

```text
§ 3. De opvangputten en de afzonderlijke opvangin­richtingen van de gecom­partimen­teerde opslag moe­ten regelmatig, en ten­minste na elke kalamiteit, ge­ledigd worden. De bekomen afval­stroom moet op een aan­gepaste manier verwij­derd worden.
```

### flemish-vlarem-ii-1995 p-0ef173b0a81be784b12918ac (context by lk-7016b71a-2f4a-42a2-af92-000000000042)

```text
§ 4. De personen en het personeel tewerkgesteld in de inrich­ting moeten op de hoogte zijn van de aard en de gevaarsaspec­ten van de opgeslagen respec­tie­velijk ge­produ­ceerde stoffen en produkten alsmede van de te nemen maatregelen bij onregelma­tig­heden. [Hiertoe verstrekt de exploitant de nodige actuele instructies. Ten minste éénmaal per jaar moeten deze instructies door de exploitant worden geëvalueerd. (verv. B.V.R. 19 januari 1999, art. 115, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-9c4ae9cc0c7da38292741a63 (context by lk-7016b71a-2f4a-42a2-af92-000000000044)

```text
§ 2. De vullingsvloer mag enkel de toestellen die voor de vul- en/of overtap­pings­opera­ties en aanver­wante operaties strikt noodza­kelijk zijn bevatten. Slechts de voedingsrecipi­nten, die voor de vul- of overtap­pings­ope­ra­ties noodza­kelijk zijn, mogen er ver­blij­ven. Wan­neer het een installatie betreft voor de vulling van reci­piënten met een waterin­houdsver­mo­gen klei­ner dan, of gelijk aan 1 liter mag het totaal volume van deze reci­piënten in geen geval 500 l over­schrij­den.
```

### flemish-vlarem-ii-1995 p-49daffc1c7d3019685fb0d13 (cited by lk-7016b71a-2f4a-42a2-af92-000000000044, lk-7016b71a-2f4a-42a2-af92-000000000045)

```text
§ 3. De vullingsvloer dient geheel horizontaal te zijn en mag geen verbin­dingen met een lager gelegen lokaal hebben. De openingen van de mangaten en van de riolerings­putten zijn voor­zien van goed pas­sen­de volle deksels. Iedere rioolopening en iedere verbin­ding van de rio­lering van het vulcen­trum met de riolering erbui­ten zijn voorzien van doeltreffende luchtaf­snij­ders.
```

### flemish-vlarem-ii-1995 p-5e2d1913d574576e538f2e48 (cited by lk-7016b71a-2f4a-42a2-af92-000000000044, lk-7016b71a-2f4a-42a2-af92-000000000045)

```text
§ 4. De vullingsvloer dient in voortdurende staat van rein­heid gehouden en dient volkomen ontdaan van overblijfsels van lompen, papier, hout, droog gras of andere brandbare elemen­ten.
```

### flemish-vlarem-ii-1995 p-8d21f5c966161a61a523646b (context by lk-7016b71a-2f4a-42a2-af92-000000000045, lk-7016b71a-2f4a-42a2-af92-000000000046)

```text
ART. 5.16.4.3.7. (vanaf )
Vuloperaties
```

### flemish-vlarem-ii-1995 p-4eba319d286dc849dd181f2a (cited by lk-7016b71a-2f4a-42a2-af92-000000000046, lk-7016b71a-2f4a-42a2-af92-000000000047)

```text
§ 1. Iedere toegang tot de in artikel 5.16.4.3.3. be­doelde omheinde zone, iedere beweging, ieder laden en los­sen van voertui­gen gebeurt onder toelating of onder het toezicht van de exploi­tant of een bevoeg­de persoon daartoe schrif­telijk aangewezen door de exploitant. Deze bevoegde persoon is vol­ledig op de hoogte van de maatregelen die in geval van brand of ander incident moeten getroffen worden en is tijdens alle vul-, laad- en losope­raties voort­durend aanwezig, om alle verrich­tin­gen in de inrichting te leiden.
```

### flemish-vlarem-ii-1995 p-fc026732957521ad150359ac (cited by lk-7016b71a-2f4a-42a2-af92-000000000046, lk-7016b71a-2f4a-42a2-af92-000000000047)

```text
§ 2. De recipiënten welke een dichtheidsdefect, een vervor­ming of welke bescha­diging ook vertonen die een risico inhouden mogen niet worden gevuld.
```

### flemish-vlarem-ii-1995 p-942ebcec335f664339c7979d (context by lk-7016b71a-2f4a-42a2-af92-000000000047)

```text
§ 3. Het vullen of het ledigen van de reservoirs dient te gebeuren op een gepaste wijze en met geschikt gereed­schap.
```

### flemish-vlarem-ii-1995 p-5b77dd987ded557b1e8e7b5e (context by lk-7016b71a-2f4a-42a2-af92-000000000050)

```text
§ 4. Schikkingen dienen getroffen om het omverwer­pen of kante­len van de recipiënten te vermijden.
```

### flemish-vlarem-ii-1995 p-b62049e0be772a31f9ba7d97 (cited by lk-7016b71a-2f4a-42a2-af92-000000000050, lk-7016b71a-2f4a-42a2-af92-000000000051)

```text
§ 5. Een aangepast blustoestel met poeder of kool­zuuranhydride dient ge­plaatst in de omgeving van de vulinstallatie.
```

### flemish-vlarem-ii-1995 p-d29f503520e3f72ef8464995 (cited by lk-7016b71a-2f4a-42a2-af92-000000000050, lk-7016b71a-2f4a-42a2-af92-000000000051, lk-7016b71a-2f4a-42a2-af92-000000000052)

```text
§ 6. Het is verboden te roken of onbeschermd vuur te maken op minder dan 5 m afstand van de vulin­stalla­tie. Dit verbod dient op in 't oog springen­de wijze en goed leesbaar of met reglementaire picto­grammen aange­bracht aan de buitenwand van elke toegangsdeur tot de in artikel 5.16.4.3.3. bedoelde omheinde zone.
```

### flemish-vlarem-ii-1995 p-b0690e7a52b18834fcf84a8f (cited by lk-7016b71a-2f4a-42a2-af92-000000000051, lk-7016b71a-2f4a-42a2-af92-000000000052, lk-7016b71a-2f4a-42a2-af92-000000000053)

```text
§ 7. De recipiënten waarvan de keuringsdatum ver­streken is mogen niet worden gevuld.
```

### flemish-vlarem-ii-1995 p-cb3965d2587a8cf8956257ce (cited by lk-7016b71a-2f4a-42a2-af92-000000000052, lk-7016b71a-2f4a-42a2-af92-000000000053)

```text
§ 8. Na het vullen moet iedere fles gecontroleerd wor­den op lekdicht­heid van zowel de kraanuit­laat als de verbin­ding kraan-flessenhals om iedere fles te ver­wij­deren die een lek zou vertonen.
```

### flemish-vlarem-ii-1995 p-8d8861b4192ed970de25f680 (context by lk-7016b71a-2f4a-42a2-af92-000000000053)

```text
ART. 5.16.7.2. (vanaf )
De aflevereenheid moet zo zijn geïn­stalleerd dat:
1° geen hinder wordt veroorzaakt aan het gasleveren­de bedrijf of andere gebruikers van aardgas;
2° geen schade aan de binnenleiding wordt veroor­zaakt;
3° de goede werking van andere toestellen, die op de binnenleiding zijn aangesloten, niet nadelig wordt be­nvloed;
4° geen geluiden of trillingen in de binnenleiding ont­staan.
5° deze inlaatzijdig is voorzien van een inrichting, die automatisch de eenheid uitschakelt en vergrendelt, zodra de druk in het leidinggedeelte voor de eenheid beneden een aanvaardbaar minimum daalt. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-bee5d592b3ba3cabc6d2973d (context by lk-7016b71a-2f4a-42a2-af92-000000000056)

```text
ART. 2.2.2.1. (vanaf )
(verv. B.V.R. 19 januari 1999, art. 9) ] Ter beoordeling van het geluid van inrichtingen die een gemene muur en/of vloer hebben met bewoonde vertrekken gelden de in bijlage 2.2.2. aangegegeven waarden in dB(A) als richtwaarden voor binnenshuis waaraan het specifieke geluid van een inrichting wordt getoetst.
```

### flemish-vlarem-ii-1995 p-7f29f60cf0f2ba87fcb0f9d0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000056, lk-7016b71a-2f4a-42a2-af92-000000000057)

```text
ART. 2.2.4.1.1. (vanaf 2017-02-27)
Deze afdeling heeft als doelstelling het omgevingslawaai en de hieruit voortkomende geluidshinder en schadelijke effecten te vermijden, te voorkomen of te verminderen en een goede geluidskwaliteit te bewaren.
Ter evaluatie en beheersing van het omgevingslawaai worden de volgende maatregelen getroffen:
1° het opstellen van geluidsbelastingkaarten en strategische geluidsbelastingkaarten;
2° het opmaken van geluidsactieplannen op basis van de geluidsbelastingkaarten;
3° het voorlichten van het publiek.
[uitvoering: uitvoering ]
```

### flemish-vlarem-ii-1995 p-aa5868bd5d9e10f96952581a (cited by lk-7016b71a-2f4a-42a2-af92-000000000056, lk-7016b71a-2f4a-42a2-af92-000000000057)

```text
ART. 2.3.2.1. (vanaf )
De fysische, chemische en microbiologische eigenschappen waaraan het oppervlaktewater, be-stemd voor de produktie van drinkwater op de winplaats dient te voldoen zijn opgenomen in de tabel onder art. 1 van bijlage 2.3.2.
```

### flemish-vlarem-ii-1995 p-7484ce193177c35f8f6172a4 (context by lk-7016b71a-2f4a-42a2-af92-000000000057)

```text
ART. 2.3.5.1. (vanaf )
De milieukwaliteitsnormen waaraan de schelpdierwaters in alle als dusdanig aangeduide wa-teren dienen te voldoen zijn opgenomen in bijlage 2.3.5.
```

### flemish-vlarem-ii-1995 p-1032570fe74bb941bc617f1b (context by lk-7016b71a-2f4a-42a2-af92-000000000069)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubriek 11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-b356fe8ab7af5cb2e192e273 (cited by lk-7016b71a-2f4a-42a2-af92-000000000069)

```text
§ 2. Het is verboden een inrichting als bedoeld in § 1 te exploiteren die geheel of gedeeltelijk gelegen is in een waterwingebied en/of beschermingszone I, II of III.
```

### flemish-vlarem-ii-1995 p-bf7d5349b166700860bf3e9a (context by lk-7016b71a-2f4a-42a2-af92-000000000069)

```text
§ 3. De verbodsbepalingen van § 2 gelden niet voor de bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-5a629975f54bd86fda811d7b (context by lk-7016b71a-2f4a-42a2-af92-000000000070)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 13 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-8a8144ce5bcbe8be0c551e90 (cited by lk-7016b71a-2f4a-42a2-af92-000000000070)

```text
§ 2. Het is verboden een inrichting als bedoeld in § 1 te exploiteren die geheel of gedeeltelijk gelegen is in een waterwingebied en/of beschermingszone I, II of III.
```

### flemish-vlarem-ii-1995 p-f9fa26506596a8e69f35bbed (context by lk-7016b71a-2f4a-42a2-af92-000000000070)

```text
§ 3. De verbodsbepalingen van § 2 gelden niet voor bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-8dcdf78ef133e1eddc58e6b9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000078)

```text
§ 3. Elke reinigingsmachine heeft een opvangbak die hittebestendig, onbrandbaar en geschikt is voor de opvang van het oplosmiddel. Het volume van deze opvangbak moet minstens gelijk zijn aan de helft van de inhoud van de reservoirs of aan de inhoud van het grootste reser­voir, als de inhoud van het grootste reser­voir groter is dan de helft van de inhoud van alle reser­voirs. Deze opvangbak moet duidelijk afhel­len naar een goed zichtbare plaats, zodat een visuele controle van mogelijk uitgelo­pen oplosmiddel steeds mogelijk is. De opvangbak moet ook een druip­zone voor de machine en een behandelingsruimte achter de machine omvatten. De behandelingsruimte achter de machine moet vol­doende groot zijn zodat alle in gebruik zijnde hulpmid­delen en recipiënten voor contactwater erin opgesteld kunnen worden.
```

### flemish-vlarem-ii-1995 p-975950b2b7e1a87b7266f5b3 (context by lk-7016b71a-2f4a-42a2-af92-000000000083)

```text
ART. 5.49.0.2. (vanaf )
Voedselbereiding en -bedeling
```

### flemish-vlarem-ii-1995 p-4ecfa637802a4f8ae9fdb906 (cited by lk-7016b71a-2f4a-42a2-af92-000000000083)

```text
§ 1. Onverminderd de van toepassing zijnde hyginische voedselnormen, dienen de nodige maatregelen getroffen om voedsel-toxi-infecties te voorkomen. Daartoe dienen inzonderheid:
1° groenten en aardappelen in een afzonderlijke uitsluitend daartoe bestemde ruimte worden opgeslagen en in een afzonderlijke keuken bereid;
2° rauw vlees afzonderlijk en koel bewaard en afzonderlijk bewerkt;
3° nauwgezette controles op de temperatuur van de koele ruimten, koelkasten, diepvriestoestellen, opwarmings- en warmhoudtoestellen uitgevoerd;
4° strenge handhygiëne toegepast.
```

### flemish-vlarem-ii-1995 p-ea11bda3ba178ffc31c71bd5 (context by lk-7016b71a-2f4a-42a2-af92-000000000083)

```text
§ 2. Een monstermaaltijd wordt gedurende 72 uur koel bewaard.
```

### flemish-vlarem-ii-1995 p-3699cbd865f3197c6e49a45e (context by lk-7016b71a-2f4a-42a2-af92-000000000085)

```text
§ 1. [De gebruiker maakt, vooraf­gaand aan de aanvang van elk eerste of volgend ingeperkt gebruik, een analyse van de risico's voor de mense­lijke gezond­heid en het milieu die eventueel aan het beoogde inge­perkt gebruik verbonden zijn. Hierbij maakt hij min­stens gebruik van de beoorde­lingsele­menten en volgt hij de procedure die be­schreven is in bijlage 5.51.3.
```

### flemish-vlarem-ii-1995 p-9342f6cbf9120538a36195bd (cited by lk-7016b71a-2f4a-42a2-af92-000000000085)

```text
§ 2. De analyse, bedoeld in § 1, moet leiden tot een indeling in risiconiveaus.
De risiconiveaus zijn als volgt bepaald:
1° risiconiveau 1: activiteiten die geen of een ver­waar­loosbaar risico inhouden, dat wil zeggen waarbij inper­kingsniveau 1 een passende bescherming biedt voor de menselijke gezondheid en het milieu;
2° risiconiveau 2: activiteiten die weinig risico inhou­den, dat wil zeggen waarbij inperkingsniveau 2 een passende bescherming biedt voor de menselijke ge­zond­heid en het milieu;
3° risiconiveau 3: activiteiten die enig risico inhou­den, dat wil zeggen waarbij inperkingsniveau 3 een passende bescherming biedt voor de menselijke ge­zondheid en het milieu;
4° risiconiveau 4: activiteiten die een groot risico in­houden, dat wil zeggen waarbij inperkingsniveau 4 een passende be­scherming biedt voor de menselijke gezond­heid en het milieu.
```

### flemish-vlarem-ii-1995 p-8eb7ee90e4deea06c8defd90 (context by lk-7016b71a-2f4a-42a2-af92-000000000085)

```text
§ 3. Wanneer er twijfel bestaat over welk risiconi­veau passend is voor het voorgestelde ingeperkt gebruik, past de gebruiker de strengste beschermings­maatrege­len toe, verbonden aan het hoog­ste risiconi­veau dat in dit spe­cifieke geval in aanmerking komt, tenzij in over­leg met de bevoegde instantie op basis van we­tenschappelijke gegevens afdoende wordt aangetoond dat bepaalde maatregelen van dit risico­niveau over­bodig zijn.
```

### flemish-vlarem-ii-1995 p-727940890039b373b6d4df4a (context by lk-7016b71a-2f4a-42a2-af92-000000000091)

```text
ART. 5.4.4.1. (vanaf )
De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tingen bedoeld in subru­briek 4.4 van de indelings­lijst.
```

### flemish-vlarem-ii-1995 p-4aabc5bcb93aa74a011a0be1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000091)

```text
ART. 5.7.16.1. (vanaf )
Voor processen in de fijnchemie en de farmacie worden de voorwaarden voor de emis­sie­grens­waarde in mg/Nm3 voor batchprocessen die niet groter zijn dan 500 kg zuiver eindproduct per batch, vervan­gen door de volgende regelgeving:
het proces moet voldoen aan een maximale totale emissie van maximum 15 % van de solventinput. (ing. B.V.R. 19 januari 1999, art. 106, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-8feabe27c0ae47842754295d (context by lk-7016b71a-2f4a-42a2-af92-000000000091)

```text
ART. 5.9.4.2. (vanaf )
Het voor de inrichting in aanmerking te nemen aantal waarde­ringspunten wordt berekend op de wijze als hierna be­paald.
1°- Varkensstallen:
a) Per varkensstal:
Aan elke varkensstal behorende tot de inrichting wordt een aantal waarde­ringspunten "Wst" toege­kend als de som van het aantal punten dat over­een­komstig artikel 5.9.4.1. voor het stalsys­teem (sub 1) van artikel 5.9.4.1.) en voor het stal­ver­luch­tings­sys­teem (sub 2) van artikel 5.9.4.1.) met betrek­king tot de stal dient toege­kend.
b) Voor alle stallen behorende tot de inrichting:
In geval de inrichting meerdere varkensstallen om­vat, wordt aan alle varkens­stallen behorende tot de in­richting gezamen­lijk een aantal waarderings­pun­ten "Wv" toegekend als het gewogen gemid­delde, bere­kend als volgt:
S(Wstn x Vstn)
Wv=_____________
S A
waarin:
Wv = het aantal waarderingspunten toe­gekend aan alle var­kens­stallen be­horende tot de inrich­ting;
S (Wstn x Vstn) = de som van de produk­ten van het aantal waar­de­rings­punten per var­kens­stal met het aantal var­kens­plaat­sen van de over­een­stem­mende var­kens­stal;
S Vstn = de som van het aantal varkens­plaat­sen van alle var­kensstal­len behoren­de tot de inrichting.
2°- Opslagplaatsen van vaste dierlijke mest en van mengmest:
a) Per mestopslag:
Aan elke opslag van vaste dierlijke mest (sub 3) van artikel 5.9.4.1. alsmede aan elke opslag van meng­mest (sub 4) van artikel 5.9.4.1. behorende tot de inrich­ting wordt overeen­komstig artikel 5.9.4.1. een aantal waarde­ringspunten toege­kend.
b) Voor alle opslagplaatsen van dierlijke mest beho­rende tot de inrichting:
In geval de inrichting meerdere mestop­slagplaatsen omvat, dienen aan alle mestop­slagplaatsen beho­rende tot de inrich­ting gezamenlijk een aantal waarde­rings­punten "Wm" toegekend als het ge­wogen gemiddel­de, berekend als volgt:
S (WMon x A)
```

