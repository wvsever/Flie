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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-0080b41b-efcd-4abf-8aee-7cfc59376363

- inputSha256: `d6b18bbe3ca6c7a83d2796abeb3a6992cc75905d736eee0fd5edefdae0c6936d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-0080b41b-efcd-4abf-8aee-7cfc59376363",
 "kind": "prohibition",
 "title": "Flemish Energiebesluit: Green certificate dossier restriction for undertakings in difficulty",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-73e8e46e11c177dc7d3e54b6",
   "versionId": "1482776",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "Voor projecten met een startdatum vanaf 1 januari 2020 kunnen geen expertise- of standaarddossiers worden ingediend als de certificaatgerechtigde een onderneming in moeilijkheden is."
  }
 ],
 "actor": {
  "text": "Applicant for a green certificate expertise or standard dossier; the financial condition concerns the certificate beneficiary (certificaatgerechtigde), not an unrelated contractor.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Cannot submit expertise or standard dossiers for projects starting from 1 January 2020 if the beneficiary is an undertaking in difficulty",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The project's start date is on or after 1 January 2020 (inclusive).",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "The certificate beneficiary is an undertaking in difficulty; both this condition and the start-date condition must hold for this particular filing restriction.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Project start date: 1 January 2020 or later. This is a project eligibility boundary, not the commencement date of the archived article version.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived article 6.1.2., publisher version 1482776, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.",
  "LR5 improvement 2026-12-11 (GPT-6.2, owner-directed draft): clarified the beneficiary role and conjunctive inclusive boundary. Consult Energiedecreet art. 1.1.3, 93°/1 (definition of onderneming in moeilijkheden), archived as flemish-energy-decree-2009.json and official Codex Vlaanderen 1018092. The exact definition passage and its legally applicable date must be bound before a structured definition relationship is added. Do not substitute the contractor's finances unless it is the beneficiary. A pre-2020 project is outside this specific restriction, not automatically eligible."
 ]
}
```

### flemish-energy-decree-2010 p-1de5fa48c4eec2ea16d5d680 (context)

```text
§ 4. Een standaarddossier wordt ingediend bij en behandeld door de beheerder van het net waarop de installatie is aangesloten of de beheerder van het net dat gekoppeld is aan het gesloten distributienet of gesloten industrieel net waarop de installatie is aangesloten.
Standaarddossiers van installaties in eilandwerking worden ingediend bij en behandeld door de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen.
De paragrafen 1, 2 en 3 zijn van overeenkomstige toepassing bij de behandeling van deze standaarddossiers door de beheerder van het net in kwestie.
```

### flemish-energy-decree-2010 p-73e8e46e11c177dc7d3e54b6 (cited)

```text
§ 5. Voor projecten met een startdatum vanaf 1 januari 2020 kunnen geen expertise- of standaarddossiers worden ingediend als de certificaatgerechtigde een onderneming in moeilijkheden is.
```

### flemish-energy-decree-2010 p-0f3d583ce448324f4baff332 (context)

```text
§ 1. Voor productie-installaties die energie opwekken uit biomassa, wordt een massabalanssysteem gehanteerd dat aan al de volgende voorwaarden voldoet:
1° het laat toe leveringen van grondstoffen of biomassastromen met verschillende kenmerken te mengen bijvoorbeeld in een container, verwerkings- of logistieke faciliteit of transmissie- en distributie-infrastructuur of -locatie;
2° het vereist dat informatie over de kenmerken en de omvang van de leveringen, vermeld in punt 1°, aan het mengsel toegewezen blijft;
3° het zorgt ervoor dat de som van alle leveringen die uit het mengsel zijn gehaald, dezelfde kenmerken heeft, in dezelfde hoeveelheden, als de som van alle leveringen die aan het mengsel zijn toegevoegd en vereist dat die balans binnen een passende tijdsduur wordt bereikt.
4° het laat toe leveringen van grondstoffen of biomassastromen met verschillende energie-inhoud te mengen met het oog op de verdere verwerking, mits de omvang van de leveringen aan de energie-inhoud ervan is aangepast.
Aan de hand van het massabalanssysteem, vermeld in het eerste lid, worden aan het VEKA de volgende elementen aangetoond:
1° dat de in de installatie gebruikte biomassa voldoet aan de duurzaamheidscriteria die van toepassing zijn op die biomassa, vermeld in artikel 6.1.16, § 1/1, en artikel 7.4.2, § 1;
2° het elektriciteitsverbruik of het equivalente elektriciteitsverbruik van de utiliteitsvoorzieningen die nodig zijn om de in de installatie gebruikte biomassa geschikt te maken voor elektriciteitsopwekking, vermeld in artikel 6.1.13, § 2;
3° het elektriciteitsverbruik of het equivalente elektriciteitsverbruik voor het transport van de in de installatie gebruikte biomassa, vermeld in artikel 6.1.12.
```

## lk-4939c8cb-ef7e-4a1a-ab9c-9e4bd3493afc

