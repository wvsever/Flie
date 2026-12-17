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
  "detail": "run by the remote factory executor at 5cc0c7c7153a51cbdadbfc6938545b43315a3a00"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 5cc0c7c7153a51cbdadbfc6938545b43315a3a00"
 }
]
```

## lk-68c4ec77-b73d-4c36-ac6b-f3ea345e8a73

- inputSha256: `beb3c3d5f704ebae036c557a5cccf7ca51ef396a61704f031e8e12e29523a1c5`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-909fa74a6da28427fa26b1fa (context), eu-machinery-regulation-2023-1230/p-d0ec898dd83f2c6b195b09ca (cited), eu-machinery-regulation-2023-1230/p-4d07a6a8c47cda6892dbfd0c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-68c4ec77-b73d-4c36-ac6b-f3ea345e8a73","kind":"reference","title":"Machinery regulation scope includes partly completed machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-d0ec898dd83f2c6b195b09ca","quote":"Deze verordening is ook van toepassing op niet voltooide machines."}],"actor":{"text":"Operator assessing product scope","evidenceIds":["e1"]},"action":{"text":"Include partly completed machinery in the scope assessment, subject to the applicable specific provisions and exclusions.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-71d104b8-d8a2-4c3a-b03b-71d808b9695d

- inputSha256: `c1bf7693e8a4d5db50428b55248702381b5d8085e4362f8b66595fb78ae495c5`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-09320fff757e20c748f67c46 (context), eu-machinery-regulation-2023-1230/p-2e08b0506fe2aa93d2aeaca6 (cited), eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71d104b8-d8a2-4c3a-b03b-71d808b9695d","kind":"obligation","title":"Declaration of conformity: dated references and partially applied standards","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2e08b0506fe2aa93d2aeaca6","quote":"Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de bekendmaking van de referentie van geharmoniseerde normen in het Publicatieblad van de Europese Unie of van de gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-conformiteitsverklaring worden gespecificeerd welke delen werden toegepast."}],"actor":{"text":"Manufacturer issuing EU declaration of conformity","evidenceIds":["e1"]},"action":{"text":"Include references and dates for applied harmonised standards, common specifications or other technical specifications and specify which parts were applied if standards or common specifications were only partially used.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7454d601-637b-49e3-9208-13713e327380

- inputSha256: `c9ad040f0d9e63dad48d16456a8789b0e1fdf806cf21e24c8b1d6945cb7c7121`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7454d601-637b-49e3-9208-13713e327380","kind":"obligation","title":"Manufacturer technical documentation before placing on market","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Voordat zij een machine of verwant product in de handel brengen of in bedrijf stellen, stellen fabrikanten de in bijlage IV, deel A, beschreven technische documentatie op en voeren zij de in artikel 25 bedoelde relevante conformiteitsbeoordelingsprocedure uit of laten deze uitvoeren."}],"actor":{"text":"Manufacturer of machinery or related product","evidenceIds":["e1"]},"action":{"text":"Prepare Annex IV A technical documentation and perform or arrange the relevant Article 25 conformity assessment before placing on market or putting into service.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-7a34be22-cc90-4d10-98ca-1b9a7e10f630

- inputSha256: `a5a11d0a49b8771ea6350244b2471db13e1f339b346aa2779401dd8b0e820c81`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (context), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (cited), eu-machinery-regulation-2023-1230/p-ba72fc77938e68cf91a9bcc3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a34be22-cc90-4d10-98ca-1b9a7e10f630","kind":"obligation","title":"Risk-based manufacturer sampling and complaints records","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-a4104fadc3a499dfbb656716","quote":"Indien dit rekening houdend met de risico’s van machines of verwante producten passend wordt geacht, voeren fabrikanten ter bescherming van de gezondheid en veiligheid van de gebruikers steekproeven uit op machines of verwante producten die op de markt worden aangeboden en onderzoeken zij de resultaten hiervan. Zo nodig houden fabrikanten een register bij van klachten, niet-conforme machines of verwante producten en teruggeroepen machines of verwante producten en houden zij de distributeurs op de hoogte van de controle hiervan."}],"actor":{"text":"Manufacturer of machinery or related products","evidenceIds":["e1"]},"action":{"text":"Where appropriate given product risk, sample marketed products and investigate results; where necessary maintain complaints, nonconformity and recall registers and keep distributors informed.","evidenceIds":["e1"]},"conditions":[{"text":"Sampling where appropriate in view of risks; registers where necessary.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-8c6312ab-355e-40c3-839f-f29e2bed2636

- inputSha256: `91e6cdcc1bf2c2139e8b31185da40cc611e32f9588a9f560f6a967af62bf2d7d`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-09320fff757e20c748f67c46 (context), eu-machinery-regulation-2023-1230/p-2e08b0506fe2aa93d2aeaca6 (cited), eu-machinery-regulation-2023-1230/p-14bf2a541758b9d75ddae6c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c6312ab-355e-40c3-839f-f29e2bed2636","kind":"obligation","title":"Regulation: declaration of conformity responsibility","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-2e08b0506fe2aa93d2aeaca6","quote":"Deze conformiteitsverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt."}],"actor":{"text":"Manufacturer issuing the EU declaration of conformity.","evidenceIds":["e1"]},"action":{"text":"Issue the declaration on the manufacturer's sole responsibility.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-98211f52-efaf-4b9f-ac54-f363b21e6214

- inputSha256: `a8c3bb4e47d9a1a2684e2ae2113c21dd4762543bb154ba17a606ad2a73f3c0f1`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (context), eu-machinery-regulation-2023-1230/p-59a6ba579520b939290b93d4 (cited), eu-machinery-regulation-2023-1230/p-2e69869231e5df9b975c201c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-98211f52-efaf-4b9f-ac54-f363b21e6214","kind":"definition","title":"Machinery importer","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-59a6ba579520b939290b93d4","quote":"“importeur”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product dat binnen het toepassingsgebied van deze verordening valt, uit een derde land in de Unie in de handel brengt;"}],"actor":{"text":"Operator assessing supply-chain role","evidenceIds":["e1"]},"action":{"text":"Identify an importer as a natural or legal person established in the Union placing an in-scope product from a third country on the Union market.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f

- inputSha256: `388910c7946a37687a7472b48f3da0d3bffe4f95844832f8a45a740f19d452ce`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-1937bddb8e8c74f656aabbc8 (context), eu-machinery-regulation-2023-1230/p-ecb8fc99edac259e8dd3db0b (cited), eu-machinery-regulation-2023-1230/p-2a4158c9e4b2e399c7e1c241 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f","kind":"obligation","title":"Sales documentation consistency with instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-ecb8fc99edac259e8dd3db0b","quote":"Verkoopdocumentatie waarin machines of verwante producten worden beschreven, mag niet in tegenspraak zijn met de gebruiksaanwijzing inzake gezondheids- en veiligheidsaspecten. Verkoopdocumentatie waarin de prestatiekenmerken van machines of verwante producten worden beschreven, moet dezelfde gegevens over emissies bevatten als de gebruiksaanwijzing."}],"actor":{"text":"Manufacturer issuing machinery sales documentation","evidenceIds":["e1"]},"action":{"text":"Ensure health and safety information does not contradict instructions and performance descriptions contain the same emission information as instructions.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-cb2e0d9e-4ad0-46c9-b7f4-7e23347ea1ce

- inputSha256: `33872f535dbed76edda52986601c47a9aa6b45f320047ef8ad79190395d75c46`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-8b0e134076ada95670aebc6c (context), eu-machinery-regulation-2023-1230/p-68775b255ea1d217be81a82a (cited), eu-machinery-regulation-2023-1230/p-a4104fadc3a499dfbb656716 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb2e0d9e-4ad0-46c9-b7f4-7e23347ea1ce","kind":"exception","title":"Specific Union harmonisation legislation takes precedence for covered risks","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-68775b255ea1d217be81a82a","quote":"Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen."}],"actor":{"text":"Economic operator assessing machinery regulation scope","evidenceIds":["e1"]},"action":{"text":"Exclude the regulation only to the extent that the Annex III risks are covered by more specific Union harmonisation legislation.","evidenceIds":["e1"]},"conditions":[{"text":"Annex III risks are covered wholly or partly by more specific Union harmonisation legislation.","evidenceIds":["e1"]}],"exceptions":[{"text":"Exclusion is limited to the risks covered by that specific legislation.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39

- inputSha256: `971dd9f619da00e6c0eab4dd5c2f2461c81600d61be2fcf83c368101b15ff8cd`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-c15c353d745fdc07e27fd082 (context), eu-machinery-regulation-2023-1230/p-cccdbacd32882910694754a1 (cited), eu-machinery-regulation-2023-1230/p-3c627a2ccb59779ce245ddb9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39","kind":"reference","title":"Annex I specific conformity assessment pathways","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-cccdbacd32882910694754a1","quote":"Voor machines en verwante producten die in de in bijlage I, deel A, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 2, genoemde conformiteitsbeoordelingsprocedures en voor machines en verwante producten die in de in bijlage I, deel B, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 3, genoemde conformiteitsbeoordelingsprocedures."}],"actor":{"text":"Manufacturer assessing conformity assessment procedure","evidenceIds":["e1"]},"action":{"text":"Use the specific Article 25(2) procedures for Annex I Part A and Article 25(3) procedures for Part B.","evidenceIds":["e1"]},"limitations":["Navigational or source-context reference only; not a standalone executable legal obligation. Check the operative text and applicable version.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## lk-ea2b1591-2682-4971-9af0-46b468fd748c

- inputSha256: `d9af520095119f35b2af1869469125c9eef648b5bbf1f4ddcbe02ad25ccfd560`
- dependencyDigests: `{}`
- passages: eu-machinery-regulation-2023-1230/p-a4925c4bee0b782875a8f1d3 (context), eu-machinery-regulation-2023-1230/p-c3df66fcf0df5610ae4acf6b (cited), eu-machinery-regulation-2023-1230/p-59a6ba579520b939290b93d4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea2b1591-2682-4971-9af0-46b468fd748c","kind":"definition","title":"Putting machinery into service","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-regulation-2023-1230","passageId":"p-c3df66fcf0df5610ae4acf6b","quote":"“inbedrijfstelling”: eerste gebruik in de Unie van machines of verwante producten overeenkomstig het gebruiksdoel;"}],"actor":{"text":"Operator assessing machinery lifecycle events","evidenceIds":["e1"]},"action":{"text":"Treat first use in the Union for the intended purpose as putting into service.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","General application of Regulation (EU) 2023/1230 is 20 January 2027, subject to exceptions and transitional provisions. Manufacturer duties are not automatically site employer duties. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-regulation-2023-1230 p-909fa74a6da28427fa26b1fa (context by lk-68c4ec77-b73d-4c36-ac6b-f3ea345e8a73)

```text
Artikel 1
Onderwerp
In deze verordening worden gezondheids- en veiligheidseisen vastgesteld voor het ontwerp en de bouw van machines, verwante producten en niet voltooide machines opdat deze op de markt kunnen worden aangeboden en in bedrijf kunnen worden gesteld, terwijl tegelijkertijd een hoog niveau van bescherming van de gezondheid en veiligheid van personen, met name consumenten en professionele gebruikers, en indien passend huisdieren en eigendommen, alsook in voorkomend geval van het milieu wordt gewaarborgd. In deze verordening worden ook voorschriften vastgesteld voor het vrije verkeer van producten die binnen het toepassingsgebied van deze verordening vallen, in de Unie.
```

### eu-machinery-regulation-2023-1230 p-d0ec898dd83f2c6b195b09ca (cited by lk-68c4ec77-b73d-4c36-ac6b-f3ea345e8a73)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op machines en de volgende verwante producten:
a)
verwisselbare uitrustingsstukken;
b)
veiligheidscomponenten;
c)
hijs- en hefgereedschappen;
d)
kettingen, kabels en banden;
e)
verwijderbare mechanische overbrengingssystemen.
Deze verordening is ook van toepassing op niet voltooide machines.
Voor de toepassing van deze verordening worden machines, de in de eerste alinea genoemde verwante producten en niet voltooide machines samen aangeduid als “producten die binnen het toepassingsgebied van deze verordening vallen” of “binnen het toepassingsgebied van deze verordening vallende producten”.
2.
Deze verordening is niet van toepassing op:
a)
veiligheidscomponenten die bestemd zijn om identieke componenten te vervangen en die geleverd zijn door de fabrikant van de oorspronkelijke machine, het oorspronkelijke verwante product of de oorspronkelijke niet voltooide machine;
```

