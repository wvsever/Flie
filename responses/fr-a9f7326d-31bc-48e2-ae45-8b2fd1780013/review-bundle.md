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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at 8201944c3f02412f482c9042d58f23462b14b42b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 8201944c3f02412f482c9042d58f23462b14b42b"
 }
]
```

## lk-a25f170b-2c90-48a5-b773-9ca730bb2c0a

- inputSha256: `bfaad8be8194636d76c09aac313071353576499fdc90c5cc793d0d38fb5505c6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a25f170b-2c90-48a5-b773-9ca730bb2c0a",
 "kind": "obligation",
 "title": "CLP Annex I 1.1.0: supply chain cooperation",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-16b522b7b7ce0d12b6b758a8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen."
  },
  {
   "id": "e2",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-16b522b7b7ce0d12b6b758a8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening."
  }
 ],
 "actor": {
  "text": "Suppliers in a supply chain.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Cooperate on CLP requirements while retaining individual responsibility for marketed products and compliance.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Not a transfer of liability to Flie or a shared database.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-999d4913b9797b9ff332b9ae (context)

```text
Artikel 62
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag volgende op die van haar bekendmaking in het Publicatieblad van de Europese Unie.
De titels II, III en IV zijn voor stoffen van toepassing met ingang van 1 december 2010 en voor mengsels met ingang van 1 juni 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
VOORSCHRIFTEN VOOR DE INDELING EN ETIKETTERING VAN GEVAARLIJKE STOFFEN EN MENGSELS
Deze bijlage bevat de criteria voor de indeling in gevarenklassen en in onderverdelingen daarvan, alsmede nadere bepalingen voor de toepassing van die criteria.
1. DEEL 1: ALGEMENE BEGINSELEN VOOR DE INDELING EN ETIKETTERING
1.0. Definities
Gas: een stof die
i) bij 50 oC een dampspanning heeft van meer dan 300 kPa (absoluut); of
ii) bij 20 oC volledig gasvormig is bij een standaarddruk van 101,3 kPa;
Vloeistof: een stof die of een mengsel dat
i) bij 50 oC een dampspanning heeft van maximaal 300 kPa (3 bar);
ii) bij 20 oC en een standaarddruk van 101,3 kPa niet volledig gasvormig is;
iii) en een smeltpunt of beginsmeltpunt heeft van 20 oC of minder bij een standaarddruk van 101,3 kPa;
Vaste stof: een stof die of een mengsel dat niet beantwoordt aan de definities van vloeistof of gas.
1.1. Indeling van stoffen en mengsels
1.1.0. Samenwerking om aan de voorschriften van deze verordening te voldoen
```

### eu-clp-regulation-1272-2008 p-16b522b7b7ce0d12b6b758a8 (cited, excerpt; full text: grep docs/legal-knowledge/generated/sources/eu-clp-regulation-1272-2008.md)

```text
Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsvoorschriften vastgelegd in deze verordening te voldoen.
Leveranciers in een bedrijfstak mogen samenwerken om de overgangsregelingen bedoeld in artikel 61 voor in de handel gebrachte stoffen en mengsels te beheren.
Leveranciers in een bedrijfstak mogen door middel van de vorming van een netwerk of via andere middelen samenwerken om gegevens en deskundigheid te delen bij de indeling van stoffen en mengsels overeenkomstig Titel II van deze verordening. In dit geval leggen leveranciers in een bedrijfstak de basis waarop indelingsbeslissingen worden genomen volledig vast in documenten en stellen zij de documentatie, samen met de gegevens en informatie waarop de indelingen zijn gebaseerd, ter beschikking van de bevoegde autoriteiten en, op verzoek, aan de handhavingsautoriteiten. Wanneer leveranciers in een bedrijfstak aldus samenwerken, blijft iedere leverancier evenwel volledig verantwoordelijk voor de indeling, etikettering en verpakking van de stoffen en mengsels die hij in de handel brengt, en voor de naleving van alle andere voorschriften van deze verordening.
Het netwerk kan ook worden gebruikt om informatie en beste praktijken uit te wisselen met het oog op vereenvoudiging van de nakoming van de kennisgevingsverplichtingen.
1.1.1. Rol en gebruik van de mening van deskundigen en bepaling van de bewijskracht
1.1.1.1. Indien de criteria niet rechtstreeks op de beschikbare geïnventariseerde informatie kunnen worden toegepast, of indien uitsluitend de in artikel 6, lid 5, bedoelde informatie beschikbaar is, wordt overeenkomstig respectievelijk artikel 9, lid 3, of artikel 9, lid 4, de bewijskracht bepaald met behulp van de mening van deskundigen.
1.1.1.2. Voor de indeling van mengsels kan de mening van deskundigen op een aantal gebieden worden gebruikt, zodat bestaande informatie voor zoveel mogelijk mengsels ter bescherming van de gezondheid van de mens en het milieu kan worden gebruikt. Deskundig advies kan ook nodig zijn bij het interpreteren van gegevens voor de gevarenindeling van stoffen, vooral wanneer er beoordeling van de bewijskracht nodig is.
▼M37
1.1.1.3. Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over het gevaar naast elkaar wordt gelegd, bijvoorbeeld de resultaten van relevante in-vitrotests, relevante gegevens over dieren, ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken, epidemiologische en klinische studies, en goed gedocumenteerde casusverslagen en waarnemingen. Voor stoffen wordt ook de informatie afkomstig uit de categoriebenadering (groeperi
[... 4193 characters after]
```

### eu-clp-regulation-1272-2008 p-098f60dc1bdf30e7d9ec3775 (context)

```text
iii) voor stoffen waarvoor geen specifieke concentratiegrens is bepaald voor de toepasselijke gevarenklasse of onderverdeling daarvan, hetzij in deel 3 van bijlage VI hetzij in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, en wanneer de gevarenklasse of onderverdeling daarvan in Tabel 1.1 wordt genoemd, de toepasselijke algemene ondergrens als genoemd in deze tabel; of
(iv) voor stoffen waarvoor geen specifieke concentratiegrens is bepaald voor de toepasselijke gevarenklasse of onderverdeling daarvan, hetzij in deel 3 van bijlage VI hetzij in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, en wanneer de gevarenklasse of onderverdeling daarvan in Tabel 1.1 niet wordt genoemd, de algemene concentratiegrens voor indeling in de toepasselijke punten van de delen 3, 4 en 5 van deze bijlage.
b) Voor gevaren voor het aquatisch milieu in punt 4.1 van deze bijlage:
i) voor stoffen waarvoor een M-factor is bepaald voor de toepasselijke gevarencategorie in deel 3 van bijlage VI, of in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, de algemene ondergrens in Tabel 1.1, aangepast met behulp van de berekening in punt 4.1 van deze bijlage; of
ii) voor stoffen waarvoor geen M-factor is bepaald voor de toepasselijke gevarencategorie in deel 3 van bijlage VI of in de in artikel 42 bedoelde inventaris van indelingen en etiketteringen, de algemene ondergrens in Tabel 1.1.
▼M19
Tabel 1.1
Algemene ondergrenzen
Gevarenklasse | Algemene ondergrenzen waarmee rekening moet worden gehouden
Acute toxiciteit:
— Categorieën 1, 2 en 3 | 0,1 %
— Categorie 4 | 1 %
Huidcorrosie/-irritatie | 1 % (1)
Ernstig oogletsel/oogirritatie | 1 % (2)
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 3 | 1 % (3)
Aspiratietoxiciteit | 1 %
Gevaarlijk voor het aquatisch milieu
— Acuut, categorie 1 | 0,1 % (4)
— Chronisch, categorie 1 | 0,1 % (4)
— Chronisch, categorieën 2, 3 en 4 | 1 %
```

## lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f

- inputSha256: `10feac5da1df601b83c8733acd5fb30a1942e447cb3326747e6fc7087d7c26e6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a25f1710-2c90-48a5-b773-9ca730bb2c0f",
 "kind": "reference",
 "title": "CLP Annex I 1.4.1: workplace safety conditions for alternative chemical names",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-6ae08652bf14fa74f23b7ef7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor deze stof in de Gemeenschap geen blootstellingsgrens voor de werkplek is vastgesteld"
  },
  {
   "id": "e2",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-6ae08652bf14fa74f23b7ef7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de fabrikant, importeur of downstreamgebruiker kan aantonen dat met het gebruik van een andere chemische naam wordt voldaan aan de eis om voldoende informatie te verstrekken opdat de nodige voorzorgsmaatregelen op het gebied van gezondheid en veiligheid op de werkplek kunnen worden genomen"
  }
 ],
 "actor": {
  "text": "Manufacturer, importer or downstream user seeking alternative chemical name approval.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Check the absence of an EU workplace exposure limit and sufficient workplace safety information as part of the approval criteria.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Additional risk-control and exclusive hazard-category conditions apply; read full Annex I 1.4.1 and Article 24.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-868dfc31b3a11cf9e21e67c9 (context)

```text
b) de in artikel 17 gespecificeerde informatie worden verstrekt op een duurzaam op de fles aangebracht informatieschijfje of -plaatje.
1.3.2. Gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas (LPG)
▼M19
1.3.2.1. Indien propaan, butaan en vloeibaar petroleumgas of een mengsel dat deze stoffen bevat en overeenkomstig de criteria van deze bijlage is ingedeeld, in gesloten navulbare flessen of in niet-navulbare gashouders in de zin van EN 417 op de markt wordt gebracht, waarbij zij alleen vrijkomen voor verbranding (meest recente uitgave van EN 417, inzake „metalen gashouders voor vloeibaar gas (LPG) voor eenmalig gebruik, met of zonder ventiel, voor gebruik met draagbare toestellen — Bouw, inspectie, beproeving en merken”), hoeven deze flessen of houders alleen te worden voorzien van een etiket met het passende pictogram en de gevarenaanduiding en veiligheidsaanbevelingen voor ontvlambaarheid.
▼B
1.3.2.2. Op het etiket behoeft geen informatie over de effecten op de gezondheid van de mens en op het milieu te worden vermeld. In plaats daarvan verstrekt de leverancier de informatie over de effecten op de gezondheid van de mens en op het milieu via het veiligheidsinformatieblad aan downstreamgebruikers of distributeurs.
1.3.2.3. Aan consumenten moet voldoende informatie worden verstrekt om hen in staat te stellen alle nodige maatregelen ter bescherming van de veiligheid en gezondheid te nemen.
1.3.3. Aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld
Met het oog op de toepassing van punt 3.10.4 is voor stoffen of mengsels die overeenkomstig de criteria van de punten 3.10.2 en 3.10.3 zijn ingedeeld, geen etikettering voor dat gevaar vereist wanneer zij in spuitbussen of houders met een vaste verstuiver op de markt worden gebracht.
1.3.4. Metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten
1.3.4.1. Voor metalen in massieve vorm, legeringen, mengsels die polymeren bevatten en mengsels die elastomeren bevatten, is op grond van deze bijlage geen etiket vereist indien zij, ondanks hun indeling als gevaarlijk overeenkomstig de criteria van deze bijlage, in de vorm waarin ze op de markt worden gebracht geen gevaar opleveren voor de gezondheid van de mens bij inademing, opname door de mond of contact met de huid, en evenmin een gevaar voor het aquatisch milieu vormen.
1.3.4.2. In plaats daarvan verstrekt de leverancier deze informatie via het veiligheidsinformatieblad aan downstreamgebruikers en distributeurs.
1.3.5. Ontplofbare stoffen die met het oog op hun explosieve of pyrotechnische eigenschappen op de markt worden gebracht
Ontplofbare stoffen zoals bedoeld in punt 2.1, die met het oog op hun explosieve of pyrotechnische eigenschappen op de markt worden gebracht, worden uitsluitend overeenkomstig de voorschriften voor ontplofbare stoffen geëtiketteerd en verpakt.
▼M12
1.3.6. Stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of voor ernstig oogletsel (categorie 1)
Het gevarenpictogram GHS05 is niet vereist op het etiket van stoffen of mengsels in afgewerkte vorm die zijn verpakt voor gebruik door de consument en zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of voor ernstig oogletsel (categorie 1).
▼M37
1.3.7. Munitie
In het geval van munitie die een stof of mengsel is en die door een vuurwapen wordt afgeschoten, mogen de etiketteringselementen op de tussenverpakking worden aangebracht in plaats van op de binnenverpakking, of, indien er geen tussenverpakking is, op de buitenverpakking.
```

### eu-clp-regulation-1272-2008 p-6ae08652bf14fa74f23b7ef7 (cited)

```text
▼B
1.4. Verzoek tot gebruik van een andere chemische naam
1.4.1. Verzoeken tot gebruik van een andere chemische naam uit hoofde van artikel 24 kunnen alleen worden ingewilligd wanneer
I) voor deze stof in de Gemeenschap geen blootstellingsgrens voor de werkplek is vastgesteld en
II) de fabrikant, importeur of downstreamgebruiker kan aantonen dat met het gebruik van een andere chemische naam wordt voldaan aan de eis om voldoende informatie te verstrekken opdat de nodige voorzorgsmaatregelen op het gebied van gezondheid en veiligheid op de werkplek kunnen worden genomen, en aan de eis dat de risico's die uit de verwerking van het mengsel voortvloeien, kunnen worden beheerst; en tevens
III) de stof uitsluitend in een of meerdere van de volgende gevarencategorieën is ingedeeld:
a) een van de gevarencategorieën vermeld in deel 2 van deze bijlage;
b) acute toxiciteit, categorie 4;
c) huidcorrosie/-irritatie, categorie 2;
d) ernstig oogletsel/oogirritatie, categorie 2;
e) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3;
f) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, categorie 2;
g) gevaar voor het aquatisch milieu, chronisch, categorie 3 of 4.
1.4.2. De keuze van de chemische naam (namen) voor mengsels die voor de geur- of reukstoffensector zijn bestemd
Voor stoffen die in de natuur voorkomen, kan een chemische naam of kunnen chemische namen van het type „etherische olie van …” of „extract van …” worden gebruikt in plaats van de chemische namen van de bestanddelen van die etherische olie of dat extract bedoeld in artikel 18, lid 3, onder b).
1.5. Vrijstelling van de etiketterings- en verpakkingsvoorschriften
▼M37
1.5.1. Vrijstelling van artikel 31 overeenkomstig artikel 29, lid 1
1.5.1.1. Indien artikel 29, lid 1, van toepassing is, kunnen de etiketteringselementen zoals bedoeld in artikel 17 aangebracht worden op een hangkaartje of op een buitenverpakking.
1.5.1.2. Indien punt 1.5.1.1 van toepassing is, staan op het etiket van een binnenverpakking ten minste de gevarenpictogrammen, de signaalwoorden, de in artikel 18, lid 2, bedoelde productidentificatie voor stoffen of de in artikel 18, lid 3, punt a), bedoelde handelsnaam of benaming voor mengsels, alsmede de naam en het telefoonnummer van de leveranciers van de stof of het mengsel vermeld.
```

### eu-clp-regulation-1272-2008 p-3511dbd00ad5bf8f8be37f67 (context)

```text
1.5.2. Vrijstelling van artikel 17 overeenkomstig artikel 29, lid 2
▼B
1.5.2.1. Etikettering van pakketten met een totale inhoud van ten hoogste 125 ml
1.5.2.1.1. De in artikel 17 bedoelde voorschriften inzake etiketteringselementen behoeven wat betreft de gevarenaanduidingen en de voorzorgsmaatregelen verbonden aan de volgende gevarencategorieën niet te worden nageleefd:
a) bij pakketten met een inhoud van ten hoogste 125 ml, wanneer
b) de stof of het mengsel in een of meerdere van de volgende gevarencategorieën is ingedeeld:
1) oxiderende gassen van categorie 1;
2) gassen onder druk
3) ontvlambare vloeistoffen van categorie 2 of 3;
4) ontvlambare vaste stoffen van categorie 1 of 2;
5) zelfontledende stof of mengsel, type C tot en met F;
6) voor zelfverhitting vatbare stof of mengsel van categorie 2
7) stoffen en mengsels die in contact met water ontvlambare gassen van categorie 1, 2 of 3 ontwikkelt;
8) oxiderende vloeistoffen van categorie 2 of 3;
9) oxiderende vaste stoffen van categorie 2 of 3;
10) organische peroxiden, types C tot en met F;
11) acuut toxische stoffen van categorie 4, indien de stoffen of mengsels niet aan het publiek worden aangeboden;
12) irriterend voor de huid, categorie 2;
13) irriterend voor de ogen, categorie 2;
14) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, categorie 2 of 3, indien de stof of het mengsel niet aan het publiek wordt aangeboden;
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec103