- inputSha256: `c4a88d1e9c99033bf07e6f347c565094806d27a54b866628531efefd53f4e141`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-4939c8cb-ef7e-4a1a-ab9c-9e4bd3493afc",
 "kind": "exception",
 "title": "Flemish Energiebesluit: Guarantees of origin trading exclusions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-f4835b92e9bf7c8e84d87aed",
   "versionId": "1512772",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Garanties van oorsprong zijn vrij verhandelbaar, met uitzondering van de garanties van oorsprong die ingeleverd zijn, vervallen zijn of toegekend zijn voor ter plaatse verbruikte energie."
  }
 ],
 "actor": {
  "text": "Holders of guarantees of origin",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May trade guarantees freely except surrendered, expired or onsite-consumption guarantees",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Surrendered, expired or allocated to energy consumed onsite",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 6.2/3.24., publisher version 1512772, recorded start 2025-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-8e61d3c1963b14edf00343dd (context)

```text
Een garantie van oorsprong die afkomstig is uit een ander gewest of een ander land uit de Europese Economische Ruimte, of uit een land waarmee de Europese Unie een overeenkomst heeft gesloten over de wederzijdse erkenning van garanties van oorsprong die in de Europese Unie zijn uitgereikt en over verenigbare systemen voor garanties van oorsprong die zijn vastgesteld in dat derde land, kan in het Vlaamse Gewest worden ingevoerd en gebruikt om de herkomst van geleverde energie te staven, als de eigenaar ervan aan de Vlaamse Nutsregulator aantoont dat voldaan wordt aan al de volgende voorwaarden:
1° de garantie van oorsprong voor energie vermeldt minstens de gegevens, vermeld in artikel 6.2/3.21, § 2 en § 3, van dit besluit;
2° de garantie van oorsprong is het enige bewijs dat voor de hoeveelheid energie in kwestie uitgereikt is en toont aan dat een producent of warmte- of koudeproducent in een daarin aangegeven jaar een daarin aangegeven hoeveelheid energie, uitgedrukt in MWh, heeft opgewekt uit hernieuwbare energiebronnen en geleverd heeft als energie uit hernieuwbare energiebronnen of een daarin aangegeven hoeveelheid elektriciteit, uitgedrukt in MWh, heeft opgewekt in een kwalitatieve warmte-krachtcentrale en geleverd heeft als elektriciteit uit kwalitatieve warmte-krachtkoppeling als vermeld in artikel 7.1/1.2 van het Energiedecreet van 8 mei 2009;
3° de hoeveelheid energie waarop de garantie van oorsprong betrekking heeft, is nog niet verkocht of gebruikt onder de benaming energie uit hernieuwbare energiebronnen, elektriciteit uit kwalitatieve warmte-krachtkoppeling of een gelijkwaardige benaming;
4° de garantie van oorsprong wordt elektronisch overgedragen vanuit het andere gewest of land naar de portefeuille van de eigenaar van de ingevoerde garantie van oorsprong in de centrale databank van de Vlaamse Nutsregulator, via een systeem dat de betrouwbaarheid en de uniciteit van de garantie van oorsprong garandeert;
5° de garantie van oorsprong is niet vervallen, is nog niet eerder ingeleverd en is niet toegekend voor energie die op de plaats van productie gebruikt is.
Ingevoerde garanties van oorsprong kunnen verhandeld, uitgevoerd of ingeleverd worden in de centrale databank.
De Vlaamse Nutsregulator bepaalt via welk formaat, welke procedure en welk medium garanties van oorsprong kunnen worden ingevoerd uit een ander gewest of een ander land.
```

### flemish-energy-decree-2010 p-f4835b92e9bf7c8e84d87aed (cited)

```text
§ 1. Garanties van oorsprong zijn vrij verhandelbaar, met uitzondering van de garanties van oorsprong die ingeleverd zijn, vervallen zijn of toegekend zijn voor ter plaatse verbruikte energie.
```

### flemish-energy-decree-2010 p-344d35f5eda7649752b7b69d (context)

```text
§ 2. De verkoper registreert de verkoop van een garantie van oorsprong in de centrale databank. Hij wijst daarbij de verhandelde garanties van oorsprong, de koper en de verkoopprijs aan.
```

## lk-53257efd-24ee-4647-9187-ab1e0e079126

- inputSha256: `1d5f3743e16489c2e22883069f7d3e5c129fd01b663803eccb674b2d7a75f4b0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-53257efd-24ee-4647-9187-ab1e0e079126",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Cogeneration certificate relevant changes notification",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-2babd7d09e8cf263c577e506",
   "versionId": "1512723",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "alle wijzigingen die ervoor kunnen zorgen dat hij niet langer voldoet aan de voorwaarden voor de toekenning van de warmtekrachtcertificaten, vermeld in artikel 6.2.3;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-2babd7d09e8cf263c577e506",
   "versionId": "1512723",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "De certificaatgerechtigde meldt aan het VEKA onmiddellijk :"
  }
 ],
 "actor": {
  "text": "Certificate beneficiary",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Immediately notify VEKA of changes that could cause loss of eligibility for cogeneration certificates",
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
  "Archived article 6.2.6., publisher version 1512723, recorded start 2025-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-7026caf5609fdf62a765fa0a (context)

```text
De Vlaamse Nutsregulator publiceert maandelijks de gemiddelde prijs van de verhandelde groenestroomcertificaten
De Vlaamse Nutsregulator publiceert maandelijks het aantal toegekende groenestroomcertificaten, opgesplitst per hernieuwbare energiebron.
De Vlaamse Nutsregulator biedt op een algemeen toegankelijke manier de mogelijkheid om het aanbod van en de vraag naar groenestroomcertificaten bekend te maken.
```

### flemish-energy-decree-2010 p-2babd7d09e8cf263c577e506 (cited)

```text
De certificaatgerechtigde meldt aan het VEKA onmiddellijk :
1° alle wijzigingen die ervoor kunnen zorgen dat hij niet langer voldoet aan de voorwaarden voor de toekenning van de warmtekrachtcertificaten, vermeld in artikel 6.2.3;
2° alle wijzigingen die een invloed kunnen hebben op het aantal toe te kennen warmtekrachtcertificaten, vermeld in artikel 6.2.8 tot en met 6.2.10, of die een invloed kunnen hebben op de bepaling van de minimumsteun voor de toe te kennen certificaten, vermeld in artikel 7.1.7 van het Energiedecreet van 8 mei 2009;
3° alle wijzigingen die een invloed kunnen hebben op de wijze waarop een warmtekrachtinstallatie voldoet aan de voorwaarden om erkend te worden als kwalitatieve warmtekrachtinstallatie;
4° alle wijzigingen met betrekking tot de natuurlijke persoon of de rechtspersoon aan wie de warmtekrachtcertificaten moeten worden toegekend, als vermeld in artikel 6.2.7, § 2.
Bij wijzigingen als vermeld in het eerste lid, 1°, kan het VEKA haar beslissing, vermeld in artikel 6.2.2, § 2, herroepen. Vanaf de herroeping van haar beslissing worden geen warmtekrachtcertificaten meer toegekend voor de warmtekrachtbesparing die gerealiseerd is in de warmtekrachtinstallatie in kwestie.
Bij wijzigingen als vermeld in het eerste lid, 2°, kan het VEKA haar beslissing, vermeld in artikel 6.2.2, § 2, wijzigen. De certificaatgerechtigde voor een warmtekrachtinstallatie met een nominaal elektrisch of mechanisch vermogen van meer dan 1 MW legt een nieuw keuringsverslag voor als vermeld in artikel 6.2.2, § 1, tweede lid, 4°, bij de melding van een wijziging als vermeld in het eerste lid, 2°.
Als het VEKA gegronde argumenten heeft om te oordelen dat geen warmte-krachtcertificaten meer mogen worden toegekend aan de certificaatgerechtigde, kan het VEKA haar oorspronkelijke beslissing wijzigen of herroepen, al dan niet met terugwerkende kracht tot het ogenblik waarop het recht op de toekenning van warmtekrachtcertificaten moet ophouden.
Als het VEKA vaststelt dat er meer of minder warmte-krachtcertificaten zijn toegekend dan waar de certificaatgerechtigde recht op had, dan kan het VEKA, na de certificaatgerechtigde gehoord te hebben, haar oorspronkelijke beslissing met terugwerkende kracht wijzigen, inclusief een rechtzetting van de toegekende warmte-krachtcertificaten doorvoeren.
De certificaatgerechtigde kan binnen twintig dagen na de dag van de ontvangst van de beslissing van het VEKA, met een aangetekende brief bij de minister een gemotiveerd beroep indienen tegen de beslissing van het VEKA.
De Vlaamse Nutsregulator schorst, op verzoek van VEKA, de toekenning van certificaten totdat de certificaatgerechtigde aantoont dat is voldaan aan de voorwaarden, vermeld in artikel 6.2.3 tot en met 6.2.5.
De eigenaar of uitbater van de installatie bezorgt die gegevens binnen een door het VEKA vooropgestelde termijn. Als binnen de voormelde termijn de gevraagde gegevens niet aan het VEKA worden bezorgd, of als de gegevens onvolledig of onduidelijk zijn, blijft de toekenning van certificaten geschorst. Het VEKA brengt de Vlaamse Nutsregulator daarvan onmiddellijk op de hoogte.
Als niet voldaan is aan de voorwaarden, vermeld in artikel 6.2.3 tot en met 6.2.6, eerste lid, trekt de Vlaamse Nutsregulator, op verzoek van het VEKA, de nog niet verhandelde en de in het kader van de certificatenverplichting of minimumsteun nog niet gebruikte warmte-krachtcertificaten in kwestie in. Als wordt vastgesteld dat een aantal van de onterecht toegekende warmte-krachtcertificaten toch al werd verhandeld of werden gebruikt voor de minimumsteun of de certificatenverplichting, wordt voor de warmtekrachtinstallatie in kwestie het aantal warmte-krachtcertificaten dat toegekend zal worden gecompenseerd met het aantal warmte-krachtcertificaten dat niet voldoet aan de voorwaarden, vermeld in artikel 6.2.3 tot en met 6.2.6, eerste lid.
```

### flemish-energy-decree-2010 p-75a33a186c8fea6dd69ad38a (context)

```text
§ 1. De Vlaamse Nutsregulator kent warmte-krachtcertificaten toe op basis van de berekening, gemaakt door het VEKA, overeenkomstig de artikelen 6.2.7 tot en met 6.2.10. De toegekende warmte-krachtcertificaten worden geregistreerd in een centrale databank. Die registratie waarborgt de echtheid van de warmte-krachtcertificaten.
```

## lk-570153cb-6230-44ab-94e7-357d9dad9bc7

- inputSha256: `7a14897bd9f5fdf855e91905742f9bdf8d29dce96a0ee32584578c4ff215bdc6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-570153cb-6230-44ab-94e7-357d9dad9bc7",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Non-residential rental EPC",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-89b731b7f5ceb674cb2e6088",
   "versionId": "1483085",
   "versionStart": "2023-10-01",
   "versionEnd": "",
   "quote": "Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen."
  }
 ],
 "actor": {
  "text": "Owner or holder of a real right renting a non-residential building or unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Hold a non-residential EPC",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1483085, recorded period 2023-10-01T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-25e85e26cbe9427d4e410880 (context)

```text
§ 3. In alle authentieke akten voor de vestiging of de overdracht van het opstalrecht of de erfpacht op niet-residentiële gebouwen of niet-residentiële gebouweenheden neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of hun gemandateerden op of de opstalhouder of erfpachter voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldig energieprestatiecertificaat niet-residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de opstalhouder of erfpachter ter beschikking werd gesteld en neemt de datum en de unieke code van het geldig energieprestatiecertificaat niet-residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de vestiging van een opstalrecht of erfpacht bij niet-residentiële gebouwen en bij niet-residentiële gebouweenheden heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste niet-residentiële gebouw of de bewuste niet-residentiële gebouweenheid geen geldig energieprestatiecertificaat niet-residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-89b731b7f5ceb674cb2e6088 (cited)

```text
Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar of de houder van een zakelijk recht van het gebouw de huurder een kopie van een geldig energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (context)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

## lk-659c91ba-7b99-45c0-8542-dfbccbadc6de

- inputSha256: `a1726a96c6eb093239309d5c25ec8dc02a08da2150ef6a803d56ae4fff36f820`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-659c91ba-7b99-45c0-8542-dfbccbadc6de",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Non-residential EPC metering evidence",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-699d0fa4901312a54e95c50f",
   "versionId": "1483078",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "De eigenaar, houder van een zakelijk recht of gebruiker van het gebouw of de niet-residentiële gebouweenheid houdt alle meetgegevens van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters bij die nodig zijn om het energieprestatiecertificaat niet-residentiële gebouwen op te maken en stelt die gegevens en alle gegevens die nodig zijn voor de bepaling van de energiescore, ter beschikking van de energiedeskundige type D."
  }
 ],
 "actor": {
  "text": "Owner, holder of a real right or user of the building or non-residential unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Keep metering data needed to prepare the non-residential EPC and provide it and energy-score data to the type D energy expert",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.2.6/1., publisher version 1483078, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-f336fbbfbc91a41880442467 (context)

```text
In de gevallen vermeld in artikel 9.2.3, § 1, derde lid, artikel 9.2.3/1, § 1, derde lid, artikel 9.2.4, derde lid, artikel 9.2.8, § 1, derde lid, artikel 9.2.8/1, § 1, derde lid en artikel 9.2.9, derde lid, bezorgt de eigenaar van een gebouweenheid binnen het appartementsgebouw ook een kopie van het energieprestatiecertificaat gemeenschappelijke delen aan de kandidaat-koper of de kandidaat-huurder.
```

### flemish-energy-decree-2010 p-699d0fa4901312a54e95c50f (cited)

```text
De eigenaar, houder van een zakelijk recht of gebruiker van het gebouw of de niet-residentiële gebouweenheid houdt alle meetgegevens van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters bij die nodig zijn om het energieprestatiecertificaat niet-residentiële gebouwen op te maken en stelt die gegevens en alle gegevens die nodig zijn voor de bepaling van de energiescore, ter beschikking van de energiedeskundige type D.
De meterstanden van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters die nodig zijn om het hernieuwbare aandeel te bepalen, worden jaarlijks in een webapplicatie geregistreerd door de eigenaar, de houder van een zakelijk recht, de gebruiker of een energiedeskundige type D, aangesteld door de eigenaar, de houder van een zakelijk recht of gebruiker. De minister bepaalt op welke wijze de meterstanden opgenomen en geregistreerd moeten worden.
De minister kan nadere regels vaststellen over het gebruik van de meters in het kader van de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-5c69255d59a4c361b4c4bcc3 (context)

```text
Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:
1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;
2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;
3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid.
```

## lk-6aad5cfe-c328-452b-b01b-45a5b74d7aad

- inputSha256: `ef03e08e6baeed6cf5f1225d0a0dba20718039a5c72cf9cdd7130d6864e0b216`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-6aad5cfe-c328-452b-b01b-45a5b74d7aad",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Residential EPC for superficies or emphyteusis",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-50c960768fc6ef558498d9b7",
   "versionId": "1483055",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "Een eigenaar of de houder van een zakelijk recht die een opstalrecht of een erfpachtrecht op een residentieel gebouw of op een residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen."
  }
 ],
 "actor": {
  "text": "Owner or holder of a real right",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Hold a residential EPC when creating or transferring a superficies or emphyteusis right on residential property",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.2.3/1., publisher version 1483055, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-861e5094a466b0dcb66f7439 (context)

```text
Gebouwen van landbouwbedrijven met een lage energiebehoefte en gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt, met uitzondering van EPW- en EPN-eenheden, kunnen worden vrijgesteld van een of meer van de EPB-eisen, vermeld in dit hoofdstuk.
```

### flemish-energy-decree-2010 p-50c960768fc6ef558498d9b7 (cited)

```text
§ 1. Een eigenaar of de houder van een zakelijk recht die een opstalrecht of een erfpachtrecht op een residentieel gebouw of op een residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De eigenaar of houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een residentieel gebouw of op een residentiële gebouweenheid draagt de eigenaar of de houder van een zakelijk recht aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat residentiële gebouwen over.
```

### flemish-energy-decree-2010 p-5705be721ee0dc3def9ce6d8 (context)

```text
§ 2. Iedereen die een onderhandse akte voor de vestiging of de overdracht van het opstalrecht of de erfpacht op een residentieel gebouw of op een residentiële gebouweenheid opmaakt, moet vermelden of er voor het gebouw of de residentiële gebouweenheid een geldig energieprestatiecertificaat residentiële gebouwen bestaat en of het ter kennis werd gebracht van de opstalhouder of erfpachthouder.
```

## lk-7258998c-f45c-4a8e-94a5-e59327d5d20b

- inputSha256: `a286f46eb15190f811a0f3d4c5fd474c52ac5c615a90e3fdaafdf45ae0a4fdcd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7258998c-f45c-4a8e-94a5-e59327d5d20b",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Plug-in PV notification and digital-meter exception",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-6335e5fb2627cd1a69946534",
   "versionId": "1527312",
   "versionStart": "2025-06-19",
   "versionEnd": "",
   "quote": "Een netgebruiker meldt de koppeling van stekkerzonnepanelen aan zijn elektrische binneninstallatie bij de elektriciteitsdistributienetbeheerder binnen 30 dagen na koppeling, tenzij op zijn toegangspunt reeds een digitale meter geplaatst werd en het vermogen van de stekkerzonnepalen beperkt is tot 800 Watt."
  }
 ],
 "actor": {
  "text": "Network user",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify the electricity distribution network operator of connection of plug-in solar panels to the internal electrical installation",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Digital meter already installed at access point and plug-in PV power limited to 800 W",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [
  {
   "text": "Within 30 days after connection",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived article 3.1.52/1., publisher version 1527312, recorded start 2025-06-19T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-fa9b8b39913101fabf89881d (context)

```text
3.1.4 M 3.4
De marktwaarde van de elektriciteit bij zelfafname of verkoop wordt voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van twaalf maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt. Voor de daaropvolgende jaren wordt deze marktwaarde geïndexeerd.
In afwijking van het eerste lid, wordt voor projecten waarvoor de onrendabele top niet geactualiseerd wordt, zoals bepaald in art. 7.1.4/1, § 4, derde lid van het Energiedecreet, de marktwaarde van de elektriciteit bij zelfafname of verkoop voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van 24 maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt.
Voor de voorgaande kalenderjaren wordt telkens uitgegaan van de gemiddelde ENDEX (year ahead) tijdens het voorafgaande jaar voor injectie, en van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt.".
3.1.5 M 3.5
Het VEKA legt de waarden vast volgens modelparameters zoals gebruikt door VITO of andere referentiebronnen voor nieuwe projecten, en behoudt deze waarden voor lopende projecten. Parameter b wordt voor alle lopende projecten met startdatum vanaf 1 januari 2013 en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar geactualiseerd.
3.1.6 M 3.6
Het VEKA legt de waarde vast op basis van het verwachte aandeel zelfafname, en actualiseert dit jaarlijks.
Voor de berekening van de zelfafname kan lokaal gebruik ook in rekening worden gebracht. Hieronder wordt verstaan elektriciteit uit hernieuwbare energiebronnen die na de productie ervan:
1° hetzij wordt geïnjecteerd in een directe lijn en door de eindafnemer wordt afgenomen via die directe lijn;
2° hetzij achter het aansluitingspunt of koppelpunt met het elektriciteitsdistributienet wordt geïnjecteerd en daarbij ter plaatse of nabij door een eindafnemer afgenomen en verbruikt wordt op een locatie gelegen achter ofwel hetzelfde aansluitingspunt van de eindafnemer met het elektriciteitsdistributienet, ofwel achter hetzelfde koppelpunt van een gesloten distributienet met het elektriciteitsdistributienet of het plaatselijk vervoersnet van elektriciteit.
3.1.7 M 3.7
....
3.1.8 M 3.8
Het VEKA legt de parameterwaarden voor de berekening van de aparte projectspecifieke bandingfactor voor zowel de bestaande installatie als voor de uitbreiding vast op basis van de parameterwaarden die het best aansluiten bij de desbetreffende situatie. Bij actualisatie worden deze parameterwaarden behouden, behalve voor PIN en PIN,t die wel geactualiseerd worden.
3.1.9 M 3.9
Het VEKA legt de waarden vast op basis van de projectparameters voor nieuwe projecten, en behoudt die waarden voor lopende projecten. Die waarde is maximaal de waarde die door het VEKA vastgelegd is op basis van een referentie-installatie voor nieuwe projecten. Het VEKA publiceert vanaf 2021 die waarde in het jaar n-1 voor projecten waarvoor de projectspecifieke bandingfactor berekend wordt in het jaar n.
3.1.10 M 3.10
Het VEKA legt de waarden vast op basis van de projectparameters voor nieuwe projecten, en behoudt die waarden voor lopende projecten. De waarde is maximaal de waarde, vermeld in M 3.9, vermenigvuldigd met een factor 1,15.
```

### flemish-energy-decree-2010 p-6335e5fb2627cd1a69946534 (cited)

```text
Een netgebruiker meldt de koppeling van stekkerzonnepanelen aan zijn elektrische binneninstallatie bij de elektriciteitsdistributienetbeheerder binnen 30 dagen na koppeling, tenzij op zijn toegangspunt reeds een digitale meter geplaatst werd en het vermogen van de stekkerzonnepalen beperkt is tot 800 Watt. De elektriciteitsdistributienetbeheerder plaatst dan een digitale meter bij de netgebruiker conform de procedure, vermeld in artikel 3.1.52, §1, vijfde lid.
```

### flemish-energy-decree-2010 p-f95007a6ebb61a4c924a33ae (context)

```text
De indienstname van de installatie is de datum van het eerste AREI-keuringsverslag. Als een bijkomende installatie wordt geplaatst of de bestaande installatie wordt uitgebreid, dan geldt de datum van het eerste AREI-keuringsverslag van het oorspronkelijke deel.
Als er bij de koppeling van stekkerzonnepanelen aan de elektrische binneninstallatie geen AREI-keuring vereist is, wordt de indienstname, vermeld in het eerste lid, geacht plaats te vinden op een van de volgende momenten:
1° het moment waarop de elektriciteitsdistributienetbeheerder de stekkerzonnepanelen het eerst detecteert op basis van gegevens die worden verstuurd door de digitale meter;
2° het moment waarop de netgebruiker de stekkerzonnepanelen aanmeldt bij de elektriciteitsdistributienetbeheerder als de aanmelding niet kan plaatsvinden via detectie.
In geval de netbeheerder energiefraude, zoals vermeld in artikel 1.1.3, 40° /1, c) van het Energiedecreet van 8 mei 2009, objectief vaststelt, bepaalt de netbeheerder, in afwijking van het eerste lid, de datum van indienstname.
```

## lk-796c6e3b-a826-48a0-b39c-d79d26eb6bb1

- inputSha256: `992d21b441df074f3e242320dbcbcf6f729ddc819d2e0d7ec536ea6a4fd5f1e9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-796c6e3b-a826-48a0-b39c-d79d26eb6bb1",
 "kind": "threshold",
 "title": "Flemish Energiebesluit: New-build water-based heat delivery design temperature",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-0866e6ca03d8162001af2680",
   "versionId": "1508359",
   "versionStart": "2024-07-05",
   "versionEnd": "",
   "quote": "De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C."
  }
 ],
 "actor": {
  "text": "Water-based heat delivery systems in new EPW and EPN units",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Observe a maximum design supply temperature of 45°C in the stated notification or permit cohort",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Notification or relevant permit application from 1 January 2023",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [
  {
   "text": "Maximum 45°C",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived article 9.1.12/4., publisher version 1508359, recorded start 2024-07-05T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-9177b466a33dfa6340995d62 (context)

```text
In afwijking van het eerste tot en met vierde lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023 minimaal 25 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming en warm tapwater voor baden en douches gedekt door middel van een of meer van de systemen, vermeld in het eerste lid, 3° en 4° of een energie-efficiënte stadsverwarming als vermeld in artikel 1.1.1, § 2, 32° /1, a), b) of c). Systemen die in dergelijke gebouwen, geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in het eerste lid, 1°, b), 2°, b), 3°, a) en 4°, a). Het energieverbruik uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1° tot 5°, wordt in dat geval berekend conform de bepalingen van bijlage V, die bij dit besluit is gevoegd. Het aandeel van de productie uit hernieuwbare bronnen voor een systeem van externe warmtelevering, fRE,dh, en het aandeel restwarmte voor een systeem van externe warmtelevering, fWH,dh kan in detail bepaald worden volgens door de minister bepaalde regels en is bij ontstentenis gelijk aan 0%.
In afwijking van het eerste tot en met vijfde lid, behalen nieuw op te richten woongebouwen, waarvoor de melding gedaan wordt of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1°, 2° en 6°. Systemen die in dergelijke gebouwen geïnstalleerd zijn, hoeven niet te voldoen aan de voorwaarden, vermeld in het eerste lid, 1°, b) en 2°, b). Het energieverbruik uit hernieuwbare energiebronnen door middel van een of meer van de systemen, vermeld in het eerste lid, 1° en 2°, wordt in dit geval berekend overeenkomstig de bepalingen van bijlage V, die bij dit besluit is gevoegd.
In afwijking van het vijfde en het zesde lid, voldoet een participant, vermeld in het eerste lid, 6°, aan de voorwaarden als hij door middel van een of meer van de systemen, vermeld in het eerste lid:
a) minimaal 35 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023;
b) minimaal 25 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPW-eenheid uit hernieuwbare energiebronnen behaalt, en dit als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025.
Het energieverbruik uit hernieuwbare energiebronnen door middel van participatie, vermeld in het eerste lid, 6° wordt berekend door het participatiebedrag te delen door de bruto vloeroppervlakte.
```

### flemish-energy-decree-2010 p-0866e6ca03d8162001af2680 (cited)

```text
De installaties in de nieuwbouw van industriële gebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, voldoen aan de eisen voor technische installaties vermeld in bijlage XII, die bij dit besluit is gevoegd.
De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C. De ontwerpvertrektemperatuur van het warmteafgiftesysteem θsupply, design wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in nieuw op te richten EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-250ccb99a9311fb47c8e0214 (context)