### eu-machinery-regulation-2023-1230 p-4d07a6a8c47cda6892dbfd0c (context by lk-68c4ec77-b73d-4c36-ac6b-f3ea345e8a73)

```text
b)
specifiek voor kermissen of amusementsparken bestemd materieel;
c)
machines en verwante producten die speciaal zijn ontworpen voor gebruik binnen of die gebruikt worden in een kerninstallatie en waarvan de overeenstemming met deze verordening de nucleaire veiligheid van die installatie kan ondermijnen;
d)
wapens, met inbegrip van vuurwapens;
e)
middelen voor vervoer door de lucht, over het water en via het spoor, met uitzondering van machines die op die vervoermiddelen zijn gemonteerd;
f)
luchtvaartproducten, -onderdelen en -apparatuur die binnen het toepassingsgebied van Verordening (EU) 2018/1139 van het Europees Parlement en de Raad ( 1 ) en de definitie van machines in het kader van deze verordening vallen, voor zover Verordening (EU) 2018/1139 betrekking heeft op de relevante essentiële gezondheids- en veiligheidseisen van deze verordening;
g)
motorvoertuigen en aanhangwagens daarvan, alsook systemen, onderdelen en technische eenheden, en voertuigdelen en uitrustingsstukken die voor dergelijke voertuigen zijn ontworpen en gebouwd, die binnen het toepassingsgebied vallen van Verordening (EU) 2018/858, met uitzondering van machines die op die voertuigen zijn gemonteerd;
h)
twee- of driewielige voertuigen en vierwielers, alsook systemen, onderdelen, technische eenheden, voertuigdelen en uitrustingsstukken die voor dergelijke voertuigen zijn ontworpen en gebouwd, die binnen het toepassingsgebied van Verordening (EU) nr. 168/2013 vallen, met uitzondering van machines die op die voertuigen zijn gemonteerd;
i)
landbouw- en bosbouwtrekkers, alsook systemen, onderdelen, technische eenheden, voertuigdelen en uitrustingsstukken die voor dergelijke trekkers zijn ontworpen en gebouwd, die binnen het toepassingsgebied van Verordening (EU) nr. 167/2013 vallen, met uitzondering van machines die op die trekkers zijn gemonteerd;
j)
motorvoertuigen die uitsluitend bestemd zijn voor wedstrijden;
k)
zeeschepen en mobiele offshore-eenheden, alsmede machines die aan boord van dergelijke schepen of eenheden zijn geïnstalleerd;
```

