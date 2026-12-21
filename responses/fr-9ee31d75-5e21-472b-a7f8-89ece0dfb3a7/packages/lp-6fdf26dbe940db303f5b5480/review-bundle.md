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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 }
]
```

## lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011

- inputSha256: `35448ef067377081ea4249e8eff8b5535d75e1c5c08d559958d5c5c4842ebc88`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (context), eu-f-gas-regulation-2024-573/p-7fe7a9b03eb815628f1e1989 (cited), eu-f-gas-regulation-2024-573/p-490fc77ea106711239c4d58f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011","kind":"prohibition","title":"HFC production rights","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-7fe7a9b03eb815628f1e1989","quote":"Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-7fe7a9b03eb815628f1e1989","quote":"Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend."}],"actor":{"text":"HFC producer","evidenceIds":["e1","e2"]},"action":{"text":"Produce HFCs only to extent of Commission-allocated production rights.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Article 14(5) interim exception if no implementing act in force before 1 January 2025; verify actual implementing acts.","evidenceIds":["e1","e2"]}],"limitations":["Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a71e3d8c-a71c-4bd3-9e82-c8d2a7f10008

- inputSha256: `0e5a4d77c7e59fa1eefe3db42a6dd6d092474ad73522ab73dc1835f8799e524f`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (context), eu-f-gas-regulation-2024-573/p-b6e5b0e8e5e0f709e197b295 (cited), eu-f-gas-regulation-2024-573/p-85384a4d0134cd79db2920c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a71e3d8c-a71c-4bd3-9e82-c8d2a7f10008","kind":"obligation","title":"Commission assessment of HFC quota phase-down on heat pumps","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b6e5b0e8e5e0f709e197b295","quote":"Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b6e5b0e8e5e0f709e197b295","quote":"De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie."}],"actor":{"text":"European Commission","evidenceIds":["e1","e2"]},"action":{"text":"Assess at least annually the impact of Annex VII quota phase-down on EU heat pump market after stakeholder consultation, including gas prices, deployment growth, alternatives and REPowerEU target; include conclusions in annual climate action activity report.","evidenceIds":["e1","e2"]},"limitations":["Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a8c21f7e-e4b7-4a2d-9f31-c1b8d7a20009

- inputSha256: `be44c2c38662aeb0871bb090159679a4ac1b7c04b854daaa8e3e2b4fec1e998b`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-47831c3dfbd6377bff4ab8d6 (context), eu-f-gas-regulation-2024-573/p-497598a68edaaeee9122ed45 (cited), eu-f-gas-regulation-2024-573/p-f035e43d85fcbd96c49bcc2c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8c21f7e-e4b7-4a2d-9f31-c1b8d7a20009","kind":"definition","title":"F-gas illegal trade traceability delegated measures","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-497598a68edaaeee9122ed45","quote":"deze verordening te wijzigen middels de toevoeging van traceringsmethoden voor in de handel gebrachte gefluoreerde broeikasgassen met het oog op de monitoring, overeenkomstig artikel 22, op de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, en die onder tijdelijke opslag of onder een douaneprocedure zijn geplaatst."}],"actor":{"text":"European Commission","evidenceIds":["e1"]},"action":{"text":"May adopt delegated acts adding tracking methods for F-gases placed on market for monitoring imports, exports and gases or equipment in temporary storage or customs procedures.","evidenceIds":["e1"]},"conditions":[{"text":"This is a delegated power, not a directly operative new tracing obligation.","evidenceIds":["e1"]}],"limitations":["Check product classification, gas annex, role, exemptions, applicable implementing and delegated acts and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d

- inputSha256: `118bcfd9a5b1f3504cea278061a8f7c97d672502fefa840a077c3d3a87b5c912`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-eb099de30b055b5ccf975f9e (cited), eu-f-gas-regulation-2024-573/p-390bfea214050a4fa659cf79 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d","kind":"deadline","title":"Post-repair F-gas verification","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-eb099de30b055b5ccf975f9e","quote":"Indien apparatuur uit hoofde van artikel 5, lid 1, op lekken moet worden gecontroleerd, zorgen de exploitanten van de apparatuur ervoor dat, wanneer een lek in de apparatuur is gerepareerd, de apparatuur op z’n vroegst nadat een bedrijfstijd van 24 uur is verstreken maar in elk geval binnen één maand na de reparatie door een overeenkomstig artikel 10 gecertificeerde natuurlijke persoon wordt gecontroleerd om na te gaan of de reparatie doeltreffend is geweest."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-eb099de30b055b5ccf975f9e","quote":"Voor mobiele apparatuur zoals bedoeld in artikel 5, lid 3, punten a), b) en c), kan direct na een reparatie een lekcontrole worden uitgevoerd."}],"actor":{"text":"Operator of equipment requiring leak checks under Article 5(1)","evidenceIds":["e1","e2"]},"action":{"text":"Ensure certified natural person checks effectiveness of repair.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Equipment subject to leak-check requirement and repaired leak.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Specified mobile equipment may be checked immediately after repair.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Earliest after 24 operating hours; within one month after repair.","evidenceIds":["e1","e2"]}],"limitations":["Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007

- inputSha256: `bc21646bb1ab519c6ffd7e8b97f25e1986a04a829257f738183625b3201c60e6`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (cited), eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007","kind":"prohibition","title":"SF6 servicing restriction from 2035","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"om technische redenen niet kunnen worden gebruikt, of"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"niet beschikbaar zijn in geval van een noodreparatie."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Dit lid is niet van toepassing op militaire apparatuur."}],"actor":{"text":"User servicing electrical switchgear","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Do not use virgin SF6 for maintenance or service from 1 January 2035, unless specified exceptions apply.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Technical impossibility or unavailability in emergency repair; military equipment excluded. Evidence required upon request under surrounding provision.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"From 1 January 2035.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005

- inputSha256: `6383021af782890bc7e084f3dbc6b9dc37f1b8c9f20b45848d99dd585bb45e5e`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (context), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005","kind":"prohibition","title":"F-gas small air-to-water split system market restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2027"}],"actor":{"text":"Person placing covered equipment on market","evidenceIds":["e1","e2"]},"action":{"text":"Annex IV point 9(b) lists air-to-water split systems rated up to and including 12 kW containing or relying on F-gases with GWP at least 150 for restriction.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Where necessary to meet safety requirements at site; assess other Article 11 derogations.","evidenceIds":["e1","e2"]}],"timing":[{"text":"From 1 January 2027.","evidenceIds":["e1","e2"]}],"limitations":["Verify Annex IV category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b3c9e7a1-a71c-4bd3-9e82-c8d2a7f10005

- inputSha256: `5cf7b74b70134075aacb0f86a61c2639226b2c01a6eafcd8a99978cc4e958be4`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-65037f2ee55d83843ee7a4fc (context), eu-f-gas-regulation-2024-573/p-65d6b850107ef57f44327a77 (cited), eu-f-gas-regulation-2024-573/p-b93db57dd2ca19dbe021020f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3c9e7a1-a71c-4bd3-9e82-c8d2a7f10005","kind":"exception","title":"F-gas exceptional time-limited HFC quota exemption","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, en in het licht van de door het Europees Geneesmiddelenbureau verstrekte gegevens, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een in de tijd beperkte vrijstelling van maximaal vier jaar verlenen om fluorkoolwaterstoffen voor gebruik in specifieke toepassingen, of specifieke categorieën producten of apparatuur, van de in lid 1 vastgelegde quotumvereiste uit te sluiten, indien in het verzoek is aangetoond dat:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"voor die specifieke toepassingen, producten of apparatuur, geen alternatieven beschikbaar zijn of om technische of veiligheidsredenen of wegens risico’s voor de volksgezondheid niet gebruikt kunnen worden, en"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-65d6b850107ef57f44327a77","quote":"een toereikend aanbod van fluorkoolwaterstoffen niet kan worden gewaarborgd zonder dat zulks buitensporige kosten met zich meebrengt."}],"actor":{"text":"European Commission","evidenceIds":["e1","e2","e3"]},"action":{"text":"May grant by implementing act exceptional quota exemption of up to four years for specific applications or product/equipment categories on substantiated competent Member State authority request when both alternative availability/suitability and excessive supply cost conditions are met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Requires an actual implementing act; no automatic exemption.","evidenceIds":["e1","e2","e3"]}],"limitations":["Verify applicable gas category, role, later delegated and implementing acts and any exemptions; Commission powers do not themselves create new operator obligations.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007

- inputSha256: `f5142a449ba41110b34b1b261d7b2f064376d084f6159793f119e3a80349e663`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (context), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007","kind":"prohibition","title":"F-gas small split system full fluorinated gas market restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2035"}],"actor":{"text":"Person placing covered equipment on market","evidenceIds":["e1","e2"]},"action":{"text":"Annex IV point 9(d) lists split systems rated up to and including 12 kW containing or relying on F-gases for restriction regardless of GWP.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Where necessary to meet safety requirements at site; assess other Article 11 derogations.","evidenceIds":["e1","e2"]}],"timing":[{"text":"From 1 January 2035.","evidenceIds":["e1","e2"]}],"limitations":["Verify Annex IV category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c81b7e29-c7b1-48d3-9a2e-b7c1d9a3000a

- inputSha256: `3e69a95dbaf44c93c0a889396e666d3d9c9d811033a0140c4e97d51439ace162`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (context), eu-f-gas-regulation-2024-573/p-f3487d3d62031ab0afd03a52 (cited), eu-f-gas-regulation-2024-573/p-e1bd7d07dba2dcd75fae0e50 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c81b7e29-c7b1-48d3-9a2e-b7c1d9a3000a","kind":"deadline","title":"F-gas extended producer responsibility financing","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f3487d3d62031ab0afd03a52","quote":"Onverminderd bestaande regelingen voor uitgebreide producentenverantwoordelijkheid zorgen de lidstaten ervoor dat de financieringsverplichtingen voor afgedankte elektrische en elektronische apparatuur zoals bedoeld in de artikelen 12 en 13 van Richtlijn 2012/19/EU uiterlijk op 31 december 2027 de financiering van de terugwinning omvatten, en de recycling, regeneratie of vernietiging, van de in de bijlagen I en II bij deze verordening vermelde gefluoreerde broeikasgassen uit producten en apparatuur die die gassen bevatten, die elektrische en elektronische apparatuur zijn in de zin van Richtlijn 2012/19/EU en die vanaf 11 maart 2024 in de handel zijn gebracht."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Ensure WEEE financing obligations include recovery and recycling, reclamation or destruction of Annex I and II gases from covered electrical and electronic equipment marketed from 11 March 2024 by 31 December 2027.","evidenceIds":["e1"]},"conditions":[{"text":"Duty addressed to Member States; check national implementation.","evidenceIds":["e1"]}],"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012

- inputSha256: `69ae36495311a40a938580a771ea39ea5bec73b278c08c30caaa3dda5b82203d`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-d8ff2740fe06bb99e84d9799 (context), eu-f-gas-regulation-2024-573/p-84df05334944c8222ffacb65 (cited), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012","kind":"obligation","title":"Member State F-gas sanctions","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84df05334944c8222ffacb65","quote":"voorzien de lidstaten in de regels inzake de sancties die van toepassing zijn bij inbreuken op deze verordening en nemen zij alle maatregelen die noodzakelijk zijn om ervoor te zorgen dat die sancties worden uitgevoerd."}],"actor":{"text":"Member States","evidenceIds":["e1"]},"action":{"text":"Provide penalty rules for infringements and take enforcement measures.","evidenceIds":["e1"]},"limitations":["Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (context by lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

### eu-f-gas-regulation-2024-573 p-7fe7a9b03eb815628f1e1989 (cited by lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011)

```text
Artikel 14
Productie van fluorkoolwaterstoffen
1.
Voor de toepassing van dit artikel, artikel 15 en bijlage V wordt onder productie van fluorkoolwaterstoffen verstaan de hoeveelheid geproduceerde fluorkoolwaterstoffen, verminderd met de hoeveelheid die is vernietigd met behulp van een door de partijen bij het protocol goedgekeurde technologie, en verminderd met de hoeveelheid die volledig als grondstof voor de vervaardiging van andere chemische stoffen is gebruikt, maar met inbegrip van de als bijproduct geproduceerde fluorkoolwaterstoffen, tenzij die niet worden afgevangen of tenzij dat bijproduct als onderdeel van of na het productieproces door de producent wordt vernietigd of ter vernietiging aan een andere onderneming wordt overgedragen. De hoeveelheid geregenereerde fluorkoolwaterstoffen wordt bij de berekening van de productie van fluorkoolwaterstoffen niet in aanmerking genomen.
2.
Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel.
3.
Vóór 1 januari 2025 wijst de Commissie, door middel van uitvoeringshandelingen, productierechten toe op basis van bijlage V bij deze verordening aan producenten die in 2022 fluorkoolwaterstoffen hebben geproduceerd, en baseert zich daarbij op de uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 gerapporteerde gegevens. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, van deze verordening bedoelde onderzoeksprocedure.
4.
De Commissie kan, door middel van uitvoeringshandelingen, op verzoek van de bevoegde autoriteit van een lidstaat de in lid 3 bedoelde uitvoeringshandelingen wijzigen teneinde aan de in lid 3 bedoelde producenten of aan andere in de Unie gevestigde ondernemingen extra productierechten toe te kennen, tenzij de productielimieten die uit hoofde van het protocol op de lidstaat van toepassing zijn, worden overschreden. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend. De fluorkoolwaterstoffen die in die periode worden geproduceerd, tellen mee in het kader van de toekenning van de productierechten zodra die zijn verleend overeenkomstig de in lid 3 bedoelde uitvoeringshandeling.
6.
Drie jaar na de vaststelling van de in lid 3 bedoelde uitvoeringshandelingen, en vervolgens om de drie jaar, evalueert de Commissie die uitvoeringshandelingen en wijzigt zij die zo nodig, rekening houdend met de wijzigingen van de productierechten op grond van artikel 15 tijdens de voorafgaande periode van drie jaar. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-490fc77ea106711239c4d58f (context by lk-5c7189d2-a39d-4c72-9b56-8e21d4f9a011)

