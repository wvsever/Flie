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
  "seconds": 12.6,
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

## lk-0ed15721-2e5b-4fc6-8ca0-cf68b28ed9c1

- inputSha256: `89fd1aadfde46293e5bef5df01523cd7cf71676e12b5fbe5cebc22478d979a71`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (context), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (cited), eu-ai-act-regulation-2024-1689/p-d841741221fa117a454eddb1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ed15721-2e5b-4fc6-8ca0-cf68b28ed9c1","kind":"deadline","title":"AI Act Article 112(1): annual review of high-risk list and prohibited practices","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d74437c90f0ce84590a81d82","quote":"De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d74437c90f0ce84590a81d82","quote":"De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad."}],"actor":{"text":"European Commission.","evidenceIds":["e1","e2"]},"action":{"text":"Assess whether Annex III and Article 5 lists require amendment and report findings to Parliament and Council.","evidenceIds":["e1","e2"]},"timing":[{"text":"Annually from entry into force until end of the Article 97 delegation period.","evidenceIds":["e1","e2"]}],"limitations":["Monitoring signal, not automatic amendment of the lists.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-18fdf557-2657-48f6-8972-8d9937567685

- inputSha256: `1c54e82ea109a02065570420d07b64bb4c2943467633e3d692092bb22ed10d68`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-219d65de6514943ee951067f (context), eu-ai-act-regulation-2024-1689/p-6c6a5d40187010a5cd1bc5ac (cited), eu-ai-act-regulation-2024-1689/p-d9f88069c3f0aac9807a6191 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-18fdf557-2657-48f6-8972-8d9937567685","kind":"obligation","title":"AI Act Article 99(1): sanctions and SME viability","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6c6a5d40187010a5cd1bc5ac","quote":"De vastgestelde sancties moeten doeltreffend, evenredig en afschrikkend zijn."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6c6a5d40187010a5cd1bc5ac","quote":"Bij het opleggen van sancties houden de lidstaten rekening met de belangen van kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, en met hun economische levensvatbaarheid."}],"actor":{"text":"Member States imposing sanctions under Article 99.","evidenceIds":["e1","e2"]},"action":{"text":"Apply effective, proportionate and dissuasive sanctions taking account of SME, start-up and small mid-cap interests and economic viability.","evidenceIds":["e1","e2"]},"limitations":["Authority obligation, not a penalty exemption or a formula for fines; confirm Belgian measures and current application.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-1b7d2947-2cfb-444d-b581-d9d2b96138bc

- inputSha256: `dc41971cb8f1a34c6fe353daace5731e4aafc13ed7f229663748499930cba88b`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d841741221fa117a454eddb1 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (cited), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1b7d2947-2cfb-444d-b581-d9d2b96138bc","kind":"deadline","title":"AI Act Article 112(13): enforcement evaluation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4e428ce07092f67101cb9e4e","quote":"Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité"}],"actor":{"text":"European Commission.","evidenceIds":["e1"]},"action":{"text":"Evaluate enforcement and report to Parliament, Council and EESC.","evidenceIds":["e1"]},"timing":[{"text":"By 2 August 2031.","evidenceIds":["e1"]}],"limitations":["Authority evaluation; no direct company filing.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-2d3f0b77-3cb6-47c6-8865-44bcaf9a8299

- inputSha256: `fa8c21b5f554df9ede3fa61616dec5e9e9245edacaddcbe4eddbdd1e5489d101`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-d841741221fa117a454eddb1 (cited), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d3f0b77-3cb6-47c6-8865-44bcaf9a8299","kind":"deadline","title":"AI Act Article 112(7): voluntary code evaluation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d841741221fa117a454eddb1","quote":"Uiterlijk op 2 augustus 2028 en vervolgens om de drie jaar evalueert de Commissie de impact en de doeltreffendheid van vrijwillige gedragscodes om de toepassing van de eisen van hoofdstuk III, afdeling 2, voor AI-systemen die geen AI-systemen met een hoog risico zijn"}],"actor":{"text":"European Commission.","evidenceIds":["e1"]},"action":{"text":"Evaluate impact and effectiveness of voluntary codes for non-high-risk AI systems, as specified by Article 112(7).","evidenceIds":["e1"]},"timing":[{"text":"By 2 August 2028 and every three years thereafter.","evidenceIds":["e1"]}],"limitations":["Does not make voluntary codes mandatory; read full provision and subsequent measures.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-662b8244-0bde-4e8d-a0d5-f54ecf902a35

- inputSha256: `a09a2cd17315e7f2f610149e6f7c41cca37c086853f9d99302fca42056c9cf55`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-258688cd1d4c680f9b26d004 (cited), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-662b8244-0bde-4e8d-a0d5-f54ecf902a35","kind":"obligation","title":"AI Act confidentiality of market surveillance information","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"De door de markttoezichtautoriteiten verkregen informatie of documentatie worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen."}],"actor":{"text":"Market surveillance authorities.","evidenceIds":["e1"]},"action":{"text":"Process information and documentation obtained in accordance with Article 78 confidentiality obligations.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. For the sectoral authority, consult the derogation in Article 74(3), second subparagraph. No classification of Flie is inferred.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-81f357bb-c7b3-4f90-b2d7-ae8828dbbe88

- inputSha256: `17c57fa732787419934a200598143d9db66f6420911379b33ccacc1455b245b9`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-19b009a40bbcd0b75e4e6b0a (context), eu-ai-act-regulation-2024-1689/p-c52f47c95c4965ea23f312d4 (cited), eu-ai-act-regulation-2024-1689/p-274132ffd4fb7d4b1739e581 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-81f357bb-c7b3-4f90-b2d7-ae8828dbbe88","kind":"obligation","title":"AI Act Article 101(2): hearing before GPAI fine decision","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c52f47c95c4965ea23f312d4","quote":"Alvorens het besluit op grond van lid 1 vast te stellen, deelt de Commissie haar voorlopige bevindingen mee aan de aanbieder van het AI-model voor algemene doeleinden, en stelt zij hem in de gelegenheid te worden gehoord."}],"actor":{"text":"European Commission.","evidenceIds":["e1"]},"action":{"text":"Communicate preliminary findings to the GPAI model provider and give it an opportunity to be heard before the Article 101(1) decision.","evidenceIds":["e1"]},"limitations":["Procedural safeguard, not an exemption or fine prediction.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-bdf5e0dc-c488-4b9e-88c4-b659ca3bca24

- inputSha256: `72fd42baddeef458c085cb88e1803e73c285f350472bbd2e0fbeba6d815fc6e6`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-56e3e8ea6bb1004e12f85f2f (context), eu-ai-act-regulation-2024-1689/p-18d04814f48ad2ddf7d92281 (cited), eu-ai-act-regulation-2024-1689/p-c42d369d75b4270dc83e11bf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdf5e0dc-c488-4b9e-88c4-b659ca3bca24","kind":"reference","title":"AI Act downstream provider complaint right and minimum contents","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-18d04814f48ad2ddf7d92281","quote":"Aanbieders verder in de AI-waardeketen hebben het recht een klacht in te dienen wegens inbreuk op deze verordening. Klachten moeten terdege worden gemotiveerd en moeten ten minste het volgende vermelden of bevatten:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-18d04814f48ad2ddf7d92281","quote":"het contactpunt van de aanbieder van het betrokken AI-model voor algemene doeleinden;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-18d04814f48ad2ddf7d92281","quote":"een beschrijving van de relevante feiten, de desbetreffende bepalingen van deze verordening en de reden waarom de aanbieder verder in de AI-waardeketen van mening is dat de aanbieder van het betrokken AI-model voor algemene doeleinden inbreuk op deze verordening heeft gemaakt;"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-18d04814f48ad2ddf7d92281","quote":"alle overige informatie die de aanbieder verder in de AI-waardeketen die het verzoek heeft ingediend, relevant acht, in voorkomend geval ook op eigen initiatief verzamelde informatie."}],"actor":{"text":"Downstream AI providers.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May submit a duly reasoned complaint concerning an infringement by the relevant general-purpose AI model provider.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Include the model provider contact point, facts, relevant provisions, reasons for alleging infringement and other relevant information.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. For the sectoral authority, consult the derogation in Article 74(3), second subparagraph. No classification of Flie is inferred.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-c3a69b64-a97d-4c44-8057-58bba823ed13

- inputSha256: `d2f21b2fff3f5701130707f3e32992fc983e6b766604fb2bd9009ffe7a65edf0`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-1992ce94c4eaa87841912cd1 (context), eu-ai-act-regulation-2024-1689/p-902b1ac3213d94b9b441aadf (cited), eu-ai-act-regulation-2024-1689/p-4e9d79a0e000d34d978f534d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a69b64-a97d-4c44-8057-58bba823ed13","kind":"obligation","title":"AI Act Article 96(1): Commission implementation guidance","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-902b1ac3213d94b9b441aadf","quote":"De Commissie ontwikkelt richtsnoeren over de praktische uitvoering van deze verordening, en met name over:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-902b1ac3213d94b9b441aadf","quote":"de praktische uitvoering van de bepalingen in verband met substantiële wijziging;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-902b1ac3213d94b9b441aadf","quote":"de praktische uitvoering van de in artikel 50 vastgelegde transparantieverplichtingen;"}],"actor":{"text":"European Commission.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Develop guidance on practical implementation, including substantial modification and transparency.","evidenceIds":["e1","e2","e3"]},"limitations":["Guidance is not itself a binding amendment; verify publication and current version.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c95a317c-eb18-4fe9-9895-cda5dfdd7319

- inputSha256: `30a46021aab4adc7444707e8e46eb1150459a87bbaa51a612c670c74525dc953`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-4e9d79a0e000d34d978f534d (context), eu-ai-act-regulation-2024-1689/p-3a2753de38821e73049f15fc (cited), eu-ai-act-regulation-2024-1689/p-219d65de6514943ee951067f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c95a317c-eb18-4fe9-9895-cda5dfdd7319","kind":"obligation","title":"AI Act Article 97(4)–(5): delegated act procedure","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3a2753de38821e73049f15fc","quote":"Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3a2753de38821e73049f15fc","quote":"Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad."}],"actor":{"text":"European Commission.","evidenceIds":["e1","e2"]},"action":{"text":"Consult Member State designated experts before adopting a delegated act and notify Parliament and Council simultaneously after adoption.","evidenceIds":["e1","e2"]},"limitations":["Authority procedure only; check Article 97(6) entry into force before treating delegated changes as operative.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (context by lk-0ed15721-2e5b-4fc6-8ca0-cf68b28ed9c1)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (cited by lk-0ed15721-2e5b-4fc6-8ca0-cf68b28ed9c1, lk-2d3f0b77-3cb6-47c6-8865-44bcaf9a8299)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-ai-act-regulation-2024-1689 p-d841741221fa117a454eddb1 (cited by lk-0ed15721-2e5b-4fc6-8ca0-cf68b28ed9c1, lk-1b7d2947-2cfb-444d-b581-d9d2b96138bc, lk-2d3f0b77-3cb6-47c6-8865-44bcaf9a8299)

```text
c)
ter ondersteuning van deze verordening aangenomen geharmoniseerde normen en ontwikkelde gemeenschappelijke specificaties;
d)
het aantal ondernemingen, met daarbij ook het aantal kmo’s, dat nadat deze verordening van toepassing is geworden, tot de markt toetreedt.
5.
Uiterlijk op 2 augustus 2028 evalueert de Commissie de werking van het AI-bureau, de vraag of het Bureau voldoende bevoegdheden heeft gekregen om zijn taken uit te voeren en of het voor de correcte uitvoering en handhaving van deze verordening relevant en noodzakelijk zou zijn om het AI-bureau en zijn handhavingsbevoegdheden op te schalen en zijn middelen uit te breiden. De Commissie dient dit evaluatieverslag in bij het Europees Parlement en bij de raad.
6.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar dient de Commissie een verslag in met een evaluatie van de vooruitgang bij de ontwikkeling van normalisatieproducten met betrekking tot de energie-efficiënte ontwikkeling van AI-modellen voor algemene doeleinden, en beoordeelt zij of verdere al dan niet bindende maatregelen of acties nodig zijn. Dit verslag wordt toegezonden aan het Europees Parlement en de Raad en openbaar gemaakt.
7.
Uiterlijk op 2 augustus 2028 en vervolgens om de drie jaar evalueert de Commissie de impact en de doeltreffendheid van vrijwillige gedragscodes om de toepassing van de eisen van hoofdstuk III, afdeling 2, voor AI-systemen die geen AI-systemen met een hoog risico zijn en eventuele andere aanvullende eisen voor AI-systemen die geen AI-systemen met een hoog risico zijn te bevorderen, ook wat betreft milieuduurzaamheid.
8.
Voor de toepassing van de leden 1 tot en met 7 verstrekken de AI-board, de lidstaten en nationale bevoegde autoriteiten onverwijld informatie aan de Commissie op haar verzoek.
9.
Bij de uitvoering van de in de leden 1 tot en met 7 vermelde evaluaties en toetsingen neemt de Commissie de standpunten en bevindingen van de AI-board, het Europees Parlement, de Raad en van andere relevante instanties of bronnen in aanmerking.
10.
Indien nodig dient de Commissie passende voorstellen in teneinde deze verordening te wijzigen, met name rekening houdend met ontwikkelingen in de technologie, het effect van AI-systemen op gezondheid en veiligheid, en op de grondrechten, en de voortgang in de informatiemaatschappij.
11.
Om de evaluaties en toetsingen als bedoeld in de leden 1 tot en met 7 van dit artikel uit te voeren, ontwikkelt het AI-bureau een objectieve en participatieve methodologie voor de evaluatie van de risiconiveaus, op basis van de in de desbetreffende artikelen beschreven criteria en opname van nieuwe systemen in:
a)
de lijst in bijlage III, waaronder de uitbreiding van bestaande gebiedsrubrieken of de toevoeging van nieuwe rubrieken in die bijlage;
```

### eu-ai-act-regulation-2024-1689 p-219d65de6514943ee951067f (context by lk-18fdf557-2657-48f6-8972-8d9937567685, lk-c95a317c-eb18-4fe9-9895-cda5dfdd7319)

```text
Artikel 98
Comitéprocedure
1.
De Commissie wordt bijgestaan door een comité. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2.
Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
HOOFDSTUK XII
SANCTIES
```

### eu-ai-act-regulation-2024-1689 p-6c6a5d40187010a5cd1bc5ac (cited by lk-18fdf557-2657-48f6-8972-8d9937567685)

```text
Artikel 99
Sancties
▼M1
1.
Overeenkomstig de voorwaarden van deze verordening stellen de lidstaten de voorschriften vast voor sancties en andere handhavingsmaatregelen, die ook administratieve boeten, waarschuwingen en niet-monetaire maatregelen kunnen omvatten, die van toepassing zijn op elke inbreuk op deze verordening door operatoren, en nemen zij alle nodige maatregelen om ervoor te zorgen dat deze naar behoren en doeltreffend worden uitgevoerd, daarbij rekening houdend met de richtsnoeren die de Commissie op grond van artikel 96 heeft uitgevaardigd. De vastgestelde sancties moeten doeltreffend, evenredig en afschrikkend zijn. Bij het opleggen van sancties houden de lidstaten rekening met de belangen van kmo’s, met inbegrip van start-ups, en kleine midcapondernemingen, en met hun economische levensvatbaarheid.
▼B
2.
De lidstaten stellen de Commissie onverwijld en uiterlijk op de datum van toepassing in kennis van de in lid 1 bedoelde voorschriften voor sancties en andere handhavingsmaatregelen en delen haar onverwijld alle latere wijzigingen daarvan mee.
3.
Voor de niet-naleving van het verbod op de in artikel 5 bedoelde AI-praktijken gelden administratieve geldboeten tot 35 000 000 EUR of, indien de overtreder een onderneming is, tot 7 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, indien dat hoger is.
4.
Voor de niet-naleving van een van de volgende bepalingen in verband met operatoren of aangemelde instanties, uitgezonderd die welke zijn neergelegd in artikel 5, gelden administratieve geldboeten tot 15 000 000 EUR of, indien de overtreder een onderneming is, tot 3 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, indien dat hoger is:
a)
verplichtingen voor aanbieders op grond van artikel 16;
b)
verplichtingen voor gemachtigden op grond van artikel 22;
c)
verplichtingen voor importeurs op grond van artikel 23;
d)
verplichtingen voor distributeurs op grond van artikel 24;
```

### eu-ai-act-regulation-2024-1689 p-d9f88069c3f0aac9807a6191 (context by lk-18fdf557-2657-48f6-8972-8d9937567685)

```text
▼M1
d bis)
verplichtingen voor aanbieders en operatoren op grond van artikel 25, leden 2 en 4;
▼B
e)
verplichtingen voor gebruiksverantwoordelijken op grond van artikel 26;
f)
eisen en verplichtingen voor aangemelde instanties op grond van artikel 31, artikel 33, lid 1, 3 of 4, of artikel 34;
g)
transparantieverplichtingen voor aanbieders en gebruiksverantwoordelijken op grond van artikel 50.
5.
Voor de verstrekking van onjuiste, onvolledige of misleidende informatie aan aangemelde instanties of nationale bevoegde autoriteiten naar aanleiding van een verzoek, gelden administratieve geldboeten tot 7 500 000 EUR of, indien de overtreder een onderneming is, tot 1 % van haar totale wereldwijde jaarlijkse omzet voor het voorafgaande boekjaar, indien dat hoger is.
6.
In het geval van kmo’s, met inbegrip van start-ups, komt elke in dit artikel bedoelde boete neer op de percentages of, indien dat lager is, het bedrag als bedoeld in de leden 3, 4 en 5.
▼M1
6 bis.
In het geval van kleine midcapondernemingen bedraagt elke in de leden 4 en 5 bedoelde geldboete ten hoogste de daarin bedoelde percentages of bedragen, indien deze lager zijn.
▼B
7.
Bij het besluiten om al dan niet een administratieve geldboete op te leggen en bij het bepalen van het bedrag van de administratieve geldboete in elk individueel geval worden alle relevante omstandigheden van de specifieke situatie in aanmerking genomen en wordt naargelang van het geval rekening gehouden met het volgende:
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (cited by lk-1b7d2947-2cfb-444d-b581-d9d2b96138bc, lk-2d3f0b77-3cb6-47c6-8865-44bcaf9a8299)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (context by lk-1b7d2947-2cfb-444d-b581-d9d2b96138bc)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-662b8244-0bde-4e8d-a0d5-f54ecf902a35)

```text
Artikel 74
Markttoezicht op en controle van AI-systemen op de markt van de Unie
1.
Verordening (EU) 2019/1020 is van toepassing op AI-systemen die onder deze verordening vallen. Ten behoeve van de doeltreffende handhaving van deze verordening geldt echter het volgende:
a)
verwijzingen naar een marktdeelnemer krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle in artikel 2, lid 1, van deze verordening geïdentificeerde operators;
b)
verwijzingen naar een product krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle AI-systemen die binnen het toepassingsgebied van deze verordening vallen.
2.
In het kader van hun rapportageverplichtingen krachtens artikel 34, lid 4, van Verordening (EU) 2019/1020 brengen de markttoezichtautoriteiten jaarlijks aan de Commissie en de bevoegde nationale mededingingsautoriteiten verslag uit over alle informatie die in het kader van markttoezichtactiviteiten is verkregen en die van belang kan zijn voor de toepassing van het Unierecht inzake mededingingsregels. Daarnaast brengen zij de Commissie jaarlijks verslag uit over het gebruik van verboden praktijken in de loop van dat jaar en over de maatregelen die genomen zijn.
3.
Voor AI-systemen met een hoog risico met betrekking tot producten waarop de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, is voor de toepassing van deze verordening de markttoezichtautoriteit de autoriteit die verantwoordelijk is voor markttoezichtactiviteiten uit hoofde van die rechtshandelingen.
In afwijking van de eerste alinea kunnen de lidstaten in passende omstandigheden een andere relevante autoriteit aanwijzen om als markttoezichtautoriteit op te treden, mits zij zorgen voor coördinatie met de relevante sectorale markttoezichtautoriteiten die verantwoordelijk zijn voor de handhaving van de in bijlage I vermelde harmonisatiewetgeving van de Unie.
4.
De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing.
5.
Onverminderd de bevoegdheden van markttoezichtautoriteiten krachtens artikel 14 van Verordening (EU) 2019/1020 kunnen markttoezichtautoriteiten met het oog op de doeltreffende handhaving van deze verordening de in artikel 14, lid 4, punten d) en j), van die verordening bedoelde bevoegdheden naargelang van het geval op afstand uitoefenen.
6.
Voor AI-systemen met een hoog risico die in de handel worden gebracht, in gebruik worden gesteld of worden gebruikt door financiële instellingen die onder het Unierecht inzake financiële diensten vallen, is de markttoezichtautoriteit voor de toepassing van deze verordening de relevante nationale autoriteit die verantwoordelijk is voor het financiële toezicht op die instellingen krachtens die wetgeving, voor zover het in de handel brengen, in gebruik stellen of gebruik van het AI-systeem rechtstreeks verband houdt met de verlening van die financiële diensten.
7.
```

### eu-ai-act-regulation-2024-1689 p-258688cd1d4c680f9b26d004 (cited by lk-662b8244-0bde-4e8d-a0d5-f54ecf902a35)

```text
In afwijking van lid 6 kan in gerechtvaardigde omstandigheden en op voorwaarde dat er coördinatie wordt gewaarborgd, een andere relevante autoriteit door de lidstaat als markttoezichtautoriteit worden aangewezen voor de toepassing van deze verordening.
Nationale markttoezichtautoriteiten die toezicht houden op gereglementeerde kredietinstellingen die onder Richtlijn 2013/36/EU vallen en die deelnemen aan het bij Verordening (EU) nr. 1024/2013 ingestelde gemeenschappelijk toezichtsmechanisme, moeten onverwijld bij de Europese Centrale Bank alle informatie melden die zij bij hun markttoezichtactiviteiten hebben verkregen en die potentieel van belang kan zijn voor de in die verordening nader bepaalde prudentiële-toezichtstaken van de Europese Centrale Bank.
8.
Voor AI-systemen met een hoog risico die zijn vermeld in punt 1 van bijlage III, bij deze verordening, voor zover die systemen worden gebruikt voor rechtshandhavingsdoeleinden, grenstoezicht en rechtsbedeling en democratie, en voor AI-systemen met een hoog risico die zijn vermeld in de punten 6, 7 en 8 van bijlage III, bij deze verordening wijzen de lidstaten als markttoezichtautoriteiten voor de toepassing van deze verordening hetzij de bevoegde toezichthoudende autoriteiten voor gegevensbescherming krachtens Verordening (EU) 2016/679 of Richtlijn (EU) 2016/680 aan, hetzij een andere autoriteit die is aangewezen onder dezelfde voorwaarden van de artikelen 41 tot en met 44 van Richtlijn (EU) 2016/680. De markttoezichtactiviteiten mogen geenszins afbreuk doen aan de onafhankelijkheid van gerechtelijke instanties of anderszins afbreuk doen aan hun activiteiten wanneer zij optreden in hun gerechtelijke hoedanigheid.
9.
Indien instellingen, organen of instanties van de Unie binnen het toepassingsgebied van deze verordening vallen, treedt de Europese Toezichthouder voor gegevensbescherming als hun markttoezichtautoriteit op, behalve ten aanzien van het Hof van Justitie van de Europese Unie in zijn gerechtelijke hoedanigheid.
10.
De lidstaten faciliteren de coördinatie tussen krachtens deze verordening aangewezen markttoezichtautoriteiten en andere relevante nationale autoriteiten of instanties die toezicht houden op de toepassing van de in bijlage I vermelde harmonisatiewetgeving van de Unie of andere Unieregels, die mogelijk relevant kunnen zijn voor de in bijlage III vermelde AI-systemen met een hoog risico.
11.
Markttoezichtautoriteiten en de Commissie kunnen gezamenlijke activiteiten, waaronder gezamenlijke onderzoeken, voorstellen die door markttoezichtautoriteiten alleen of gezamenlijk met de Commissie moeten worden uitgevoerd, met als doel de naleving te bevorderen, niet-naleving vast te stellen, bewustmaking of richtsnoeren met betrekking tot deze verordening te verstrekken over specifieke categorieën AI-systemen met een hoog risico die in twee of meer lidstaten een ernstig risico blijken te vormen, overeenkomstig artikel 9 van Verordening (EU) 2019/1020. Het AI-bureau draagt zorg voor coördinerende ondersteuning van gezamenlijke onderzoeken.
12.
Onverminderd de bevoegdheden krachtens Verordening (EU) 2019/1020, en voor zover relevant en beperkt tot wat nodig is om hun taken uit te voeren, verlenen aanbieders de markttoezichtautoriteiten volledige toegang tot de documentatie en tot de datasets voor het trainen, valideren en testen die worden gebruikt voor de ontwikkeling van AI-systemen met een hoog risico, onder meer, in voorkomend geval en met inachtneming van beveiligingswaarborgen, via applicatieprogramma-interfaces („API’s”) of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken.
13.
Markttoezichtautoriteiten wordt toegang tot de broncode van het AI-systeem met een hoog risico verleend op een met redenen omkleed verzoek en uitsluitend als aan beide onderstaande voorwaarden wordt voldaan:
a)
toegang tot de broncode is noodzakelijk om te beoordelen of een AI-systeem met een hoog risico overeenstemt met de voorschriften van afdeling 2 van hoofdstuk III, en
b)
de test- of auditprocedures en verificaties op basis van de door de aanbieder verstrekte gegevens en documentatie zijn uitgeput of ontoereikend gebleken.
14.
De door de markttoezichtautoriteiten verkregen informatie of documentatie worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-662b8244-0bde-4e8d-a0d5-f54ecf902a35)