- inputSha256: `737d08556f8222b968b9790c20665d54c57597d38c00cb50e6f921003aebf785`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-aa7b0e32-5622-4c61-a901-a426bfdec103",
 "kind": "obligation",
 "title": "REACH Annex XVII Appendix 7: labelling unpackaged asbestos-containing articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6d2ed8c1b0b2e833933b0abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6d2ed8c1b0b2e833933b0abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een stevig op het asbest bevattende voorwerp aangebracht etiket,"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6d2ed8c1b0b2e833933b0abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een stevig aan het voorwerp bevestigde label, of"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-6d2ed8c1b0b2e833933b0abf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een rechtstreekse opdruk op het voorwerp,"
  }
 ],
 "actor": {
  "text": "Actor supplying asbestos-containing articles where that supply is otherwise legally permitted.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Use the prescribed label, securely attached tag or direct marking for unpackaged articles.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Appendix 7 point 4. A notice may be used where listed methods cannot reasonably be applied; verify the full exception and point 3.1. Labelling does not authorize supply or use prohibited by entry 6 or other legislation.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (context)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-6d2ed8c1b0b2e833933b0abf (cited)

```text
van een stevig aan de verpakking bevestigde label, of
—
dient de etikettering rechtstreeks op de verpakking te worden gedrukt.
3.3. Asbest bevattende voorwerpen die uitsluitend in plastic of op soortgelijke wijze zijn verpakt, worden beschouwd als in verpakking aangeboden voorwerpen en dienen overeenkomstig punt 3.2 te worden geëtiketteerd. Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
4.
Etikettering van asbest bevattende voorwerpen die onverpakt worden aangeboden
Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van
—
een stevig op het asbest bevattende voorwerp aangebracht etiket,
—
een stevig aan het voorwerp bevestigde label, of
—
een rechtstreekse opdruk op het voorwerp,
of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
5.
Onverminderd de communautaire voorschriften inzake veiligheid en hygiëne op de arbeidsplaats dienen aan het etiket op het voorwerp dat bij het gebruik kan worden verwerkt of bewerkt, alle veiligheidsvoorschriften te worden toegevoegd die voor het betrokken voorwerp van toepassing kunnen zijn, met name de volgende veiligheidsvoorschriften:
—
werk zo mogelijk in de open lucht of in een goed geventileerde ruimte;
—
bij voorkeur handwerktuigen of werktuigen met lage snelheden gebruiken, die zo nodig zijn voorzien van een geschikte stofvanger. Wanneer werktuigen met hoge snelheden worden gebruikt, moeten deze altijd van een stofvanger zijn voorzien;
```

### eu-reach-regulation-1907-2006 p-539a17e2a2a472051f5a97a5 (context)

```text
—
zo mogelijk vóór het zagen of boren bevochtigen;
—
afval bevochtigen, in een vat doen dat goed wordt gesloten en veilig verwijderen.
6.
De etikettering van een voor huishoudelijk gebruik bestemd voorwerp voor zover dat niet onder punt 5 valt, en bij het gebruik waarvan asbestvezels vrij kunnen komen, moet zo nodig het volgende veiligheidsvoorschrift vermelden: „in geval van slijtage vervangen”.
7.
De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht.
Aanhangsel 8
▼M5
Vermelding 43 — Azokleurstoffen — Lijst van aromatische amines
▼C1
Lijst van aromatische amines
CAS-nummer
Catalogusnummer
EG-nummer
Stoffen
1
92-67-1
612-072-00-6
```

## lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9

- inputSha256: `b7c07069f34810dd94b82786dedd3aea7a966710e0214f6e7c4a3bfd0efe16b4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 20: dibutyltin in public-supply mixtures and articles",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-62c9fc3cd4f824bc6a22ad43",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin."
  }
 ],
 "actor": {
  "text": "User of DBT compounds in mixtures or articles intended for public supply.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the specified restriction on use of DBT compounds for public-supply mixtures and articles.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Intended for supply to the general public.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "After 1 January 2012.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Greater than the equivalent of 0.1% tin by weight.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 20 point 5(a). Read points 5(b)–(d), including legacy exceptions and expired transitions; not an unrestricted prohibition on all professional-use sealants.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (context)

```text
— voor steunmuren;
— voor telefoon- en elektriciteitspalen;
— als ondergrondse dwarsliggers;
c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;
d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:
— voor de woningbouw, ongeacht het doel;
— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;
— in zee;
— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);
— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie.
5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur.
6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:
— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;
— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden.
7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht.
20. Organische tinverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide in los gebonden aangroeiwerende verf.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
```

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (cited)

```text
a) alle vaartuigen, ongeacht hun lengte, bedoeld voor gebruik op volle zee, in kustgebieden, in estuaria, op binnenwateren of op meren;
b) fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
c) alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
3. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water. ►M6
4. Trigesubstitueerde organische tinverbindingen:
a) Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 juli 2010 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
5. Dibutyltin (DBT)-verbindingen:
a) Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen en mengsels die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
c) Bij wijze van afwijking zijn de punten a) en b) tot 1 januari 2015 niet van toepassing op de volgende voorwerpen en mengsels bestemd voor levering aan het grote publiek:
— eencomponent- en tweecomponentenkamertemperatuurvulcanisatiekit (RTV-1- en RTV-2-kit) en kleefstoffen,
— verf en coatings die DBT-verbindingen als katalysator bevatten, wanneer toegepast op voorwerpen,
— profielen van zachte polyvinylchloride (pvc), op zich alleen of gecoëxtrudeerd met harde pvc,
— weefsels gecoat met pvc bevattende DBT-verbindingen als stabilisator, wanneer bedoeld voor toepassingen buitenshuis,
— regenwaterbuizen, afvoergoten en hulpstukken voor gebruik buiten, alsook dakbedekkings- en gevelbekledingsmateriaal.
d) Bij wijze van afwijking zijn de punten a) en b) niet van toepassing op materialen en voorwerpen die onder Verordening (EG) nr. 1935/2004 vallen.
6. Dioctyltin (DOT)-verbindingen:
a) Dioctyltin (DOT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in de volgende voorwerpen, bestemd voor levering aan of gebruik door het grote publiek, wanneer de concentratie in het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin:
— textielartikelen bestemd om in aanraking te komen met de huid,
```

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (context)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
```

## lk-b97afcc0-c648-45ab-805f-ec4470ff4887

- inputSha256: `23f6f5db34415c31cd424841e66f496649bf3226d5a8fca8332ad4c0ba5cfe1e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b97afcc0-c648-45ab-805f-ec4470ff4887",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 54: DEGME in consumer coatings and cleaning products",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-69f8d5c827be5c21503d2891",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek."
  }
 ],
 "actor": {
  "text": "Supplier placing DEGME-containing products on the market for general-public supply.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Restrict DEGME in the specified paints, paint strippers, cleaning products, self-shining emulsions and floor sealants.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "After 27 June 2010.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least 0.1% by weight.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 54, CAS 111-77-3. Not a blanket professional-use restriction; assess separate product requirements.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (context)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (cited)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-ef6554e9eb4b976cda3379ce (context)

```text
EG-nr. 247-714-0
inclusief de volgende afzonderlijke isomeren:
a) 4,4’-methyleendifenyldiisocyanaat:
CAS-nr. 101-68-8
EG-nr. 202-966-0
b) 2,4’-methyleendifenyldiisocyanaat:
CAS-nr. 5873-54-1
EG-nr. 227-534-9
c) 2,2’-methyleendifenyldiisocyanaat:
CAS-nr. 2536-05-2
EG-nr. 219-799-4 ◄
1. Mag na 27 december 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van mengsels die bestemd zijn voor levering aan het grote publiek, tenzij de leveranciers er vóór het in de handel brengen voor zorgen dat de verpakking:
a) beschermende handschoenen bevat die aan de vereisten van Richtlijn 89/686/EEG van de Raad (*9) voldoen;
b) onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels voorzien is van de volgende, zichtbare, leesbare en onuitwisbare vermelding:
„— Bij personen die al voor diisocyanaten gesensibiliseerd zijn, kunnen bij gebruik van dit product allergische reacties optreden.
— Personen die lijden aan astma, eczeem of huidproblemen, moeten contact met dit product, inclusief huidcontact, vermijden.
— Dit product niet bij slechte ventilatie gebruiken, tenzij een beschermend masker met een geschikte gasfilter (type A1 overeenkomstig norm EN 14387) wordt gedragen.”
2. Punt 1, onder a), geldt niet voor smeltlijmen.
57. Cyclohexaan
CAS-nr. 110-82-7
```

## lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130

- inputSha256: `5a5fc096386f06c0a13b863c410658302f1046039fb1ccb6574a0037f31bb24b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130",
 "kind": "prohibition",
 "title": "REACH Annex XVII entry 55: DEGBE consumer aerosol paints and cleaners",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-69f8d5c827be5c21503d2891",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-69f8d5c827be5c21503d2891",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek."
  }
 ],
 "actor": {
  "text": "Supplier of DEGBE-containing aerosol spray paints or cleaners for general-public supply.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the initial and subsequent placing-on-market restrictions.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "First placing on the market after 27 June 2010.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "Subsequent placing on the market after 27 December 2010.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least 3% by weight.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 55 points 1–2. Distinguish the label requirement for other paints in point 3 and professional-use scope.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (context)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (cited)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-ef6554e9eb4b976cda3379ce (context)

```text
EG-nr. 247-714-0
inclusief de volgende afzonderlijke isomeren:
a) 4,4’-methyleendifenyldiisocyanaat:
CAS-nr. 101-68-8
EG-nr. 202-966-0
b) 2,4’-methyleendifenyldiisocyanaat:
CAS-nr. 5873-54-1
EG-nr. 227-534-9
c) 2,2’-methyleendifenyldiisocyanaat:
CAS-nr. 2536-05-2
EG-nr. 219-799-4 ◄
1. Mag na 27 december 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van mengsels die bestemd zijn voor levering aan het grote publiek, tenzij de leveranciers er vóór het in de handel brengen voor zorgen dat de verpakking:
a) beschermende handschoenen bevat die aan de vereisten van Richtlijn 89/686/EEG van de Raad (*9) voldoen;
b) onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels voorzien is van de volgende, zichtbare, leesbare en onuitwisbare vermelding:
„— Bij personen die al voor diisocyanaten gesensibiliseerd zijn, kunnen bij gebruik van dit product allergische reacties optreden.
— Personen die lijden aan astma, eczeem of huidproblemen, moeten contact met dit product, inclusief huidcontact, vermijden.
— Dit product niet bij slechte ventilatie gebruiken, tenzij een beschermend masker met een geschikte gasfilter (type A1 overeenkomstig norm EN 14387) wordt gedragen.”
2. Punt 1, onder a), geldt niet voor smeltlijmen.
57. Cyclohexaan
CAS-nr. 110-82-7
```

## lk-8d942c69-f078-437f-90b2-a2e4adebe345

- inputSha256: `7c7363e9dd2217f8373a0e188ff177371a52d2423678f84d9d2b8f4f01867b37`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8d942c69-f078-437f-90b2-a2e4adebe345",
 "kind": "obligation",
 "title": "REACH Annex XVII entry 55: DEGBE non-spray paint warning",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-69f8d5c827be5c21503d2891",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-69f8d5c827be5c21503d2891",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "„Niet gebruiken in verfspuitapparatuur”."
  }
 ],
 "actor": {
  "text": "Supplier of covered non-spray paints for public supply.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Ensure the required warning against use in spray painting equipment appears on the package, visible, legible and indelible.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "At least 3% DEGBE by weight.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Entry 55 point 3. Read the complete pre-market labelling requirement and historical deadline; other classification, packaging and labelling obligations remain.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (context)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (cited)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-ef6554e9eb4b976cda3379ce (context)

```text
EG-nr. 247-714-0
inclusief de volgende afzonderlijke isomeren:
a) 4,4’-methyleendifenyldiisocyanaat:
CAS-nr. 101-68-8
EG-nr. 202-966-0
b) 2,4’-methyleendifenyldiisocyanaat:
CAS-nr. 5873-54-1
EG-nr. 227-534-9
c) 2,2’-methyleendifenyldiisocyanaat:
CAS-nr. 2536-05-2
EG-nr. 219-799-4 ◄
1. Mag na 27 december 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van mengsels die bestemd zijn voor levering aan het grote publiek, tenzij de leveranciers er vóór het in de handel brengen voor zorgen dat de verpakking:
a) beschermende handschoenen bevat die aan de vereisten van Richtlijn 89/686/EEG van de Raad (*9) voldoen;
b) onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels voorzien is van de volgende, zichtbare, leesbare en onuitwisbare vermelding:
„— Bij personen die al voor diisocyanaten gesensibiliseerd zijn, kunnen bij gebruik van dit product allergische reacties optreden.
— Personen die lijden aan astma, eczeem of huidproblemen, moeten contact met dit product, inclusief huidcontact, vermijden.
— Dit product niet bij slechte ventilatie gebruiken, tenzij een beschermend masker met een geschikte gasfilter (type A1 overeenkomstig norm EN 14387) wordt gedragen.”
2. Punt 1, onder a), geldt niet voor smeltlijmen.
57. Cyclohexaan
CAS-nr. 110-82-7
```

## lk-2b49305b-14a3-4b88-ac5b-1e5522c30475

- inputSha256: `ca5766b3296e6fc440a1c430f8a8e396b3fe85db01b075b204d5b4a40c20396b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-2b49305b-14a3-4b88-ac5b-1e5522c30475",
 "kind": "exception",
 "title": "REACH Annex XVII entry 70: silicone polymer residues in sealants and adhesives",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-b4224420f6ce9f66bd090de3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-b4224420f6ce9f66bd090de3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;"
  }
 ],
 "actor": {
  "text": "Suppliers assessing point 1(c) for mixtures containing D4, D5 or D6 as silicone-polymer residues.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Apply the specific point 6(a) marketing derogation only when its residue, use and concentration conditions are met.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Use for adhesion, sealing, gluing or casting; substances present as residues of silicone polymers.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "At most 1% by weight of each relevant substance in the mixture.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Entry 70 point 6(a). Read main restriction, dates and remaining exceptions. Protective coatings and adhesion promoters have distinct limits. This is not a blanket exemption for silicone products.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-f27dd164c2fa87bfd0bcd634 (context)

```text
a) als stof als zodanig,
b) als bestanddeel van andere stoffen, of
c) in mengsels,
in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent van de desbetreffende stof na 6 juni 2026.
2. Mag niet worden gebruikt als oplosmiddel voor het chemisch reinigen van textiel, leder en bont na 6 juni 2026.
3. In afwijking daarvan:
a) is punt 1, c), voor D4 en D5 in afwasbare cosmetische producten van toepassing na 31 januari 2020.
Voor de toepassing van dit punt worden onder “afwasbare cosmetische producten” cosmetische producten verstaan zoals gedefinieerd in artikel 2, lid 1, punt a), van Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad (*30) die onder normale gebruiksomstandigheden na het aanbrengen met water worden verwijderd;
b) is punt 1 voor alle andere dan de in punt 3, a), genoemde cosmetische producten van toepassing na 6 juni 2027;
c) is punt 1 voor hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28) en in artikel 1, lid 2, van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) van toepassing na 6 juni 2031;
d) is punt 1 voor geneesmiddelen zoals gedefinieerd in artikel 1, punt 2, van Richtlijn 2001/83/EC en voor diergeneesmiddelen, zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2019/6 (*24) van toepassing na 6 juni 2031;
e) zijn de punten 1 en 2 voor D5 als oplosmiddel voor het chemisch reinigen van textiel, leder en bont van toepassing na 6 juni 2034.
4. Bij wijze van afwijking is punt 1 niet van toepassing op:
a) het in de handel brengen van D4, D5 en D6 voor de volgende industriële toepassingen:
— als monomeer bij de productie van siliconenpolymeer;
— als tussenproduct bij de productie van andere siliciumproducten;
— als monomeer bij polymerisatie;
— bij de formulering of (her)verpakking van mengsels;
— bij de vervaardiging van voorwerpen;
— bij de behandeling van niet-metalen oppervlakken;
```

### eu-reach-regulation-1907-2006 p-b4224420f6ce9f66bd090de3 (cited)

```text
b) het in de handel brengen van D5 en D6 voor gebruik als hulpmiddelen, zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor de behandeling en verzorging van littekens en wonden, het voorkomen van wonden en de verzorging van stoma’s;
c) het in de handel brengen van D5 voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten;
d) het in de handel brengen van D4, D5 en D6 voor gebruik als laboratoriumreagens bij onderzoeks- en ontwikkelingsactiviteiten die onder gecontroleerde omstandigheden worden uitgevoerd.
5. Bij wijze van afwijking is punt 1, b), niet van toepassing op het in de handel brengen van D4, D5 en D6:
— als bestanddeel van een siliconenpolymeer als stof als zodanig;
— als bestanddeel van een siliconenpolymeer in een mengsel waarvoor een vrijstelling krachtens punt 6 geldt.
6. Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:
a) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;
b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);
c) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 en in artikel 1, lid 2, van Verordening (EU) 2017/746, anders dan de in punt 6, d), genoemde hulpmiddelen;
d) D5 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor het maken van tandafdrukken;
e) D4 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent in het mengsel, of D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als silicone inlegzolen voor paarden, of als hoefijzers;
f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;
g) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij 3D-printen;
h) D5 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 3 gewichtsprocent in het mengsel, voor snelle prototyping en het maken van gietvormen, of hoogwaardige toepassingen met stabilisering met behulp van kwartsvulstof;
i) D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik bij tampondruk of de vervaardiging van druktampons;
j) D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van het mengsel, voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten.
7. Bij wijze van afwijking zijn de punten 1 en 2 niet van toepassing op het in de handel brengen voor gebruik, of op het gebruik, van D5 als oplosmiddel voor de chemische reiniging van textiel, leder en bont in strikt gecontroleerde gesloten systemen met recycling of verbranding van het reinigingsoplosmiddel.
▼M47
71. 1-methyl-2-pyrrolidon
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