### eu-machinery-regulation-2023-1230 p-09320fff757e20c748f67c46 (context by lk-71d104b8-d8a2-4c3a-b03b-71d808b9695d, lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
f)
wanneer geharmoniseerde normen of gemeenschappelijke specificaties niet of slechts gedeeltelijk zijn toegepast, een beschrijving van de andere technische specificaties die zijn toegepast om te voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen;
g)
rapporten en/of resultaten van de ontwerpberekeningen, tests, inspecties en onderzoeken die zijn uitgevoerd om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te controleren;
h)
een beschrijving van de middelen die de fabrikant bij de productie van de niet voltooide machine heeft gebruikt om de overeenstemming van de niet voltooide machine met de ontwerpspecificaties te garanderen;
i)
een kopie van de in bijlage XI vermelde montagehandleiding voor de niet voltooide machine;
j)
in geval van in serie vervaardigde niet voltooide machines, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machines met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven;
k)
de broncode of de programmeringslogica van de veiligheidssoftware, indien een bevoegde nationale autoriteit die nodig heeft om de overeenstemming met de essentiële gezondheids- en veiligheidseisen van bijlage III te controleren en zij daar een met redenen omkleed verzoek toe doet;
l)
voor met sensoren gevoede, op afstand aangedreven of autonome niet voltooide machines, indien de veiligheidsgerelateerde handelingen worden gestuurd door sensorgegevens, een beschrijving, in voorkomend geval, van de algemene kenmerken, mogelijkheden en beperkingen van het systeem, de gegevens en de ontwikkelings-, test- en valideringsprocessen die zijn gebruikt;
m)
de resultaten van onderzoek en tests met betrekking tot de componenten, het toebehoren of de niet voltooide machine die de fabrikant heeft uitgevoerd om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en ingebouwd kan worden.
BIJLAGE V
EU-CONFORMITEITSVERKLARING EN EU-INBOUWVERKLARING
DEEL A
EU-conformiteitsverklaring van machines en verwante producten nr. … ( 6 )
```

### eu-machinery-regulation-2023-1230 p-2e08b0506fe2aa93d2aeaca6 (cited by lk-71d104b8-d8a2-4c3a-b03b-71d808b9695d, lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
De EU-conformiteitsverklaring moet de onderstaande informatie bevatten:
1.
De machine of het verwante product (product, type, model, partij of serienummer) of de substantieel gewijzigde machine of het verwante product.
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Voor hijs- of hefmachines die bestemd zijn om permanent in een gebouw of een constructie te worden geïnstalleerd en die niet in de bedrijfsruimten van de fabrikant maar alleen op de plaats van gebruik kunnen worden gemonteerd, het adres van die plaats.
4.
Deze conformiteitsverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
5.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de machine of het verwante product kan worden getraceerd; deze kan, indien nodig voor de identificatie van de machine of het verwante product, een voldoende duidelijke afbeelding in kleur omvatten).
6.
Het in punt 5 bedoelde voorwerp van de verklaring is in overeenstemming met de volgende harmonisatiewetgeving van de Unie.
7.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de bekendmaking van de referentie van geharmoniseerde normen in het Publicatieblad van de Europese Unie of van de gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-conformiteitsverklaring worden gespecificeerd welke delen werden toegepast.
8.
Indien van toepassing: “De aangemelde instantie … (naam, nummer) … heeft het EU-typeonderzoek (module B) verricht en het certificaat van EU-typeonderzoek … (verwijzing naar dat certificaat) afgegeven, gevolgd door conformiteit met het type op basis van interne productiecontrole (module C) of conformiteit op basis van eenheidskeuring (module G) of volledige kwaliteitsborging (module H)”.
9.
Indien van toepassing: “De machine of het verwante product is onderworpen aan de conformiteitsbeoordelingsprocedure op basis van interne productiecontrole (module A)”.
10.
```

### eu-machinery-regulation-2023-1230 p-14bf2a541758b9d75ddae6c6 (context by lk-71d104b8-d8a2-4c3a-b03b-71d808b9695d, lk-8c6312ab-355e-40c3-839f-f29e2bed2636)

```text
Aanvullende informatie:
Ondertekend voor en namens: …
(plaats en datum van afgifte):
(naam, functie) (handtekening):
DEEL B
EU-inbouwverklaring betreffende niet voltooide machines nr. … ( 7 )
De inbouwverklaring bevat de volgende gegevens:
1.
Niet voltooide machine (product, type, model, partij of serienummer).
2.
Naam en adres van de fabrikant en, indien van toepassing, de gemachtigde van de fabrikant.
3.
Deze inbouwverklaring wordt op geheel eigen verantwoording van de fabrikant verstrekt.
4.
Voorwerp van de verklaring (beschrijving aan de hand waarvan de niet voltooide machine kan worden getraceerd: deze kan, indien nodig voor de identificatie van de niet voltooide machine, een voldoende duidelijke afbeelding in kleur omvatten).
5.
Een zin om te verklaren welke essentiële gezondheids- en veiligheidseisen van bijlage III bij Verordening (EU) 2023/1230 van het Europees Parlement en de Raad ( 8 ) toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage IV, deel B, zijn opgesteld, alsmede in voorkomend geval een conformiteitsverklaring van de niet voltooide machine met andere toepasselijke harmonisatiewetgeving van de Unie.
6.
Referentiegegevens van de in artikel 20, lid 1, bedoelde geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties die werden toegepast, met vermelding van de datum van de norm of gemeenschappelijke specificatie, of andere technische specificaties waarop de conformiteitsverklaring betrekking heeft, met vermelding van de datum van de desbetreffende specificatie. Bij gedeeltelijk toegepaste geharmoniseerde normen of gemeenschappelijke specificaties moet in de EU-inbouwverklaring worden gespecificeerd welke delen werden toegepast.
7.
```

### eu-machinery-regulation-2023-1230 p-68775b255ea1d217be81a82a (cited by lk-7454d601-637b-49e3-9208-13713e327380, lk-7a34be22-cc90-4d10-98ca-1b9a7e10f630, lk-cb2e0d9e-4ad0-46c9-b7f4-7e23347ea1ce)