```text
Artikel 75
▼M1
Markttoezicht en controle van AI-systemen en wederzijdse bijstand
1.
Het AI-bureau is exclusief bevoegd voor het toezicht op en de handhaving van de verplichtingen uit hoofde van deze verordening met betrekking tot de volgende AI-systemen:
a)
AI-systemen die gebaseerd zijn op AI-modellen voor algemene doeleinden wanneer het model en het systeem door dezelfde aanbieder zijn ontwikkeld, of door aanbieders die deel uitmaken van dezelfde onderneming als die aanbieder, met uitzondering van:
i)
AI-systemen die verband houden met producten die onder de in bijlage I vermelde harmonisatiewetgeving van de Unie vallen;
ii)
AI-systemen zoals bedoeld in bijlage III, punt 2;
iii)
AI-systemen die worden aangeboden door rechtshandhavingsinstanties, grensbeheerautoriteiten en financiële instellingen, voor zover die AI-systemen onder artikel 74, lid 6, vallen; en
iv)
AI-systemen zoals bedoeld in bijlage III, punt 8, wat betreft de rechtsbedeling;
b)
AI-systemen die een overeenkomstig Verordening (EU) 2022/2065 aangewezen zeer groot onlineplatform of zeer grote onlinezoekmachine vormen of daarin zijn geïntegreerd.
De exclusieve bevoegdheid zoals bedoeld in de eerste alinea is van toepassing op de aanbieders van die systemen. Zij is alleen op de gebruiksverantwoordelijken van die systemen van toepassing wanneer zij ook de aanbieder zijn of deel uitmaken van dezelfde onderneming als de aanbieder.
▼M1
1 bis.
```

