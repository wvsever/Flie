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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 5903ab46e39c3525a36e51c2aeb2434a19d3eefb"
 }
]
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50001

- inputSha256: `2bb481e8a248f2cddf523913f79e61a5142229616e8ef6400fff3694af61fcb5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-9f970190d49df625b4eed39b (context), eu-regulation-2017-1151/p-bfb7bd7b9db390fcfc587000 (cited), eu-regulation-2017-1151/p-59ac53fac59dc328dc806d49 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50001","kind":"exception","title":"Grouping vehicle emissions types into PEMS families","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-bfb7bd7b9db390fcfc587000","quote":"De voertuigfabrikant mag verschillende voertuigemissietypen samenvoegen om een “PEMS-testfamilie” te vormen overeenkomstig de voorschriften van punt 3.3.1 van dit aanhangsel, die moet worden gevalideerd overeenkomstig de voorschriften van punt 3.4."}],"actor":{"text":"Vehicle manufacturer","evidenceIds":["e1"]},"action":{"text":"May group different emissions types into a PEMS test family instead of testing every emissions type individually, subject to family and validation criteria.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50002

- inputSha256: `b0a423ac79f381488a580bf67d6cc50ac13e1361312e0ec19b40eac7a6e427e6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-59ac53fac59dc328dc806d49 (context), eu-regulation-2017-1151/p-5d3f93e55ca218ebc993f6c3 (cited), eu-regulation-2017-1151/p-b703a4b47eb1701577798303 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50002","kind":"obligation","title":"Validation of extended PEMS test families","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5d3f93e55ca218ebc993f6c3","quote":"Een bestaande PEMS-testfamilie mag worden uitgebreid door toevoeging van nieuwe voertuigemissietypen. De uitgebreide PEMS-testfamilie en de validatie ervan moeten ook aan de voorschriften van de punten 3.3 en 3.4 voldoen. Hiervoor kunnen PEMS-tests van meer voertuigen nodig zijn om de uitgebreide PEMS-testfamilie te valideren overeenkomstig punt 3.4."}],"actor":{"text":"Vehicle manufacturer extending a PEMS test family","evidenceIds":["e1"]},"action":{"text":"Ensure expanded family and validation comply with points 3.3 and 3.4; additional PEMS vehicle tests may be needed.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50003

- inputSha256: `90fc71f1c37e4164066b2375a103678868471205ab9e65ab99ce9ef98c90a097`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5d3f93e55ca218ebc993f6c3 (context), eu-regulation-2017-1151/p-b703a4b47eb1701577798303 (cited), eu-regulation-2017-1151/p-a44bd7bddf9c83d7b440f6ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50003","kind":"obligation","title":"Representative vehicle for PEMS family validation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b703a4b47eb1701577798303","quote":"De voertuigfabrikant stelt de typegoedkeuringsinstantie een representatief voertuig van de PEMS-testfamilie ter beschikking. Het voertuig wordt onderworpen aan een PEMS-test die wordt verricht door een technische dienst om aan te tonen dat het representatieve voertuig voldoet aan de voorschriften van deze bijlage."}],"actor":{"text":"Vehicle manufacturer and technical service","evidenceIds":["e1"]},"action":{"text":"Make a representative family vehicle available to the approval authority and have it tested by a technical service to demonstrate compliance.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50004

- inputSha256: `a2e9ff2715653e2d0734a6155e57c7787622d5a73458c2867e102dd9fce93751`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5d3f93e55ca218ebc993f6c3 (context), eu-regulation-2017-1151/p-b703a4b47eb1701577798303 (cited), eu-regulation-2017-1151/p-a44bd7bddf9c83d7b440f6ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50004","kind":"obligation","title":"Selection and documentation of additional PEMS vehicles","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b703a4b47eb1701577798303","quote":"De typegoedkeuringsinstantie kiest bijkomende voertuigen overeenkomstig de voorschriften van punt 3.4.3 voor PEMS-tests die worden verricht door een technische dienst om aan te tonen dat de gekozen voertuigen voldoen aan de voorschriften van deze bijlage. De technische criteria voor de keuze van een bijkomend voertuig overeenkomstig punt 3.4.3 worden geregistreerd samen met de testresultaten."}],"actor":{"text":"Type approval authority and technical service","evidenceIds":["e1"]},"action":{"text":"Select additional vehicles in accordance with point 3.4.3 for technical-service testing and record the selection criteria with test results.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50005

- inputSha256: `a64e9923551d361662a49036961e432362c5c6ea35cdd869545dc1bc222064dd`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-cbc43670140a62f83e6357ac (context), eu-regulation-2017-1151/p-30125e113b34aa1e9b9b3ef1 (cited), eu-regulation-2017-1151/p-45d320e7ba7c16be1869252c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50005","kind":"obligation","title":"Linearity of RDE measurement instrumentation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-30125e113b34aa1e9b9b3ef1","quote":"Alle analysatoren, debietmeetinstrumenten, sensoren en signalen moeten voldoen aan de lineariteitsvoorschriften van tabel A5/1. Indien het luchtdebiet, het brandstofdebiet, de lucht-brandstofverhouding of het uitlaatgasmassadebiet wordt gemeten door de ECU, moet het berekende uitlaatgasmassadebiet voldoen aan de lineariteitsvoorschriften van tabel A5/1."}],"actor":{"text":"RDE test measurement instruments and signals","evidenceIds":["e1"]},"action":{"text":"Satisfy Table A5/1 linearity criteria, including computed exhaust mass flow when the ECU measures airflow, fuel flow, air-fuel ratio or exhaust mass flow.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50006