```text
Artikel 9
Specifieke harmonisatiewetgeving van de Unie
Indien voor bepaalde producten die binnen het toepassingsgebied van deze verordening vallen, de risico’s die met de essentiële gezondheids- en veiligheidseisen van bijlage III worden aangepakt volledig of gedeeltelijk vallen onder harmonisatiewetgeving van de Unie die specifieker is dan deze verordening, is deze verordening niet van toepassing op dat product voor zover dergelijke risico’s onder die specifieke Uniewetgeving vallen.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS
```

### eu-machinery-regulation-2023-1230 p-a4104fadc3a499dfbb656716 (cited by lk-7454d601-637b-49e3-9208-13713e327380, lk-7a34be22-cc90-4d10-98ca-1b9a7e10f630, lk-cb2e0d9e-4ad0-46c9-b7f4-7e23347ea1ce)

```text
Artikel 10
Verplichtingen van fabrikanten van machines en verwante producten
1.
Wanneer fabrikanten een machine of verwant product in de handel brengen of in bedrijf stellen, waarborgen zij dat deze machine of dit verwante product overeenkomstig de essentiële gezondheids- en veiligheidseisen van bijlage III is ontworpen en gebouwd.
2.
Voordat zij een machine of verwant product in de handel brengen of in bedrijf stellen, stellen fabrikanten de in bijlage IV, deel A, beschreven technische documentatie op en voeren zij de in artikel 25 bedoelde relevante conformiteitsbeoordelingsprocedure uit of laten deze uitvoeren.
Wanneer door middel van die conformiteitsbeoordelingsprocedure is aangetoond dat de machine of het verwante product voldoet aan de essentiële gezondheids- en veiligheidseisen van bijlage III, stellen de fabrikanten overeenkomstig artikel 21 de EU-conformiteitsverklaring op en brengen zij overeenkomstig artikel 24 de CE-markering aan.
3.
De fabrikanten houden de technische documentatie en de EU-conformiteitsverklaring gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld ter beschikking van de markttoezichtautoriteiten. In voorkomend geval wordt de in de technische documentatie opgenomen broncode of programmeerlogica op een met redenen omkleed verzoek ter beschikking gesteld van de bevoegde nationale autoriteiten, mits zij die broncode of programmeerlogica nodig hebben om de overeenstemming met de relevante gezondheids- en veiligheidseisen van bijlage III te controleren.
4.
De fabrikanten zorgen ervoor dat zij beschikken over procedures om de conformiteit van machines of verwante producten die in serie worden geproduceerd met deze verordening te blijven waarborgen. Er wordt terdege rekening gehouden met veranderingen in het productieproces, het ontwerp of de kenmerken van de machine of het verwante product en veranderingen in de geharmoniseerde normen, in andere technische specificaties of in de gemeenschappelijke specificaties als bedoeld in artikel 20, die als referentie dienen om een machine of verwant product conform te verklaren.
Indien dit rekening houdend met de risico’s van machines of verwante producten passend wordt geacht, voeren fabrikanten ter bescherming van de gezondheid en veiligheid van de gebruikers steekproeven uit op machines of verwante producten die op de markt worden aangeboden en onderzoeken zij de resultaten hiervan. Zo nodig houden fabrikanten een register bij van klachten, niet-conforme machines of verwante producten en teruggeroepen machines of verwante producten en houden zij de distributeurs op de hoogte van de controle hiervan.
5.
De fabrikanten zorgen ervoor dat op de machines of verwante producten die zij in de handel brengen of in bedrijf stellen, minstens een aanduiding van de machine of het model van het verwante product, de serie of het type, het bouwjaar, dat wil zeggen het jaar waarin het productieproces werd afgerond, en elk bestaand partij- of serienummer, dan wel ander bestaand identificatiemiddel, is aangebracht, of wanneer dit door de omvang of aard van de machine of het verwante product niet mogelijk is, dat de vereiste informatie op de verpakking of in een bij de machine of het verwante product gevoegd document is vermeld.
6.
De fabrikanten vermelden hun naam, geregistreerde handelsnaam of geregistreerd handelsmerk en hun postadres en website, e-mailadres of andere digitale contactgegevens waarop zij bereikbaar zijn op de machine of het verwante product, of wanneer dit niet mogelijk is, op de verpakking of in een bij de machine of het verwante product gevoegd document. Het adres vermeldt één plaats waar contact kan worden opgenomen met de fabrikant. De contactgegevens worden gesteld in een taal die de gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen.
7.
De fabrikanten zien erop toe dat machines of verwante producten vergezeld gaan van de gebruiksaanwijzing en informatie die zijn vermeld in bijlage III. De gebruiksaanwijzing mag worden verstrekt in digitaal formaat. De gebruiksaanwijzing en informatie geven een duidelijke beschrijving van het productmodel waarop zij betrekking hebben.
Wanneer de gebruiksaanwijzing wordt verstrekt in digitaal formaat, doet de fabrikant het volgende:
a)
```

### eu-machinery-regulation-2023-1230 p-ba72fc77938e68cf91a9bcc3 (context by lk-7454d601-637b-49e3-9208-13713e327380, lk-7a34be22-cc90-4d10-98ca-1b9a7e10f630)

```text
op de machine of het verwante product of, wanneer dit niet mogelijk is, op de verpakking ervan of in een begeleidend document aangeven hoe de digitale gebruiksaanwijzing kan worden geraadpleegd;
b)
de gebruiksaanwijzing ter beschikking stellen in een formaat dat de gebruiker in staat stelt de gebruiksaanwijzing af te drukken, te downloaden en op een elektronisch apparaat op te slaan zodat hij of zij deze te allen tijde kan raadplegen, met name bij een storing van de machine of het verwante product; dit vereiste geldt ook wanneer de gebruiksaanwijzing is geïntegreerd in de software van de machine of het verwante product;
c)
de gebruiksaanwijzing online toegankelijk maken gedurende de verwachte levensduur van de machine of het verwante product en gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht.
Indien de gebruiker hier bij de aankoop om vraagt, verstrekt de fabrikant de gebruiksaanwijzing echter binnen een maand kosteloos op papier.
In het geval van machines of verwante producten die bestemd zijn voor niet-professionele gebruikers of die onder redelijkerwijs voorzienbare omstandigheden door niet-professionele gebruikers kunnen worden gebruikt, ook al zijn zij niet voor hen bestemd, verstrekt de fabrikant op papier de veiligheidsinformatie die essentieel is om de machine of het verwante product in bedrijf te stellen en op een veilige manier te gebruiken.
De gebruiksaanwijzing, de veiligheidsinformatie en de in bijlage III vervatte informatie worden opgesteld in een voor gebruikers gemakkelijk te begrijpen taal, zoals bepaald door de betrokken lidstaat, en zijn duidelijk, begrijpelijk en leesbaar.
8.
De fabrikanten zorgen ervoor dat de machine of het verwante product vergezeld gaat van de in bijlage V, deel A, beschreven EU-conformiteitsverklaring of zij vermelden, als alternatief, het internetadres waarop of de machineleesbare code waarmee die EU-conformiteitsverklaring kan worden geraadpleegd in de gebruiksaanwijzing en de informatie als bepaald in bijlage III.
De digitale EU-conformiteitsverklaring wordt online toegankelijk gemaakt gedurende de verwachte levensduur van de machine of het verwante product en in elk geval gedurende ten minste tien jaar nadat de machine of het verwante product in de handel is gebracht of in bedrijf is gesteld.
9.
Fabrikanten die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebrachte of in bedrijf gestelde machine of een door hen in de handel gebracht of in bedrijf gesteld verwant product niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om die machine of dat verwante product in overeenstemming te brengen, uit de handel te nemen of terug te roepen, zoals van toepassing. Indien de machine of het verwante product een risico oplevert voor de gezondheid of veiligheid van personen en indien passend huisdieren of eigendommen, alsook in voorkomend geval voor het milieu, brengen de fabrikanten bovendien onmiddellijk de bevoegde nationale autoriteiten van de lidstaten waar zij de machine of het verwante product op de markt hebben aangeboden of in bedrijf hebben gesteld hiervan op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle getroffen corrigerende maatregelen in detail beschrijven.
10.
Indien een bevoegde nationale autoriteit daar een met redenen omkleed verzoek toe doet, verstrekken de fabrikanten haar op papier of in digitale vorm alle informatie en documentatie die nodig is om de overeenstemming van de machine of het verwante product met deze verordening aan te tonen, in een taal die die autoriteit gemakkelijk kan begrijpen. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die worden genomen om de risico’s van de machine die of het verwante product dat zij in de handel hebben gebracht of in bedrijf hebben gesteld, weg te nemen.
```

