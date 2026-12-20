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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at 3cea9c7005869b12f5ac3ab230ad4199c40640b5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at 3cea9c7005869b12f5ac3ab230ad4199c40640b5"
 }
]
```

## lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b

- inputSha256: `31660bf730673128f21cf7be3bea850d60a757e0daa09cb012e8fb63f47b25cc`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-49eaf6a2b7f0111a93f8a450 (context), eu-f-gas-regulation-2024-573/p-b7b0663cc67e7d822e70d450 (cited), eu-f-gas-regulation-2024-573/p-237e611b9d463dc96980cbf6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b","kind":"definition","title":"HFC quota CO2-equivalent rounding","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b7b0663cc67e7d822e70d450","quote":"De referentiewaarden en quota voor het in de handel brengen van fluorkoolwaterstoffen zoals bedoeld in de artikelen 16 en 17 worden berekend als de gecumuleerde hoeveelheden van alle fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalent, afgerond op de meest nabije ton."}],"actor":{"text":"Person calculating reference values and quotas","evidenceIds":["e1"]},"action":{"text":"Calculate cumulative HFC amounts in tonnes CO2-equivalent, rounded to nearest tonne.","evidenceIds":["e1"]},"limitations":["Verify Annex IV category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007

- inputSha256: `8e170843a84b7818ac74419567545879b6d39038b2a5722ec141c0bd2fe8bac4`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-65d6b850107ef57f44327a77 (context), eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (cited), eu-f-gas-regulation-2024-573/p-b6e5b0e8e5e0f709e197b295 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007","kind":"obligation","title":"HFC quota allocation payment","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b93db57dd2ca19dbe021020f","quote":"De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b93db57dd2ca19dbe021020f","quote":"Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b93db57dd2ca19dbe021020f","quote":"In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht."}],"actor":{"text":"Producer or importer","evidenceIds":["e1","e2","e3"]},"action":{"text":"Allocation follows payment of EUR 3 per tonne CO2-equivalent of allocated quota; partial payment within deadline results in corresponding partial allocation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Check Article 17(6) delegated adjustments for current amount.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1e6b9f4-e4b7-4a2d-9f31-c1b8d7a20008

- inputSha256: `deac7139bc2f6da5127eb26722d8172613cfc693bcd5fccbc20ca42a4fdc8d5e`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-b108ad28af82be5833c0044f (context), eu-f-gas-regulation-2024-573/p-47831c3dfbd6377bff4ab8d6 (cited), eu-f-gas-regulation-2024-573/p-497598a68edaaeee9122ed45 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1e6b9f4-e4b7-4a2d-9f31-c1b8d7a20008","kind":"obligation","title":"F-gas prohibited non-refillable container seizure","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-47831c3dfbd6377bff4ab8d6","quote":"De douaneautoriteiten gaan over tot de inbeslagname of verbeurdverklaring van de door deze verordening verboden niet-navulbare houders, zoals vermeld in artikel 11, lid 3, tweede alinea, punt a), van deze verordening, met het oog op verwijdering door vernietiging overeenkomstig de artikelen 197 en 198 van Verordening (EU) nr. 952/2013, of stellen de bevoegde autoriteiten in kennis teneinde de inbeslagname of verbeurdverklaring van die houders met het oog op verwijdering door vernietiging te verzekeren."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-47831c3dfbd6377bff4ab8d6","quote":"De markttoezichtautoriteiten nemen dergelijke houders ook uit de handel of roepen ze terug overeenkomstig artikel 16 van Verordening (EU) 2019/1020."}],"actor":{"text":"Customs or market surveillance authority","evidenceIds":["e1","e2"]},"action":{"text":"Customs seizes or confiscates prohibited non-refillable containers for destruction or informs competent authorities to ensure such seizure or confiscation; market surveillance also withdraws or recalls them.","evidenceIds":["e1","e2"]},"limitations":["Check product classification, gas annex, role, exemptions, applicable implementing and delegated acts and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d7b310c9-c48a-49e1-8d72-b7c1a6e2000b

- inputSha256: `ab36b88fb1e1c656036ac87cd0dbbf95cb6eb56ab7f8e6be93985b232d08941c`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-8da1d7181094c6dd2181294e (context), eu-f-gas-regulation-2024-573/p-24f362506a18881b48adb5a4 (cited), eu-f-gas-regulation-2024-573/p-2ccf55a58a5e716666c23d7e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7b310c9-c48a-49e1-8d72-b7c1a6e2000b","kind":"deadline","title":"F-gas Commission mobile equipment alternatives review","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-24f362506a18881b48adb5a4","quote":"De Commissie publiceert uiterlijk op 1 juli 2027 een rapport waarin wordt beoordeeld of kosteneffectieve, technisch haalbare, energie-efficiënte en betrouwbare alternatieven bestaan die de vervanging van gefluoreerde broeikasgassen in mobiele koeling- en mobiele klimaatregelingsapparatuur mogelijk maken, en dient, indien passend, een wetgevingsvoorstel in bij het Europees Parlement en de Raad met het oog op de wijziging van de lijst in bijlage IV."}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"Publish report assessing cost-effective, technically feasible, energy-efficient and reliable alternatives in mobile refrigeration and air-conditioning; submit proposal to amend Annex IV if appropriate.","evidenceIds":["e1"]},"timing":[{"text":"By 1 July 2027.","evidenceIds":["e1"]}],"limitations":["A Commission review or power to amend does not itself change prohibitions. Verify later delegated acts and current annex versions.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004

- inputSha256: `4eda7155c490167ba2dc75fe08db8da85d2d1e9f51c3b975952517fa0f67c951`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-b6e5b0e8e5e0f709e197b295 (context), eu-f-gas-regulation-2024-573/p-85384a4d0134cd79db2920c0 (cited), eu-f-gas-regulation-2024-573/p-d02b3ed320151f62d82ea898 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004","kind":"obligation","title":"HFC quota applicant prior experience","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-85384a4d0134cd79db2920c0","quote":"Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-85384a4d0134cd79db2920c0","quote":"De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor."}],"actor":{"text":"Producer or importer seeking Article 17(4) allocation","evidenceIds":["e1","e2"]},"action":{"text":"Have three consecutive years of experience before allocation period in chemical trading or servicing refrigeration, air conditioning, fire protection equipment or heat pumps; provide evidence on Commission request.","evidenceIds":["e1","e2"]},"limitations":["Check product classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006

- inputSha256: `cf97bdf079726c5a67725ab19af9cd81f0722f50384595bacc7b86b99e0bae95`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-65d6b850107ef57f44327a77 (context), eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (cited), eu-f-gas-regulation-2024-573/p-b6e5b0e8e5e0f709e197b295 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006","kind":"deadline","title":"HFC quota reserve declaration cycle","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b93db57dd2ca19dbe021020f","quote":"Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal."}],"actor":{"text":"Producer or importer","evidenceIds":["e1"]},"action":{"text":"May submit declaration in F-gas portal for reserve quotas by 1 April 2027 and thereafter at least every three years (initial 1 June 2024 deadline).","evidenceIds":["e1"]},"limitations":["Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f1d8a3c7-a71c-4bd3-9e82-c8d2a7f10004

- inputSha256: `62b1944c535d37a19a961532d8f27cda8b67dc0f7447c8f3b5e6a73992c7435b`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-b74e06c07974f48e5ea039e4 (context), eu-f-gas-regulation-2024-573/p-650d8dfae9dcaf59c01ba7ad (cited), eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f1d8a3c7-a71c-4bd3-9e82-c8d2a7f10004","kind":"obligation","title":"F-gas Article 7(5) records retention","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-650d8dfae9dcaf59c01ba7ad","quote":"De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie."}],"actor":{"text":"Undertakings covered by Article 7(5)","evidenceIds":["e1"]},"action":{"text":"Retain the records specified in the first subparagraph for at least five years after production, placing on market, supply or receipt and provide on request to competent Member State authorities or Commission.","evidenceIds":["e1"]},"conditions":[{"text":"Restricted to Article 7(5) undertaking and records scope; not a universal retention trigger for all F-gas logs.","evidenceIds":["e1"]}],"limitations":["Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006

- inputSha256: `18680a78871f505fdcb86bdcea974b6257e60aa0f2b7994038be66895e836c6c`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006","kind":"prohibition","title":"Small stationary chiller full F-gas restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2032"}],"actor":{"text":"Person placing covered equipment on market","evidenceIds":["e1","e2"]},"action":{"text":"Annex IV point 7(c) restricts chillers with rated capacity at most 12 kW containing or relying on F-gases.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Where necessary to meet safety requirements at site; assess other Article 11 derogations.","evidenceIds":["e1","e2"]}],"timing":[{"text":"From 1 January 2032.","evidenceIds":["e1","e2"]}],"limitations":["Verify Annex IV equipment category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b

- inputSha256: `18d8dec33cb358202adb0f0fa9c1c9b572e26771b1bfc013c4aefa9ac9f67836`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b","kind":"prohibition","title":"Other self-contained HVAC and heat pump GWP 150 restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2030"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."}],"actor":{"text":"Person placing covered equipment on market","evidenceIds":["e1","e4"]},"action":{"text":"Article 11(1) prohibits, from the date in Annex IV, placing on the market the products and equipment listed there; Annex IV point 8(e) lists other self-contained air-conditioning equipment and heat pumps containing F-gases with GWP of 150 or more.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Safety exception: where safety requirements on site preclude F-gases with GWP below 150, the GWP limit is 750.","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Article 11(1) prohibition.","evidenceIds":["e4"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market, provided the repair or service does not increase capacity, the quantity of F-gas or the GWP of the gas used (conditions continue in Article 11(1) points a to c).","evidenceIds":["e5"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements.","evidenceIds":["e6"]}],"timing":[{"text":"From 1 January 2030.","evidenceIds":["e3","e4"]}],"limitations":["Verify Annex IV equipment category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005

- inputSha256: `9bc621938ec9d5a50d53429eb3e0601c1d793f4606b81b3323e647d1ac5c4a33`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-2071a4eeb35607c0ab541495 (context), eu-f-gas-regulation-2024-573/p-d69e94f822684243af53b00b (cited), eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005","kind":"obligation","title":"F-gas import export customs licence","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn."}],"actor":{"text":"Importer or exporter","evidenceIds":["e1","e2"]},"action":{"text":"Present a valid Commission-issued licence to customs for import or export of F-gases or products and equipment containing them.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Temporary storage and personal effects.","evidenceIds":["e1","e2"]}],"limitations":["Check product classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-49eaf6a2b7f0111a93f8a450 (context by lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b)

```text
Maximale hoeveelheid in ton CO2-equivalent
2025-2026
42 874 410
2027-2029
21 665 691
2030-2032
9 132 097
2033-2035
8 445 713
2036-2038
6 782 265
2039-2041
6 136 732
2042-2044
5 491 199
2045-2047
4 845 666
2048-2049
4 200 133
vanaf 2050
```

### eu-f-gas-regulation-2024-573 p-b7b0663cc67e7d822e70d450 (cited by lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b)

```text
0
2) De 2015-basiswaarde voor de maximale hoeveelheid is vastgesteld op: 176 700 479 ton CO2-equivalent.
3) De referentiewaarden en quota voor het in de handel brengen van fluorkoolwaterstoffen zoals bedoeld in de artikelen 16 en 17 worden berekend als de gecumuleerde hoeveelheden van alle fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalent, afgerond op de meest nabije ton.
4) Elke producent en importeur ontvangt referentiewaarden zoals bedoeld in artikel 17, lid 1, die als volgt worden berekend:
a)
een referentiewaarde voor het in de handel brengen van fluorkoolwaterstoffen, gebaseerd op het jaargemiddelde van de hoeveelheden fluorkoolwaterstoffen die vanaf 1 januari 2015 rechtmatig in de handel zijn gebracht, zoals gerapporteerd uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 en uit hoofde van artikel 26 van deze verordening voor de beschikbare jaren, waarbij ontvangen overdrachten in overweging worden genomen, met uitzondering van de hoeveelheden fluorkoolwaterstoffen voor de in artikel 26, lid 5, van deze verordening bedoelde toepassingen in dezelfde periode, op basis van de beschikbare gegevens;
b)
daarnaast, voor producenten en importeurs die het in de handel brengen van fluorkoolwaterstoffen voor de in artikel 26, lid 5, tweede alinea, van deze verordening bedoelde toepassing hebben gerapporteerd, een referentiewaarde gebaseerd op het jaargemiddelde van de hoeveelheden van die fluorkoolwaterstoffen voor een dergelijke toepassing die vanaf 1 januari 2020 rechtmatig in de handel zijn gebracht, zoals gerapporteerd uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 en artikel 26 van deze verordening voor de beschikbare jaren, op basis van de beschikbare gegevens.
BIJLAGE VIII
Toewijzingsmechanisme zoals bedoeld in artikel 17
1) Bepaling van de hoeveelheid die wordt toegewezen aan ondernemingen waarvoor uit hoofde van artikel 17, lid 1, referentiewaarden zijn vastgesteld.
Elke onderneming waarvoor referentiewaarden zijn vastgesteld, krijgt een quotum dat als volgt wordt berekend:
a)
een quotum dat overeenkomt met 89 % van de in bijlage VII, punt 4, a), bedoelde referentiewaarde, vermenigvuldigd met de maximale hoeveelheid voor het jaar waarvoor het quotum wordt toegewezen, gedeeld door de basiswaarde van 176 700 479 ton CO2-equivalent ( 11 ), en
b)
waar relevant, een quotum dat overeenkomt met de in bijlage VII, punt 4, b), bedoelde referentiewaarde. Vanaf 2027 wordt een dergelijk quotum bereikt door de referentiewaarde te vermenigvuldigen met een factor 0,85. Vanaf 2030 stemt een dergelijk quotum overeen met de referentiewaarde vermenigvuldigd met de maximale hoeveelheid voor het jaar waarvoor het quotum wordt toegewezen, gedeeld door de maximale hoeveelheid voor het jaar 2025.
Indien na de toewijzing van het volledige in de tweede alinea bedoelde quotum de maximale hoeveelheid wordt overschreden, worden alle quota proportioneel verlaagd.
2) Bepaling van het quotum dat wordt toegewezen aan ondernemingen die een verklaring op grond van artikel 17, lid 3, hebben ingediend.
De totale som van de uit hoofde van punt 1 toegewezen quota wordt afgetrokken van de maximale hoeveelheid voor het betrokken jaar als vastgesteld in bijlage VII om de reserve te bepalen die wordt toegewezen aan de ondernemingen die een verklaring uit hoofde van artikel 17, lid 3, hebben ingediend.
Elke onderneming ontvangt een toewijzing die overeenkomt met een proportioneel aandeel van de reserve.
```

### eu-f-gas-regulation-2024-573 p-237e611b9d463dc96980cbf6 (context by lk-d1b3f8e6-a37b-4ce2-9d81-b6c21f3a000b)

```text
Het proportionele aandeel wordt berekend door 100 te delen door het aantal ondernemingen dat een verklaring heeft ingediend.
3) De overeenkomstig artikel 31 vastgestelde sancties worden bij de bovengenoemde berekeningen in aanmerking genomen.
BIJLAGE IX
Op grond van artikel 26 te rapporteren gegevens
1) Elke in artikel 26, lid 1, eerste alinea, bedoelde producent brengt verslag uit over:
a)
de totale hoeveelheid van elke in de bijlagen I, II en III genoemde stof die hij in de Unie heeft geproduceerd, met inbegrip van de bijproductie, waarbij onderscheid wordt gemaakt tussen de opgevangen en niet opgevangen hoeveelheden, en wordt aangegeven welke hoeveelheden van de niet opgevangen hoeveelheden van die productie of bijproductie zijn vernietigd, of, indien opgevangen, de hoeveelheden die zijn vernietigd voordat zij in de handel werden gebracht, hetzij in de inrichtingen van de producent, hetzij ter vernietiging aan een andere onderneming overgedragen, alsook welke onderneming de vernietiging heeft uitgevoerd:
b)
de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt;
c)
de hoeveelheden van elke in de bijlagen I, II en III genoemde stof die hij in de Unie in de handel heeft gebracht, met afzonderlijke vermelding van:
i)
de hoeveelheden die in de handel worden gebracht voor gebruik als grondstof, met inbegrip, uitsluitend voor HFK-23, na voorafgaande opvanging of zonder voorafgaande opvanging;
ii)
rechtstreekse uitvoer;
iii)
de productie van doseerinhalatoren voor de toediening van farmaceutische ingrediënten;
iv)
gebruik in militaire apparatuur;
v)
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (context by lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007, lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006)