- inputSha256: `c39a84b443e067211fb3407a6849e2fe0161474da32ab893c32ae1c25608cc69`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-45d320e7ba7c16be1869252c (context), eu-regulation-2017-1151/p-85596a944399e48a942542a5 (cited), eu-regulation-2017-1151/p-d7850e9fdce69134518dfc1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50006","kind":"deadline","title":"Gas analyser linearity verification","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-85596a944399e48a942542a5","quote":"voor elke gasanalysator ten minste om de twaalf maanden, en na iedere systeemreparatie, onderdeelvervanging of wijziging die de kalibratie zou kunnen beïnvloeden;"}],"actor":{"text":"RDE gas analyser operator","evidenceIds":["e1"]},"action":{"text":"Check linearity at least every twelve months and after any repair, component replacement or change that could affect calibration.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50007

- inputSha256: `596b0bddbb8f052c782f118d6e93537ea86543cb6d3e0b603907bcb52e4e9879`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ff291e2501dae38ec6048bca (context), eu-regulation-2017-1151/p-dfdace1507fa445cc1e9d761 (cited), eu-regulation-2017-1151/p-fe7a0a3fc7a2ed79ee3c27db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50007","kind":"prohibition","title":"PEMS installation change between validation and test","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-dfdace1507fa445cc1e9d761","quote":"Het PEMS wordt geïnstalleerd en voorbereid overeenkomstig de voorschriften van aanhangsel 4. De installatie van het PEMS mag niet worden gewijzigd in de periode tussen de validering en de RDE-test."}],"actor":{"text":"PEMS test operator","evidenceIds":["e1"]},"action":{"text":"Do not change PEMS installation between validation and RDE testing; prepare and install it in accordance with Appendix 4.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50008

- inputSha256: `dcdfa2b648b78431cc4e31d77c1ab238bc107da262d8a6090974e491aa9582cd`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-ff291e2501dae38ec6048bca (context), eu-regulation-2017-1151/p-dfdace1507fa445cc1e9d761 (cited), eu-regulation-2017-1151/p-fe7a0a3fc7a2ed79ee3c27db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50008","kind":"obligation","title":"Repeat failed PEMS validation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-dfdace1507fa445cc1e9d761","quote":"De resultaten van de PEMS-validering moeten voldoen aan de voorschriften van tabel A6/1. Indien een toegestane tolerantie wordt overschreden, wordt een corrigerende maatregel genomen en wordt de PEMS-validering herhaald."}],"actor":{"text":"PEMS validation test operator","evidenceIds":["e1"]},"action":{"text":"Ensure results comply with Table A6/1; take corrective action and repeat validation when an allowed tolerance is exceeded.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50009

- inputSha256: `af9a231cbc9d91c2cc37aaac42715300c1e6a57cdf6877140e8e4b165cf66d2c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-fe7a0a3fc7a2ed79ee3c27db (context), eu-regulation-2017-1151/p-5a018f86d9be1cc544310768 (cited), eu-regulation-2017-1151/p-731f45ce06b4fbeb59e4acc7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50009","kind":"obligation","title":"Dynamic validation of non-traceable exhaust flow measurements","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5a018f86d9be1cc544310768","quote":"De lineariteit van niet-traceerbare uitlaatgasmassadebietmeters of het uitlaatgasmassadebiet die is berekend aan de hand van niet-traceerbare sensoren of ECU-signalen moet niet alleen voldoen aan de lineariteitsvoorschriften van punt 3 van aanhangsel 5 onder stationaire omstandigheden, maar moet ook worden gevalideerd onder veranderende omstandigheden voor elk testvoertuig met behulp van een gekalibreerde uitlaatgasmassadebietmeter of het CVS."}],"actor":{"text":"PEMS validation test operator","evidenceIds":["e1"]},"action":{"text":"In addition to stationary linearity requirements, validate non-traceable exhaust mass flow meters or calculated exhaust flow under changing conditions for each test vehicle using a calibrated exhaust mass flow meter or CVS.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a

- inputSha256: `fbe2060dd9df0d20a4e667fa8fd9fea7d61af7ab628ddd5e4f2aacfc26aea51d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5a018f86d9be1cc544310768 (context), eu-regulation-2017-1151/p-731f45ce06b4fbeb59e4acc7 (cited), eu-regulation-2017-1151/p-3b486b5dd9e647e4fe5821d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a","kind":"obligation","title":"Exhaust flow linearity validation repeat","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-731f45ce06b4fbeb59e4acc7","quote":"Er moet aan de lineariteitsvoorschriften van tabel A6/2 worden voldaan. Indien een toegestane tolerantie wordt overschreden, wordt een corrigerende maatregel genomen en wordt de validering herhaald."}],"actor":{"text":"PEMS validation test operator","evidenceIds":["e1"]},"action":{"text":"Meet Table A6/2 linearity requirements; take corrective action and repeat validation if permitted tolerance is exceeded.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-9f970190d49df625b4eed39b (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50001)