```text
Artikel 15
Overdracht van en toestemming voor productierechten met het oog op industriële rationalisering
1.
Met het oog op de industriële rationalisering binnen een lidstaat kunnen de producenten hun productierechten geheel of gedeeltelijk overdragen aan elke andere onderneming in die lidstaat, op voorwaarde dat de berekende productieniveaus van de partijen bij het protocol in acht worden genomen. Overdrachten worden goedgekeurd door de Commissie en de relevante bevoegde autoriteiten en verwerkt via het F-gasportaal.
2.
Met het oog op de industriële rationalisering tussen de lidstaten onderling kan de Commissie, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van een producent plaatsvindt als de bevoegde autoriteit van de lidstaat waar een overmaat aan berekend productieniveau bestaat uit hoofde van het protocol, die producent via het F-gasportaal toestemming geven om zijn in artikel 14, lid 3, bedoelde productierechten met een bepaalde hoeveelheid te overschrijden, rekening houdend met de in het protocol vastgelegde voorwaarden.
3.
De Commissie kan een producent, met instemming van zowel de bevoegde autoriteit van de lidstaat waar de betrokken productie van die producent plaatsvindt als de bevoegde autoriteit van het betrokken derde land, toestemming geven om de in artikel 14 vastgestelde productierechten met het oog op industriële rationalisering met een derde land te combineren met de berekende productieniveaus die voor een producent in dat derde land zijn toegestaan uit hoofde van het protocol en het nationale recht, mits de combinatie van de productie van de twee producenten niet leidt tot een overschrijding van de berekende productieniveaus van de twee partijen bij het protocol, en het desbetreffende nationale recht wordt nageleefd.
```