### eu-ai-act-regulation-2024-1689 p-19b009a40bbcd0b75e4e6b0a (context by lk-81f357bb-c7b3-4f90-b2d7-ae8828dbbe88)

```text
3.
Voor de non-conformiteit van het AI-systeem met eisen of verplichtingen krachtens deze verordening, uitgezonderd die bepaald in artikel 5, gelden administratieve geldboeten tot 750 000 EUR.
4.
Alvorens een besluit op grond van dit artikel te nemen, stelt de Europese Toezichthouder voor gegevensbescherming de instelling, het orgaan of de instantie van de Unie ten aanzien waarvan hij een procedure voert, in de gelegenheid om te worden gehoord over de mogelijke inbreuk. De Europese Toezichthouder voor gegevens-bescherming baseert zijn besluiten uitsluitend op elementen en omstandigheden waarover de betrokken partijen opmerkingen hebben kunnen maken. Eventuele indieners van klachten worden nauw betrokken bij de procedure.
5.
Het recht van verdediging van de partijen wordt in de loop van de procedure ten volle geëerbiedigd. Zij hebben recht op toegang tot het dossier van de Europese Toezichthouder voor gegevensbescherming, onder voorbehoud van het gerechtvaardigde belang van andere natuurlijke personen of ondernemingen bij de bescherming van hun persoonsgegevens of bedrijfsgeheimen.
6.
De bedragen die worden geïnd door het opleggen van de geldboeten van dit artikel, dragen bij aan de algemene begroting van de Unie. De geldboeten doen geen afbreuk aan de doeltreffende werking van de instelling, het orgaan of de instantie van de Unie waaraan een geldboete is opgelegd.
7.
De Europese Toezichthouder voor gegevensbescherming stelt de Commissie jaarlijks in kennis van de administratieve geldboeten die hij op grond van dit artikel heeft opgelegd en van alle geschil- of gerechtelijke procedures die hij heeft ingeleid.
```