```text
hetzij wanneer de verbrandingsmotor voor het laatst wordt gestopt;
—
het voertuig stopt en de snelheid is lager dan of gelijk aan 1 km/h voor OVC-HEV’s en NOVC-HEV’s die de test beëindigen met een uitgeschakelde verbrandingsmotor;
Figuur 5
Definitie einde test
2.6.7.
„validering van het PEMS”: het proces ter beoordeling op een rollenbank van de correcte installatie en werking binnen de opgegeven nauwkeurigheidsgrenzen van een draagbaar emissiemeetsysteem en de juistheid van de uitlaatgasmassadebietmetingen die zijn verkregen met een of meer niet-traceerbare uitlaatgasmassadebietmeters of berekend aan de hand van sensoren of ECU-signalen.
3. ALGEMENE VOORSCHRIFTEN
3.1. Nalevingsvoorschriften
Voor voertuigtypen waarvoor typegoedkeuring is verleend overeenkomstig deze bijlage mogen de volgens deze bijlage berekende definitieve RDE-emissieresultaten in eender welke in overeenstemming met de voorschriften van deze bijlage verrichte RDE-test niet hoger zijn dan eender welke van de relevante Euro 6-emissiegrenswaarden in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007. De fabrikant bevestigt de naleving van deze verordening door het invullen van het in aanhangsel 12 vermelde RDE-certificaat.
De fabrikant kan verklaren dat aan lagere emissiegrenswaarden wordt voldaan door hetzij voor NOX, hetzij voor PN, hetzij voor beide lagere waarden, de zogeheten „aangegeven maximale RDE-waarden”, aan te geven in het RDE-certificaat van de fabrikant in aanhangsel 12 en in het certificaat van overeenstemming van elk voertuig. Deze aangegeven maximale RDE-waarden worden gebruikt om te controleren of auto’s de voorschriften naleven waar van toepassing, bijvoorbeeld voor tests die worden verricht tijdens controles van de conformiteit tijdens het gebruik en het markttoezicht.
De RDE-prestaties worden aangetoond door de PEMS-testfamilie op de weg aan de nodige tests te onderwerpen met haar normale rijpatronen, onder normale omstandigheden en met een normale lading. De nodige tests moet representatief zijn voor voertuigen die worden gebruikt op hun echte routes en met hun normale lading. Aan de voorschriften inzake emissiegrenswaarden moet worden voldaan voor de stadscyclus en de volledige PEMS-rit.
De bij deze bijlage voorgeschreven RDE-tests vestigen een vermoeden van conformiteit. Het vermoeden van conformiteit kan opnieuw worden beoordeeld door aanvullende RDE-tests. De nalevingscontrole wordt verricht overeenkomstig de voorschriften voor de conformiteit tijdens het gebruik.
3.2. Facilitering van PEMS-tests
De lidstaten zorgen ervoor dat voertuigen met een PEMS kunnen worden getest op de openbare weg, met inachtneming van de procedures van hun eigen nationale recht en van de plaatselijke verkeerswetgeving en veiligheidsvoorschriften.
De fabrikanten zorgen ervoor dat voertuigen door met een PEMS kunnen worden getest Dit betekent onder meer:
a)
de uitlaatpijp zo bouwen dat bemonstering van de uitlaat wordt vergemakkelijkt, of geschikte adapters voor uitlaatpijpen beschikbaar stellen voor tests door de instanties;
b)
indien de bouw van de uitlaatpijp de bemonstering van de uitlaat niet vergemakkelijkt, bieden fabrikanten onafhankelijke partijen ook de mogelijkheid om adapters te kopen of te huren via hun netwerk voor reserveonderdelen of onderhoudsapparaten (bv. RMI-portaal), via erkende dealers of via een contactpunt op de vermelde openbaar toegankelijke website;
```

### eu-regulation-2017-1151 p-bfb7bd7b9db390fcfc587000 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50001)

```text
c)
beschikbare richtsnoeren online aanbieden, zonder vereiste om zich te registreren of in te loggen, over hoe een PEMS op voertuigen kan worden aangesloten;
d)
toegang bieden tot ECU-signalen die relevant zijn voor deze bijlage, zoals vermeld in tabel A4/1 van aanhangsel 4; en
e)
de nodige administratieve regelingen treffen.
3.3. Keuze van voertuigen voor PEMS-tests
▼M6
PEMS-tests zijn niet verplicht voor elk “ voertuigtype wat emissies betreft ”. De voertuigfabrikant mag verschillende voertuigemissietypen samenvoegen om een “PEMS-testfamilie” te vormen overeenkomstig de voorschriften van punt 3.3.1 van dit aanhangsel, die moet worden gevalideerd overeenkomstig de voorschriften van punt 3.4.
▼M5
Symbolen, parameters en eenheden
N
—
aantal voertuigemissietypen
NT
—
minimumaantal voertuigemissietypen
PMRH
—
hoogste vermogen per gewichtseenheid van alle voertuigen in de PEMS-testfamilie
```

### eu-regulation-2017-1151 p-59ac53fac59dc328dc806d49 (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50001, lk-6a1eae84-117c-4aeb-a773-3d507bf50002)