### eu-f-gas-regulation-2024-573 p-b93db57dd2ca19dbe021020f (context by lk-a71e3d8c-a71c-4bd3-9e82-c8d2a7f10008, lk-b3c9e7a1-a71c-4bd3-9e82-c8d2a7f10005)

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

### eu-f-gas-regulation-2024-573 p-b6e5b0e8e5e0f709e197b295 (cited by lk-a71e3d8c-a71c-4bd3-9e82-c8d2a7f10008)

```text
Elk jaar, of vaker naar aanleiding van een met redenen omkleed verzoek van een bevoegde autoriteit van een lidstaat, beoordeelt de Commissie, na raadpleging van relevante belanghebbenden, het effect van het in bijlage VII vastgestelde systeem voor de uitfasering van quota op de warmtepompmarkt van de Unie, waarbij zij rekening houdt met relevante factoren, met name de ontwikkeling van de prijzen van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen, de snelheid van de groei van het aantal warmtepompen waarvoor dergelijke gassen nog nodig zijn, de marktintroductie van alternatieve technologieën en de status met betrekking tot het uit hoofde van het REPowerEU-plan vastgestelde streefcijfer voor de uitrol van warmtepompen. De Commissie neemt de conclusies van die beoordelingen op in het desbetreffende jaarlijkse activiteitenverslag over klimaatactie.
Wanneer uit de beoordeling blijkt dat er een ernstig tekort is aan gefluoreerde broeikasgassen die zijn opgenomen in deel 1 van bijlage I voor de uitrol van warmtepompen, waardoor de verwezenlijking van de REPowerEU-doelstellingen voor de uitrol van warmtepompen in gevaar kan komen, stelt de Commissie overeenkomstig artikel 32 gedelegeerde handelingen vast om bijlage VII te wijzigen teneinde het in de handel brengen van een in bijlage I vermelde hoeveelheid gefluoreerde broeikasgassen mogelijk te maken, naast de quota in bijlage VII, respectievelijk tot 4 410 247 ton CO2-equivalent per jaar voor de periode 2025-2026 en tot 1 425 536 ton CO2-equivalent per jaar voor de periode 2027-2029.
Wanneer de Commissie een gedelegeerde handeling zoals bedoeld in de tweede alinea van dit artikel vaststelt, worden de extra quota verdeeld onder producenten en importeurs die in het voorgaande jaar uit hoofde van artikel 26 verslag hebben uitgebracht over warmtepompgebruik als een van de belangrijkste toepassingscategorieën waarin de stof wordt gebruikt, naar aanleiding van hun verzoek dat zij bij het F-gasportaal hebben ingediend.
8.
De ontvangsten uit de quotumtoewijzingen vormen externe bestemmingsontvangsten in de zin van artikel 21, lid 5, van Verordening (EU, Euratom) 2018/1046 van het Europees Parlement en de Raad ( 2 ). Die ontvangsten worden geboekt onder het LIFE-programma en onder rubriek 7 van het meerjarig financieel kader (Europees openbaar bestuur) om de kosten te dekken van extern personeel dat zich bezighoudt met het beheer van de quotumtoewijzingen, IT-diensten en vergunningensystemen voor de uitvoering van deze verordening en het toezicht op de naleving van het protocol. De inkomsten die worden gebruikt om die kosten te dekken, mogen het jaarlijkse maximumbedrag van 3 miljoen EUR niet overschrijden. Resterende ontvangsten na aftrek van die kosten worden opgenomen in de begroting van de Unie.
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (context by lk-a71e3d8c-a71c-4bd3-9e82-c8d2a7f10008)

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

### eu-f-gas-regulation-2024-573 p-47831c3dfbd6377bff4ab8d6 (context by lk-a8c21f7e-e4b7-4a2d-9f31-c1b8d7a20009)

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

### eu-f-gas-regulation-2024-573 p-497598a68edaaeee9122ed45 (cited by lk-a8c21f7e-e4b7-4a2d-9f31-c1b8d7a20009)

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

### eu-f-gas-regulation-2024-573 p-f035e43d85fcbd96c49bcc2c (context by lk-a8c21f7e-e4b7-4a2d-9f31-c1b8d7a20009)

```text
Artikel 25
Handel met staten of regionale organisaties voor economische integratie die geen partij zijn bij het protocol
1.
De in- en uitvoer van fluorkoolwaterstoffen en van producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking, uit en naar een staat of regionale organisatie voor economische integratie die niet heeft ingestemd om te worden gebonden door de bepalingen van het protocol inzake die gassen, is met ingang van 1 januari 2028 verboden.
2.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen met regels voor het in het vrije verkeer brengen en het uitvoeren van producten en apparatuur die worden ingevoerd uit of uitgevoerd naar een staat of regionale organisatie voor economische integratie in de zin van lid 1, en die werden geproduceerd met gebruikmaking van fluorkoolwaterstoffen maar geen gassen bevatten die met zekerheid als fluorkoolwaterstoffen kunnen worden geïdentificeerd, alsook met regels voor de identificatie van dergelijke producten en apparatuur. Bij de vaststelling van die gedelegeerde handelingen houdt de Commissie rekening met de relevante besluiten van de partijen bij het protocol en, wat de regels voor de identificatie van dergelijke producten en apparatuur betreft, met periodieke technische aanwijzingen aan de partijen bij het protocol.
3.
In afwijking van lid 1 kan de Commissie door middel van uitvoeringshandelingen toestemming verlenen voor handel in fluorkoolwaterstoffen en in producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking of die met een of meer van dergelijke gassen zijn vervaardigd, met een staat of regionale organisatie voor economische integratie in de zin van lid 1, voor zover in een vergadering van de partijen bij het protocol op grond van artikel 4, lid 8, van het protocol is vastgesteld dat die staat of regionale organisatie voor economische integratie volledig aan het protocol voldoet en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens heeft verstrekt. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
4.
Onder voorbehoud van een door de partijen bij het protocol genomen besluit zoals bedoeld in lid 2, geldt lid 1 voor niet onder het protocol vallende gebieden op dezelfde wijze als dergelijke besluiten gelden voor staten of regionale organisaties voor economische integratie in de zin van lid 1.
5.
Indien de autoriteiten van een niet onder het protocol vallend gebied volledig aan het protocol hebben voldaan en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens hebben verstrekt, kan de Commissie door middel van uitvoeringshandelingen besluiten dat sommige of alle bepalingen van lid 1 van dit artikel niet voor dat gebied van toepassing zijn. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
HOOFDSTUK VI
Rapportage en verzameling van emissiegegevens
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-eb099de30b055b5ccf975f9e (cited by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

```text
Artikel 4
Preventie van emissies
1.
Het opzettelijk uitstoten van gefluoreerde broeikasgassen in de atmosfeer is verboden indien voor het beoogde gebruik de emissie technisch niet noodzakelijk is.
Indien een opzettelijke emissie technisch noodzakelijk is voor het beoogde gebruik, nemen exploitanten van apparatuur die gefluoreerde broeikasgassen bevat of van inrichtingen waar gefluoreerde broeikasgassen worden gebruikt, alle technisch en economisch haalbare maatregelen om, voor zover mogelijk, te voorkomen dat die gassen in de atmosfeer terechtkomen, onder meer door de uitgestoten gassen weer op te vangen.
2.
In het geval van begassing met sulfurylfluoride worden de genomen afvang- en verzamelingsmaatregelen door exploitanten gedocumenteerd, of specificeren zij de redenen waarom afvang- en verzamelingsmaatregelen technisch of economisch niet haalbaar waren. De exploitanten bewaren de bewijsstukken gedurende vijf jaar en stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Exploitanten en fabrikanten van apparatuur die gefluoreerde broeikasgassen bevat of exploitanten van inrichtingen waar gefluoreerde broeikasgassen worden gebruikt, alsook ondernemingen die in het bezit zijn van dergelijke apparatuur tijdens het vervoer of de opslag ervan, treffen alle nodige voorzorgsmaatregelen om de onopzettelijke uitstoot van die gassen te voorkomen. Zij nemen alle technisch en economisch haalbare maatregelen om lekkage van de gassen tot een minimum te beperken.
4.
Tijdens de productie, de opslag, het vervoer en de overdracht van de ene houder of het ene systeem naar een andere, of naar apparatuur of naar een inrichting, van gefluoreerde broeikasgassen, neemt de betrokken onderneming alle nodige voorzorgsmaatregelen om de uitstoot van gefluoreerde broeikasgassen zo veel mogelijk te beperken. Dat geldt ook wanneer gefluoreerde broeikasgassen als bijproducten worden geproduceerd.
5.
Indien een lekkage van gefluoreerde broeikasgassen wordt vastgesteld, zorgen de exploitanten en de fabrikanten van apparatuur en de exploitanten van inrichtingen waar gefluoreerde broeikasgassen worden gebruikt, en de ondernemingen die in het bezit zijn van dergelijke apparatuur tijdens het vervoer of de opslag ervan, ervoor dat de apparatuur of de inrichting waar gefluoreerd broeikasgas wordt gebruikt, zonder onnodige vertraging wordt gerepareerd.
Indien apparatuur uit hoofde van artikel 5, lid 1, op lekken moet worden gecontroleerd, zorgen de exploitanten van de apparatuur ervoor dat, wanneer een lek in de apparatuur is gerepareerd, de apparatuur op z’n vroegst nadat een bedrijfstijd van 24 uur is verstreken maar in elk geval binnen één maand na de reparatie door een overeenkomstig artikel 10 gecertificeerde natuurlijke persoon wordt gecontroleerd om na te gaan of de reparatie doeltreffend is geweest. Voor mobiele apparatuur zoals bedoeld in artikel 5, lid 3, punten a), b) en c), kan direct na een reparatie een lekcontrole worden uitgevoerd.
6.
Onverminderd de eerste alinea van artikel 11, lid 1, is het in de handel brengen van gefluoreerde broeikasgassen verboden, tenzij producenten of importeurs op het ogenblik van het in de handel brengen de bevoegde autoriteit van een lidstaat van bewijs voorzien dat alle trifluormethaan (HFK-23), dat als bijproduct wordt geproduceerd tijdens het productieproces van het gefluoreerde broeikasgas, inclusief tijdens het productieproces van grondstof voor de productie van die gassen, volgens de beste beschikbare technieken is vernietigd of voor later gebruik is teruggewonnen.
Ten behoeve van het verstrekken van dat bewijs stellen producenten en importeurs een conformiteitsverklaring op, vergezeld van ondersteunende documentatie aan de hand waarvan:
a)
de oorsprong van de in de handel te brengen gefluoreerde broeikasgassen kan worden vastgesteld;
b)
```

### eu-f-gas-regulation-2024-573 p-390bfea214050a4fa659cf79 (context by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

```text
de productiefaciliteit van oorsprong van de in de handel te brengen gefluoreerde broeikasgassen kan worden geïdentificeerd, met inbegrip van de identificatie van die faciliteiten van oorsprong van eventuele precursoren waar chloordifluormethaan (R-22) ontstaat als onderdeel van het productieproces om in de handel te brengen gefluoreerde broeikasgassen te produceren;
c)
bewijs wordt geleverd van de beschikbaarheid en werking van een in de faciliteit van oorsprong aanwezige emissiereductietechnologie die gelijkwaardig is aan de door het UNFCCC goedgekeurde referentiemethode AM0001 voor de verbranding van afvalstromen van trifluormethaan, of van de methode voor afvang en vernietiging die waarborgt dat emissies van trifluormethaan overeenkomstig de vereisten uit hoofde van het protocol worden vernietigd;
d)
aanvullende informatie wordt verstrekt om het volgen van de gefluoreerde broeikasgassen voorafgaand aan de invoer te vergemakkelijken.
Producenten en importeurs bewaren de conformiteitsverklaring en de ondersteunende documentatie gedurende een periode van minstens vijf jaar vanaf dat zij de producten in de handel hebben gebracht, en stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan, door middel van uitvoeringshandelingen, nadere regelingen met betrekking tot de conformiteitsverklaring en de ondersteunende documentatie zoals bedoeld in de tweede alinea vaststellen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoeld onderzoeksprocedure.
7.
Natuurlijke personen die de in artikel 10, lid 1, eerste alinea, punten a), b) en c), bedoelde activiteiten uitvoeren, worden gecertificeerd overeenkomstig artikel 10 en nemen voorzorgsmaatregelen om lekkage van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen te voorkomen en, in het geval van gebruik in elektrische schakelinrichtingen, alsook de in bijlage III vermelde gefluoreerde broeikasgassen.
Rechtspersonen die de in artikel 5, lid 2, punten a) tot en met e), en artikel 5, lid 3, punten a) tot en met b) bedoelde apparatuur installeren, onderhouden of servicen, repareren of buiten dienst stellen, worden gecertificeerd overeenkomstig artikel 10 en nemen voorzorgsmaatregelen om lekkage van de in de bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen te voorkomen.
Natuurlijke personen die het onderhoud of de service en reparatie uitvoeren van klimaatregelingsapparatuur met gefluoreerde broeikasgassen in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad ( 1 ) vallen, en van in artikel 5, lid 3, punt c), van deze verordening vermelde mobiele apparatuur, zijn ten minste houder van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-aa659c85502089811022d3b2 (cited by lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007)

```text
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
5.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer voor het onderhoud of de service van stationaire koelingapparatuur, met uitzondering van chillers, is met ingang van 1 januari 2032 verboden.
Het in de eerste alinea bedoelde verbod geldt niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C, of voor apparatuur die bedoeld is voor toepassingen die ontworpen zijn om kerncentrales te koelen.
Het in de eerste alinea bedoelde verbod is niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
6.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, beoordeelt de Commissie de beschikbaarheid van geregenereerde en gerecyclede gefluoreerde broeikasgassen die binnen het toepassingsgebied van de leden 4 en 5 vallen. ►C2 Wanneer uit de beoordeling van de Commissie blijkt dat er een tekort aan geregenereerde en gerecyclede gefluoreerde broeikasgassen wordt geconstateerd, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van de in de lid 4 of 5 vastgestelde verbodsbepalingen toestaan van maximaal vier jaar, voor zover dat nodig is om het vastgestelde tekort aan te pakken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure. ◄
7.
Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:
a)
om technische redenen niet kunnen worden gebruikt, of
b)
niet beschikbaar zijn in geval van een noodreparatie.
In dergelijke gevallen verstrekt de gebruiker de bevoegde autoriteit van de betrokken lidstaat of de Commissie op verzoek bewijsmateriaal ter rechtvaardiging van het gebruik.
Dit lid is niet van toepassing op militaire apparatuur.
```

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (context by lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007)

```text
8.
Het gebruik van desfluraan als inhalatie-anestheticum is met ingang van 1 januari 2026 verboden, behalve wanneer dat gebruik strikt noodzakelijk is en er om medische redenen geen ander anestheticum kan worden gebruikt. De zorginstelling bewaart het bewijsmateriaal betreffende de medische rechtvaardiging en verstrekt dat op verzoek aan de bevoegde autoriteit van de betrokken lidstaat of aan de Commissie.
9.
Het in bedrijf stellen van de volgende elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking in een isolerend of onderbrekend medium is als volgt verboden:
a)
vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;
b)
vanaf 1 januari 2030 middenspanningsschakelaars voor primaire en secundaire verdeling van meer dan 24 kV tot en met 52 kV;
▼C2
c)
vanaf 1 januari 2028 hoogspanningsschakelaars vanaf meer dan 52 kV tot en met 145 kV en tot en met 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer;
▼B
d)
vanaf 1 januari 2032 hoogspanningsschakelaars van meer dan 145 kV of meer dan 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer.
10.
Voor de toepassing van dit artikel wordt het buiten bedrijf stellen van elektrische schakelinrichtingen die in de Unie in bedrijf zijn en vervolgens op een andere plaats in de Unie in bedrijf stellen van die schakelinrichtingen niet beschouwd als inbedrijfstelling.
11.
▼C2
In afwijking van lid 9 is het in bedrijf stellen van elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking als isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, een van de volgende situaties van toepassing is:
▼B
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007)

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

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007)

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

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007)