### eu-machinery-regulation-2023-1230 p-c3df66fcf0df5610ae4acf6b (cited by lk-98211f52-efaf-4b9f-ac54-f363b21e6214, lk-ea2b1591-2682-4971-9af0-46b468fd748c)

```text
“inbedrijfstelling”: eerste gebruik in de Unie van machines of verwante producten overeenkomstig het gebruiksdoel;
14)
“essentiële gezondheids- en veiligheidseisen”: de in bijlage III opgenomen bindende bepalingen betreffende het ontwerp en de bouw van producten die binnen het toepassingsgebied van deze verordening vallen, om te zorgen voor een hoog beschermingsniveau van de gezondheid en de veiligheid van personen en, in voorkomend geval, huisdieren en eigendommen en, indien van toepassing, van het milieu;
15)
“harmonisatiewetgeving van de Unie”: alle wetgeving van de Unie die de voorwaarden voor het verhandelen van producten harmoniseert;
16)
“substantiële wijziging”: niet door de fabrikant voorziene of geplande wijziging van een machine of verwant product met fysieke of digitale middelen nadat die machine of dat verwante product in de handel is gebracht of in bedrijf is gesteld, die gevolgen heeft voor de veiligheid van die machine of dat verwante product, door een nieuw gevaar te creëren of een bestaand risico te vergroten, zodat het volgende vereist is:
a)
de toevoeging van afschermingen of beveiligingsinrichtingen aan die machine of dat verwante product waarvan de realisatie een wijziging vereist van het bestaande veiligheidscontrolesysteem, of
b)
de vaststelling van aanvullende beschermingsmaatregelen om de stabiliteit of de mechanische sterkte van de machine of dat verwante product te waarborgen;
17)
“gebruiksaanwijzing”: door de fabrikant bij het in de handel brengen of in bedrijf stellen van de machine of het verwante product verstrekte informatie om de gebruiker van de machine of het verwante product op de hoogte te brengen van het beoogde en juiste gebruik van die machine of dat verwante product, alsook informatie over bij het gebruik of de installatie van de machine of het verwante product te nemen voorzorgsmaatregelen, met inbegrip van informatie over de veiligheidsaspecten en over de wijze waarop ervoor moet worden gezorgd dat die machine of dat verwante product veilig blijft en gedurende zijn hele levensduur berekend blijft op zijn taak;
18)
“fabrikant”: elke natuurlijke of rechtspersoon die:
a)
producten die binnen het toepassingsgebied van deze verordening vallen, vervaardigt of deze producten laat ontwerpen of vervaardigen, en die die producten onder zijn of haar eigen naam of merk in de handel brengt; of
b)
producten die binnen het toepassingsgebied van deze verordening vallen, voor eigen gebruik vervaardigt en in bedrijf stelt;
19)
```

### eu-machinery-regulation-2023-1230 p-59a6ba579520b939290b93d4 (cited by lk-98211f52-efaf-4b9f-ac54-f363b21e6214, lk-ea2b1591-2682-4971-9af0-46b468fd748c)

```text
“gemachtigde”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die schriftelijk door de fabrikant is gemachtigd om namens de fabrikant specifieke taken te vervullen;
20)
“importeur”: in de Unie gevestigde natuurlijke persoon of rechtspersoon die een product dat binnen het toepassingsgebied van deze verordening valt, uit een derde land in de Unie in de handel brengt;
21)
“distributeur”: andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product dat binnen het toepassingsgebied van deze verordening valt, op de markt aanbiedt;
22)
“marktdeelnemer”: de fabrikant, de gemachtigde, de importeur of de distributeur;
23)
“technische specificaties”: document dat technische eisen voorschrijft waaraan producten die binnen het toepassingsgebied van deze verordening vallen, moeten voldoen;
24)
“geharmoniseerde norm”: geharmoniseerde norm zoals gedefinieerd in artikel 2, punt 1, c), van Verordening (EU) nr. 1025/2012;
25)
“CE-markering”: markering waarmee de fabrikant aangeeft dat een machine of een verwant product in overeenstemming is met alle toepasselijke eisen van de harmonisatiewetgeving van de Unie die in het aanbrengen ervan voorziet;
26)
“accreditatie”: accreditatie als gedefinieerd in artikel 2, punt 10, van Verordening (EG) nr. 765/2008;
27)
“nationale accreditatie-instantie”: nationale accreditatie-instantie zoals gedefinieerd in artikel 2, punt 11, van Verordening (EG) nr. 765/2008;
28)
“conformiteitsbeoordeling”: proces waarmee wordt aangetoond of machines of verwante producten voldoen aan de toepasselijke essentiële gezondheids- en veiligheidseisen in deze verordening;
29)
```

### eu-machinery-regulation-2023-1230 p-2e69869231e5df9b975c201c (context by lk-98211f52-efaf-4b9f-ac54-f363b21e6214)