### eu-ai-act-regulation-2024-1689 p-c52f47c95c4965ea23f312d4 (cited by lk-81f357bb-c7b3-4f90-b2d7-ae8828dbbe88)

```text
Artikel 101
Geldboeten voor aanbieders van AI-systemen voor algemene doeleinden
1.
De Commissie kan aanbieders van AI-modellen voor algemene doeleinden geldboeten opleggen van ten hoogste 3 % van hun jaarlijkse totale wereldwijde omzet in het voorgaande boekjaar of 15 000 000 EUR, indien dat hoger is, wanneer de Commissie vaststelt dat de aanbieder opzettelijk of uit onachtzaamheid:
a)
inbreuk heeft gepleegd op de desbetreffende bepalingen van deze verordening;
b)
niet heeft voldaan aan een verzoek om een document of om informatie op grond van artikel 91, of onjuiste, onvolledige of misleidende informatie heeft verstrekt;
c)
een op grond van artikel 93 gevraagde maatregel niet heeft nageleefd;
d)
de Commissie geen toegang tot het AI-model voor algemene doeleinden of het AI-model voor algemene doeleinden met een systeemrisico heeft gegeven voor de doeleinden van de evaluatie op grond van artikel 92.
Bij de vaststelling van het bedrag van de geldboete of de dwangsom wordt met de aard, de ernst en de duur van de inbreuk rekening gehouden, met inachtneming van de beginselen van evenredigheid en redelijkheid. De Commissie houdt ook rekening met verbintenissen die zijn aangegaan overeenkomstig artikel 93, lid 3, of die zijn aangegaan in relevante praktijkcodes overeenkomstig artikel 56.
2.
Alvorens het besluit op grond van lid 1 vast te stellen, deelt de Commissie haar voorlopige bevindingen mee aan de aanbieder van het AI-model voor algemene doeleinden, en stelt zij hem in de gelegenheid te worden gehoord.
3.
De overeenkomstig dit artikel opgelegde geldboeten zijn doeltreffend, evenredig en afschrikkend.
4.
Informatie over geldboeten die uit hoofde van dit artikel zijn opgelegd, wordt in voorkomend geval ook aan de AI-board meegedeeld.
5.
```