```text
PMRL
—
laagste vermogen per gewichtseenheid van alle voertuigen in de PEMS-testfamilie
V_eng_max
—
maximaal motorvolume van alle voertuigen in de PEMS-testfamilie
3.3.1. Samenstelling van een PEMS-testfamilie
Een PEMS-testfamilie bestaat uit afgewerkte voertuigen van een fabrikant met soortgelijke emissiekenmerken. Voertuigemissietypen kunnen slechts in een PEMS-testfamilie worden opgenomen voor zover de voertuigen in een PEMS-testfamilie identiek zijn wat betreft de kenmerken voor elk van de onderstaande administratieve en technische criteria.
3.3.1.1. Administratieve criteria
a)
De goedkeuringsinstantie die de emissietypegoedkeuring verleent overeenkomstig deze bijlage („instantie”).
b)
De fabrikant die de emissietypegoedkeuring overeenkomstig deze bijlage heeft ontvangen („fabrikant”).
3.3.1.2. Technische criteria
a)
Type aandrijving (bv. verbrandingsmotor, NOVC-HEV, OVC-HEV)
b)
Soort(en) brandstof(fen) (bv. benzine, diesel, lpg, aardgas). Bifuel- en flexfuelvoertuigen kunnen in één groep worden opgenomen met andere voertuigen waarmee zij één van de brandstofsoorten gemeen hebben.
c)
Verbrandingsproces (bv. tweetakt, viertakt)
```

### eu-regulation-2017-1151 p-5d3f93e55ca218ebc993f6c3 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50002, lk-6a1eae84-117c-4aeb-a773-3d507bf50003, lk-6a1eae84-117c-4aeb-a773-3d507bf50004)

```text
d)
Aantal cilinders
e)
Configuratie van het cilinderblok (bv. in lijn, in V, stervormig, horizontaal tegenover elkaar liggend)
f)
Cilinderinhoud
De voertuigfabrikant stelt een waarde vast voor V_eng_max (= maximale cilinderinhoud van alle voertuigen in de PEMS-testfamilie). De cilinderinhoud van de voertuigen in de PEMS-testfamilie mag niet meer dan –22 % van V_eng_max afwijken indien V_eng_max ≥ 1500 ccm en niet meer dan –32 % van V_eng_max indien V_eng_max < 1500 ccm.
g)
Type brandstoftoevoer (bv. indirecte, directe of gecombineerde inspuiting)
h)
Type koelsysteem (bv. lucht, water, olie)
i)
Aanzuigsysteem zoals natuurlijke aanzuiging, drukvulling, type drukvulling (bv. extern, enkele of meervoudige turbo, variabele geometrie)
j)
Typen en volgorde van uitlaatgasnabehandelingssystemen (bv. driewegkatalysator, oxidatiekatalysator, lean NOX-vanger, SCR, lean NOX-katalysator, deeltjesvanger)
k)
Uitlaatgasrecirculatie (met of zonder, intern/extern, gekoeld of niet-gekoeld, lage/hoge druk)
3.3.1.3. Uitbreiding van een PEMS-testfamilie
Een bestaande PEMS-testfamilie mag worden uitgebreid door toevoeging van nieuwe voertuigemissietypen. De uitgebreide PEMS-testfamilie en de validatie ervan moeten ook aan de voorschriften van de punten 3.3 en 3.4 voldoen. Hiervoor kunnen PEMS-tests van meer voertuigen nodig zijn om de uitgebreide PEMS-testfamilie te valideren overeenkomstig punt 3.4.
3.3.1.4. Definitie alternatieve PEMS-testfamilie
```

### eu-regulation-2017-1151 p-b703a4b47eb1701577798303 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50002, lk-6a1eae84-117c-4aeb-a773-3d507bf50003, lk-6a1eae84-117c-4aeb-a773-3d507bf50004)