```text
“conformiteitsbeoordelingsinstantie”: instantie die conformiteitsbeoordelingsactiviteiten, zoals ijken, testen, certificeren en inspecteren, uitvoert;
30)
“aangemelde instantie”: conformiteitsbeoordelingsinstantie die overeenkomstig deze verordening is aangemeld;
31)
“markttoezichtautoriteit”: markttoezichtautoriteit zoals gedefinieerd in artikel 3, punt 4, van Verordening (EU) 2019/1020;
32)
“terugroepen”: maatregel waarmee wordt beoogd een product dat binnen het toepassingsgebied van deze verordening valt en dat al aan een gebruiker ter beschikking is gesteld, te doen terugkeren;
33)
“uit de handel nemen”: voor een product: maatregel waarmee wordt beoogd te voorkomen dat een product dat binnen het toepassingsgebied van deze verordening valt en dat zich in de toeleveringsketen bevindt, op de markt wordt aangeboden;
34)
“levensduur”: periode vanaf het moment waarop een machine of een verwant product in de handel wordt gebracht of in bedrijf wordt gesteld tot het moment van de verwijdering ervan, met inbegrip van de effectieve periode waarin de machine of het verwante product kan worden gebruikt en de fasen van vervoer, montage, ontmanteling, uitschakeling, sloop of andere fysieke of digitale wijzigingen waarin door de fabrikant is voorzien;
35)
“broncode”: op het moment in kwestie geïnstalleerde versie van de software van een product dat binnen het toepassingsgebied van deze verordening valt, op zodanige wijze in een programmeertaal opgesteld dat de code ondubbelzinnig en begrijpelijk is voor de mens;
36)
“professionele gebruiker”: natuurlijke persoon die in het kader van zijn of haar beroepsactiviteit of werk een machine of verwant product gebruikt of bedient;
▼M1
37)
“crisisrelevante goederen”: crisisrelevante goederen zoals gedefinieerd in artikel 3, punt 6, van Verordening (EU) 2024/2747 van het Europees Parlement en de Raad ( 2 );
38)
“noodfase voor de interne markt”: noodfase voor de interne markt zoals gedefinieerd in artikel 3, punt 3, van Verordening (EU) 2024/2747.
```

### eu-machinery-regulation-2023-1230 p-1937bddb8e8c74f656aabbc8 (context by lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f)

```text
de maximale waarde van de C-gewogen momentane geluidsemissiedruk op de werkplekken, wanneer deze meer dan 63 Pa bedraagt (130 dB ten opzichte van 20 μPa);
▼C2
iii)
het A-gewogen geluidsvermogen dat door de machine of het verwante product wordt geproduceerd, wanneer het A-gewogen geluidsdrukniveau van de emissie op de werkplekken meer dan 80 dB(A) bedraagt.
▼B
Deze waarden moeten voor de betreffende machine of het betreffende verwante product daadwerkelijk worden gemeten, dan wel worden vastgesteld op basis van metingen die zijn verricht bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat typerend is voor de te produceren machine of het te produceren verwante product.
Indien een machine of verwant product zeer grote afmetingen heeft, kan de aanduiding van het A-gewogen geluidsvermogen worden vervangen door de aanduiding van de A-gewogen geluidsemissiedruk op gespecificeerde plekken rondom de machine of het verwante product.
Wanneer de geharmoniseerde normen of de door de Commissie overeenkomstig artikel 20, lid 3, vastgestelde gemeenschappelijke specificaties niet kunnen worden toegepast, moeten de geluidswaarden worden gemeten met de voor de betreffende machine of het betreffende verwante product meest geschikte meetnorm.
Indien geluidsemissiewaarden worden vermeld, moeten de onzekerheidsfactoren in verband met deze waarden worden gespecificeerd. De bedrijfsomstandigheden van de machine of het verwante product tijdens de metingen en de voor de metingen gebruikte methoden moeten worden beschreven.
Indien de werkplek(ken) niet is/zijn bepaald of niet kan/kunnen worden bepaald, moet de meting van het A-gewogen geluidsdrukniveau worden verricht op 1 m van het oppervlak van de machine of het verwante product en 1,60 m boven het grondvlak of het toegangsplatform. De positie en de waarde van de maximale geluidsdruk moeten worden aangegeven.
Met betrekking tot geluiddempende machines of verwante producten moet in de gebruiksaanwijzing in voorkomend geval worden gespecificeerd hoe die apparatuur correct moet worden gemonteerd en geïnstalleerd (zie ook punt 1.7.4.2, punt 1, j)).
Indien in specifieke rechtshandelingen van de Unie andere voorschriften zijn neergelegd voor het meten van het geluidsdruk- of geluidsvermogenniveau, moeten die rechtshandelingen worden toegepast en zijn de desbetreffende bepalingen van dit punt niet van toepassing;
v)
informatie over de voorzorgsmaatregelen, voorzieningen en middelen die nodig zijn om personen onmiddellijk en voorzichtig te kunnen redden;
w)
indien een grote kans bestaat dat uit de machine of het verwante product niet-ioniserende straling zal vrijkomen die gevaarlijk kan zijn voor personen, en met name voor personen met actieve of niet-actieve medische implantaten, informatie over de hoeveelheid straling waaraan de bediener en andere personen worden blootgesteld;
x)
indien vanwege het ontwerp van de machine of het verwante product emissies van gevaarlijke stoffen uit de machine of het verwante product kunnen vrijkomen, de kenmerken van de afvang-, filtratie- of afvoervoorzieningen indien de machine of het verwante product niet met dergelijke voorzieningen is uitgerust, alsmede de volgende informatie:
i)
het debiet van de emissie van gevaarlijke materialen en stoffen uit de machine of het verwante product;
```

### eu-machinery-regulation-2023-1230 p-ecb8fc99edac259e8dd3db0b (cited by lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f)

```text
ii)
het gehalte aan gevaarlijke materialen of stoffen in de omgeving van de machine of het verwante product die afkomstig zijn van de machine of het verwante product of van materialen of stoffen die met de machine of het verwante product worden gebruikt;
iii)
de doeltreffendheid van de afvang- of filtratievoorzieningen en de voorwaarden waaraan moet worden voldaan om de doeltreffendheid daarvan in de loop van de tijd te handhaven.
De in de eerste alinea genoemde waarden moeten voor de betreffende machine of het betreffende verwante product daadwerkelijk worden gemeten, dan wel worden vastgesteld op basis van metingen die zijn verricht bij een technisch vergelijkbare machine die of een technisch vergelijkbaar verwant product dat naar de stand van de techniek is vervaardigd.
1.7.5. Verkoopdocumentatie
Verkoopdocumentatie waarin machines of verwante producten worden beschreven, mag niet in tegenspraak zijn met de gebruiksaanwijzing inzake gezondheids- en veiligheidsaspecten. Verkoopdocumentatie waarin de prestatiekenmerken van machines of verwante producten worden beschreven, moet dezelfde gegevens over emissies bevatten als de gebruiksaanwijzing.
2. AANVULLENDE ESSENTIËLE GEZONDHEIDS- EN VEILIGHEIDSEISEN VOOR BEPAALDE CATEGORIEËN MACHINES EN VERWANTE PRODUCTEN
Machines en verwante producten voor de verwerking van levensmiddelen, machines en verwante producten voor de verwerking van cosmetica of farmaceutische producten, draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid, draagbare bevestigingswerktuigen en andere slagwerktuigen en verwante producten, alsook machines en verwante producten voor de bewerking van hout en materiaal met gelijkaardige fysieke kenmerken en machines en verwante producten voor het aanbrengen van gewasbeschermingsmiddelen moeten aan alle in dit hoofdstuk opgenomen essentiële gezondheids- en veiligheidseisen voldoen (zie algemene beginselen, punt 4).
2.1. Machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten
2.1.1. Algemeen
Machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten moeten zodanig zijn ontworpen en gebouwd dat risico’s op infectie, ziekte en besmetting worden voorkomen.
Hierbij moet aan de volgende eisen worden voldaan:
a)
materialen die met levensmiddelen, voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking komen of bedoeld zijn om daarmee in aanraking te komen, moeten voldoen aan de voorwaarden die in de desbetreffende rechtshandelingen van de Unie zijn neergelegd; de gebruikte machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat deze materialen voor elk gebruik gereinigd kunnen worden; indien dit niet mogelijk is, moeten wegwerponderdelen worden gebruikt;
b)
alle oppervlakken, met uitzondering van de oppervlakken van wegwerponderdelen, die met levensmiddelen, voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking komen, moeten:
i)
glad zijn en mogen geen ribbels of spleten bevatten waarin zich organisch materiaal kan ophopen; dit geldt ook voor de verbindingen tussen twee oppervlakken;
ii)
```

