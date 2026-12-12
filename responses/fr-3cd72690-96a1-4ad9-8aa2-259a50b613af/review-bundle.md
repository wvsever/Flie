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
  "seconds": 76.7,
  "detail": "run by the remote factory executor at d6d9fa18af05978ecbda3c087d79506221d20627"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at d6d9fa18af05978ecbda3c087d79506221d20627"
 }
]
```

## lk-ef496290-482c-45ee-a93f-370c657108b8

- inputSha256: `a053c292046ea3c763d502cd0531319c21b1534cb7ce24121bbf08abd98a908c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ef496290-482c-45ee-a93f-370c657108b8",
 "kind": "obligation",
 "title": "CPR Article 26: own-brand importer or distributor",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-d1512e4a32292b17e4d355bd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Importeurs of distributeurs worden voor de toepassing van deze verordening beschouwd als een fabrikant en moeten voldoen aan de verplichtingen van de fabrikant op grond van artikel 22 wanneer:"
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-d1512e4a32292b17e4d355bd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zij een product onder hun eigen naam of merknaam in de handel brengen;"
  }
 ],
 "actor": {
  "text": "Importer or distributor",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Treated as a manufacturer and must meet Article 22 obligations.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Placing a product on the market under its own name or brand.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.",
  "Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-3eda4c6eea7433151e5a475c (context)

```text
Artikel 25
Verplichtingen van distributeurs
1. Distributeurs die producten op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de voorschriften van deze verordening.
2. Alvorens een product op de markt aan te bieden, controleren distributeurs of:
a)
het product indien vereist voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
b)
het product indien vereist vergezeld gaat van een prestatie- en conformiteitsverklaring, dan wel of de verklaring beschikbaar is overeenkomstig artikel 16, lid 2;
c)
het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie overeenkomstig artikel 22, lid 6, in een taal die de eindgebruikers in de lidstaat waar het product op de markt zal worden aangeboden, gemakkelijk kunnen begrijpen;
d)
de fabrikant en de importeur aan de eisen van artikel 22, leden 5 en 7, respectievelijk artikel 24, lid 6, hebben voldaan.
3. De distributeur toont de klanten voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Indien een distributeur van mening is of redenen heeft om aan te nemen dat een product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, biedt de distributeur het product niet op de markt aan zolang het niet conform de bijgevoegde prestatie- en conformiteitsverklaring is en niet aan de andere toepasselijke voorschriften van deze verordening voldoet. Wanneer het product een risico vertoont, brengt de distributeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteiten daarvan op de hoogte.
5. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de distributeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit van het product met zijn aangegeven prestaties en de naleving van andere toepasselijke voorschriften van deze verordening niet in het gedrang brengen.
6. Een distributeur die van mening is of redenen heeft om aan te nemen dat een door hem op de markt aangeboden product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, zorgt ervoor dat de nodige corrigerende maatregelen worden genomen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengt de distributeur bovendien de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk op de hoogte, waarbij hij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen gedetailleerd beschrijft.
```

### eu-construction-products-regulation-2024-3110 p-d1512e4a32292b17e4d355bd (cited)

```text
Artikel 26
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
1. Importeurs of distributeurs worden voor de toepassing van deze verordening beschouwd als een fabrikant en moeten voldoen aan de verplichtingen van de fabrikant op grond van artikel 22 wanneer:
a)
zij een product onder hun eigen naam of merknaam in de handel brengen;
b)
zij een product opzettelijk zodanig wijzigen of wanneer het product onopzettelijk zodanig wordt gewijzigd dat de conformiteit met de prestatie- en conformiteitsverklaring dan wel met de eisen van deze verordening of de eisen die overeenkomstig deze verordening zijn vastgesteld, in het gedrang kan komen;
c)
zij een product op de markt aanbieden met een aangegeven gebruik dat verschilt van het aangegeven gebruik dat de fabrikant in het beoordelings- en verificatieproces heeft aangegeven;
d)
zij voor het product kenmerken vermelden die afwijken van de door de fabrikant aangegeven kenmerken, of
e)
zij ervoor kiezen de rol van fabrikant op zich te nemen.
2. Lid 1 is ook van toepassing op een marktdeelnemer die de volgende producten in de handel brengt:
a)
een gebruikt product dat onder een geharmoniseerde technische specificatie valt die bepalingen betreffende gebruikte producten bevat;
b)
een gebruikt product dat niet onder een geharmoniseerde technische specificatie met bepalingen betreffende gebruikte producten valt en niet eerder in de Unie in de handel is gebracht;
c)
een geherproduceerd product.
```

### eu-construction-products-regulation-2024-3110 p-ea0fe084b3a4294199c4de02 (context)

```text
3. Lid 1 is niet van toepassing wanneer de marktdeelnemer uitsluitend:
a)
vertalingen van door de fabrikant verstrekte informatie toevoegt;
b)
de buitenverpakking vervangt van een reeds in de handel gebracht product, met inbegrip van het wijzigen van de grootte van de verpakking, indien het opnieuw verpakken zodanig plaatsvindt dat de oorspronkelijke toestand van het product daardoor niet kan worden beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt.
4. Een marktdeelnemer die de in lid 3 vermelde activiteiten verricht, stelt de fabrikant of zijn gemachtigde daarvan in kennis, ongeacht of die marktdeelnemer eigenaar van de producten is of diensten verleent. De marktdeelnemer voert de herverpakking op dusdanige wijze uit dat noch de oorspronkelijke toestand van het product, noch de conformiteit van het product met deze verordening daardoor wordt beïnvloed en dat de bij deze verordening vereiste informatie nog steeds correct wordt verstrekt. De marktdeelnemer betracht de nodige zorgvuldigheid met betrekking tot de verplichtingen van deze verordening.
```

## lk-ff0826a1-c398-4426-8f6e-4047a42c6754

- inputSha256: `01c4491bb63bb111b9b1aa9953f80610e49007d795d569d617d7525cc89bdf11`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ff0826a1-c398-4426-8f6e-4047a42c6754",
 "kind": "obligation",
 "title": "CPR Article 25: distributor pre-market checks",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3eda4c6eea7433151e5a475c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alvorens een product op de markt aan te bieden, controleren distributeurs of:"
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3eda4c6eea7433151e5a475c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het product indien vereist voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;"
  },
  {
   "id": "e3",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-3eda4c6eea7433151e5a475c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het product indien vereist vergezeld gaat van een prestatie- en conformiteitsverklaring, dan wel of de verklaring beschikbaar is overeenkomstig artikel 16, lid 2;"
  }
 ],
 "actor": {
  "text": "Distributor",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Check required CE marking, labelling and declaration of performance and conformity.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Where required; other Article 25(2) checks remain to be researched.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Before making a product available on the market.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.",
  "Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-fc15bd1e9519519555fa95ef (context)

```text
Artikel 24
Verplichtingen van importeurs
1. Importeurs mogen alleen producten in de handel brengen die aan de voorschriften van deze verordening voldoen.
2. Alvorens een product in de handel te brengen, zorgt de importeur ervoor dat de naleving van de toepasselijke voorschriften door het product en de prestaties van het product met betrekking tot de relevante essentiële kenmerken overeenkomstig artikel 22, leden 1 en 2, door de fabrikant werden aangetoond.
De importeur zorgt ervoor dat:
a)
de fabrikant de in artikel 22, lid 3, bedoelde technische documentatie heeft opgesteld;
b)
het product voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
c)
het product vergezeld gaat van de prestatie- en conformiteitsverklaring dan wel dat de verklaring beschikbaar is overeenkomstig artikel 16, lid 1 of 2, en
d)
de fabrikant aan de eisen van artikel 22, leden 5, 6 en 7, heeft voldaan.
3. De importeur controleert of het gebruik van het product door de fabrikant is aangegeven, en zorgt ervoor dat het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie zoals vermeld in bijlage IV, in een door de betrokken lidstaat bepaalde taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen. De importeur toont de klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening of geharmoniseerde technische specificaties moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de importeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit met de prestatie- en conformiteitsverklaring of de naleving van andere voorschriften van deze verordening niet in het gedrang brengen.
5. Indien een importeur van mening is of redenen heeft om aan te nemen dat een product niet conform de prestatie- en conformiteitsverklaring is of niet voldoet aan andere toepasselijke voorschriften van deze verordening, brengt de importeur het product niet in de handel zolang het niet in overeenstemming is met de bijgevoegde prestatie- en conformiteitsverklaring en aan de andere toepasselijke voorschriften van deze verordening voldoet, of zolang de prestatie- en conformiteitsverklaring niet is gecorrigeerd. Wanneer het product een risico vertoont, brengt de importeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteit daarvan op de hoogte.
6. De importeur vermeldt zijn naam, geregistreerde handelsnaam of geregistreerde merknaam, vestigingsplaats, contactadres en, indien beschikbaar, elektronische communicatiemiddelen hetzij op het product, of wanneer dat niet mogelijk is, op de verpakking of in een bij het product gevoegd document.
7. De importeur onderzoekt klachten en houdt zo nodig een register bij van klachten, non-conforme producten en uit de handel genomen of teruggeroepen producten, en houdt de fabrikanten en distributeurs op de hoogte van dat toezicht.
8. Importeurs die van mening zijn of redenen hebben om aan te nemen dat een door hen in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, nemen onmiddellijk de nodige corrigerende maatregelen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengen importeurs bovendien de bevoegde nationale autoriteiten van de lidstaten waar zij het product op de markt hebben aangeboden daarvan onmiddellijk op de hoogte, waarbij zij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
9. Importeurs die aan eindgebruikers verkopen, voldoen ook aan de verplichtingen die op distributeurs rusten.
```

### eu-construction-products-regulation-2024-3110 p-3eda4c6eea7433151e5a475c (cited)

```text
Artikel 25
Verplichtingen van distributeurs
1. Distributeurs die producten op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de voorschriften van deze verordening.
2. Alvorens een product op de markt aan te bieden, controleren distributeurs of:
a)
het product indien vereist voorzien is van de CE-markering en van de etikettering overeenkomstig artikel 22, lid 9;
b)
het product indien vereist vergezeld gaat van een prestatie- en conformiteitsverklaring, dan wel of de verklaring beschikbaar is overeenkomstig artikel 16, lid 2;
c)
het product vergezeld gaat van de algemene productinformatie, een gebruiksaanwijzing en veiligheidsinformatie overeenkomstig artikel 22, lid 6, in een taal die de eindgebruikers in de lidstaat waar het product op de markt zal worden aangeboden, gemakkelijk kunnen begrijpen;
d)
de fabrikant en de importeur aan de eisen van artikel 22, leden 5 en 7, respectievelijk artikel 24, lid 6, hebben voldaan.
3. De distributeur toont de klanten voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden verstrekt, ook in het geval van verkoop op afstand.
4. Indien een distributeur van mening is of redenen heeft om aan te nemen dat een product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, biedt de distributeur het product niet op de markt aan zolang het niet conform de bijgevoegde prestatie- en conformiteitsverklaring is en niet aan de andere toepasselijke voorschriften van deze verordening voldoet. Wanneer het product een risico vertoont, brengt de distributeur bovendien de fabrikant en de verantwoordelijke bevoegde nationale autoriteiten daarvan op de hoogte.
5. Gedurende de periode dat een product onder zijn verantwoordelijkheid valt, zorgt de distributeur ervoor dat de opslag- en vervoersomstandigheden de conformiteit van het product met zijn aangegeven prestaties en de naleving van andere toepasselijke voorschriften van deze verordening niet in het gedrang brengen.
6. Een distributeur die van mening is of redenen heeft om aan te nemen dat een door hem op de markt aangeboden product niet conform zijn aangegeven prestaties is of niet aan andere toepasselijke voorschriften van deze verordening voldoet, zorgt ervoor dat de nodige corrigerende maatregelen worden genomen om dat product conform te maken of zo nodig uit de handel te nemen of terug te roepen. Wanneer het product een risico inhoudt, brengt de distributeur bovendien de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk op de hoogte, waarbij hij in het bijzonder de niet-conformiteit en alle genomen corrigerende maatregelen gedetailleerd beschrijft.
```

### eu-construction-products-regulation-2024-3110 p-d1512e4a32292b17e4d355bd (context)

```text
Artikel 26
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
1. Importeurs of distributeurs worden voor de toepassing van deze verordening beschouwd als een fabrikant en moeten voldoen aan de verplichtingen van de fabrikant op grond van artikel 22 wanneer:
a)
zij een product onder hun eigen naam of merknaam in de handel brengen;
b)
zij een product opzettelijk zodanig wijzigen of wanneer het product onopzettelijk zodanig wordt gewijzigd dat de conformiteit met de prestatie- en conformiteitsverklaring dan wel met de eisen van deze verordening of de eisen die overeenkomstig deze verordening zijn vastgesteld, in het gedrang kan komen;
c)
zij een product op de markt aanbieden met een aangegeven gebruik dat verschilt van het aangegeven gebruik dat de fabrikant in het beoordelings- en verificatieproces heeft aangegeven;
d)
zij voor het product kenmerken vermelden die afwijken van de door de fabrikant aangegeven kenmerken, of
e)
zij ervoor kiezen de rol van fabrikant op zich te nemen.
2. Lid 1 is ook van toepassing op een marktdeelnemer die de volgende producten in de handel brengt:
a)
een gebruikt product dat onder een geharmoniseerde technische specificatie valt die bepalingen betreffende gebruikte producten bevat;
b)
een gebruikt product dat niet onder een geharmoniseerde technische specificatie met bepalingen betreffende gebruikte producten valt en niet eerder in de Unie in de handel is gebracht;
c)
een geherproduceerd product.
```

