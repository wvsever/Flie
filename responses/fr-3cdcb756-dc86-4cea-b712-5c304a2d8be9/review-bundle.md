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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at db2e55392178a1224c643ed58c28f041cebb4ca9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at db2e55392178a1224c643ed58c28f041cebb4ca9"
 }
]
```

## lk-2d57c69d-5e53-4549-a146-7c5c16b02637

- inputSha256: `9ec3c5eda71db8c09a7632e5815c1066983d69040b56b40361d243fc4d78a3e0`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-6f317df9ab9c2a829dd3bb3f (context), eu-ai-act-regulation-2024-1689/p-95a20ac8d1bf378c82a952e6 (cited), eu-ai-act-regulation-2024-1689/p-673468fe55f099a96234de16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d57c69d-5e53-4549-a146-7c5c16b02637","kind":"obligation","title":"AI Act Annex VIII section C: deployer registration","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-95a20ac8d1bf378c82a952e6","quote":"Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 3, wordt de volgende informatie verstrekt en daarna actueel gehouden:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-95a20ac8d1bf378c82a952e6","quote":"de naam, het adres en de contactgegevens van de gebruiksverantwoordelijke;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-95a20ac8d1bf378c82a952e6","quote":"de URL van de invoer van het AI-systeem in de EU-databank door de aanbieder ervan;"}],"actor":{"text":"Deployers subject to Article 49(3).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provide and maintain registration information including deployer identity and provider database entry URL.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Article 49(3) registration applicable.","evidenceIds":["e1","e2","e3"]}],"limitations":["Not a universal private-sector deployer registration duty; check Article 49(3) scope.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-30e0bb45-74ae-4ade-b87c-72aee7e4906d

- inputSha256: `ddd067c048dca07126bf048c21192cd4f274360f93e0759cd6d3e11813595462`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-7a4221d1523b449dd173904c (context), eu-ai-act-regulation-2024-1689/p-4610159d3ebe1733394d90a7 (cited), eu-ai-act-regulation-2024-1689/p-d1598328f41fd4dd23bbbe33 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-30e0bb45-74ae-4ade-b87c-72aee7e4906d","kind":"obligation","title":"Public-sector high-risk AI deployer registration","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4610159d3ebe1733394d90a7","quote":"Alvorens een in bijlage III vermeld AI-systeem met een hoog risico in gebruik te stellen of te gebruiken, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, registreren gebruiksverantwoordelijken die overheidsinstanties, instellingen, organen of instanties van de Unie, of personen die namens hen optreden, zichzelf en selecteren zij het systeem en registreren zij het gebruik ervan in de in artikel 71 bedoelde EU-databank."}],"actor":{"text":"Deployers that are public authorities, EU institutions, bodies or agencies or persons acting on their behalf.","evidenceIds":["e1"]},"action":{"text":"Register themselves, select the system and register its use in the EU database.","evidenceIds":["e1"]},"exceptions":[{"text":"Annex III point 2 high-risk systems excluded from this paragraph.","evidenceIds":["e1"]}],"timing":[{"text":"Before putting into service or using the system.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition rejected by Fable; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-4fbbdb83-e95a-4326-9873-ebf875114dda

- inputSha256: `f4e81d18cfb758de9ca116443955df89ff5d9c9a8437538959fe94e8ac234224`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-00337c731c9b9f7c110fa370 (cited), eu-ai-act-regulation-2024-1689/p-ae321e69025d5cc91ee3d826 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4fbbdb83-e95a-4326-9873-ebf875114dda","kind":"obligation","title":"Fundamental rights impact assessment notification to market surveillance","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-00337c731c9b9f7c110fa370","quote":"Zodra de in lid 1 van dit artikel bedoelde beoordeling is uitgevoerd, stelt de gebruiksverantwoordelijke de markttoezichtautoriteit in kennis van de resultaten ervan, en dient hij als onderdeel van de kennisgeving het in lid 5 van dit artikel bedoelde ingevulde sjabloon in. In het in artikel 46, lid 1, bedoelde geval kunnen gebruiksverantwoordelijken van de verplichting tot kennisgeving worden vrijgesteld."}],"actor":{"text":"Deployers subject to article 27(1).","evidenceIds":["e1"]},"action":{"text":"Notify market surveillance authority of assessment results and submit completed article 27(5) template.","evidenceIds":["e1"]},"exceptions":[{"text":"Article 46(1) case may qualify for exemption from notification.","evidenceIds":["e1"]}],"timing":[{"text":"Once assessment is completed.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions before applying.","Research proposition rejected by Fable; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-95a12817-e47d-4c29-b1cc-aeab99352692

- inputSha256: `4fdad53dfd8d8f7220372449e278b1a86d41fc43e5dc00e03535eb4ffaa16e59`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-00337c731c9b9f7c110fa370 (cited), eu-ai-act-regulation-2024-1689/p-ae321e69025d5cc91ee3d826 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95a12817-e47d-4c29-b1cc-aeab99352692","kind":"obligation","title":"High-risk AI fundamental rights impact assessment scope","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-00337c731c9b9f7c110fa370","quote":"Voordat een AI-systeem met een hoog risico als bedoeld in artikel 6, lid 2, in gebruik wordt gesteld, met uitzondering van AI-systemen met een hoog risico die bedoeld zijn om te worden gebruikt op het in punt 2 van bijlage III vermelde gebied, voeren gebruiksverantwoordelijken die publiekrechtelijke organen zijn of particuliere entiteiten zijn die openbare diensten verlenen, en gebruiksverantwoordelijken van AI-systemen met een hoog risico als bedoeld in bijlage III, punt 5, b) en c), een beoordeling uit van de gevolgen voor de grondrechten die het gebruik van een dergelijk systeem kan opleveren."}],"actor":{"text":"Public-law bodies or private entities providing public services, and deployers of Annex III point 5(b) and (c) high-risk systems.","evidenceIds":["e1"]},"action":{"text":"Assess the impact of use on fundamental rights.","evidenceIds":["e1"]},"exceptions":[{"text":"Annex III point 2 area excluded. This is not a universal obligation on all private employers.","evidenceIds":["e1"]}],"timing":[{"text":"Before putting the specified high-risk AI into service.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions before applying.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-9fe07dd3-c251-41cb-af7d-5b18817fa268

- inputSha256: `b945fe163c24af54d5617f5f48cbb98054c6185035d8a4946fffab697e2e7bd9`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-d09b8586d756ea2887470eff (context), eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (cited), eu-ai-act-regulation-2024-1689/p-3f0e0d41ab3f9df350ba1d6f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9fe07dd3-c251-41cb-af7d-5b18817fa268","kind":"reference","title":"AI Act Annex III point 8(a): judicial assistance use case","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-5c22ea4e81264bdd1b658ec2","quote":"AI-systemen die bedoeld zijn om door of namens een gerechtelijke instantie te worden gebruikt om een gerechtelijke instantie te ondersteunen bij het onderzoeken en uitleggen van feiten of de wet en bij de toepassing van het recht op een concrete reeks feiten of om te worden gebruikt op soortgelijke wijze in het kader van alternatieve geschillenbeslechting;"}],"actor":{"text":"Provider or deployer assessing intended purpose.","evidenceIds":["e1"]},"action":{"text":"Identify judicial decision support and similar alternative dispute resolution as an Annex III listed use case.","evidenceIds":["e1"]},"conditions":[{"text":"Intended use by or for a judicial authority or similar use in alternative dispute resolution.","evidenceIds":["e1"]}],"limitations":["Ordinary construction-company legal information software is not automatically within this entry; assess Article 6 and intended purpose.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b1c2a872-21cb-46f2-a8db-437bf1299c4e

- inputSha256: `9c5961f03cfbc496af0ac6bf2ebc2de6cd23fd9a1123d326d31ef5c7444fdd4e`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-fc334c939a8da3f0c3457429 (context), eu-ai-act-regulation-2024-1689/p-d09b8586d756ea2887470eff (cited), eu-ai-act-regulation-2024-1689/p-5c22ea4e81264bdd1b658ec2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b1c2a872-21cb-46f2-a8db-437bf1299c4e","kind":"reference","title":"AI Act Annex III point 5(b): creditworthiness use case","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d09b8586d756ea2887470eff","quote":"AI-systemen die bedoeld zijn om te worden gebruikt voor het beoordelen van de kredietwaardigheid van natuurlijke personen of voor het vaststellen van hun kredietscore, met uitzondering van AI-systemen die gebruikt worden om financiële fraude op te sporen;"}],"actor":{"text":"Provider or deployer assessing intended purpose.","evidenceIds":["e1"]},"action":{"text":"Identify natural-person creditworthiness or credit scoring as an Annex III listed use case.","evidenceIds":["e1"]},"conditions":[{"text":"Intended purpose is assessment of natural-person creditworthiness or credit score.","evidenceIds":["e1"]}],"exceptions":[{"text":"Systems used to detect financial fraud excluded from this entry.","evidenceIds":["e1"]}],"limitations":["Assess Article 6 and the complete high-risk framework separately; not a general classification of accounting software.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c2d1f4ac-5441-4a03-ac30-9d8ec3575c7d

- inputSha256: `f7255a9600b3b6cd5cee276391ac282f1b1bbf7f2f81c86e5a510eb4df54d50c`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-b50d2def93e06e82b41964b0 (context), eu-ai-act-regulation-2024-1689/p-00337c731c9b9f7c110fa370 (cited), eu-ai-act-regulation-2024-1689/p-ae321e69025d5cc91ee3d826 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2d1f4ac-5441-4a03-ac30-9d8ec3575c7d","kind":"obligation","title":"Fundamental rights impact assessment first use and updating","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-00337c731c9b9f7c110fa370","quote":"De verplichting als neergelegd in lid 1 is van toepassing op het eerste gebruik van een AI-systeem met een hoog risico. De gebruiksverantwoordelijke kan in soortgelijke gevallen gebruik maken van eerder uitgevoerde effectbeoordelingen op het gebied van de grondrechten of bestaande effectbeoordelingen die door de aanbieder zijn uitgevoerd. Indien de gebruiksverantwoordelijke tijdens het gebruik van het AI-systeem met een hoog risico ziet dat een van de in lid 1 vermelde elementen is gewijzigd of niet langer actueel is, neemt de gebruiksverantwoordelijke de nodige maatregelen om de informatie te actualiseren."}],"actor":{"text":"Deployers subject to article 27(1).","evidenceIds":["e1"]},"action":{"text":"Perform the assessment on first use and update information if relevant elements change or become outdated.","evidenceIds":["e1"]},"exceptions":[{"text":"In similar cases, prior assessments or existing provider assessments may be used.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions before applying.","Research proposition rejected by Opus; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-ai-act-regulation-2024-1689 p-6f317df9ab9c2a829dd3bb3f (context by lk-2d57c69d-5e53-4549-a146-7c5c16b02637)

```text
het type, het nummer en de verloopdatum van het door de aangemelde instantie verstrekte certificaat en de naam of het identificatienummer van die aangemelde instantie, indien van toepassing;
9.
een gescand exemplaar van het in punt 8 bedoelde certificaat, indien van toepassing;
10.
de lidstaten waarin het AI-systeem in de handel is gebracht, in gebruik is gesteld of op de markt in de Unie is aangeboden;
11.
een exemplaar van de in artikel 47 bedoelde EU-conformiteitsverklaring;
12.
een elektronische gebruiksaanwijzing; deze informatie wordt niet verstrekt voor AI-systemen met een hoog risico op het gebied van rechtshandhaving of migratie-, asiel- en grenstoezichtsbeheer, als bedoeld in bijlage III, punten 1, 6 en 7;
13.
een URL voor aanvullende informatie (facultatief).
Afdeling B — Informatie die moet worden ingediend door aanbieders van AI-systemen met een hoog risico overeenkomstig artikel 49, lid 2
Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 2, wordt de volgende informatie verstrekt en daarna actueel gehouden:
1.
de naam, het adres en de contactgegevens van de aanbieder;
2.
indien de informatie wordt ingediend door een andere persoon namens de aanbieder, de naam, het adres en de contactgegevens van die persoon;
3.
de naam, het adres en de contactgegevens van de gemachtigde, indien van toepassing;
4.
```

### eu-ai-act-regulation-2024-1689 p-95a20ac8d1bf378c82a952e6 (cited by lk-2d57c69d-5e53-4549-a146-7c5c16b02637)

```text
de handelsnaam van het AI-systeem, evenals eventuele aanvullende ondubbelzinnige verwijzingen waarmee het AI-systeem kan worden geïdentificeerd en getraceerd;
5.
een beschrijving van het beoogde doel van het AI-systeem;
6.
de voorwaarde of voorwaarden uit hoofde van artikel 6, lid 3, waaronder het AI-systeem niet wordt beschouwd als een systeem met een hoog risico;
▼M1 —————
▼B
8.
de status van het AI-systeem (in de handel, in gebruik, niet langer in de handel/in gebruik, teruggeroepen).
▼M1 —————
▼B
Afdeling C — Informatie die moet worden ingediend door gebruiksverantwoordelijken van AI-systemen met een hoog risico overeenkomstig artikel 49, lid 3
Voor wat betreft AI-systemen met een hoog risico die moeten worden geregistreerd in overeenstemming met artikel 49, lid 3, wordt de volgende informatie verstrekt en daarna actueel gehouden:
1.
de naam, het adres en de contactgegevens van de gebruiksverantwoordelijke;
2.
de naam, het adres en de contactgegevens van de persoon die namens de gebruiksverantwoordelijke informatie indient;
3.
de URL van de invoer van het AI-systeem in de EU-databank door de aanbieder ervan;
4.
```

### eu-ai-act-regulation-2024-1689 p-673468fe55f099a96234de16 (context by lk-2d57c69d-5e53-4549-a146-7c5c16b02637)

```text
een samenvatting van de bevindingen van de overeenkomstig artikel 27 uitgevoerde effectbeoordeling op het gebied van de grondrechten;
5.
een samenvatting van de gegevensbeschermingeffectbeoordeling die is uitgevoerd overeenkomstig artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680, als nader bepaald in artikel 26, lid 8, van deze verordening, indien van toepassing.
BIJLAGE IX
Informatie die moet worden ingediend bij de registratie van de in bijlage III vermelde AI-systemen met een hoog risico, met betrekking tot tests onder reële omstandigheden overeenkomstig artikel 60
Wat betreft tests onder reële omstandigheden die moeten worden geregistreerd in overeenstemming met artikel 60, wordt de volgende informatie verstrekt en daarna up-to-date gehouden:
1.
een Uniebreed uniek identificatienummer van de tests onder reële omstandigheden;
2.
ee naam en de contactgegevens van de aanbieder of potentiële aanbieder en van de gebruiksverantwoordelijken die betrokken zijn bij de tests onder reële omstandigheden;
3.
een korte beschrijving van het AI-systeem, het beoogde doel ervan en andere informatie die nodig is voor de identificatie van het systeem;
4.
een samenvatting van de voornaamste kenmerken van het plan voor de tests onder reële omstandigheden;
5.
informatie over het opschorten of beëindigen van tests onder reële omstandigheden.
BIJLAGE X
Wetgevingshandelingen van de Unie over grootschalige IT-systemen in de ruimte van vrijheid, veiligheid en recht
1. Schengeninformatiesysteem
a)
```

### eu-ai-act-regulation-2024-1689 p-7a4221d1523b449dd173904c (context by lk-30e0bb45-74ae-4ade-b87c-72aee7e4906d)

```text
Artikel 48
CE-markering
1.
De CE-markering is onderworpen aan de algemene beginselen die zijn neergelegd in artikel 30 van Verordening (EG) nr. 765/2008.
2.
Voor digitaal aangeboden AI-systemen met een hoog risico wordt alleen een digitale CE-markering gebruikt als deze gemakkelijk toegankelijk is via de interface waarmee toegang wordt verkregen tot dat systeem of via een gemakkelijk toegankelijke machineleesbare code of andere elektronische middelen.
3.
De CE-markering wordt zichtbaar, leesbaar en onuitwisbaar op AI-systemen met een hoog risico aangebracht. Wanneer dit gezien de aard van het AI-systeem met een hoog risico niet mogelijk of niet gerechtvaardigd is, wordt de markering naargelang het geval op de verpakking of in de begeleidende documenten aangebracht.
4.
Indien van toepassing, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie die verantwoordelijk is voor de in artikel 43 beschreven conformiteitsbeoordelingsprocedures. Het identificatienummer van de aangemelde instantie wordt aangebracht door die instantie zelf dan wel overeenkomstig haar instructies door de aanbieder of door diens gemachtigde. Het identificatienummer wordt ook vermeld in reclamemateriaal waarin staat dat een AI-systeem met een hoog risico aan de eisen voor de CE-markering voldoet.
5.
Indien AI-systemen met een hoog risico onder andere Uniewetgeving vallen die ook betrekking heeft op het aanbrengen van de CE-markering, vermeldt de CE-markering dat de AI-systemen met een hoog risico tevens aan de voorschriften van die andere wetgeving voldoen.
```

### eu-ai-act-regulation-2024-1689 p-4610159d3ebe1733394d90a7 (cited by lk-30e0bb45-74ae-4ade-b87c-72aee7e4906d)

```text
Artikel 49
Registratie
1.
Alvorens een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, in de handel te brengen of in gebruik te stellen, registreert de aanbieder of in voorkomend geval de gemachtigde zichzelf en zijn systeem in de in artikel 71 bedoelde EU-databank.
2.
Alvorens een AI-systeem in de handel te brengen of in gebruik te stellen dat naar oordeel van de aanbieder geen hoog risico inhoudt volgens artikel 6, lid 3, registreert die aanbieder of in voorkomend geval de gemachtigde zichzelf en dat systeem in de in artikel 71 bedoelde EU-databank.
3.
Alvorens een in bijlage III vermeld AI-systeem met een hoog risico in gebruik te stellen of te gebruiken, met uitzondering van de in punt 2 van bijlage III vermelde AI-systemen met een hoog risico, registreren gebruiksverantwoordelijken die overheidsinstanties, instellingen, organen of instanties van de Unie, of personen die namens hen optreden, zichzelf en selecteren zij het systeem en registreren zij het gebruik ervan in de in artikel 71 bedoelde EU-databank.
4.
Voor AI-systemen met een hoog risico als bedoeld in de punten 1, 6 en 7 van bijlage III, op het gebied van rechtshandhaving, migratie, asiel en grenstoezichtsbeheer, vindt de in de leden 1, 2 en 3 van dit artikel bedoelde registratie plaats in een beveiligd niet-openbaar gedeelte van de in artikel 71 bedoelde EU-databank en bevat deze alleen de volgende informatie, voor zover van toepassing, als bedoeld in:
a)
afdeling A, punten 1 tot en met 10, van bijlage VIII, met uitzondering van punten 6, 8 en 9;
b)
afdeling B, punten 1 tot en met 5, en punten 8 en 9 van bijlage VIII;
c)
afdeling C, punten 1, 2 en 3, van bijlage VIII;
d)
de punten 1, 2, 3 en 5 van bijlage IX.
Alleen de Commissie en de in artikel 74, lid 8, bedoelde nationale autoriteiten hebben toegang tot de respectieve in de eerste alinea van dit lid vermelde beperkt toegankelijke gedeelten van de EU-databank.
5.
```

### eu-ai-act-regulation-2024-1689 p-d1598328f41fd4dd23bbbe33 (context by lk-30e0bb45-74ae-4ade-b87c-72aee7e4906d)

```text
AI-systemen met een hoog risico als bedoeld in punt 2 van bijlage III worden op nationaal niveau geregistreerd.
HOOFDSTUK IV
TRANSPARANTIEVERPLICHTINGEN VOOR AANBIEDERS EN GEBRUIKSVERANTWOORDELIJKEN VAN BEPAALDE AI-SYSTEMEN
```

### eu-ai-act-regulation-2024-1689 p-b50d2def93e06e82b41964b0 (context by lk-4fbbdb83-e95a-4326-9873-ebf875114dda, lk-95a12817-e47d-4c29-b1cc-aeab99352692, lk-c2d1f4ac-5441-4a03-ac30-9d8ec3575c7d)

```text
9.
Indien van toepassing, gebruiken gebruiksverantwoordelijken van AI-systemen met een hoog risico de informatie die op grond van artikel 13 van deze verordening wordt verstrekt om hun verplichting na te komen om een gegevensbeschermingseffectbeoordeling uit te voeren op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680.
10.
Onverminderd Richtlijn (EU) 2016/680 verzoekt de gebruiksverantwoordelijke van een AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf in het kader van een onderzoek waarbij gericht wordt gezocht naar een persoon die wordt verdacht van of veroordeeld is voor het plegen van een strafbaar feit, vooraf of zonder onnodige vertraging en uiterlijk 48 uur na het feit, om toestemming van een gerechtelijke instantie of administratieve instantie, van wie de beslissing bindend is en onderworpen is aan rechterlijke toetsing, voor het gebruik van dat systeem, behalve wanneer het wordt gebruikt voor de initiële identificatie van een potentiële verdachte op basis van objectieve en verifieerbare feiten die rechtstreeks verband houden met het strafbare feit. Elk gebruik wordt beperkt tot hetgeen strikt noodzakelijk is voor het onderzoek naar een specifiek strafbaar feit.
Indien de op grond van de eerste alinea verzochte toestemming wordt geweigerd, wordt het gebruik van het systeem voor biometrische identificatie op afstand achteraf dat verband houdt met de verzochte toestemming met onmiddellijke ingang stopgezet en worden de persoonsgegevens die verband houden met het gebruik van het AI-systeem met een hoog risico waarvoor de toestemming is gevraagd, gewist.
Een dergelijk AI-systeem met een hoog risico voor biometrische identificatie op afstand achteraf mag in geen geval op niet-gerichte wijze worden gebruikt voor rechtshandhavingsdoeleinden, zonder enig verband met een strafbaar feit, een strafrechtelijke procedure, een werkelijke en actuele of werkelijke en te verwachten dreiging van een strafbaar feit, of zoektocht naar een specifieke vermiste persoon. Er moet voor worden gezorgd dat rechtshandhavingsinstanties geen enkel besluit met nadelige rechtsgevolgen voor een persoon mogen nemen op basis van uitsluitend de output van dergelijke systemen voor biometrische identificatie op afstand achteraf.
Deze alinea doet geen afbreuk aan artikel 9 van Verordening (EU) 2016/679 en artikel 10 van Richtlijn (EU) 2016/680 voor de verwerking van biometrische gegevens.
Ongeacht het doel of de gebruiksverantwoordelijke wordt elk gebruik van dergelijke AI-systemen met een hoog risico gedocumenteerd in het desbetreffende politiedossier en op verzoek ter beschikking gesteld van de relevante markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. Deze alinea doet geen afbreuk aan de bij Richtlijn (EU) 2016/680 aan de toezichthoudende autoriteiten verleende bevoegdheden.
Gebruiksverantwoordelijken dienen bij de relevante markttoezichtautoriteiten en de nationale gegevensbeschermingsautoriteiten jaarverslagen in over hun gebruik van systemen voor biometrische identificatie op afstand achteraf, met uitzondering van gevoelige operationele gegevens in verband met rechtshandhaving. De verslagen kunnen worden samengevoegd, zodat ze informatie bevatten over meerdere soorten van inzetten.
De lidstaten kunnen, in overeenstemming met het Unierecht, beperkendere wetgeving invoeren inzake het gebruik van systemen voor biometrische identificatie op afstand achteraf.
11.
Onverminderd artikel 50 van deze verordening informeren gebruiksverantwoordelijken van in bijlage III bedoelde AI-systemen met een hoog risico die beslissingen met betrekking tot natuurlijke personen nemen of helpen nemen, de natuurlijke personen dat het AI-systeem met een hoog risico op hen wordt toegepast. Op AI-systemen met een hoog risico die voor rechtshandhavingsdoeleinden worden gebruikt, is artikel 13 van Richtlijn (EU) 2016/680 van toepassing.
12.
Gebruiksverantwoordelijken werken samen met de relevante bevoegde autoriteiten bij alle door deze autoriteiten genomen maatregelen met betrekking tot een AI-systeem met een hoog risico met het oog op de uitvoering van deze verordening.
```

### eu-ai-act-regulation-2024-1689 p-00337c731c9b9f7c110fa370 (cited by lk-4fbbdb83-e95a-4326-9873-ebf875114dda, lk-95a12817-e47d-4c29-b1cc-aeab99352692, lk-c2d1f4ac-5441-4a03-ac30-9d8ec3575c7d)

```text
Artikel 27
Beoordeling van de gevolgen voor de grondrechten van AI-systemen met een hoog risico
1.
Voordat een AI-systeem met een hoog risico als bedoeld in artikel 6, lid 2, in gebruik wordt gesteld, met uitzondering van AI-systemen met een hoog risico die bedoeld zijn om te worden gebruikt op het in punt 2 van bijlage III vermelde gebied, voeren gebruiksverantwoordelijken die publiekrechtelijke organen zijn of particuliere entiteiten zijn die openbare diensten verlenen, en gebruiksverantwoordelijken van AI-systemen met een hoog risico als bedoeld in bijlage III, punt 5, b) en c), een beoordeling uit van de gevolgen voor de grondrechten die het gebruik van een dergelijk systeem kan opleveren. Daartoe voeren gebruiksverantwoordelijken een beoordeling uit die bestaat uit:
a)
een beschrijving van de processen van de gebruiksverantwoordelijke waarbij het AI-systeem met een hoog risico zal worden gebruikt in overeenstemming met het beoogde doel ervan;
b)
een beschrijving van de periode waarbinnen en de frequentie waarmee elk AI-systeem met een hoog risico zal worden gebruikt;
c)
categorieën van natuurlijke personen en groepen die naar verwachting gevolgen zullen ondervinden van het gebruik van het systeem in een specifieke context;
d)
de specifieke risico’s op schade die waarschijnlijk gevolgen zullen hebben voor de op grond van punt c) van dit lid geïdentificeerde categorieën natuurlijke personen of groepen personen, rekening houdend met de door de aanbieder op grond van artikel 13 verstrekte informatie;
e)
een beschrijving van de uitvoering van maatregelen voor menselijk toezicht, overeenkomstig de gebruiksaanwijzing;
f)
de maatregelen die moeten worden genomen wanneer die risico’s zich voordoen, met inbegrip van de regelingen voor interne governance en klachtenregelingen.
2.
De verplichting als neergelegd in lid 1 is van toepassing op het eerste gebruik van een AI-systeem met een hoog risico. De gebruiksverantwoordelijke kan in soortgelijke gevallen gebruik maken van eerder uitgevoerde effectbeoordelingen op het gebied van de grondrechten of bestaande effectbeoordelingen die door de aanbieder zijn uitgevoerd. Indien de gebruiksverantwoordelijke tijdens het gebruik van het AI-systeem met een hoog risico ziet dat een van de in lid 1 vermelde elementen is gewijzigd of niet langer actueel is, neemt de gebruiksverantwoordelijke de nodige maatregelen om de informatie te actualiseren.
3.
Zodra de in lid 1 van dit artikel bedoelde beoordeling is uitgevoerd, stelt de gebruiksverantwoordelijke de markttoezichtautoriteit in kennis van de resultaten ervan, en dient hij als onderdeel van de kennisgeving het in lid 5 van dit artikel bedoelde ingevulde sjabloon in. In het in artikel 46, lid 1, bedoelde geval kunnen gebruiksverantwoordelijken van de verplichting tot kennisgeving worden vrijgesteld.
```

### eu-ai-act-regulation-2024-1689 p-ae321e69025d5cc91ee3d826 (context by lk-4fbbdb83-e95a-4326-9873-ebf875114dda, lk-95a12817-e47d-4c29-b1cc-aeab99352692, lk-c2d1f4ac-5441-4a03-ac30-9d8ec3575c7d)

```text
▼M1
4.
Indien een van de in dit artikel vastgelegde verplichtingen reeds is nagekomen door de gegevensbeschermingseffectbeoordeling die is uitgevoerd op grond van artikel 35 van Verordening (EU) 2016/679 of artikel 27 van Richtlijn (EU) 2016/680, kan de gebruiksverantwoordelijke, bij het uitvoeren van de in lid 1 van dit artikel bedoelde effectbeoordeling op het gebied van de grondrechten, kruisverwijzingen naar de desbetreffende delen van die gegevensbeschermingseffectbeoordeling, dan wel relevante delen daarvan opnemen in de effectbeoordeling op het gebied van de grondrechten.
5.
Het AI-bureau ontwikkelt een model voor een vragenlijst, onder meer via een geautomatiseerd instrument, om gebruiksverantwoordelijken te helpen hun verplichtingen uit hoofde van dit artikel op vereenvoudigde wijze na te komen. Dit model biedt gebruiksverantwoordelijken in voorkomend geval de mogelijkheid om kruisverwijzingen naar de desbetreffende delen van de gegevensbeschermingseffectbeoordeling, dan wel relevante delen daarvan, op te nemen in de effectbeoordeling op het gebied van de grondrechten op grond van lid 4.
▼B
AFDELING 4
Aanmeldende autoriteiten en aangemelde instanties
```

### eu-ai-act-regulation-2024-1689 p-d09b8586d756ea2887470eff (cited by lk-9fe07dd3-c251-41cb-af7d-5b18817fa268, lk-b1c2a872-21cb-46f2-a8db-437bf1299c4e)

```text
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beoordelen van de kredietwaardigheid van natuurlijke personen of voor het vaststellen van hun kredietscore, met uitzondering van AI-systemen die gebruikt worden om financiële fraude op te sporen;
c)
AI-systemen die bedoeld zijn om te worden gebruikt voor risicobeoordeling en prijsstelling met betrekking tot natuurlijke personen in het geval van levens- en ziektekostenverzekeringen;
d)
AI-systemen die bedoeld zijn om noodoproepen van natuurlijke personen te evalueren en te classificeren of om te worden gebruikt voor het inzetten of het bepalen van prioriteiten voor de inzet van hulpdiensten, onder meer van politie, brandweer en ambulance, alsook van systemen voor de triage van patiënten die dringend medische zorg behoeven.
6.
Rechtshandhaving, voor zover het gebruik ervan is toegestaan op grond van het toepasselijke Unierecht of nationale recht:
a)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties, of door instellingen, organen of instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties of namens hen, te worden gebruikt om het risico te beoordelen dat een natuurlijke persoon het slachtoffer wordt van strafbare feiten;
b)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties of door instellingen, organen of instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties te worden gebruikt als leugendetector of soortgelijke instrumenten;
c)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties of door instellingen, organen of instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties te worden gebruikt om de betrouwbaarheid van bewijsmateriaal tijdens het onderzoek naar of de vervolging van strafbare feiten te beoordelen;
d)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties of door instellingen, organen of instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties te worden gebruikt om te beoordelen hoe groot het risico is dat een natuurlijke persoon (opnieuw) een strafbaar feit zal plegen, niet uitsluitend op basis van profilering van natuurlijke personen als bedoeld in artikel 3, punt 4, van Richtlijn (EU) 2016/680, of om persoonlijkheidskenmerken en eigenschappen of eerder crimineel gedrag van natuurlijke personen of groepen te beoordelen;
e)
AI-systemen die bedoeld zijn om door of namens rechtshandhavingsinstanties of door instellingen, organen en instanties van de Unie ter ondersteuning van rechtshandhavingsinstanties te worden gebruikt om natuurlijke personen te profileren als bedoeld in artikel 3, punt 4, van Richtlijn (EU) 2016/680, tijdens het opsporen, onderzoeken of vervolgen van strafbare feiten.
7.
Migratie-, asiel- en grenstoezichtsbeheer, voor zover het gebruik ervan is toegestaan op grond van het toepasselijke Unierecht of nationale recht:
```

### eu-ai-act-regulation-2024-1689 p-5c22ea4e81264bdd1b658ec2 (cited by lk-9fe07dd3-c251-41cb-af7d-5b18817fa268, lk-b1c2a872-21cb-46f2-a8db-437bf1299c4e)

```text
a)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt als leugendetector of soortgelijke hulpmiddelen;
b)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om risico’s te beoordelen, waaronder een veiligheidsrisico, een risico op illegale migratie of een gezondheidsrisico, uitgaat van een natuurlijke persoon die voornemens is het grondgebied van een lidstaat te betreden of dat heeft gedaan;
c)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties of door instellingen, organen of instanties van de Unie te worden gebruikt om bevoegde overheidsinstanties bij te staan bij de behandeling van aanvragen voor asiel, visa of verblijfsvergunningen en bij de behandeling van aanverwante klachten in verband met het al dan niet in aanmerking komen van de natuurlijke personen die een aanvraag voor een status indienen, met inbegrip van hieraan gerelateerde beoordelingen van de betrouwbaarheid van bewijsmateriaal;
d)
AI-systemen die bedoeld zijn om door of namens bevoegde overheidsinstanties, of door instellingen, organen of instanties van de Unie, te worden gebruikt in het kader van migratie-, asiel- of grenstoezichtsbeheer, met het oog op het opsporen, herkennen of identificeren van natuurlijke personen, met uitzondering van de verificatie van reisdocumenten.
8.
Rechtsbedeling en democratische processen:
a)
AI-systemen die bedoeld zijn om door of namens een gerechtelijke instantie te worden gebruikt om een gerechtelijke instantie te ondersteunen bij het onderzoeken en uitleggen van feiten of de wet en bij de toepassing van het recht op een concrete reeks feiten of om te worden gebruikt op soortgelijke wijze in het kader van alternatieve geschillenbeslechting;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beïnvloeden van de uitslag van een verkiezing of referendum of van het stemgedrag van natuurlijke personen bij de uitoefening van hun stemrecht bij verkiezingen of referenda. Dit geldt niet voor AI-systemen aan de output waarvan natuurlijke personen niet rechtstreeks worden blootgesteld, zoals instrumenten die worden gebruikt om politieke campagnes te organiseren, te optimaliseren of te structureren vanuit administratief of logistiek oogpunt.
BIJLAGE IV
Technische documentatie als bedoeld in artikel 11, lid 1
De technische documentatie als bedoeld in artikel 11, lid 1, bevat ten minste de volgende informatie, zoals van toepassing op het betreffende AI-systeem:
1.
Een algemene beschrijving van het AI-systeem, met daarin:
a)
```

### eu-ai-act-regulation-2024-1689 p-3f0e0d41ab3f9df350ba1d6f (context by lk-9fe07dd3-c251-41cb-af7d-5b18817fa268)

```text
het beoogde doel, de naam van de aanbieder en de versie van het systeem, waarbij het verband met eerdere versies duidelijk gemaakt wordt;
b)
hoe het AI-systeem interageert of kan worden gebruikt om te interageren met hardware of software, ook met andere AI-systemen die geen deel uitmaken van het AI-systeem zelf, indien van toepassing;
c)
de versies van de betreffende software of firmware en eventuele eisen met betrekking tot versie-updates;
d)
de beschrijving van alle vormen waarin het AI-systeem in de handel wordt gebracht of in gebruik wordt gesteld, zoals in hardware ingebedde softwarepakketten, downloads of API’s;
e)
de beschrijving van de hardware waarop het AI-systeem moet worden uitgevoerd;
f)
indien het AI-systeem een component vormt van producten, foto’s of illustraties: de externe kenmerken, markeringen en interne lay-out van die producten;
g)
een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt;
h)
gebruiksinstructies voor de gebruiksverantwoordelijke en een basisbeschrijving van de gebruikersinterface die aan de gebruiksverantwoordelijke wordt verstrekt, indien van toepassing.
2.
Een gedetailleerde beschrijving van de elementen van het AI-systeem en van het proces voor de ontwikkeling ervan, waaronder:
a)
de uitgevoerde methoden en stappen voor de ontwikkeling van het AI-systeem, met inbegrip van, indien relevant, het gebruik van door derden geleverde vooraf getrainde systemen of hulpmiddelen en hoe die zijn gebruikt, geïntegreerd of aangepast door de aanbieder;
b)
```

### eu-ai-act-regulation-2024-1689 p-fc334c939a8da3f0c3457429 (context by lk-b1c2a872-21cb-46f2-a8db-437bf1299c4e)

```text
3.
Onderwijs en beroepsopleiding:
a)
AI-systemen die bedoeld zijn om te worden gebruikt voor het bepalen van toegang of toelating tot of het toewijzen van natuurlijke personen aan instellingen voor onderwijs en beroepsonderwijs op alle niveaus;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het evalueren van leerresultaten, ook wanneer die resultaten worden gebruikt voor het sturen van het leerproces van natuurlijke personen in instellingen voor onderwijs en beroepsonderwijs op alle niveaus;
c)
AI-systemen die bedoeld zijn om te worden gebruikt voor het beoordelen van het passende onderwijsniveau dat een persoon zal ontvangen of waartoe hij toegang zal hebben, in het kader van of binnen instellingen voor onderwijs en beroepsonderwijs op alle niveaus;
d)
AI-systemen die bedoeld zijn om te worden gebruikt voor het monitoren en detecteren van ongeoorloofd gedrag van studenten tijdens toetsen in de context van of binnen instellingen voor onderwijs en beroepsonderwijs op alle niveaus.
4.
Werkgelegenheid, personeelsbeheer en toegang tot zelfstandige arbeid:
a)
AI-systemen die bedoeld zijn om te worden gebruikt voor het werven of selecteren van natuurlijke personen, met name voor het plaatsen van gerichte vacatures, het analyseren en filteren van sollicitaties, en het beoordelen van kandidaten;
b)
AI-systemen die bedoeld zijn om te worden gebruikt voor het nemen van besluiten die van invloed zijn op de voorwaarden van arbeidsgerelateerde betrekkingen, de bevordering of beëindiging van arbeidsgerelateerde contractuele betrekkingen, voor het toewijzen van taken op basis van individueel gedrag of persoonlijke eigenschappen of kenmerken, of voor het monitoren en evalueren van prestaties en gedrag van personen in dergelijke betrekkingen.
5.
Toegang tot en gebruik van essentiële particuliere en publieke diensten en uitkeringen:
a)
AI-systemen die bedoeld zijn om door of namens overheidsinstanties te worden gebruikt om te beoordelen of natuurlijke personen in aanmerking komen voor essentiële overheidsuitkeringen en -diensten, waaronder gezondheidsdiensten, of om dergelijke uitkeringen en diensten te verlenen, te beperken, in te trekken of terug te vorderen;
```