```text
Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt.
In afwijking van het eerste lid voldoen grote niet-residentiële eenheden in publieke gebouwen en gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de OCMW's, de autonome gemeentebedrijven, extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones, de hulpverleningszones en de overheidsbedrijven; met uitzondering van gebouweenheden in gebouwen voor gemeenschapsonderwijs en gesubsidieerd onderwijs, al vanaf 1 januari 2028 aan deze verplichting.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en de niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste en tweede lid en met behoud van toepassing van het vierde en vijfde lid, is de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, tijdens de geldigheid van dit energieprestatiecertificaat vrijgesteld van de verplichtingen, vermeld in het eerste en tweede lid, op voorwaarde dat voldaan is aan de volgende eisen:
1° uit het energieprestatiecertificaat blijkt dat het gebouw of de gebouweenheid voldoet aan de E-peileis;
2° het energieprestatiecertificaat heeft betrekking op het volledige grote niet-residentiële gebouw of de gebouweenheid.
```

## lk-846bf55e-1991-4447-a182-a66c401ab638

- inputSha256: `7b8807d9ac65819ea138675dec973db54797d979fe8c20f7d5d1e42d55fe8ef9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-846bf55e-1991-4447-a182-a66c401ab638",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Non-residential real-right deed EPC statement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-10b543eb2f4ecf0c07a452cf",
   "versionId": "1483084",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "Iedereen die een onderhandse akte voor de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid opmaakt, moet vermelden of er voor het gebouw of de niet-residentiële gebouweenheid een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de opstalhouder of erfpachthouder."
  }
 ],
 "actor": {
  "text": "Drafter of private deed creating or transferring superficies or emphyteusis over a non-residential building or unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "State whether a valid non-residential EPC exists and whether it was communicated to the right holder",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.2.8/1., publisher version 1483084, recorded start 2023-09-07T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-b8eba2b4a4bbfa5b893cef2d (context)

```text
§ 1. Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.".
De eigenaar moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid draagt de eigenaar aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat niet-residentiële gebouwen over.
```

### flemish-energy-decree-2010 p-10b543eb2f4ecf0c07a452cf (cited)

```text
§ 2. Iedereen die een onderhandse akte voor de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid opmaakt, moet vermelden of er voor het gebouw of de niet-residentiële gebouweenheid een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de opstalhouder of erfpachthouder.
```

### flemish-energy-decree-2010 p-25e85e26cbe9427d4e410880 (context)

```text
§ 3. In alle authentieke akten voor de vestiging of de overdracht van het opstalrecht of de erfpacht op niet-residentiële gebouwen of niet-residentiële gebouweenheden neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of hun gemandateerden op of de opstalhouder of erfpachter voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldig energieprestatiecertificaat niet-residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de opstalhouder of erfpachter ter beschikking werd gesteld en neemt de datum en de unieke code van het geldig energieprestatiecertificaat niet-residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de vestiging van een opstalrecht of erfpacht bij niet-residentiële gebouwen en bij niet-residentiële gebouweenheden heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste niet-residentiële gebouw of de bewuste niet-residentiële gebouweenheid geen geldig energieprestatiecertificaat niet-residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