```text
12) Vensters voor particuliere woningen die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
13) Andere vensters die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2008
14) Schoeisel dat in bijlage I opgenomen gefluoreerde broeikasgassen bevat.
4 juli 2006
15) Banden die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
16) Ééncomponentschuimen die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen.
4 juli 2008
17) Schuimen:
a) Geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2020
b) Ander schuim dan geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevat, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2023
c) Soorten schuim die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen.
1 januari 2033
18) Aerosolen die in de handel worden gebracht om aan het grote publiek voor amusements- of decoratiedoeleinden te worden verkocht, zoals opgenomen in punt 40 van bijlage XVII bij Verordening (EG) nr. 1907/2006, en signaalhoornen die HFK’s met een GWP van 150 of meer bevatten.
4 juli 2009
19) Technische aerosolen:
```

### eu-f-gas-regulation-2024-573 p-65037f2ee55d83843ee7a4fc (context by lk-b3c9e7a1-a71c-4bd3-9e82-c8d2a7f10005)

```text
Artikel 16
Vermindering van de in de handel gebrachte hoeveelheid fluorkoolwaterstoffen
1.
Het in de handel brengen van fluorkoolwaterstoffen is alleen toegestaan voor zover de Commissie quota heeft toegewezen aan producenten en importeurs, zoals bepaald in artikel 17.
Producenten en importeurs die fluorkoolwaterstoffen in de handel brengen overschrijden niet de quota waarover zij beschikken op het tijdstip dat de fluorkoolwaterstoffen in de handel worden gebracht.
2.
Lid 1 is niet van toepassing op fluorkoolwaterstoffen die:
a)
in de Unie worden ingevoerd met de bedoeling die te vernietigen;
b)
als grondstof worden gebruikt door een producent of die rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor gebruik als grondstof;
c)
rechtstreeks door een producent of importeur aan ondernemingen worden geleverd voor uitvoer buiten de Unie, waarbij zij niet in producten of apparatuur voorkomen, indien die fluorkoolwaterstoffen vervolgens niet, voorafgaand aan de uitvoer, aan andere personen binnen de Unie worden geleverd;
d)
rechtstreeks door een producent of importeur worden geleverd voor gebruik in militaire apparatuur;
e)
rechtstreeks door een producent of importeur worden geleverd aan een onderneming die die gebruikt voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders.
3.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om lid 2 te wijzigen en fluorkoolwaterstoffen uit te sluiten van de in lid 1 vastgestelde quotumvereiste overeenkomstig besluiten van de partijen bij het protocol.
4.
```