### eu-machinery-regulation-2023-1230 p-2a4158c9e4b2e399c7e1c241 (context by lk-c5b1c21d-de3a-449a-8f76-958d9f9e3d1f)

```text
zodanig zijn ontworpen en gebouwd dat uitstekende delen, randen en uitsparingen voor montage tot een minimum zijn beperkt;
iii)
gemakkelijk gereinigd en gedesinfecteerd kunnen worden, indien nodig na verwijdering van gemakkelijk te demonteren onderdelen; inwendige oppervlakken moeten gebogen zijn en een straal hebben die groot genoeg is om grondige reiniging mogelijk te maken;
c)
uit levensmiddelen, cosmetica of farmaceutische producten en uit reinigings-, ontsmettings- en spoelmiddelen afkomstige vloeistoffen, gassen en aerosolen moeten volledig uit de machines of verwante producten kunnen worden afgevoerd (indien mogelijk door middel van een “reinigingsstand”);
d)
de machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat infiltratie van stoffen, binnendringing door levende wezens, met name door insecten, en ophoping van organisch materiaal in delen die niet gereinigd kunnen worden, wordt voorkomen;
e)
de machines en verwante producten moeten zodanig zijn ontworpen en gebouwd dat hulpmiddelen, met inbegrip van de gebruikte smeermiddelen, die een gevaar vormen voor de gezondheid, niet met levensmiddelen of voor menselijke consumptie bestemd water, cosmetica of farmaceutische producten in aanraking kunnen komen; waar nodig moeten de machines en verwante producten zodanig zijn ontworpen en gebouwd dat kan worden nagegaan of voortdurend aan deze eis wordt voldaan.
2.1.2. Gebruiksaanwijzing
In de gebruiksaanwijzing voor machines en verwante producten voor de verwerking van levensmiddelen en machines en verwante producten voor de verwerking van cosmetica en farmaceutische producten moeten de aanbevolen producten en methoden worden vermeld voor het reinigen, desinfecteren en afspoelen ervan; niet alleen van de delen die gemakkelijk te bereiken zijn, maar ook van de delen die onbereikbaar zijn of beter niet kunnen worden bereikt.
2.2. Draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid
2.2.1. Algemeen
Draagbare machines en verwante producten die met de hand worden vastgehouden of met de hand worden geleid:
a)
moeten afhankelijk van het type machine of verwant product een steunvlak hebben dat groot genoeg is en genoeg zodanig aangebrachte handvatten en steunen van gepast formaat hebben dat de stabiliteit van de machine of het verwante product in de beoogde bedrijfsomstandigheden verzekerd is;
b)
moeten, tenzij dit technisch onmogelijk is of indien er sprake is van een onafhankelijk bedieningsorgaan en de handvatten niet volkomen veilig kunnen worden losgelaten, voorzien zijn van handmatige bedieningsorganen voor het in werking stellen en stopzetten van de machine of het verwante product, die zodanig zijn aangebracht dat zij door de bediener bediend kunnen worden zonder dat de handvatten hoeven te worden losgelaten;
c)
mogen geen risico met zich meebrengen op het onopzettelijk in werking stellen of in werking blijven van de machine of het verwante product nadat de handvatten door de bediener zijn losgelaten; indien deze eis technisch onhaalbaar is, moeten gelijkwaardige voorzieningen worden getroffen;
```

### eu-machinery-regulation-2023-1230 p-8b0e134076ada95670aebc6c (context by lk-cb2e0d9e-4ad0-46c9-b7f4-7e23347ea1ce)

```text
Artikel 8
Essentiële gezondheids- en veiligheidseisen voor producten die binnen het toepassingsgebied van deze verordening vallen
Machines of verwante producten worden alleen op de markt aangeboden of in bedrijf gesteld indien zij aan de essentiële gezondheids- en veiligheidseisen van bijlage III voldoen als zij juist geïnstalleerd en onderhouden worden en voor het beoogde gebruik of onder redelijkerwijs te voorziene omstandigheden worden gebruikt.
Niet voltooide machines worden alleen op de markt aangeboden indien zij aan de relevante essentiële gezondheids- en veiligheidseisen van bijlage III voldoen.
▼M2
De Commissie stelt overeenkomstig artikel 47 van deze verordening gedelegeerde handelingen vast om bijlage III bij deze verordening te wijzigen door gezondheids- en veiligheidsvereisten toe te voegen met betrekking tot artificiële-intelligentiesystemen (AI-systemen) die op grond van artikel 6, lid 1, van Verordening (EU) 2024/1689 van het Europees Parlement en de Raad ( 3 ) als AI-systemen met een hoog risico zijn geclassificeerd omdat zij een veiligheidscomponent in een onder deze verordening vallend product zijn, of omdat zij zelf een onder deze verordening vallend product zijn. Bij de vaststelling van die vereisten wordt gewaarborgd dat daarin de desbetreffende vereisten van hoofdstuk III, afdeling 2, en de artikelen 17, 19, 72 en 73 van Verordening (EU) 2024/1689 worden weergegeven.
Bij de vaststelling van de in de derde alinea bedoelde gedelegeerde handelingen houdt de Commissie rekening met de doelstellingen van Verordening (EU) 2024/1689 en waarborgt zij een beschermingsniveau dat strookt met die verordening. Die gedelegeerde handelingen worden uiterlijk op 2 augustus 2028 van toepassing.
▼B
```