## lk-86e2ecba-7e51-42ab-8453-47ee1dc6c44a

- inputSha256: `51c9231955b6eb45e7f5fef8b1100457389fb54e11fa35f02e98fce543ac2661`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-86e2ecba-7e51-42ab-8453-47ee1dc6c44a",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: VEKA support call application window",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-d31a9ffdd1c519ee59434b0c",
   "versionId": "1526516",
   "versionStart": "2025-05-20",
   "versionEnd": "",
   "quote": "De aanvrager dient een steunaanvraag in binnen de opengestelde termijn van de call, vermeld in artikel 7.11.1, via een elektronisch formulier op de website van het VEKA."
  }
 ],
 "actor": {
  "text": "Support applicant",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Submit an electronic support application on the VEKA website within the open call period",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Within the open call period",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived article 7.11.3., publisher version 1526516, recorded start 2025-05-20T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-069654e39ecbb9d004c5301e (context)

```text
§ 6. Voor lopende groenestroomprojecten wordt de bandingfactor, vermeld in § 2, vierde lid, geactualiseerd conform de berekeningsmethodiek en parameters, vermeld in artikel 6.2/1.3, tweede lid.
In afwijking van het eerste lid herberekent het VEKA voor alle lopende projecten met startdatum vanaf 1 januari 2013 en nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar voor de productie van groene stroom en voor warmte-krachtkoppeling de onrendabele toppen en bandingfactoren en actualiseert deze op basis van de tarieven van de vennootschapsbelasting.
```

### flemish-energy-decree-2010 p-d31a9ffdd1c519ee59434b0c (cited)

```text
§ 1. De aanvrager dient een steunaanvraag in binnen de opengestelde termijn van de call, vermeld in artikel 7.11.1, via een elektronisch formulier op de website van het VEKA.
De steunaanvraag bevat minstens al de volgende gegevens:
1° het DC-piekvermogen van de installatie op basis van zonne-energie en het maximale AC-vermogen van de omvormer(s) als het een installatie op basis van zonne-energie betreft;
2° het bruto nominaal vermogen en het type windturbine binnen het project als het een installatie op basis van windenergie betreft;
3° het adres en het kadastrale perceel van de installatie;
4° de lijst van de verwachte projectkosten die in aanmerking komen;
5° de verwachte jaarlijkse energieopbrengst van de installatie, berekend volgens een methode die de minister bepaalt;
6° de financiële steun waarop een beroep kan worden gedaan in het kader van andere ondersteuningsmaatregelen;
7° de aangevraagde steun, uitgedrukt in euro en als percentage van de kosten die in aanmerking komen;
8° de gegevens van de aanvrager en, als de aanvrager een onderneming is, de naam en het KBO-nummer van de onderneming;
9° een inschatting van de begin- en einddatum van het project;
10° een kopie van de volledig en ontvankelijk verklaarde omgevingsvergunningsaanvraag, als een omgevingsvergunning vereist is voor de installatie;
11° als de aanvrager een onderneming is, een verklaring op eer waarin de aanvrager verklaart dat deze geen onderneming in moeilijkheden is als vermeld in artikel 2, 18 van de Algemene Groepsvrijstellingsverordening.
12° als het een installatie op basis van zonne-energie betreft, de oriëntatie(s) en hellingshoek(en) van de installatie met de bijhorende verwachte jaarlijkse energieopbrengst. Dit wordt onderbouwd met een digitale kopie van de berekening of berekeningen van de te verwachten energieopbrengst van de installatie of installatiedelen, die als bijlage bij de aanvraag wordt gevoegd;
13° als het een installatie op basis van windenergie betreft, wordt de berekening van de verwachte jaarlijkse energieopbrengst zoals vermeld in 5°, onderbouwd met de volgende bijlagen:
a) een plattegrond van de locatie, met aanduiding van de geplande windturbine en van alle obstakels opgelijst in een methode door de minister bepaald;
b) een gecertificeerde vermogenscurve, indien beschikbaar;
c) de resultaten en details van uitvoering van een windmeting, indien beschikbaar;
d) een kopie van de berekening van de te verwachten energieopbrengst van de installatie uitgevoerd met de digitale rekentool aangeboden op de website van het Vlaams Energie- en Klimaatagentschap;
14° de EAN-code voor afname van de aansluiting, zoals bedoeld in artikel 7.11.1, § 1, tweede lid, indien deze op het moment van de aanvraag gekend is.".
```

### flemish-energy-decree-2010 p-fceb5029c526cd0302aeb5a3 (context)

```text
15° als de installatie behoort tot de categorie vermeld in artikel 7.11.1, § 1, derde lid, 2° /1 of 2° /2, een verklaring op eer waarin de aanvrager verklaart te voldoen aan de door de minister opgelegde voorwaarden voor deze installaties zoals vermeld in artikel 7.11.1, § 1, achtste lid.
De bedragen vermeld in het tweede lid, 4° en 7°, zijn de bedragen vóór de aftrek van belastingen of andere heffingen.
De minister kan nadere regels vastleggen over de voorwaarden en de modaliteiten voor de aanvraagprocedure.
Het VEKA beslist over de ontvankelijkheid van de steunaanvragen aan de hand van al de volgende criteria:
1° de steunaanvraag is ingediend met de formulieren die daarvoor bestemd zijn;
2° de steunaanvraag is volledig en correct ingevuld;
3° de steunaanvraag is tijdig ingediend;
4° de steunaanvraag voldoet aan de bepalingen van artikel 7.11.1, § 1 en § 3 en van artikel 7.11.3, § 3, vierde lid en zevende lid.,.
De aanvrager wordt binnen twee maanden na de dag waarop het VEKA de steunaanvraag heeft ontvangen, schriftelijk of elektronisch met een beveiligde zending op de hoogte gebracht van de beslissing dat de steunaanvraag niet ontvankelijk is. Die kennisgeving vermeldt:
1° de motivering;
2° de mogelijkheid om een nieuwe steunaanvraag in te dienen bij een volgende call.
De aanvrager kan de steunaanvraag alleen rechtsgeldig intrekken binnen de opengestelde termijn van de call. Als de steunaanvraag wordt ingetrokken nadat de opengestelde termijn van de call verstreken is, is artikel 7.11.4, § 5, tweede lid, 3°, van toepassing.
```