### eu-f-gas-regulation-2024-573 p-65d6b850107ef57f44327a77 (cited by lk-b3c9e7a1-a71c-4bd3-9e82-c8d2a7f10005)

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

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (context by lk-c81b7e29-c7b1-48d3-9a2e-b7c1d9a3000a)

```text
De terugwinning van de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen uit klimaatregelingssystemen in motorvoertuigen die buiten het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad vallen, wordt uitsluitend uitgevoerd door natuurlijke personen die ten minste houder zijn van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
11.
In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën.
Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht.
12.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen ter aanvulling van deze verordening door een lijst op te stellen van producten en apparatuur waarvoor de terugwinning van de in de bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen dan wel de vernietiging van producten en apparatuur die dergelijke gassen bevatten zonder voorafgaande terugwinning van die gassen, technisch en economisch haalbaar wordt geacht, indien passend met specificatie van de toe te passen technologieën.
13.
De lidstaten bevorderen de terugwinning, recycling, regeneratie en vernietiging van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen.
```

### eu-f-gas-regulation-2024-573 p-f3487d3d62031ab0afd03a52 (cited by lk-c81b7e29-c7b1-48d3-9a2e-b7c1d9a3000a)

```text
Artikel 9
Regelingen voor uitgebreide producentenverantwoordelijkheid
Onverminderd bestaande regelingen voor uitgebreide producentenverantwoordelijkheid zorgen de lidstaten ervoor dat de financieringsverplichtingen voor afgedankte elektrische en elektronische apparatuur zoals bedoeld in de artikelen 12 en 13 van Richtlijn 2012/19/EU uiterlijk op 31 december 2027 de financiering van de terugwinning omvatten, en de recycling, regeneratie of vernietiging, van de in de bijlagen I en II bij deze verordening vermelde gefluoreerde broeikasgassen uit producten en apparatuur die die gassen bevatten, die elektrische en elektronische apparatuur zijn in de zin van Richtlijn 2012/19/EU en die vanaf 11 maart 2024 in de handel zijn gebracht.
De lidstaten informeren de Commissie over de genomen maatregelen.
```