```text
Als alternatief voor de bepalingen van de punten 3.3.1.1 en 3.3.1.2 kan de voertuigfabrikant een PEMS-testfamilie definiëren die identiek is aan een enkel voertuigemissietype of een enkele WLTP IP-familie. In dat geval hoeft slechts één voertuig van de familie te worden getest, in een warme of koude test, dat de instantie naar eigen goeddunken mag kiezen, en hoeft de PEMS-testfamilie niet te worden gevalideerd zoals in punt 3.4.
3.4. Validering van een PEMS-testfamilie
3.4.1. Algemene voorschriften voor de validering van een PEMS-testfamilie
3.4.1.1. De voertuigfabrikant stelt de typegoedkeuringsinstantie een representatief voertuig van de PEMS-testfamilie ter beschikking. Het voertuig wordt onderworpen aan een PEMS-test die wordt verricht door een technische dienst om aan te tonen dat het representatieve voertuig voldoet aan de voorschriften van deze bijlage.
3.4.1.2. De typegoedkeuringsinstantie kiest bijkomende voertuigen overeenkomstig de voorschriften van punt 3.4.3 voor PEMS-tests die worden verricht door een technische dienst om aan te tonen dat de gekozen voertuigen voldoen aan de voorschriften van deze bijlage. De technische criteria voor de keuze van een bijkomend voertuig overeenkomstig punt 3.4.3 worden geregistreerd samen met de testresultaten.
3.4.1.3. Met toestemming van de typegoedkeuringsinstantie kan een PEMS-test door een andere exploitant ook worden verricht onder toezicht van een technische dienst, mits ten minste de in de punten 3.4.3.2 en 3.4.3.6 voorgeschreven voertuigtests en in totaal ten minste 50 % van de voorgeschreven PEMS-tests voor de validatie van de PEMS-testfamilie worden verricht door een technische dienst. In een dergelijk geval blijft de technische dienst verantwoordelijk voor de correcte uitvoering van alle PEMS-tests overeenkomstig de voorschriften van deze bijlage.
3.4.1.4. Het resultaat van een PEMS-test van een specifiek voertuig mag worden gebruikt voor de validatie van verschillende PEMS-testfamilies onder de volgende voorwaarden:
—
de voertuigen in alle te valideren PEMS-testfamilies worden goedgekeurd door één enkele autoriteit overeenkomstig deze bijlage en deze autoriteit stemt in met het gebruik van de PEMS-test van het voertuig in kwestie voor de validatie van verschillende PEMS-testfamilies;
—
elke te valideren PEMS-testfamilie omvat een voertuigemissietype dat het specifieke voertuig omvat.
3.4.2.
Voor elke validatie worden de geldende verantwoordelijkheden geacht te worden gedragen door de fabrikant van de voertuigen in de desbetreffende familie, ongeacht of deze fabrikant betrokken is geweest bij de PEMS-test van het specifieke voertuigemissietype.
3.4.3.
Keuze van voertuigen voor PEMS-tests bij de validering van een PEMS-testfamilie
Bij de keuze van voertuigen uit een PEMS-testfamilie moet ervoor worden gezorgd dat de volgende voor verontreinigende emissies relevante technische kenmerken door een PEMS-test worden bestreken. Eén specifiek voor de test gekozen voertuig kan representatief zijn voor verschillende technische kenmerken. Voor de validatie van een PEMS-testfamilie worden op de volgende wijze voertuigen voor de PEMS-tests gekozen:
3.4.3.1.
Voor elke brandstoffencombinatie (bv. benzine-lpg, benzine-aardgas, alleen benzine), waarop sommige voertuigen van de PEMS-testfamilie kunnen rijden, moet ten minste één voertuig dat op deze brandstoffencombinatie kan rijden, worden gekozen voor PEMS-tests.
3.4.3.2.
De fabrikant vermeldt een PMRH-waarde (= hoogste vermogen per gewichtseenheid van alle voertuigen in de PEMS-testfamilie) en een PMRL-waarde (= laagste vermogen per gewichtseenheid van alle voertuigen in de PEMS-testfamilie). Voor de tests wordt ten minste één voertuigconfiguratie die representatief is voor de gespecificeerde PMRH en één voertuigconfiguratie die representatief is voor de gespecificeerde PMRL van een PEMS-testfamilie gekozen. De vermogen-massaverhouding van een voertuig mag niet meer dan 5 % afwijken van de voorgeschreven waarde voor PMRH of PMRL, opdat het voertuig als representatief voor deze waarde wordt beschouwd.
```

### eu-regulation-2017-1151 p-a44bd7bddf9c83d7b440f6ad (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50003, lk-6a1eae84-117c-4aeb-a773-3d507bf50004)

```text
3.4.3.3.
Voor de tests wordt ten minste één voertuig voor elk in voertuigen van de PEMS-testfamilie toegepast transmissietype (bv. handgeschakeld, automatisch, DCT) gekozen.
3.4.3.4.
Voor de test wordt ten minste één voertuig voor elke configuratie van aangedreven assen gekozen indien dergelijke voertuigen tot de PEMS-testfamilie behoren.
3.4.3.5.
Voor elke in een voertuig van de PEMS-testfamilie voorkomende cilinderhoud wordt ten minste één representatief voertuig getest.
3.4.3.6.
Ten minste één voertuig in de PEMS-testfamilie moet worden getest met een warme start.
3.4.3.7.
Onverminderd het bepaalde in de punten 3.4.3.1 tot en met 3.4.3.6 wordt voor de test ten minste het volgende aantal voertuigemissietypen van een gegeven PEMS-testfamilie gekozen:
Aantal voertuigemissietypen in een PEMS-testfamilie (N)
Minimumaantal van voor PEMS-tests met koude start gekozen voertuigemissietypen (NT)
Minimumaantal van voor PEMS-tests met warme start gekozen voertuigemissietypen
1
1
1 (1)
van 2 tot en met 4
2
1
van 5 tot en met 7
```

### eu-regulation-2017-1151 p-cbc43670140a62f83e6357ac (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50005)

```text
—
tijdstip van omschakeling van het gasdebiet [s]
t10
—
tijdstip van 10 %-respons van de eindwaarde
t50
—
tijdstip van 50 %-respons van de eindwaarde
t90
—
tijdstip van 90 %-respons van de eindwaarde
Nog te bepalen
—
nog te bepalen
X
—
onafhankelijke variabele of referentiewaarde
x min
—
minimumwaarde
```

### eu-regulation-2017-1151 p-30125e113b34aa1e9b9b3ef1 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50005)