### eu-machinery-regulation-2023-1230 p-c15c353d745fdc07e27fd082 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 5
Bescherming van personen tijdens de installatie of het gebruik van machines of verwante producten
De lidstaten kunnen eisen vaststellen om de bescherming van personen, onder wie werknemers, te waarborgen bij de installatie of het gebruik van machines of verwante producten, mits machines of verwante producten op grond van dergelijke voorschriften niet kunnen worden gewijzigd op een manier die niet in overeenstemming is met deze verordening.
```

### eu-machinery-regulation-2023-1230 p-cccdbacd32882910694754a1 (cited by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
Artikel 6
In bijlage I vermelde categorieën machines en verwante producten waarvoor specifieke conformiteitsbeoordelingsprocedures gelden
1.
Voor machines en verwante producten die in de in bijlage I, deel A, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 2, genoemde conformiteitsbeoordelingsprocedures en voor machines en verwante producten die in de in bijlage I, deel B, vermelde categorieën vallen, gelden de specifieke, in artikel 25, lid 3, genoemde conformiteitsbeoordelingsprocedures.
2.
Overeenkomstig artikel 47 is de Commissie bevoegd, na raadpleging van de betrokken belanghebbenden, gedelegeerde handelingen vast te stellen om bijlage I, in het licht van technische vooruitgang, nieuwe kennis of nieuw wetenschappelijk bewijs en overeenkomstig de in de leden 4, 5 en 7 van dit artikel genoemde criteria en procedures, te wijzigen door een nieuwe categorie machines of verwante producten aan de lijst van categorieën machines of verwante producten in bijlage I toe te voegen of een bestaande categorie machines of verwante producten van die lijst te schrappen, of een categorie machines of verwante producten van een deel van bijlage I naar een ander deel van die bijlage te verplaatsen.
3.
Alvorens een gedelegeerde handeling vast te stellen, wint de Commissie overeenkomstig artikel 47, lid 4, het advies in van deskundigen in de relevante deskundigengroep.
4.
De Commissie beoordeelt de ernst van het intrinsieke potentiële risico dat een categorie machines of verwante producten oplevert om te bepalen of die categorie machines of verwante producten aan bijlage I moet worden toegevoegd dan wel of die categorie machines of verwante producten uit bijlage I moet worden geschrapt. Die beoordeling wordt uitgevoerd op basis van een combinatie van de kans op schade en de ernst van die schade.
Bij het bepalen van de kans op schade en de ernst daarvan wordt in voorkomend geval rekening gehouden met de volgende criteria:
a)
de aard van het gevaar dat intrinsiek is aan de functie van de categorie machines of verwante producten, rekening houdend met het beoogde gebruik en enig redelijkerwijs voorzienbaar verkeerd gebruik;
b)
de ernst van de schade die een persoon zou lijden, met inbegrip van de mate waarin die schade omkeerbaar is;
c)
het aantal potentieel door de schade getroffen personen;
d)
de frequentie en de duur van de blootstelling aan het gevaar waaraan een persoon bij het beoogde gebruik of elk redelijkerwijs voorzienbaar verkeerd gebruik van de categorie machines of verwante producten zou worden blootgesteld;
e)
```

### eu-machinery-regulation-2023-1230 p-3c627a2ccb59779ce245ddb9 (context by lk-e60271cd-d257-4fe5-a2a8-b4b890e0be39)

```text
de mogelijkheden om schade te voorkomen of te beperken;
f)
in het geval van veiligheidscomponenten, de waarschijnlijkheid van ernstige gevolgen voor de veiligheid van de aan schade blootgestelde personen ingeval de veiligheidscomponenten uitvallen.
5.
Bij het uitvoeren van de in lid 4 bedoelde beoordeling houdt de Commissie rekening met de volgende elementen:
a)
vermeldingen van in het verleden veroorzaakte schade door machines of verwante producten die werden gebruikt voor hun beoogde doel of als gevolg van een redelijkerwijs voorzienbaar verkeerd gebruik;
b)
informatie over veiligheidsgebreken die tijdens het markttoezicht aan het licht zijn gekomen, en materiaal dat mogelijk beschikbaar is in de door de Commissie beheerde informatiesystemen;
c)
informatie over bekende ongevallen en ernstige bijna-ongevallen (“close calls”), met inbegrip van de kenmerken van die ongevallen of bijna-ongevallen;
d)
gegevens over door de machine of het verwante product veroorzaakte ongelukken of schade aan de gezondheid voor minimum de voorgaande vier jaar, met name informatie verkregen uit onder meer het informatie- en communicatiesysteem voor markttoezicht (Information and Communication System on Market Surveillance - ICSMS), vrijwaringsclausules, het systeem voor snelle waarschuwingen Safety Gate, de Europese letseldatabank (European Injury Database - EU-IDB), de Europese statistieken over arbeidsongevallen (European Statistics on Accidents at Work - ESAW) van Eurostat en de groep voor administratieve samenwerking inzake machines (Machinery Administrative Cooperation Group - AdCo).
Naast de punten a) tot en met d) van dit lid houdt de Commissie rekening met alle andere beschikbare informatie die relevant is voor de in lid 4 bedoelde beoordeling.
6.
De in lid 5, punten a) tot en met d), bedoelde gegevens en informatie worden door de lidstaten verstrekt overeenkomstig lid 9.
7.
Een categorie machines of verwante producten wordt opgenomen in bijlage I, deel A, indien deze volgens de in lid 4 bedoelde beoordeling en rekening houdend met de beschikbare informatie, met inbegrip van de in lid 5 bedoelde gegevens, een ernstig intrinsiek potentieel risico oplevert en indien aan een of meer van de volgende voorwaarden is voldaan:
a)
er is een gebrek aan geharmoniseerde normen of gemeenschappelijke specificaties met betrekking tot de relevante essentiële gezondheids- en veiligheidseisen;
```

### eu-machinery-regulation-2023-1230 p-a4925c4bee0b782875a8f1d3 (context by lk-ea2b1591-2682-4971-9af0-46b468fd748c)

```text
“veiligheidscomponent”: fysieke of digitale component, met inbegrip van software, van een product dat binnen het toepassingsgebied van deze verordening valt, die ontworpen of bedoeld is om een veiligheidsfunctie te vervullen en die afzonderlijk in de handel wordt gebracht, waarvan het niet of verkeerd functioneren de veiligheid van personen in gevaar brengt, maar die niet nodig is voor de werking van dat product, of die door gewone componenten kan worden vervangen om dat product te doen werken;
4)
“veiligheidsfunctie”: functie van een beschermende maatregel die ontworpen is om een risico weg te nemen of, indien dat niet mogelijk is, te verminderen, en die, indien zij uitvalt, tot een toename van dat risico zou kunnen leiden;
5)
“hijs- of hefgereedschap”: niet vast met de hijs- of hefmachine verbonden onderdeel of uitrustingsstuk voor het hijsen of heffen van een last dat tussen de machine en de last of op de last zelf wordt aangebracht dan wel bestemd is om een integrerend deel van de last uit te maken en dat afzonderlijk in de handel wordt gebracht, met inbegrip van stroppen en componenten daarvan;
6)
“kettingen”: kettingen die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
7)
“kabels”: kabels die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
8)
“banden”: banden die zijn ontworpen en geproduceerd voor hijs- en hefdoeleinden als onderdeel van hijs- of hefmachines of van hijs- of hefgereedschap;
9)
“verwijderbare mechanische overbrengingsinrichting”: een verwijderbare component voor krachtoverbrenging tussen een machine met eigen aandrijving of een trekker en een andere machine of een verwant product door ze te verbinden bij de eerste vaste aslager; wanneer de inrichting samen met een afscherming in de handel wordt gebracht, moeten de inrichting en de afscherming als één product worden beschouwd;
10)
“niet voltooide machine”: samenstel dat nog geen machine vormt, aangezien het niet zelfstandig een bepaalde toepassing kan realiseren, en dat slechts is bedoeld om te worden ingebouwd in of te worden samengebouwd met andere, al dan niet voltooide, machines of uitrusting om een machine te vormen;
11)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product dat binnen het toepassingsgebied van deze verordening valt, met het oog op distributie of gebruik op de markt van de Unie;
12)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product dat binnen het toepassingsgebied van deze verordening valt;
13)
```