### eu-f-gas-regulation-2024-573 p-e1bd7d07dba2dcd75fae0e50 (context by lk-c81b7e29-c7b1-48d3-9a2e-b7c1d9a3000a)

```text
Artikel 10
Certificering en opleiding
1.
▼C2
Natuurlijke personen worden gecertificeerd voor het uitvoeren van de volgende activiteiten waarbij gefluoreerde broeikasgassen in de zin van artikel 4, lid 7, artikel 5, lid 1, en artikel 8, lid 1, die de daarin gespecificeerde gefluoreerde broeikasgassen bestrijken, of waarbij relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn:
▼B
a)
installatie, onderhoud of service, reparatie of buitengebruikstelling van de in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), bedoelde apparatuur;
b)
controles op lekken van de apparatuur bedoeld in artikel 5, lid 2, punten a) tot en met e), en in artikel 5, lid 3, punten a) en b);
c)
terugwinning uit de in artikel 8, lid 2, en in Artikel 8, lid 3, punt a), vermelde apparatuur.
▼C2
Natuurlijke personen zijn ten minste houder van een opleidingsattest voor het uitvoeren van de volgende activiteiten waarbij gefluoreerde broeikasgassen in de zin van artikel 4, lid 7, artikel 5, lid 1, en artikel 8, leden 1 en 10, die de daarin gespecificeerde gefluoreerde broeikasgassen bestrijken, of waarbij relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn:
▼B
a)
onderhoud of service dan wel reparatie van klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG valt, en terugwinning van gefluoreerde broeikasgassen uit dergelijke apparatuur;
b)
terugwinning van gefluoreerde broeikasgassen uit de in artikel 8, lid 3, punten b) en c), en in artikel 8, lid 10, tweede alinea, vermelde apparatuur;
c)
```