```text
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:
a)
voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en
b)
een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
De emissie van fluorkoolwaterstoffen tijdens de productie wordt beschouwd als zijnde in de handel gebracht in het jaar waarin de emissie plaatsvindt.
6.
Dit artikel en de artikelen 17, 20, 29 en 31 zijn ook van toepassing op fluorkoolwaterstoffen in vooraf gemengde polyolen.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (cited by lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007, lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006)

```text
Artikel 17
Vaststelling van referentiewaarden en quotumtoewijzingen voor het in de handel brengen van fluorkoolwaterstoffen
1.
Uiterlijk op 31 oktober 2024 en vervolgens ten minste om de drie jaar bepaalt de Commissie overeenkomstig bijlage VII referentiewaarden voor producenten en importeurs voor het in de handel brengen van fluorkoolwaterstoffen.
De Commissie bepaalt die referentiewaarden voor alle producenten en importeurs die in de voorbije drie jaar fluorkoolwaterstoffen in de handel hebben gebracht door middel van een uitvoeringshandeling waarbij voor alle producenten en importeurs referentiewaarden worden vastgesteld. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
2.
Een producent of importeur kan de Commissie in kennis stellen van een permanente opvolging of overname van het deel van zijn bedrijf dat voor dit artikel relevant is, met als gevolg een wijziging van zijn referentiewaarden en die van zijn rechtsopvolger.
De Commissie kan daarover relevante documentatie opvragen. De aangepaste referentiewaarden worden beschikbaar gesteld in het F-gasportaal.
3.
Uiterlijk op 1 juni 2024 en uiterlijk op 1 april 2027 en vervolgens ten minste om de drie jaar kunnen producenten en importeurs een verklaring afleggen om quota uit de in bijlage VIII bedoelde reserve te ontvangen via het F-gasportaal.
4.
Uiterlijk op 31 december 2024 en vervolgens elk jaar wijst de Commissie op grond van bijlage VIII quota toe aan iedere producent en importeur om fluorkoolwaterstoffen in de handel te brengen. De quota worden via het F-gasportaal aan de producenten en importeurs meegedeeld.
5.
De quotatoewijzingen worden pas toegewezen na betaling van het verschuldigde bedrag, dat gelijk is aan drie euro per ton CO2-equivalent van het toe te wijzen quotum. Producenten en importeurs worden via het F-gasportaal in kennis gesteld van het totale bedrag dat zij verschuldigd zijn voor hun berekende maximale quotumtoewijzing voor het volgende kalenderjaar en van de uiterste datum van betaling. De Commissie kan door middel van uitvoeringshandelingen in detail vaststellen hoe het verschuldigde bedrag moet worden betaald. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
Het is producenten en importeurs toegestaan om slechts te betalen voor een deel van de berekende maximale quotumtoewijzing die hun wordt aangeboden. In dat geval wordt aan die producenten en importeurs het quotum toegewezen dat overeenkomt met de betaling die zij binnen de in de eerste alinea bedoelde termijn hebben verricht.
Tot en met 31 december 2027 herverdeelt de Commissie de quota waarvoor binnen de gestelde termijn geen betaling is verricht kosteloos onder uitsluitend die producenten en importeurs die het totale verschuldigde bedrag voor hun berekende maximale quotumtoewijzing zoals bedoeld in de eerste alinea hebben betaald, en die een verklaring zoals bedoeld in lid 3 hebben ingediend. Die herverdeling gebeurt op basis van het aandeel dat elke producent of importeur heeft in de som van alle berekende maximumquota die aan producenten en importeurs zijn aangeboden en volledig door hen zijn betaald. Vanaf 1 januari 2028 wordt het quotum waarvoor binnen de gestelde termijn geen betaling is verricht, afgeschaft.
De Commissie is gemachtigd de in bijlage VII vermelde maximumhoeveelheid niet volledig toe te wijzen of extra quota toe te wijzen als noodmaatregel voor uitvoeringsproblemen tijdens de toewijzingsperiode.
6.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van lid 5 van dit artikel met betrekking tot de voor de toewijzing van quota verschuldigde bedragen en het mechanisme voor de toewijzing van resterende quota, ter compensatie van de inflatie.
7.
```

### eu-f-gas-regulation-2024-573 p-b6e5b0e8e5e0f709e197b295 (context by lk-d1c7a2b9-a71c-4bd3-9e82-c8d2a7f10007, lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004, lk-e71f2c9b-a71c-4bd3-9e82-c8d2a7f10006)

```text
Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen. De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie.
Wanneer uit de beoordeling blijkt dat er een ernstig tekort is aan gefluoreerde broeikasgassen die zijn opgenomen in deel 1 van bijlage I voor de uitrol van warmtepompen, waardoor de verwezenlijking van de REPowerEU-doelstellingen voor de uitrol van warmtepompen in gevaar kan komen, stelt de Commissie overeenkomstig artikel 32 gedelegeerde handelingen vast om bijlage VII te wijzigen teneinde het in de handel brengen van een in bijlage I vermelde hoeveelheid gefluoreerde broeikasgassen mogelijk te maken, naast de quota in bijlage VII, respectievelijk tot 4 410 247 ton CO2-equivalent per jaar voor de periode 2025-2026 en tot 1 425 536 ton CO2-equivalent per jaar voor de periode 2027-2029.
Wanneer de Commissie een gedelegeerde handeling zoals bedoeld in de tweede alinea van dit artikel vaststelt, worden de extra quota verdeeld onder producenten en importeurs die in het voorgaande jaar uit hoofde van artikel 26 verslag hebben uitgebracht over warmtepompgebruik als een van de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt, naar aanleiding van hun verzoek dat zij bij het F-gasportaal hebben ingediend.
8.
De ontvangsten uit de quotumtoewijzingen vormen externe bestemmingsontvangsten in de zin van artikel 21, lid 5, van Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad ( 2 ). Die ontvangsten worden geboekt onder het LIFE-programma en onder rubriek 7 van het meerjarig financieel kader (Europees openbaar bestuur) om de kosten te dekken van extern personeel dat zich bezighoudt met het beheer van de quotumtoewijzingen, IT-diensten en vergunningensystemen voor de uitvoering van deze verordening en het toezicht op de naleving van het protocol. De inkomsten die worden gebruikt om die kosten te dekken, mogen het jaarlijkse maximumbedrag van 3 miljoen EUR niet overschrijden. Resterende ontvangsten na aftrek van die kosten worden opgenomen in de begroting van de Unie.
```

### eu-f-gas-regulation-2024-573 p-b108ad28af82be5833c0044f (context by lk-d1e6b9f4-e4b7-4a2d-9f31-c1b8d7a20008)

```text
4.
De douaneautoriteiten gaan in het bijzonder na of voor goederen die in het vrije verkeer worden gebracht, de in de douaneaangifte vermelde importeur over quota beschikt of over vergunningen om quota te gebruiken zoals vereist uit hoofde van deze verordening, voordat de goederen in het vrije verkeer worden gebracht. De douaneautoriteiten zien erop toe dat in gevallen van invoer de in de douaneaangifte vermelde importeur of, indien die niet beschikbaar is, de aangever, en in gevallen van uitvoer de in de douaneaangifte vermelde exporteur, op grond van artikel 20 in het F-gasportaal is geregistreerd.
5.
Indien relevant delen de douaneautoriteiten informatie over de inklaring van de goederen in het F-gasportaal via de EU-éénloketomgeving voor de douane.
6.
Importeurs van de in bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen in navulbare houders verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend een conformiteitsverklaring zoals bedoeld in artikel 11, lid 4, aan de douaneautoriteiten, inclusief bewijsstukken waaruit blijkt welke regelingen gelden voor het terugzenden van de houder voor navulling.
7.
Importeurs van gefluoreerde broeikasgassen verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend de in artikel 4, lid 6, bedoelde bewijsstukken aan de douaneautoriteiten.
8.
De conformiteitsverklaring en de in artikel 19, lid 2, bedoelde documentatie worden ter beschikking gesteld van de douaneautoriteiten op het moment waarop de douaneaangifte in verband met de vrijgave voor vrij verkeer wordt gedaan.
9.
De douaneautoriteiten gaan na of de in deze verordening uiteengezette regels inzake invoer en uitvoer zijn nageleefd, wanneer ze de controles op basis van een risicoanalyse verrichten binnen het douanerisicobeheersysteem en overeenkomstig artikel 46 van Verordening (EU) nr. 952/2013. In die risicoanalyse wordt in het bijzonder rekening gehouden met beschikbare informatie over de waarschijnlijkheid van illegale handel in gefluoreerde broeikasgassen, en de nalevingsgeschiedenis van de betrokken onderneming.
10.
Op basis van een risicoanalyse gaat de douaneautoriteit bij fysieke douanecontroles van de onder deze verordening vallende stoffen, producten en apparatuur voor wat de ingevoerde en uitgevoerde goederen betreft met name na:
a)
of de bij de douane aangeboden goederen overeenkomen met de beschrijving in de vergunning en in de douaneaangifte;
b)
of het aangeboden product of de aangeboden apparatuur niet onder de in artikel 11, leden 1 en 3, bedoelde verboden valt;
c)
of de goederen naar behoren zijn geëtiketteerd overeenkomstig artikel 12 voordat zij in het vrije verkeer worden gebracht.
```

### eu-f-gas-regulation-2024-573 p-47831c3dfbd6377bff4ab8d6 (cited by lk-d1e6b9f4-e4b7-4a2d-9f31-c1b8d7a20008)

```text
De importeur of, indien die niet beschikbaar is, de aangever, of de exporteur, naargelang het geval, verstrekt overeenkomstig artikel 15 van Verordening (EU) nr. 952/2013 tijdens de controles de vergunning aan de douaneautoriteiten.
11.
De douaneautoriteiten of de markttoezichtautoriteiten nemen alle nodige maatregelen om pogingen tot in- of uitvoer te voorkomen van de onder deze verordening vallende stoffen, producten en apparatuur die het grondgebied reeds niet mochten binnenkomen of verlaten.
12.
De douaneautoriteiten gaan over tot de inbeslagname of verbeurdverklaring van de door deze verordening verboden niet-navulbare houders, zoals vermeld in artikel 11, lid 3, tweede alinea, punt a), van deze verordening, met het oog op verwijdering door vernietiging overeenkomstig de artikelen 197 en 198 van Verordening (EU) nr. 952/2013, of stellen de bevoegde autoriteiten in kennis teneinde de inbeslagname of verbeurdverklaring van die houders met het oog op verwijdering door vernietiging te verzekeren. De markttoezichtautoriteiten nemen dergelijke houders ook uit de handel of roepen ze terug overeenkomstig artikel 16 van Verordening (EU) 2019/1020.
In andere, niet in de eerste alinea genoemde gevallen van illegale invoer, verdere levering of uitvoer die in strijd met deze verordening plaatsvinden, met name wanneer de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen in strijd met de in deze verordening opgenomen voorschriften inzake quota en toestemmingen in de handel zijn gebracht, in bulk of als vulling in producten en apparatuur, kunnen de douaneautoriteiten of markttoezichtautoriteiten alternatieve maatregelen nemen. Zij kunnen onder meer besluiten tot veiling, mits het vervolgens in de handel brengen in overeenstemming is met deze verordening.
De uitvoer van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen waarvoor niet-naleving is vastgesteld na de vrijgave ervan voor vrij verkeer, is verboden.
13.
De lidstaten wijzen douanekantoren of andere plaatsen aan of keuren die goed en specificeren de route naar die kantoren en plaatsen, overeenkomstig de artikelen 135 en 267 van Verordening (EU) nr. 952/2013, voor het aanbrengen bij de douaneautoriteiten van de in bijlage I bij deze verordening vermelde gefluoreerde broeikasgassen en de in artikel 19 van deze verordening bedoelde producten en apparatuur bij het binnenkomen of het verlaten van het douanegebied van de Unie. Controles worden uitgevoerd door personeel van de douanekantoren of andere gemachtigde personen overeenkomstig de nationale voorschriften, die kennis hebben van aangelegenheden die verband houden met de voorkoming van onder deze verordening vallende illegale activiteiten en die toegang hebben tot geschikte apparatuur om de relevante fysieke controles uit te voeren op basis van een risicoanalyse.
Alleen de aangewezen of goedgekeurde douanekantoren of andere plaatsen zoals bedoeld in de eerste alinea zijn bevoegd om een procedure voor de doorvoer van de onder deze verordening vallende gassen, producten of apparatuur te starten of te beëindigen.
```

### eu-f-gas-regulation-2024-573 p-497598a68edaaeee9122ed45 (context by lk-d1e6b9f4-e4b7-4a2d-9f31-c1b8d7a20008)

```text
Artikel 24
Maatregelen voor het monitoren van de illegale handel
1.
Op basis van de regelmatige monitoring van de handel in gefluoreerde broeikasgassen en de beoordeling van de potentiële risico’s van illegale handel in verband met de verplaatsing van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, is de Commissie bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om:
a)
deze verordening aan te vullen middels precisering van de criteria waarmee de bevoegde autoriteiten van de lidstaten rekening moeten houden wanneer zij overeenkomstig artikel 29 controles uitvoeren om vast te stellen of ondernemingen hun verplichtingen uit hoofde van deze verordening nakomen;
b)
deze verordening aan te vullen middels precisering van de vereisten die moeten worden gecontroleerd bij de controle, overeenkomstig artikel 23, op gefluoreerde broeikasgassen en op producten en apparatuur die dergelijk gassen bevatten of nodig hebben voor hun werking, die onder tijdelijke opslag of onder een douaneprocedure zoals een douane-entrepot of de vrije zone worden geplaatst, of die worden doorgevoerd door het douanegebied van de Unie;
c)
deze verordening te wijzigen middels de toevoeging van traceringsmethoden voor in de handel gebrachte gefluoreerde broeikasgassen met het oog op de monitoring, overeenkomstig artikel 22, op de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, en die onder tijdelijke opslag of onder een douaneprocedure zijn geplaatst.
2.
Bij de vaststelling van een gedelegeerde handeling uit hoofde van lid 1 houdt de Commissie rekening met de milieuvoordelen en sociaaleconomische effecten van de uit hoofde van de punten a), b) en c) van dat lid vast te stellen methode.
```

### eu-f-gas-regulation-2024-573 p-8da1d7181094c6dd2181294e (context by lk-d7b310c9-c48a-49e1-8d72-b7c1a6e2000b)

```text
Artikel 34
Comitéprocedure
1.
De Commissie wordt bijgestaan door een comité voor gefluoreerde broeikasgassen. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2.
Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
HOOFDSTUK IX
Overgangs- en slotbepalingen
```

### eu-f-gas-regulation-2024-573 p-24f362506a18881b48adb5a4 (cited by lk-d7b310c9-c48a-49e1-8d72-b7c1a6e2000b)

```text
Artikel 35
Evaluatie
1.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om de bijlagen I, II, III en VI te wijzigen wat betreft het aardopwarmingsvermogen (global warming potential — GWP) van de daarin vermelde gassen, wanneer dat noodzakelijk is in het licht van nieuwe beoordelingsverslagen die door de IPCC zijn vastgesteld, of nieuwe verslagen van de wetenschappelijke beoordelingsgroep (Scientific Assessment Panel — SAP) van het protocol.
2.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de lijsten van gassen in de bijlagen I, II en III, indien door de SAP of een andere autoriteit met een gelijkwaardige status is vastgesteld dat die gassen een aanzienlijk effect op het klimaat hebben en wanneer die gassen in aanzienlijke hoeveelheden worden uitgevoerd, ingevoerd, geproduceerd of in de handel gebracht.
3.
De Commissie publiceert uiterlijk op 1 juli 2027 een rapport waarin wordt beoordeeld of kosteneffectieve, technisch haalbare, energie-efficiënte en betrouwbare alternatieven bestaan die de vervanging van gefluoreerde broeikasgassen in mobiele koeling- en mobiele klimaatregelingsapparatuur mogelijk maken, en dient, indien passend, een wetgevingsvoorstel in bij het Europees Parlement en de Raad met het oog op de wijziging van de lijst in bijlage IV.
4.
Uiterlijk op 1 juli 2028 publiceert de Commissie een verslag ter beoordeling van de impact van deze verordening op de gezondheidssector, met name de beschikbaarheid van doseerinhalatoren voor de toediening van farmaceutische ingrediënten, alsook over de gevolgen voor de markt van verkoelingapparatuur die in combinatie met batterijen wordt gebruikt.
5.
Uiterlijk op 1 januari 2030 publiceert de Commissie een verslag over de impact van deze verordening.
Het verslag omvat een beoordeling van:
a)
de vraag of er kosteneffectieve, technisch haalbare, energie-efficiënte, voldoende beschikbare en betrouwbare alternatieven bestaan die de vervanging van gefluoreerde broeikasgassen mogelijk maken in de in bijlage IV vermelde producten en apparatuur die vallen onder verbodsbepalingen die ten tijde van de evaluatie nog niet van toepassing zijn geworden, met name producten en apparatuur die onderworpen zijn aan een volledig verbod op gefluoreerde broeikasgassen, met inbegrip van split-klimaatregelingsapparatuur en warmtepompen;
b)
de internationale ontwikkelingen die relevant zijn voor de scheepvaartsector en de mogelijke uitbreiding van het toepassingsgebied van de beheersingseisen voor gefluoreerde broeikasgassen in koeling- en klimaatregelingsapparatuur van schepen;
c)
de mogelijke uitbreiding van het toepassingsgebied van het in artikel 22, lid 3, bedoelde uitvoerverbod, onder meer rekening houdend met de potentiële grotere wereldwijde beschikbaarheid van producten en apparatuur die gefluoreerde broeikasgassen met een laag GWP of natuurlijke alternatieven bevatten, en met ontwikkelingen in het kader van het protocol;
d)
```

### eu-f-gas-regulation-2024-573 p-2ccf55a58a5e716666c23d7e (context by lk-d7b310c9-c48a-49e1-8d72-b7c1a6e2000b)

```text
de eventuele opname van de fluorkoolwaterstoffen in de in artikel 16, lid 2, vastgestelde quotumvereiste van met name fluorkoolwaterstoffen die rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders;
e)
het risico van buitensporige vermindering van de mededinging op de markt als gevolg van de verbodsbepalingen en daarmee verband houdende uitzonderingen uit hoofde van artikel 13, lid 9, in het bijzonder die inzake elektrische schakelinrichtingen onder hoogspanning van meer dan 145 kV of meer dan 50 kA kortsluitstroom.
De Commissie dient waar passend bij het Europees Parlement en de Raad een wetgevingsvoorstel in, dat wijzigingen van bijlage IV kan bevatten.
6.
Vóór 1 januari 2040 evalueert de Commissie de behoeften aan fluorkoolwaterstoffen in de sectoren waar zij nog steeds worden gebruikt en de uitfasering van de in bijlage VII vastgestelde HFK-quota voor het jaar 2050, met name rekening houdend met technologische ontwikkelingen, de beschikbaarheid van alternatieven voor fluorkoolwaterstoffen voor de desbetreffende toepassingen en de klimaatdoelstellingen van de Unie. Waar passend gaat die evaluatie vergezeld van een wetgevingsvoorstel aan het Europees Parlement en de Raad.
7.
De uit hoofde van artikel 10 bis van Verordening (EG) nr. 401/2009 van het Europees Parlement en de Raad ( 7 ) opgerichte Europese wetenschappelijke adviesraad inzake klimaatverandering mag op eigen initiatief wetenschappelijk advies verstrekken en verslagen uitbrengen over de coherentie tussen deze verordening en de doelstellingen van Verordening (EU) 2021/1119 en de internationale verbintenissen van de Unie in het kader van de Overeenkomst van Parijs.
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (cited by lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (context by lk-de7b9f30-e16a-4db8-9ac3-d0a3b7c10004)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (context by lk-f1d8a3c7-a71c-4bd3-9e82-c8d2a7f10004)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

### eu-f-gas-regulation-2024-573 p-650d8dfae9dcaf59c01ba7ad (cited by lk-f1d8a3c7-a71c-4bd3-9e82-c8d2a7f10004)

```text
c)
de in het betreffende kalenderjaar geleverde en ontvangen hoeveelheid ervan, opgesplitst per individuele leverancier of ontvanger;
d)
de namen en contactgegevens van de leveranciers of ontvangers;
e)
de tijdens het betrokken kalenderjaar verbruikte hoeveelheid ervan, met precisering van het feitelijke gebruik, en
f)
de op 1 januari en 31 december van het betrokken kalenderjaar opgeslagen hoeveelheid.
De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie. Die bevoegde autoriteiten en de Commissie waarborgen de vertrouwelijkheid van de in die registers opgenomen informatie.
6.
De Commissie mag door middel van een uitvoeringshandeling de vorm van de in de leden 1, 3, 4 en 5 bedoelde gegevens bepalen en aangeven hoe die moeten worden opgesteld en bijgehouden. De uitvoeringshandeling wordt vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context by lk-f1d8a3c7-a71c-4bd3-9e82-c8d2a7f10004)

```text
Artikel 8
Terugwinning en vernietiging
1.
De exploitanten van apparatuur die niet in schuimen opgenomen gefluoreerde broeikasgassen bevat, zorgen ervoor dat die stoffen worden teruggewonnen en, na buitengebruikstelling van de apparatuur, worden gerecycled, geregenereerd of vernietigd.
De terugwinning van die stoffen wordt uitgevoerd door natuurlijke personen die houder zijn van de relevante certificaten zoals bedoeld in artikel 10.
2.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende stationaire apparatuur:
a)
de koelcircuits van koeling- en klimaatregelingsapparatuur en van warmtepompen;
b)
apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat;
c)
brandbeveiligingsapparatuur;
d)
elektrische schakelinrichtingen.
3.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende mobiele apparatuur:
a)
de koelcircuits van koeleenheden op koelwagens en op koelaanhangwagens;
b)
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (context by lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-2071a4eeb35607c0ab541495 (context by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
Artikel 21
Overdracht van quota en toestemming om quota te gebruiken voor het in de handel brengen van fluorkoolwaterstoffen in ingevoerde apparatuur
1.
Iedere producent of importeur voor wie op grond van artikel 17, lid 1, een referentiewaarde is vastgesteld, mag in het F-gasportaal zijn op basis van artikel 17, lid 4, toegewezen quota geheel of gedeeltelijk overdragen aan een andere producent of importeur in de Unie of aan een andere producent of importeur die in de Unie wordt vertegenwoordigd door een enige vertegenwoordiger zoals bedoeld in artikel 18, lid 1.
Uit hoofde van de eerste alinea overgedragen quota mogen geen tweede keer worden overgedragen.
2.
Iedere producent of importeur voor wie op grond van artikel 17, lid 1, een referentiewaarde is vastgesteld, mag in het F-gasportaal aan een onderneming in de Unie of aan een onderneming die in de Unie wordt vertegenwoordigd door een enige vertegenwoordiger zoals bedoeld in artikel 19, lid 5, toestemming geven om zijn quotum geheel of gedeeltelijk te gebruiken voor de invoer van de in artikel 19 bedoelde voorgevulde apparatuur.
De respectieve hoeveelheden fluorkoolwaterstoffen worden geacht door de toestemming verlenende producent of importeur op het tijdstip van toestemming in de handel te zijn gebracht.
3.
Elke onderneming die toestemmingen ontvangt, kan die toestemming voor het gebruik van overeenkomstig lid 2 in het F-gasportaal ontvangen quota delegeren aan een onderneming met het oog op de invoer van voorgevulde apparatuur zoals bedoeld in artikel 19. Een gedelegeerde toestemming kan niet voor een tweede maal worden gedelegeerd.
4.
Overdrachten van quota, toestemmingen voor het gebruik van quota en delegaties van toestemmingen die via het F-gasportaal worden uitgevoerd, zijn slechts geldig indien de ontvangende onderneming die via het F-gasportaal aanvaardt.
HOOFDSTUK V
Handel
```

### eu-f-gas-regulation-2024-573 p-d69e94f822684243af53b00b (cited by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
Artikel 22
In- en uitvoer
1.
►C2 Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag. ◄
Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn.
2.
In de Unie ingevoerde gefluoreerde broeikasgassen worden beschouwd als nieuw geproduceerde gassen.
3.
Vanaf 12 maart 2025 is de uitvoer verboden van de in bijlage IV bedoelde schuimen, technische aerosolen, stationaire koeling- en klimaatregelingsapparatuur en stationaire warmtepompen die gefluoreerde broeikasgassen met een GWP van 1 000 of meer bevatten of nodig hebben voor hun werking.
Het in de eerste alinea vermelde verbod geldt niet voor militaire apparatuur of producten en apparatuur die overeenkomstig bijlage IV in de Unie in de handel kunnen worden gebracht.
4.
In afwijking van lid 3 kan de Commissie bij wijze van uitzondering op grond van een onderbouwd verzoek van de bevoegde autoriteit van de betrokken lidstaat en rekening houdend met de doelstellingen van deze verordening, door middel van uitvoeringshandelingen de uitvoer van de in lid 3 bedoelde producten en apparatuur toestaan, indien wordt aangetoond dat het uitvoerverbod, gezien de economische waarde en de verwachte resterende levensduur van de goederen in kwestie, zou neerkomen op een buitensporige last voor de exporteur. Dergelijke uitvoer is alleen toegestaan mits de uitvoer overeenkomstig het nationale recht van het land van bestemming gebeurt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Ondernemingen met een vestiging binnen de Unie nemen alle nodige maatregelen om ervoor te zorgen dat de uitvoer van koeling- en klimaatregelingsapparatuur en warmtepompen niet in strijd is met de invoerbeperkingen die de invoerende staat uit hoofde van het protocol heeft meegedeeld.
```

### eu-f-gas-regulation-2024-573 p-0296d85f93483ea16f598fb3 (context by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
Artikel 23
Handelscontroles
1.
Douaneautoriteiten en markttoezichtautoriteiten handhaven de verbodsbepalingen en andere in deze verordening uiteengezette in- en uitvoerbeperkingen.
2.
Met het oog op het in het vrije verkeer brengen is de importeur die in de douaneaangifte is vermeld, de onderneming die houder is van het quotum of de toestemming om het quotum te gebruiken als vereist uit hoofde van deze verordening, en die op grond van artikel 20 in het F-gasportaal is geregistreerd.
Ten behoeve van andere invoer dan het in het vrije verkeer brengen wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de in de douaneaangifte vermelde aangever die houder is van de vergunning voor een andere bijzondere regeling dan een doorvoerregeling, tenzij er een overdracht van rechten en verplichtingen op grond van artikel 218 van Verordening (EU) nr. 952/2013 plaatsvindt om een andere persoon als aangever toe te staan. ►C3 In het geval van een doorvoerregeling is de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, de houder van de regeling. ◄
Ten behoeve van de uitvoer wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de exporteur zoals vermeld in de douaneaangifte.
3.
Bij invoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, verstrekt de in de douaneaangifte of in de aangifte voor tijdelijke opslag vermelde importeur of, indien die niet beschikbaar is, de in de douaneaangifte vermelde aangever, en in geval van uitvoer de in de douaneaangifte vermelde exporteur, aan de douaneautoriteiten de volgende informatie in de douaneaangifte, indien relevant:
a)
het identificatienummer in het F-gasportaal;
b)
het registratie- en identificatienummer van de marktdeelnemer (exploitant) (EORI-nummer);
c)
de nettomassa van gassen in bulk en van gassen die in producten en apparatuur, en in onderdelen daarvan, voorkomen;
d)
de goederencode waaronder de goederen zijn ingedeeld;
e)
de tonnen CO2-equivalent van gassen in bulk en van gassen die in producten of apparatuur, en in onderdelen daarvan, voorkomen.
```