```text
Y
—
afhankelijke variabele of gemeten waarde
3. LINEARITEITSVERIFICATIE
3.1. Algemeen
De nauwkeurigheid en lineariteit van de analysatoren, debietmeetinstrumenten, sensoren en signalen moeten voldoen aan internationale of nationale normen. Eventuele sensoren en signalen die niet rechtstreeks traceerbaar zijn, bv. vereenvoudigde debietmeetinstrumenten, worden bij wijze van alternatief gekalibreerd met behulp van rollenbank-laboratoriumapparatuur die is gekalibreerd aan de hand van internationale of nationale normen.
3.2. Lineariteitsvoorschriften
Alle analysatoren, debietmeetinstrumenten, sensoren en signalen moeten voldoen aan de lineariteitsvoorschriften van tabel A5/1. Indien het luchtdebiet, het brandstofdebiet, de lucht-brandstofverhouding of het uitlaatgasmassadebiet wordt gemeten door de ECU, moet het berekende uitlaatgasmassadebiet voldoen aan de lineariteitsvoorschriften van tabel A5/1.
Tabel A5/1
Lineariteitsvoorschriften voor meetparameters en meetsystemen
Meetparameter/meetsysteem
Helling
a 1
Standaardfout van de schatting
SEE
Determinatiecoëfficiënt r 2
Brandstofdebiet (1)
≤ 1 % xmax
0,98 – 1,02
≤ 2 % van xmax
```

### eu-regulation-2017-1151 p-45d320e7ba7c16be1869252c (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50005, lk-6a1eae84-117c-4aeb-a773-3d507bf50006)

```text
≥ 0,990
Luchtdebiet15
≤ 1 % xmax
0,98 – 1,02
≤ 2 % van xmax
≥ 0,990
Uitlaatgasmassadebiet
≤ 2 % xmax
0,97 – 1,03
≤ 3 % van xmax
≥ 0,990
Gasanalysatoren
≤ 0,5 % max
0,99 – 1,01
≤ 1 % van xmax
≥ 0,998
Koppel (2)
≤ 1 % xmax
0,98 – 1,02
≤ 2 % van xmax
```

### eu-regulation-2017-1151 p-85596a944399e48a942542a5 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50006)

```text
≥ 0,990
PN-analysatoren (3)
≤ 5 % xmax
0,85 – 1,15 (4)
≤ 10 % van xmax
≥ 0,950
(1)
Facultatief om het uitlaatgasmassadebiet te bepalen.
(2)
Optionele parameter.
(3)
De lineariteitscontrole wordt geverifieerd met roetachtige deeltjes, zoals gedefinieerd in punt 6.2. van dit aanhangsel.
(4)
Te actualiseren op basis van overzichten van foutvoortplanting en -traceerbaarheid.
3.3. Frequentie van de lineariteitscontrole
Naleving van de lineariteitsvoorschriften van punt 3.2 moet worden gecontroleerd:
a)
voor elke gasanalysator ten minste om de twaalf maanden, en na iedere systeemreparatie, onderdeelvervanging of wijziging die de kalibratie zou kunnen beïnvloeden;
b)
voor andere relevante instrumenten zoals PN-analysatoren, uitlaatgasmassadebietmeters en traceerbaar gekalibreerde sensoren, telkens wanneer schade wordt vastgesteld overeenkomstig de interne inspectieprocedures of door de fabrikant van de apparatuur, maar niet meer dan één jaar vóór de eigenlijke test.
```

### eu-regulation-2017-1151 p-d7850e9fdce69134518dfc1a (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50006)

```text
De lineariteitvoorschriften van punt 3.2 voor sensoren of ECU-signalen die niet rechtstreeks traceerbaar zijn, worden voor elke PEMS-voertuigopstelling met een traceerbaar gekalibreerde meetvoorziening op de rollenbank uitgevoerd.
3.4. Procedure voor lineariteitscontrole
3.4.1. Algemene voorschriften
De relevante analysatoren, instrumenten en sensoren moeten worden teruggebracht tot hun normale rijklare toestand volgens de aanbevelingen van de fabrikant. De analysatoren, instrumenten en sensoren moeten worden gebruikt bij de voor hen vastgestelde temperatuur, druk en stroom.
3.4.2. Algemene werkwijze
De lineariteit wordt gecontroleerd voor elk normaal werkingsgebied door middel van de volgende stappen:
a)
de analysator, het debietmeetinstrument of de sensor wordt op nul gezet door middel van een nulsignaal. Voor gasanalysatoren wordt gezuiverde synthetische lucht of stikstof in de analysatorpoort geleid via een gastraject dat zo rechtstreeks en kort mogelijk is;
b)
de analysator, het debietmeetinstrument of de sensor wordt geijkt door middel van een ijksignaal. Voor gasanalysatoren wordt een passend ijkgas in de analysatorpoort geleid via een gastraject dat zo rechtstreeks en kort mogelijk is;
c)
de nulprocedure van stap a) wordt herhaald;
d)
de lineariteit wordt gecontroleerd door ten minste tien ongeveer gelijkmatig verdeelde en geldige referentiewaarden (waaronder nul) in te voeren. De referentiewaarden voor de concentratie van componenten, het uitlaatgasmassadebiet en andere relevante parameters worden zodanig gekozen dat zij voldoen aan de tijdens de emissietests verwachte waarden. Voor metingen van het uitlaatgasmassadebiet mogen referentiepunten van minder dan 5 % van de maximale kalibratiewaarde worden uitgesloten van de lineariteitscontrole;
e)
Voor gasanalysatoren worden bekende gasconcentraties overeenkomstig punt 5 in de analysatorpoort geleid. Er moet voldoende tijd worden gegeven voor stabilisatie van het signaal. Voor deeltjesaantalanalysatoren moet de deeltjesaantalconcentratie ten minste twee keer de aantoonbaarheidsgrens bedragen (gedefinieerd in punt 6.2).
f)
de waarden die worden beoordeeld, en, indien nodig, de referentiewaarden, moeten worden geregistreerd met een constante frequentie van een meervoud van 1,0 Hz gedurende 30 seconden (60 seconden voor deeltjesaantalanalysatoren).
g)
aan de hand van de rekenkundige gemiddelden tijdens die 30 seconden (of 60 s) worden de parameters van de lineaire regressie volgens de kleinste-kwadratenmethode berekend, met de best passende formule, namelijk:
```