### eu-f-gas-regulation-2024-573 p-d8ff2740fe06bb99e84d9799 (context by lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012)

```text
Artikel 30
Melding van inbreuken en bescherming van personen die inbreuken melden
Richtlijn (EU) 2019/1937 is van toepassing op het melden van inbreuken op deze verordening en op de bescherming van personen die dergelijke inbreuken melden.
HOOFDSTUK VIII
Sancties, overlegforum, comitéprocedure en uitoefening van de bevoegdheidsdelegatie
```

### eu-f-gas-regulation-2024-573 p-84df05334944c8222ffacb65 (cited by lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012)

```text
Artikel 31
Sancties
1.
Onverminderd de verplichtingen van de lidstaten uit hoofde van Richtlijn 2008/99/EG van het Europees Parlement en de Raad ( 6 ), voorzien de lidstaten in de regels inzake de sancties die van toepassing zijn bij inbreuken op deze verordening en nemen zij alle maatregelen die noodzakelijk zijn om ervoor te zorgen dat die sancties worden uitgevoerd. Vóór 1 januari 2026 stellen de lidstaten de Commissie in kennis van die regels en maatregelen, en stellen zij haar onverwijld in kennis van alle latere wijzigingen die gevolgen hebben voor die regels en maatregelen.
2.
De sancties zijn doeltreffend, evenredig en afschrikkend, en worden vastgesteld met inachtneming van het volgende, voor zover van toepassing:
a)
de aard en de ernst van de inbreuk;
b)
de menselijke bevolking die of het milieu dat door de inbreuk is getroffen, waarbij rekening wordt gehouden met de noodzaak van een hoog beschermingsniveau voor de gezondheid van de mens en het milieu;
c)
eventuele eerdere inbreuken op deze verordening door de verantwoordelijk gehouden onderneming;
d)
de financiële situatie van de verantwoordelijk gehouden onderneming.
3.
De sancties nemen onder meer de vorm aan van:
a)
administratieve financiële sancties overeenkomstig lid 4; de lidstaten mogen echter ook, of bij wijze van alternatief, strafrechtelijke sancties toepassen, op voorwaarde dat die even doeltreffend, evenredig en afschrikkend als de administratieve financiële sancties zijn;
b)
verbeurdverklaring of inbeslagname, of het uit de handel nemen, dan wel het in bezit nemen van illegaal verkregen goederen door de bevoegde autoriteiten van de lidstaten;
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-ca912e46-a39d-4c72-9b56-8e21d4f9a012)

```text
c)
tijdelijk verbod op het gebruik, de productie, de invoer, de uitvoer of het in de handel brengen van de gefluoreerde broeikasgassen of producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, in geval van een ernstige inbreuk of van herhaalde inbreuken.
4.
De in lid 3, punt a), bedoelde administratieve financiële sancties staan in verhouding tot de milieuschade, indien van toepassing, en ontnemen de verantwoordelijken daadwerkelijk de economische voordelen die uit hun inbreuken voortvloeien. De administratieve financiële sancties worden zwaarder naarmate de inbreuken herhaald worden.
In geval van het illegaal produceren, invoeren, uitvoeren, in de handel brengen of gebruiken van gefluoreerde broeikasgassen of van producten en apparatuur die die gassen bevatten of nodig hebben voor hun werking, bedraagt de maximale administratieve financiële sanctie ten minste vijf keer de marktwaarde van de betrokken gassen of producten en apparatuur. Indien dergelijke inbreuken binnen een periode van vijf jaar worden herhaald, bedraagt de maximale administratieve financiële sanctie ten minste acht keer de marktwaarde van de betrokken gassen of producten en apparatuur.
5.
Afgezien van de in lid 1 bedoelde sancties mag aan ondernemingen die zich schuldig hebben gemaakt aan een overschrijding van het quotum voor het in de handel brengen van fluorkoolwaterstoffen dat hun overeenkomstig artikel 17, lid 4, is toegewezen of dat overeenkomstig artikel 21, lid 1, aan hen is overgedragen, slechts een gereduceerd quotum worden toegewezen voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding.
De omvang van de reductie wordt bepaald op 200 % van de hoeveelheid waarmee het quotum is overschreden. Indien de omvang van de reductie groter is dan de overeenkomstig artikel 17, lid 4, toe te wijzen omvang als een quotum voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding, wordt voor die toewijzingsperiode geen quotum toegewezen en wordt het quotum voor de volgende toewijzingsperioden op dezelfde manier gereduceerd totdat de volledige omvang in mindering is gebracht. De reducties worden geregistreerd in het F-gasportaal.
```