### eu-ai-act-regulation-2024-1689 p-274132ffd4fb7d4b1739e581 (context by lk-81f357bb-c7b3-4f90-b2d7-ae8828dbbe88)

```text
Het Hof van Justitie van de Europese Unie heeft volledige rechtsmacht ter zake van beroep tegen besluiten waarbij de Commissie krachtens dit artikel een geldboete vaststelt. Het kan de opgelegde geldboete vernietigen, verlagen of verhogen.
6.
De Commissie stelt uitvoeringshandelingen vast met gedetailleerde regelingen en procedurele waarborgen voor procedures met het oog op de eventuele vaststelling van besluiten op grond van lid 1 van dit artikel. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 98, lid 2, bedoelde onderzoeksprocedure.
HOOFDSTUK XIII
SLOTBEPALINGEN
```

### eu-ai-act-regulation-2024-1689 p-56e3e8ea6bb1004e12f85f2f (context by lk-bdf5e0dc-c488-4b9e-88c4-b659ca3bca24)

```text
Artikel 88
Handhaving van de verplichtingen van aanbieders van AI-modellen voor algemene doeleinden
1.
De Commissie heeft exclusieve bevoegdheden voor toezicht op en handhaving van hoofdstuk V, rekening houdend met de procedurele waarborgen krachtens artikel 94. De Commissie belast het AI-bureau met de uitvoering van deze taken, onverminderd de organisatiebevoegdheden van de Commissie en de bevoegdheidsverdeling tussen de lidstaten en de Unie op grond van de Verdragen.
2.
Onverminderd artikel 75, lid 3, kunnen markttoezichtautoriteiten de Commissie verzoeken de in deze afdeling vastgestelde bevoegdheden uit te oefenen indien dat noodzakelijk en evenredig is om te helpen bij de uitvoering van hun taken krachtens deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-18d04814f48ad2ddf7d92281 (cited by lk-bdf5e0dc-c488-4b9e-88c4-b659ca3bca24)

```text
Artikel 89
Monitoringmaatregelen
1.
Voor de uitvoering van de taken die hem uit hoofde van deze afdeling zijn toegewezen, kan het AI-bureau de nodige maatregelen nemen de daadwerkelijke uitvoering en naleving van deze verordening, inclusief hun inachtneming van goedgekeurde praktijkcodes, door aanbieders van AI-modellen voor algemene doeleinden te monitoren.
2.
Aanbieders verder in de AI-waardeketen hebben het recht een klacht in te dienen wegens inbreuk op deze verordening. Klachten moeten terdege worden gemotiveerd en moeten ten minste het volgende vermelden of bevatten:
a)
het contactpunt van de aanbieder van het betrokken AI-model voor algemene doeleinden;
b)
een beschrijving van de relevante feiten, de desbetreffende bepalingen van deze verordening en de reden waarom de aanbieder verder in de AI-waardeketen van mening is dat de aanbieder van het betrokken AI-model voor algemene doeleinden inbreuk op deze verordening heeft gemaakt;
c)
alle overige informatie die de aanbieder verder in de AI-waardeketen die het verzoek heeft ingediend, relevant acht, in voorkomend geval ook op eigen initiatief verzamelde informatie.
```

### eu-ai-act-regulation-2024-1689 p-c42d369d75b4270dc83e11bf (context by lk-bdf5e0dc-c488-4b9e-88c4-b659ca3bca24)

```text
Artikel 90
Waarschuwingen voor systeemrisico’s door het wetenschappelijk panel
1.
Het wetenschappelijk panel kan het AI-bureau een gekwalificeerde waarschuwing geven indien het redenen heeft om te vermoeden dat:
a)
een AI-model voor algemene doeleinden een concreet aanwijsbaar risico op Unieniveau vormt, of
b)
een AI-model voor algemene doeleinden aan de in artikel 51 bedoelde voorwaarden beantwoordt.
2.
Naar aanleiding van een dergelijke gekwalificeerde waarschuwing kan de Commissie via het AI-Bureau, na de AI-board in kennis gesteld te hebben, de in deze afdeling vastgelegde bevoegdheden uitoefenen om de aangelegenheid te beoordelen. Het AI-bureau stelt de AI-board in kennis van elke maatregel overeenkomstig de artikelen 91 tot en met 94.
3.
Gekwalificeerde waarschuwingen moeten terdege worden gemotiveerd en ten minste het volgende vermelden of bevatten:
a)
het contactpunt van de aanbieder van het betrokken AI-model voor algemene doeleinden dat een systeemrisico vormt;
b)
een beschrijving van de relevante feiten en de redenen voor de waarschuwing door het wetenschappelijk panel;
c)
alle overige informatie die het wetenschappelijk panel relevant acht, in voorkomend geval ook op eigen initiatief verzamelde informatie.
```

### eu-ai-act-regulation-2024-1689 p-1992ce94c4eaa87841912cd1 (context by lk-c3a69b64-a97d-4c44-8057-58bba823ed13)

```text
Het AI-bureau en de lidstaten houden rekening met de specifieke belangen en behoeften van kmo’s, waaronder start-ups, en kleine midcapondernemingen bij het stimuleren en faciliteren van het opstellen van gedragscodes.
▼B
```

### eu-ai-act-regulation-2024-1689 p-902b1ac3213d94b9b441aadf (cited by lk-c3a69b64-a97d-4c44-8057-58bba823ed13)

```text
Artikel 96
Richtsnoeren van de Commissie over de uitvoering van deze verordening
1.
De Commissie ontwikkelt richtsnoeren over de praktische uitvoering van deze verordening, en met name over:
▼M1
a)
de toepassing van de in de artikelen 8 tot en met 15 en de artikelen 25 en 26 bedoelde vereisten en verplichtingen;
▼B
b)
de in artikel 5 bedoelde verboden praktijken;
c)
de praktische uitvoering van de bepalingen in verband met substantiële wijziging;
d)
de praktische uitvoering van de in artikel 50 vastgelegde transparantieverplichtingen;
e)
gedetailleerde informatie over het verband van deze verordening met de in bijlage I vermelde harmonisatiewetgeving van de Unie en met andere relevante onderdelen van het Unierecht, onder meer wat betreft de consistentie bij de handhaving ervan;
f)
de toepassing van de definitie van een AI-systeem als gedefinieerd in artikel 3, punt 1);
▼M1
g)
```

### eu-ai-act-regulation-2024-1689 p-4e9d79a0e000d34d978f534d (context by lk-c3a69b64-a97d-4c44-8057-58bba823ed13, lk-c95a317c-eb18-4fe9-9895-cda5dfdd7319)

```text
de praktische uitvoering van artikel 8, lid 2, artikel 9, lid 10, en artikel 17, lid 3, overeenkomstig het beginsel van complementariteit en evenredigheid, om consistentie te waarborgen, dubbel werk te voorkomen en extra lasten tot een minimum te beperken bij de naleving van de vereisten van deze verordening en de vereisten van de in bijlage I, deel A, vermelde harmonisatiewetgeving van de Unie; deze richtsnoeren worden uiterlijk op 1 augustus 2027 bekendgemaakt.
▼M1
Bij het uitvaardigen van dergelijke richtsnoeren betrekt de Commissie de AI-board en besteedt zij bijzondere aandacht aan de behoeften van kmo’s en, met inbegrip van start-ups, en kleine midcapondernemingen, lokale overheidsinstanties en sectoren die het waarschijnlijkst door deze verordening zullen worden beïnvloed.
▼B
In de in de eerste alinea van dit lid bedoelde richtsnoeren wordt terdege rekening gehouden met de algemeen erkende stand van de techniek op het gebied van AI en met de relevante in de artikelen 40 en 41 bedoelde geharmoniseerde normen en gemeenschappelijke specificaties, dan wel met de krachtens de harmonisatiewetgeving van de Unie vastgestelde geharmoniseerde normen of technische specificaties.
2.
Op verzoek van de lidstaten of het AI-bureau of op eigen initiatief actualiseert de Commissie eerder vastgestelde richtsnoeren wanneer dit nodig wordt geacht.
HOOFDSTUK XI
BEVOEGDHEIDSDELEGATIE EN COMITÉPROCEDURE
```

### eu-ai-act-regulation-2024-1689 p-3a2753de38821e73049f15fc (cited by lk-c95a317c-eb18-4fe9-9895-cda5dfdd7319)

```text
Artikel 97
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
▼M1
2.
De in artikel 6, leden 6 en 7, artikel 7, leden 1 en 3, artikel 11, lid 3, artikel 43, leden 5 en 6, artikel 47, lid 5, artikel 51, lid 3, artikel 52, lid 4, en artikel 53, leden 5 en 6, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 1 augustus 2024. De in artikel 2, lid 13, en artikel 30, lid 2, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 27 juli 2026. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 2, lid 13, artikel 6, leden 6 en 7, artikel 7, leden 1 en 3, artikel 11, lid 3, artikel 30, lid 2, artikel 43, leden 5 en 6, artikel 47, lid 5, artikel 51, lid 3, artikel 52, lid 4, en artikel 53, leden 5 en 6, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
▼B
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven.
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
▼M1
6.
Een op grond van artikel 2, lid 13, artikel 6, lid 6 of lid 7, artikel 7, lid 1 of lid 3, artikel 11, lid 3,artikel 30, lid 2, artikel 43, lid 5 of lid 6, artikel 47, lid 5, artikel 51, lid 3, artikel 52, lid 4, of artikel 53, lid 5 of lid 6, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben meegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met drie maanden verlengd.
▼B
```