### eu-regulation-2017-1151 p-ff291e2501dae38ec6048bca (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50007, lk-6a1eae84-117c-4aeb-a773-3d507bf50008)

```text
Facultatief om het uitlaatgasmassadebiet te bepalen
(4)
Het voorschrift is alleen van toepassing op de snelheidssensor; indien de voertuigsnelheid wordt gebruikt om parameters als de versnelling, het product van snelheid en positieve versnelling, of de relatieve positieve versnelling (RPA, relative positive acceleration) te bepalen, moet het snelheidssignaal een nauwkeurigheid van 0,1 % boven de 3 km/h en een bemonsteringsfrequentie van 1 Hz hebben. Aan dit nauwkeurigheidsvoorschrift kan worden voldaan door gebruik te maken van een signaal voor de draaisnelheid van de wielen.
Aanhangsel 6
Validering van het PEMS en niet-traceerbaar uitlaatgasmassadebiet
1. INLEIDING
Dit aanhangsel bevat de voorschriften om onder veranderende omstandigheden de functionaliteit van het geïnstalleerde PEMS te valideren, alsmede de juistheid van het uitlaatgasmassadebiet verkregen van niet-traceerbare uitlaatgasmassadebietmeters of berekend aan de hand van ECU-signalen.
2. SYMBOLEN, PARAMETERS EN EENHEDEN
a 0
—
y-intercept van de regressielijn
a 1
—
helling van de regressielijn
r 2
—
determinatiecoëfficiënt
x
—
werkelijke waarde van het referentiesignaal
```

### eu-regulation-2017-1151 p-dfdace1507fa445cc1e9d761 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50007, lk-6a1eae84-117c-4aeb-a773-3d507bf50008)

```text
y
—
werkelijke waarde van het te valideren signaal
3. VALIDERINGSPROCEDURE VOOR HET PEMS
3.1. Frequentie van de PEMS-validering
Aanbevolen wordt de correcte installatie van een PEMS op een voertuig te valideren via vergelijking met in het laboratorium geïnstalleerde uitrusting bij een rollenbanktest, hetzij vóór de RDE-test, hetzij, als alternatief, na de voltooiing van een test. Voor tests die worden uitgevoerd tijdens de typegoedkeuring is de valideringstest verplicht.
3.2. PEMS-valideringsprocedure
3.2.1. Installatie van het PEMS
Het PEMS wordt geïnstalleerd en voorbereid overeenkomstig de voorschriften van aanhangsel 4. De installatie van het PEMS mag niet worden gewijzigd in de periode tussen de validering en de RDE-test.
3.2.2. Testomstandigheden
De valideringstest wordt verricht op een rollenbank en dit gebeurt, voor zover mogelijk, onder typegoedkeuringsomstandigheden overeenkomstig de voorschriften van VN-Reglement nr. 154. Aanbevolen wordt om de uitlaatgasstroom die tijdens de valideringstest door het PEMS wordt onttrokken, terug te leiden naar de CVS. Indien dit niet mogelijk is, worden de CVS-uitslagen gecorrigeerd voor de onttrokken uitlaatgasmassa. Indien het uitlaatgasmassadebiet is gevalideerd met een uitlaatgasmassadebietmeter, wordt een kruiscontrole aanbevolen van de massadebietmetingen met gegevens afkomstig van een sensor of de ECU.
3.2.3. Gegevensanalyse
De totale emissies per afstand [g/km] gemeten met laboratoriumapparatuur worden berekend overeenkomstig VN-Reglement nr. 154. De emissies zoals gemeten met het PEMS worden berekend overeenkomstig aanhangsel 7, bij elkaar opgeteld om de totale massa van de verontreinigende stoffen [g] te verkrijgen, en vervolgens gedeeld door de testafstand [km] zoals verkregen van de rollenbank. De totale massa aan verontreinigende stoffen per afstand [g/km], zoals bepaald door het PEMS en door het referentielaboratoriumsysteem, wordt geëvalueerd aan de hand van de voorschriften van punt 3.3. Voor de validatie van metingen van NOX-emissies wordt een vochtigheidscorrectie toegepast overeenkomstig VN-Reglement nr. 154.
3.3. Toegestane toleranties voor de PEMS-validering
De resultaten van de PEMS-validering moeten voldoen aan de voorschriften van tabel A6/1. Indien een toegestane tolerantie wordt overschreden, wordt een corrigerende maatregel genomen en wordt de PEMS-validering herhaald.
Tabel A6/1
Toegestane toleranties
Parameter [eenheid]
Toegestane absolute tolerantie
Afstand [km] (1)
```

### eu-regulation-2017-1151 p-fe7a0a3fc7a2ed79ee3c27db (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50007, lk-6a1eae84-117c-4aeb-a773-3d507bf50008, lk-6a1eae84-117c-4aeb-a773-3d507bf50009)