## lk-10d23dc9-257e-4ab8-82bb-452efd09c37e

- inputSha256: `83f2cfc5e931dc450c90c84622b802b6c39cab573791441cebd9bbaaa0150f28`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-10d23dc9-257e-4ab8-82bb-452efd09c37e",
 "kind": "obligation",
 "title": "REACH Article 37(2) — distributors forward identified-use information",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e5eba2ac8f73340b35fe4a69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen."
  }
 ],
 "actor": {
  "text": "Distributor receiving downstream-use information under Article 37(2).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Forward that information to the preceding actor or distributor in the supply chain.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Information communicated by a downstream user to make a use identified under Article 37(2).",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Distinguish a distributor's forwarding duty from the downstream user's alternatives of preparing an exposure scenario or passing information upstream.",
  "Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (context)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (cited)

```text
Artikel 37
Beoordeling van de chemische veiligheid door downstreamgebruikers en verplichting om risicobeperkende maatregelen vast te stellen, toe te passen en aan te bevelen
1.
Downstreamgebruikers of distributeurs mogen informatie verstrekken om te helpen bij de opstelling van een registratie.
2.
Elke downstreamgebruiker heeft het recht een bepaald gebruik, minimaal in de vorm van de beknopte algemene beschrijving van het gebruik, schriftelijk (op papier of elektronisch) aan de fabrikant, importeur, downstreamgebruiker of distributeur die hem een stof als zodanig of in een ►M3 mengsel ◄ levert, mee te delen teneinde er een geïdentificeerd gebruik van te maken. Bij het meedelen van een gebruik verstrekt hij voldoende informatie om de fabrikant, importeur of downstreamgebruiker die de stof heeft geleverd, in staat te stellen een blootstellingsscenario of in voorkomend geval een gebruiks- en blootstellingscategorie, voor dit gebruik op te stellen in het kader van de chemischeveiligheidsbeoordeling door de fabrikant, importeur of downstreamgebruiker.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen. Downstreamgebruikers die deze informatie ontvangen, kunnen een blootstellingsscenario voor de geïdentificeerde vorm(en) van gebruik opstellen, of de informatie doorgeven aan de vorige actor in de toeleveringsketen.
3.
Voor geregistreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan de verplichtingen van artikel 14 voordat hij de stof als zodanig of in een ►M3 mengsel ◄ levert aan de downstreamgebruiker die het in lid 2 van dit artikel bedoelde verzoek doet, mits het verzoek ten minste een maand voor de levering is gedaan, of binnen een maand na het verzoek indien dat later is.
Voor geleidelijk geïntegreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan dit verzoek en aan de verplichtingen van artikel 14 voor het verstrijken van de toepasselijke in artikel 23 gestelde termijn, mits de downstreamgebruiker zijn verzoek ten minste twaalf maanden voor die uiterste termijn doet.
Indien de fabrikant, importeur of downstreamgebruiker na beoordeling van het gebruik overeenkomstig artikel 14 niet in staat is het om redenen van bescherming van de gezondheid van de mens of van het milieu als een geïdentificeerd gebruik op te nemen, deelt hij onverwijld schriftelijk aan het Agentschap en de downstreamgebruiker de reden(en) voor dat besluit mee en verstrekt hij downstreamgebruikers de stof niet zonder de redenen op te nemen in de in artikel 31 of 32 bedoelde informatie. De fabrikant of importeur vermeldt dit gebruik in bijlage VI, punt 3.7, in zijn bijwerking van de registratie overeenkomstig artikel 22, lid 1, onder d).
4.
De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden.
De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:
a)
het is niet verplicht, overeenkomstig artikel 31, bij de stof of het ►M3 mengsel ◄ een veiligheidsinformatieblad te verstrekken;
b)
zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;
c)
de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;
```

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (context)

```text
d)
door de downstreamgebruiker wordt een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat die beschreven zijn in het aan hem in het veiligheidsinformatieblad verstrekte blootstellingsscenario;
e)
de stof komt in een ►M3 mengsel ◄ voor in een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2;
f)
de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu.
5.
Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:
a)
de aan hem verstrekte veiligheidsinformatiebladen; of
b)
zijn eigen chemischeveiligheidsbeoordeling;
c)
enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt.
6.
Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst. Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen.
7.
Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn.
8.
Het overeenkomstig lid 4 van dit artikel opgestelde chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit de in artikel 14, lid 5, vermelde vormen van eindgebruik.
```

## lk-5d35064e-2b47-4a05-acf5-fdb41a622858

- inputSha256: `c6c4d7af7e82432b5dfcc96df585e8d51b437ea8cf9dc516fe77566bfcd1ab92`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5d35064e-2b47-4a05-acf5-fdb41a622858",
 "kind": "exception",
 "title": "REACH Annex XVII entry 78: permanent solid matrix microplastic derogation",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-123c1935d833eee4dae1289c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e33c728e8a70ef1a66119cc8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen."
  }
 ],
 "actor": {
  "text": "Suppliers assessing point 1 for synthetic polymer microparticles.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Apply the point 5(c) derogation only for microparticles permanently incorporated in a solid matrix during intended end use.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Permanent incorporation during intended end use.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Entry 78 point 5(c). Read point 8 instructions and applicable supplier reporting in point 12; this does not remove all information obligations. Do not infer permanent incorporation from construction-product category alone.",
  "Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (context)

```text
2. Mogen na 6 augustus 2027 niet in de handel worden gebracht in wegvoertuigen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde in het interieur van die voertuigen hoger is dan 0,062 mg/m3.
De eerste alinea is niet van toepassing op:
a) wegvoertuigen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij de formaldehydeconcentratie in het interieur van die voertuigen leidt tot blootstelling van het grote publiek;
b) tweedehandsvoertuigen.
▼M75
78. Synthetische polymeermicrodeeltjes:
vaste polymeren die aan beide volgende voorwaarden voldoen:
a) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;
b) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:
i) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;
ii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3.
De volgende polymeren zijn van deze omschrijving uitgesloten:
a) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;
b) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;
c) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;
d) polymeren zonder koolstofatomen in hun chemische structuur.
1. ►C14 Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer. ◄
2. Voor de toepassing van deze vermelding wordt verstaan onder:
a) “deeltje”: een miniem stukje materiaal, met uitzondering van afzonderlijke moleculen, met afgebakende fysieke grenzen;
b) “vaste stof”: een stof of mengsel anders dan een vloeistof of een gas;
```

### eu-reach-regulation-1907-2006 p-123c1935d833eee4dae1289c (cited)

```text
c) “gas”: een stof die of een mengsel dat bij 50 °C een (absolute) dampspanning van meer dan 300 kPa heeft, of volledig gasvormig is bij 20 °C en een standaarddruk van 101,3 kPa;
d) “vloeistof”: een stof die of een mengsel dat aan een van de volgende voorwaarden voldoet:
i) de stof of het mengsel heeft bij 50 °C een dampspanning van ten hoogste 300 kPa, is niet volledig gasvormig bij 20 °C en een standaarddruk van 101,3 kPa en heeft een smeltpunt of beginsmeltpunt van 20 °C of minder bij een standaarddruk van 101,3 kPa;
ii) de stof of het mengsel voldoet aan de criteria van norm D4359-90 (standaardtestmethode om te bepalen of een materiaal een vloeistof of een vaste stof is) van de ASTM (American Society for Testing and Materials);
iii) de stof of het mengsel voldoet aan de vloeibaarheidstest (penetrometertest) zoals beschreven in deel 2, hoofdstuk 2.3.4, van bijlage A bij de op 30 september 1957 te Genève gesloten Europese Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR);
e) “make-upproduct”: elke stof die of elk mengsel dat bestemd is om in contact te worden gebracht met specifieke uiterlijke delen van het menselijke lichaam, namelijk de opperhuid, de wenkbrauwen en de wimpers, met als enige of voornaamste doel om het voorkomen daarvan te wijzigen.
3. Indien de concentratie van de synthetische polymeermicrodeeltjes waarop deze vermelding betrekking heeft, niet met behulp van de beschikbare analysemethoden of de begeleidende documentatie kan worden vastgesteld om na te gaan of aan de in punt 1 bedoelde concentratiegrens wordt voldaan, worden alleen deeltjes van ten minste de volgende grootte in aanmerking genomen:
a) 0,1 μm voor elke afmeting, voor deeltjes waarvan alle afmetingen gelijk zijn aan of kleiner zijn dan 5 mm;
b) 0,3 μm in de lengte, voor deeltjes met een lengte gelijk aan of kleiner dan 15 mm en een lengte-diameterverhouding van meer dan 3.
4. Punt 1 is niet van toepassing op het in de handel brengen van:
a) ►C14 synthetische polymeermicrodeeltjes, als zodanig of in mengsels, bestemd om te worden gebruikt op industrielocaties; ◄ ►M85
b) “geneesmiddelen” zoals gedefinieerd in Richtlijn 2001/83/EG+ of “diergeneesmiddelen” zoals gedefinieerd in Verordening (EU) 2019/6; (*25) ◄
c) EU-bemestingsproducten die binnen het toepassingsgebied van Verordening (EU) 2019/1009 van het Europees Parlement en de Raad (*25) vallen;
d) levensmiddelenadditieven die binnen het toepassingsgebied van Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad (*26) vallen;
e) hulpmiddelen voor in-vitrodiagnostiek, met inbegrip van hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) vallen;
f) levensmiddelen in de zin van artikel 2 van Verordening (EG) nr. 178/2002 die niet onder punt d) van dit punt vallen, en diervoeders zoals gedefinieerd in artikel 3, punt 4, van die verordening; ►M85
g) synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder; ◄
5. ►C14 Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels: ◄
a) synthetische polymeermicrodeeltjes die met technische middelen zijn ingesloten, zodat het vrijkomen ervan in het milieu bij gebruik overeenkomstig de gebruiksaanwijzing tijdens het beoogde eindgebruik worden voorkomen;
b) synthetische polymeermicrodeeltjes waarvan de fysische eigenschappen tijdens het beoogde eindgebruik permanent zodanig zijn gewijzigd dat het polymeer niet langer onder het toepassingsgebied van deze vermelding valt;
```

### eu-reach-regulation-1907-2006 p-e33c728e8a70ef1a66119cc8 (context)

```text
c) synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen.
6. Punt 1 is als volgt van toepassing op de volgende vormen van gebruik:
a) met ingang van 17 oktober 2029 voor synthetische polymeermicrodeeltjes voor gebruik bij de inkapseling van geurstoffen;
b) met ingang van 17 oktober 2027 voor “producten die worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), a), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder punt a) hierboven vallen of synthetische polymeermicrodeeltjes bevatten voor gebruik als schuurmiddel, d.w.z. om mee te exfoliëren, te polijsten of schoon te maken (“microkorrels”);
c) met ingang van 17 oktober 2035 voor lipproducten zoals gedefinieerd in punt 1), e), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, nagelproducten zoals gedefinieerd in punt 1), g), van de inleiding bij de bijlagen II tot en met VI bij die verordening, en make-upproducten die binnen het toepassingsgebied van die verordening vallen, tenzij die producten onder de punten a) of b) hierboven vallen of microkorrels bevatten;
d) met ingang van 17 oktober 2029 voor “producten die niet worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), b), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder de punten a) of c) hierboven vallen;
e) met ingang van 17 oktober 2028 voor detergentia, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EG) nr. 648/2004, boenwas, poetsmiddelen en luchtverzorgingsproducten, tenzij die producten onder punt a) hierboven vallen of microkorrels bevatten;
f) met ingang van 17 oktober 2029 voor “hulpmiddelen” binnen het toepassingsgebied van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28), tenzij die hulpmiddelen microkorrels bevatten;
g) met ingang van 17 oktober 2028 voor “bemestingsproducten”, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/1009, die niet binnen het toepassingsgebied van die verordening vallen;
h) met ingang van 17 oktober 2031 voor gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad (*29) en zaden die met dergelijke middelen zijn behandeld, en voor biociden zoals gedefinieerd in artikel 3, lid 1, punt a), van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23);
i) met ingang van 17 oktober 2028 voor producten voor landbouw- en tuinbouwtoepassingen die niet onder de punten g) of h) vallen;
j) met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren.
7. Met ingang van 17 oktober 2025 verstrekken leveranciers van synthetische polymeermicrodeeltjes als bedoeld in punt 4, a), de volgende informatie:
a) aanwijzingen voor het gebruik en de verwijdering waarin aan industriële downstreamgebruikers wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen;
b) de volgende verklaring: “De geleverde synthetische polymeermicrodeeltjes zijn onderworpen aan de voorwaarden zoals vastgesteld in vermelding 78 van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad.”;
c) de informatie over de hoeveelheid of, in voorkomend geval, de concentratie van synthetische polymeermicrodeeltjes in de stof of het mengsel;
d) algemene informatie over de identiteit van de polymeren in de stof of het mengsel die fabrikanten, industriële downstreamgebruikers en andere leveranciers in staat stelt te voldoen aan hun verplichtingen uit hoofde van de punten 11 en 12.
8. Met ingang van 17 oktober 2026 voor leveranciers van de in punt 4, e), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, en met ingang van 17 oktober 2025 voor leveranciers van de in punt 4, d), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten, verstrekken de genoemde leveranciers aanwijzingen voor het gebruik en de verwijdering waarin aan professionele gebruikers en het grote publiek wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen.
9. Van 17 oktober 2031 tot 16 oktober 2035 verstrekken leveranciers van de in punt 6, c), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, de volgende verklaring: “Dit product bevat microplastics.”. Op producten die vóór 17 oktober 2031 in de handel zijn gebracht, hoeft die verklaring echter niet te worden weergegeven tot 17 december 2031.
10. De tekst of de pictogrammen worden aangebracht op het etiket, de verpakking of de bijsluiter van de producten die synthetische polymeermicrodeeltjes bevatten of, wat de informatie in lid 7 betreft, op het veiligheidsinformatieblad. Naast de tekst of pictogrammen kunnen leveranciers een digitaal instrument aanbieden dat toegang geeft tot een elektronische versie van die informatie.
```

### eu-reach-regulation-1907-2006 p-27ef2485901c509918e177bb (context)

```text
Indien overeenkomstig de punten 7, 8 en 9 aanwijzingen voor het gebruik en de verwijdering worden verstrekt in de vorm van een tekst, moeten deze worden opgesteld in de officiële talen van de lidstaten waar de stof of het mengsel in de handel wordt gebracht, tenzij de betrokken lidstaten anders bepalen.
11. Met ingang van 2026, voor fabrikanten en industriële downstreamgebruikers van synthetische polymeermicrodeeltjes in de vorm van pellets, vlokken en poeders die als grondstof voor de productie van kunststoffen op industrielocaties worden gebruikt, en, met ingang van 2027, voor andere fabrikanten van synthetische polymeermicrodeeltjes en andere industriële downstreamgebruikers die synthetische polymeermicrodeeltjes op industrielocaties gebruiken, dienen de genoemde fabrikanten uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van het gebruik van synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar;
b) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, algemene informatie over de identiteit van de gebruikte polymeren;
c) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, a), vastgestelde afwijking.
12. Met ingang van 2027 dienen leveranciers van de in punt 4, b), d) en e), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten en die voor het eerst in de handel worden gebracht voor professionele gebruikers en het grote publiek, uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar in de handel zijn gebracht;
b) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, algemene informatie over de identiteit van de polymeren die in het voorafgaande kalenderjaar in de handel zijn gebracht;
c) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, b), d) of e), of punt 5, a), b) of c), vastgestelde afwijking of afwijkingen.
13. Het Agentschap stelt de krachtens de punten 11 en 12 ingediende informatie ter beschikking van de lidstaten.
14. Fabrikanten en industriële downstreamgebruikers van producten die synthetische polymeermicrodeeltjes bevatten, verstrekken aan de bevoegde autoriteiten op hun verzoek specifieke informatie over de identiteit van de polymeren die onder deze vermelding vallen en over de functie van die polymeren in de producten. De specifieke informatie over de identiteit van de polymeren moet toereikend zijn om polymeren ondubbelzinnig te identificeren en omvat ten minste de in de punten 2.1 tot en met 2.2.3 en de punten 2.3.5, 2.3.6 en 2.3.7 van bijlage VI bedoelde informatie bevatten, indien van toepassing.
Indien de informatie niet beschikbaar is voor industriële downstreamgebruikers, vragen zij deze binnen zeven dagen na ontvangst van het verzoek van de bevoegde autoriteiten op bij hun leverancier en stellen zij de autoriteiten onverwijld in kennis van het feit dat zij de informatie hebben opgevraagd.
Na ontvangst van het in de tweede alinea bedoelde verzoek verstrekken de leveranciers de gevraagde informatie binnen 30 dagen aan de industriële downstreamgebruiker of rechtstreeks aan de bevoegde autoriteit die erom had verzocht.
Wanneer de leverancier de informatie aan de industriële downstreamgebruiker verstrekt, zendt de industriële downstreamgebruiker die informatie onverwijld door naar de bevoegde autoriteiten.
Wanneer de leverancier de informatie rechtstreeks aan de autoriteiten verstrekt, stelt hij de betrokken industriële downstreamgebruiker daarvan onverwijld in kennis.
15. Fabrikanten, importeurs en industriële downstreamgebruikers van producten die polymeren bevatten waarvan wordt beweerd dat zij wegens de afbreekbaarheid of oplosbaarheid ervan zijn uitgesloten van de indeling als synthetische polymeermicrodeeltjes, verstrekken de bevoegde autoriteiten op hun verzoek onverwijld informatie waaruit blijkt dat die polymeren afbreekbaar zijn overeenkomstig aanhangsel 15 of oplosbaar zijn overeenkomstig aanhangsel 16, naargelang het geval.
16. Punt 1 is niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes, als zodanig of in mengsels, die vóór 17 oktober 2023 in de handel zijn gebracht.
De eerste alinea is echter niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes voor de in punt 6 vermelde toepassingen.
```