```text
250 m van de laboratoriumstandaard
THC (2) [mg/km]
15 mg/km of 15 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
CH4 (3) [mg/km]
15 mg/km of 15 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
NMHC (3) [mg/km]
20 mg/km of 20 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
PN (3) [#/km]
8•1010 p/km of 42 % van de laboratoriumstandaard (3), waarbij de grootste waarde van toepassing is
CO (3) [mg/km]
100 mg/km of 15 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
CO2 [g/km]
10 g/km of 7,5 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
NOX (3) [mg/km]
10 mg/km of 12,5 % van de laboratoriumstandaard, waarbij de grootste waarde van toepassing is
(1)
Alleen van toepassing als de voertuigsnelheid door de ECU wordt bepaald; om aan de toegestane tolerantie te voldoen, is het toegestaan de ECU-snelheidsmetingen van het voertuig op basis van de resultaten van de valideringstest aan te passen
(2)
Parameter alleen verplicht indien meting vereist voor naleving van de grenswaarden.
(3)
```

### eu-regulation-2017-1151 p-5a018f86d9be1cc544310768 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50009, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a)

```text
PMP-systeem
4. VALIDERINGSPROCEDURE VOOR HET UITLAATGASMASSADEBIET BEPAALD DOOR NIET-TRACEERBARE INSTRUMENTEN EN SENSOREN
4.1. Frequentie van de validering
De lineariteit van niet-traceerbare uitlaatgasmassadebietmeters of het uitlaatgasmassadebiet die is berekend aan de hand van niet-traceerbare sensoren of ECU-signalen moet niet alleen voldoen aan de lineariteitsvoorschriften van punt 3 van aanhangsel 5 onder stationaire omstandigheden, maar moet ook worden gevalideerd onder veranderende omstandigheden voor elk testvoertuig met behulp van een gekalibreerde uitlaatgasmassadebietmeter of het CVS.
4.2. Valideringsprocedure
De validering moet worden uitgevoerd op een rollenbank onder typegoedkeuringsomstandigheden, voor zover van toepassing op hetzelfde voertuig dat wordt gebruikt voor de RDE-test. Als referentie wordt een traceerbaar gekalibreerde debietmeter gebruikt. De omgevingstemperatuur moet vallen binnen de waarden die zijn vastgesteld in punt 5.1 van deze bijlage. De installatie van de uitlaatgasmassadebietmeter en de uitvoering van de test moeten voldoen aan de voorschriften van punt 3.4.3 van aanhangsel 4.
De volgende berekeningsstappen moeten worden genomen om de lineariteit te valideren:
a)
Het te valideren signaal en het referentiesignaal moeten in de tijd worden gecorrigeerd door, voor zover van toepassing, te voldoen aan de voorschriften van punt 3 van aanhangsel 7.
b)
Punten onder 10 % van de maximale debietwaarde worden uitgesloten van de verdere analyse.
c)
Bij een constante frequentie van ten minste 1,0 Hz moeten het te valideren signaal en het referentiesignaal met elkaar in verband worden gebracht met behulp van de best passende vergelijking die luidt als volgt:
waarbij
y
de werkelijke waarde van het te valideren signaal
a 1
de helling van de regressielijn is;
x
de werkelijke waarde van het referentiesignaal
```

### eu-regulation-2017-1151 p-731f45ce06b4fbeb59e4acc7 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50009, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a)

```text
a 0
het y-afsnijpunt van de regressierechte is;
Voor elke meetparameter en elk meetsysteem moet de standaardfout van de schatting (SEE) van y over x en de determinatiecoëfficiënt (r 2) worden berekend.
d)
de parameters van de lineaire regressie moeten voldoen aan de voorschriften van tabel A6/2.
4.3. Voorschriften
Er moet aan de lineariteitsvoorschriften van tabel A6/2 worden voldaan. Indien een toegestane tolerantie wordt overschreden, wordt een corrigerende maatregel genomen en wordt de validering herhaald.
Tabel A6/2
Lineariteitsvoorschriften voor berekend en gemeten uitlaatgasmassadebiet
Meetparameter/ meetsysteem
a 0
Helling a 1
Standaardfout van de schatting SEE
Determinatiecoëfficiënt
r 2
Uitlaatgasmassadebiet
0,0 ± 3,0 kg/h
1,00 ± 0,075
≤ 10 % max
≥ 0,90
```

### eu-regulation-2017-1151 p-3b486b5dd9e647e4fe5821d4 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad000a)

```text
Aanhangsel 7
Bepaling van de momentane verdampingsemissies
1. INLEIDING
In dit aanhangsel wordt de procedure beschreven voor het bepalen van de momentane massa en de deeltjesaantalemissies [g/s; #/s], na toepassing van de regels voor gegevensconsistentie van aanhangsel 4. De momentane massa en de deeltjesaantalemissies zullen vervolgens worden gebruikt voor de evaluatie van een RDE-testrit en de berekening van het definitieve emissieresultaat zoals beschreven in aanhangsel 11.
2. SYMBOLEN, PARAMETERS EN EENHEDEN
α
—
molaire waterstofverhouding (H/C)
β
—
molaire koolstofverhouding (C/C)
γ
—
molaire zwavelverhouding (S/C)
δ
—
molaire stikstofverhouding (N/C)
Δtt,i
—
omzettingstijd t van de analysator [s]
```

