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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at fe98a7a59185957c1c91d9f5f4ea840cf70a317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.9,
  "detail": "run by the remote factory executor at fe98a7a59185957c1c91d9f5f4ea840cf70a317a"
 }
]
```

## lk-aebc5490-a48b-4a34-ab57-b665cdd6592d

- inputSha256: `27079a3bcabae7a86100793c8c44bb965f0531bc9d61bb0e3e0133c9e33eb728`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1a21edf7b5fa8e75da6b83c2 (context), eu-clp-regulation-1272-2008/p-01b63d64d35d06bd826c7a10 (cited), eu-clp-regulation-1272-2008/p-70db84ea2d270ae6b5a8764b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aebc5490-a48b-4a34-ab57-b665cdd6592d","kind":"obligation","title":"CLP Article 17(2): language of product label","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01b63d64d35d06bd826c7a10","quote":"Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld."}],"actor":{"text":"Suppliers of products subject to Article 17.","evidenceIds":["e1","e2"]},"action":{"text":"Provide label information in official language(s) of market Member State.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Member State may determine otherwise; additional languages permitted if same information appears in each.","evidenceIds":["e1","e2"]}],"limitations":["Belgian regional language requirements and national exceptions need independent verification.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f

- inputSha256: `ab1d7ee994a5fbc9ef92bfb61f1f74c4e06fd2b77976bbc47da32b1384ff0d8d`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-5e823a935fd3f5fe7d933645 (context), eu-clp-regulation-1272-2008/p-e572a08f56d58ff7b4922165 (cited), eu-clp-regulation-1272-2008/p-6979a9eddc18bf274a27c971 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f","kind":"obligation","title":"CLP Annex I 2.11.3: self-heating hazard communication","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-e572a08f56d58ff7b4922165","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.11.2 vermelde etiketteringselementen gebruikt."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 2.11.2 label elements for classified self-heating substances or mixtures.","evidenceIds":["e1"]},"limitations":["Preserve supplier classification and label; no independent classification or testing.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00

- inputSha256: `41118c5e5538772324863a06f747a55125c32b7aef13eb95cae1e77564fbe6bd`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ef12c4e7bbed36a5c72d6f8a (context), eu-clp-regulation-1272-2008/p-123eb55f38a8f8051976a6b6 (cited), eu-clp-regulation-1272-2008/p-762b88507dd5e0fa3df7ab2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00","kind":"definition","title":"CLP Annex I 2.12.1: water-reactive hazard concept","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-123eb55f38a8f8051976a6b6","quote":"Onder „stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen” worden verstaan vaste of vloeibare stoffen en mengsels die door interactie met water spontaan kunnen ontvlammen of ontvlambare gassen kunnen ontwikkelen in gevaarlijke hoeveelheden."}],"actor":{"text":"Safety professional recording supplier hazards.","evidenceIds":["e1"]},"action":{"text":"Recognise the water-reactive hazard class and preserve supplier warnings.","evidenceIds":["e1"]},"limitations":["No test procedures or classification calculations; consult SDS and competent risk assessment.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01

- inputSha256: `1a212312dd5c8319792d3bc6670d3670c5947a6f970a0dfebca6714857877594`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-2a56ff8fe43e2b4a656e3d66 (context), eu-clp-regulation-1272-2008/p-7335a09750685a3b206c495c (cited), eu-clp-regulation-1272-2008/p-c8aedc3091adc5e3fb52947f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01","kind":"definition","title":"CLP Annex I 2.14.1: oxidising solid concept","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7335a09750685a3b206c495c","quote":"Onder „oxiderende vaste stoffen” worden verstaan vaste stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen."}],"actor":{"text":"Safety professional recording supplier hazards.","evidenceIds":["e1"]},"action":{"text":"Recognise oxidising solids as capable of promoting combustion even when not themselves combustible.","evidenceIds":["e1"]},"limitations":["Use supplier classification; do not infer category from chemical composition.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02

- inputSha256: `2a8e7fd4d32e310e02712c952ae14e18195674ce578f729093264be3be9c9f86`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7335a09750685a3b206c495c (context), eu-clp-regulation-1272-2008/p-c8aedc3091adc5e3fb52947f (cited), eu-clp-regulation-1272-2008/p-aa26902f8ad12e68300d6829 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02","kind":"obligation","title":"CLP Annex I 2.14.3: oxidising solid label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-c8aedc3091adc5e3fb52947f","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.14.2 vermelde etiketteringselementen gebruikt."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 2.14.2 label elements for classified oxidising solids.","evidenceIds":["e1"]},"limitations":["No experimental procedures or independent hazard classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04

- inputSha256: `3afe33f405f38abb55f3b240ce2e848b0b393f2cc5a9ea80690f854fbc146240`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-aa26902f8ad12e68300d6829 (context), eu-clp-regulation-1272-2008/p-98d75ac565ee3794e32b435b (cited), eu-clp-regulation-1272-2008/p-58e21344c233abde8bba2a84 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04","kind":"reference","title":"CLP Annex I 2.15.2.2: organic peroxide hazard types","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-98d75ac565ee3794e32b435b","quote":"Organische peroxiden worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:"}],"actor":{"text":"Qualified classifier or safety professional.","evidenceIds":["e1"]},"action":{"text":"Recognise the existence of the seven specialist organic peroxide hazard types in authoritative supplier documentation.","evidenceIds":["e1"]},"limitations":["No testing procedures, composition thresholds or category calculation.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05

- inputSha256: `f38ce8b87a7e0288466e43ba4fbb90b64eedb0251bfa18a2b2bfe5979852c8b7`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-98d75ac565ee3794e32b435b (context), eu-clp-regulation-1272-2008/p-58e21344c233abde8bba2a84 (cited), eu-clp-regulation-1272-2008/p-af18768253bcb0e06e2b3c44 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05","kind":"obligation","title":"CLP Annex I 2.15.3: organic peroxide hazard communication","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-58e21344c233abde8bba2a84","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.15.1 vermelde etiketteringselementen gebruikt."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use the applicable table 2.15.1 label elements for already classified organic peroxides.","evidenceIds":["e1"]},"limitations":["Do not independently determine type, control temperature or storage conditions; use authoritative SDS and specialist advice.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06

- inputSha256: `9760d5a72f2fc3f7a1bebf8062a66d3374c71cc6cf730149230940cdfbd569e8`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-e66a61eb316ee406657dae84 (context), eu-clp-regulation-1272-2008/p-01ada545e75ab6959d61d9e9 (cited), eu-clp-regulation-1272-2008/p-8fe3897055308980fe61eea9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06","kind":"reference","title":"CLP Annex I 2.16.3: metal corrosion label cross-reference","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-01ada545e75ab6959d61d9e9","quote":"Op stoffen of mengsels die zijn ingedeeld als bijtend voor metalen doch niet als bijtend voor de huid en/of de ogen zijn de in punt 1.3.6 beschreven etiketteringsvoorschriften van toepassing."}],"actor":{"text":"Supplier assessing applicable labels.","evidenceIds":["e1"]},"action":{"text":"Consult the specific label provisions in Annex I 1.3.6 for qualifying metal-corrosive products.","evidenceIds":["e1"]},"limitations":["Read all conditions including consumer packaging; absence of a pictogram is not evidence of safety.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07

- inputSha256: `9107184e7ec7f0a5b6d39f12ab570c9be870772870182f073f61326646f0416b`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-01ada545e75ab6959d61d9e9 (context), eu-clp-regulation-1272-2008/p-8fe3897055308980fe61eea9 (cited), eu-clp-regulation-1272-2008/p-2372e2f90b6ff4e88ff1d0c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07","kind":"reference","title":"CLP Annex I table 2.17.2: desensitised explosives hazard labels","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8fe3897055308980fe61eea9","quote":"Etiketteringselementen voor ongevoelig gemaakte ontplofbare stoffen"}],"actor":{"text":"Safety professional consulting authoritative supplier documents.","evidenceIds":["e1"]},"action":{"text":"Locate the applicable hazard-communication table for the class.","evidenceIds":["e1"]},"limitations":["Table navigation only; no experimental criteria, processing methods or instructions to modify hazardous materials.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08

- inputSha256: `59dece955fe420671c03ff5ac3d069654372a34965d18fa3a9208c9dcece8045`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-c1e30e797e163324d3d4bc06 (context), eu-clp-regulation-1272-2008/p-53729d3a4c72322de6127b47 (cited), eu-clp-regulation-1272-2008/p-924d622110d8cc3fc69d64a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08","kind":"definition","title":"CLP Annex I 3.1.1: acute toxicity exposure routes","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-53729d3a4c72322de6127b47","quote":"Acute toxiciteit houdt in dat de stof of het mengsel bij eenmalige of kortstondige blootstelling via de mond, huid, of luchtwegen zeer schadelijk is voor de gezondheid (d.w.z. dodelijk)."}],"actor":{"text":"Safety professional recording supplier classifications.","evidenceIds":["e1"]},"action":{"text":"Recognise acute toxicity and distinguish oral, dermal and inhalation exposure routes.","evidenceIds":["e1"]},"limitations":["Do not infer safe exposure levels or calculate toxicity; consult SDS and competent workplace risk assessment.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-1a21edf7b5fa8e75da6b83c2 (context by lk-aebc5490-a48b-4a34-ab57-b665cdd6592d)

```text
Artikel 16
Indeling van stoffen die in de inventaris van indelingen en etiketteringen zijn opgenomen
1. Fabrikanten en importeurs mogen een stof anders indelen dan in de inventaris van indelingen en etiketteringen is gebeurd, mits zij bij de kennisgeving overeenkomstig artikel 40 de redenen voor de indeling aan het Agentschap meedelen.
2. Lid 1 is niet van toepassing als de in de inventaris van indelingen en etiketteringen opgenomen indeling een geharmoniseerde indeling is die in bijlage VI, deel 3, is opgenomen.
TITEL III
VOORLICHTING OVER DE GEVAREN VIA HET ETIKET
HOOFDSTUK 1
Inhoud van het etiket
```

### eu-clp-regulation-1272-2008 p-01b63d64d35d06bd826c7a10 (cited by lk-aebc5490-a48b-4a34-ab57-b665cdd6592d)

```text
Artikel 17
Algemene voorschriften
1. Als gevaarlijk ingedeelde stoffen en mengsels die zijn verpakt, worden van een etiket voorzien dat de volgende elementen bevat:
a) de naam, het adres en het telefoonnummer van de leverancier(s);
b) de nominale hoeveelheid van de stof of het mengsel in de aan het publiek aangeboden verpakking, tenzij die hoeveelheid elders op de verpakking wordt vermeld;
c) productidentificaties zoals vermeld in artikel 18;
d) indien toepasselijk, gevarenpictogrammen overeenkomstig artikel 19;
e) indien toepasselijk, signaalwoorden overeenkomstig artikel 20;
f) indien toepasselijk, gevarenaanduidingen overeenkomstig artikel 21;
g) indien toepasselijk, de toepasselijke veiligheidsaanbevelingen overeenkomstig artikel 22;
h) indien toepasselijk, een rubriek voor aanvullende informatie overeenkomstig artikel 25.
2. Het etiket wordt gesteld in de officiële taal of talen van de lidstaat (lidstaten) waar de stof of het mengsel in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
Leveranciers mogen op het etiket meer talen gebruiken dan door de lidstaten wordt vereist, mits in alle gebruikte talen dezelfde gegevens worden vermeld.
```

### eu-clp-regulation-1272-2008 p-70db84ea2d270ae6b5a8764b (context by lk-aebc5490-a48b-4a34-ab57-b665cdd6592d)

```text
Artikel 18
Productidentificaties
1. Het etiket bevat gegevens aan de hand waarvan de stof of het mengsel kan worden geïdentificeerd (hierna „productidentificaties” genoemd).
Voor de identificatie van de stof of het mengsel wordt dezelfde term gebruikt als in het veiligheidsinformatieblad dat wordt opgesteld overeenkomstig artikel 31 van Verordening (EG) nr. 1907/2006 (hierna „veiligheidsinformatieblad” genoemd), onverminderd artikel 17, lid 2, van deze verordening.
2. De productidentificatie van een stof bestaat ten minste uit het volgende:
a) indien de stof in bijlage VI, deel 3, is opgenomen, een naam en een identificatienummer zoals aldaar vermeld;
b) indien de stof niet in bijlage VI, deel 3, is opgenomen, maar wel in de inventaris van indelingen en etiketteringen, een naam en een identificatienummer zoals aldaar vermeld;
c) indien de stof noch in bijlage VI, deel 3, noch in de inventaris van indelingen en etiketteringen is opgenomen, het door de CAS toegekende nummer, hierna „CAS-nummer” genoemd, en de naam volgens de nomenclatuur van de IUPAC, hierna „IUPAC-nomenclatuur” genoemd, of het CAS-nummer en een andere internationale chemische naam of namen; of
d) indien er geen CAS-nummer beschikbaar is, de naam volgens de IUPAC-nomenclatuur of een andere internationale chemische naam of namen.
Indien de naam volgens de IUPAC-nomenclatuur meer dan 100 tekens lang is, mag een van de andere namen worden gebruikt (gangbare naam, handelsnaam, afkorting) als bedoeld in sectie 2.1.2 van bijlage VI van Verordening (EG) nr. 1907/2006, mits in de kennisgeving overeenkomstig artikel 40 de naam volgens de IUPAC-nomenclatuur en de gebruikte andere naam worden vermeld.
3. De productidentificatie van een mengsel bestaat uit:
a) de handelsnaam of de benaming van het mengsel, en
b) de identiteit van alle stoffen in het mengsel die bijdragen tot de indeling van het mengsel wat betreft acute toxiciteit, huidcorrosie of ernstig oogletsel, mutageniteit in geslachtscellen, kankerverwekkendheid, voortplantingstoxiciteit, sensibilisatie van de luchtwegen of de huid, specifieke doelorgaantoxiciteit (STOT) of aspiratiegevaar.
Indien op grond van het bepaalde onder b) een groot aantal chemische namen zou moeten worden vermeld, kan met vier chemische namen worden volstaan, tenzij meer dan vier namen nodig zijn om de aard en de ernst van de gevaren aan te geven.
Vermeld worden de chemische namen van de stoffen die in eerste instantie aanleiding geven tot de belangrijkste gezondheidsgevaren waarop de indeling en de gekozen bijbehorende gevarenaanduidingen gebaseerd zijn.
```

### eu-clp-regulation-1272-2008 p-5e823a935fd3f5fe7d933645 (context by lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P302 + P335 + P334 P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag
Veiligheidsaanbevelingen i.v.m. verwijdering
▼B
2.10.4. Aanvullende overwegingen bij de indeling
2.10.4.1. De indelingsprocedure voor pyrofore vaste stoffen hoeft niet te worden toegepast wanneer de ervaring met de vervaardiging of verwerking uitwijst dat een stof of mengsel bij blootstelling aan lucht bij normale temperaturen niet spontaan ontbrandt (dat wil zeggen dat bekend is dat de stof bij kamertemperatuur langdurig (verscheidene dagen) stabiel is).
2.11. Voor zelfverhitting vatbare stoffen en mengsels
2.11.1. Definitie
2.11.1.1. Onder „voor zelfverhitting vatbare stoffen en mengsels” worden verstaan vloeibare of vaste stoffen of mengsels, met uitzondering van pyrofore vloeistoffen en pyrofore vaste stoffen, die bij blootstelling aan lucht zonder toevoer van energie voor zelfverhitting vatbaar zijn; deze stoffen en mengsels verschillen van pyrofore vloeistoffen en pyrofore vaste stoffen doordat zij slechts in grote hoeveelheden (verscheidene kilogrammen) en na lange tijdsduur (uren of dagen) ontbranden.
▼M2
2.11.1.2. Zelfverhitting van een stof of mengsel is een proces waarbij door de geleidelijke reactie van die stof of dat mengsel met zuurstof (uit de lucht) warmteontwikkeling plaatsvindt. Indien de warmte sneller geproduceerd wordt dan zij wordt afgevoerd, stijgt de temperatuur van de stof of het mengsel, waardoor na zekere tijd zelfontsteking en verbranding kunnen optreden.
▼B
2.11.2. Indelingscriteria
2.11.2.1. Stoffen en mengsels worden ingedeeld als voor zelfverhitting vatbare stoffen of mengsels van deze klasse als bij de tests in de ►M4 UN RTDG ◄ , Manual of Tests and Criteria, deel III, onderafdeling 33.3.1.6:
a) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 25 mm bij 140 oC;
b) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een negatief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 120 oC en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 3 m3;
c) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 100 mm bij 100 oC levert een negatief resultaat op en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 450 liter;
d) een test met een kubusvormig monster met een ribbe van 100 mm bij 140 oC levert een positief resultaat op en een test met een kubusvormig monster met een ribbe van 100 mm bij 100 oC levert een positief resultaat op.
2.11.2.2. Voor zelfverhitting vatbare stoffen en mengsels worden in een van de twee categorieën van deze klasse ingedeeld als het resultaat van de tests die overeenkomstig testmethode N.4 in deel III, onderafdeling 33.3.1.6, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria worden verricht, aan de criteria in tabel 2.11.1 beantwoordt.
Tabel 2.11.1.
```

### eu-clp-regulation-1272-2008 p-e572a08f56d58ff7b4922165 (cited by lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f)

```text
Stoffen en mengsels die voor zelfverhitting vatbaar zijn
Categorie | Criteria
1 | Een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een positief resultaat op.
2 | a) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een negatief resultaat op en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 3 m3; of b) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een test met een kubusvormig monster met een ribbe van 25 mm bij 140 oC levert een negatief resultaat op, een positief resultaat wordt verkregen met een kubusvormig monster met en ribbe van 100 mm bij 120 oC en de stof of het mengsel zal worden verpakt in verpakkingen met een volume van meer dan 450 liter; of c) een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 140 oC en een negatief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 25 mm bij 140 oC en een positief resultaat wordt verkregen met een kubusvormig monster met een ribbe van 100 mm bij 100 oC;
Noot:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.11.2.3. Stoffen en mengsels waarvan de zelfontbrandingstemperatuur voor een volume van 27 m3 hoger is dan 50 oC, worden niet ingedeeld als voor zelfverhitting vatbare stoffen of mengsels.
2.11.2.4. Stoffen en mengsels waarvan de zelfontbrandingstemperatuur voor een volume van 450 liter hoger is dan 50 oC, worden niet ingedeeld in categorie 1 van deze klasse.
2.11.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.11.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.11.2.
Etiketteringselementen voor stoffen en mengsels die voor zelfverhitting vatbaar zijn
Indeling | Categorie 1 | Categorie 2
GHS-pictogrammen | [image: image] | [image: image]
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | H251: Vatbaar voor zelfverhitting; kan vlam vatten | H252: In grote hoeveelheden vatbaar voor zelfverhitting; kan vlam vatten
Veiligheidsaanbevelingen i.v.m. preventie | P235 P280 | P235 P280
Veiligheidsaanbevelingen i.v.m. reactie
Veiligheidsaanbevelingen i.v.m. opslag | P407 P413 P420 | P407 P413 P420
```

### eu-clp-regulation-1272-2008 p-6979a9eddc18bf274a27c971 (context by lk-b36e2810-4b91-4a63-a6b2-7ca830bc2d0f)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering
▼B
2.11.4. Aanvullende overwegingen bij de indeling
2.11.4.1. Zie figuur 2.11.1 voor een gedetailleerd stroomschema van de indeling, waarin is aangegeven welke tests voor de verschillende categorieën moeten worden verricht.
2.11.4.2. De indelingsprocedure voor stoffen en mengsels die voor zelfverhitting vatbaar zijn, hoeft niet te worden toegepast als de resultaten van een screeningtest afdoende getoetst kunnen worden aan de indelingstest en een passende veiligheidsmarge wordt toegepast. Voorbeelden van screeningtests zijn:
a) de test met de Grewer-oven (VDI guideline 2263, deel 1, 1990, Test methods for the Determination of the Safety Characteristics of Dusts) met een begintemperatuur van 80 K boven de referentietemperatuur voor een volume van 1 l;
b) de screeningtest voor bulkpoeder (N. Gibson, D.J Harper en R. Rogers, Evaluation of the fire and explosion risks in drying powders, Plant Operations Progress, 4 (3), 181-189, 1985) met een begintemperatuur van 60 K boven de referentietemperatuur voor een volume van 1 l.
Figuur 2.11.1
Figuur voor zelfverhitting vatbare stoffen en mengsels
[image: image]
Tekst van het beeld
STOF/MENGSEL
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 100 mm bij 140 °C?
NEE
NIET INGEDEELD
JA
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 25 mm bij 140 °C?
JA
```

### eu-clp-regulation-1272-2008 p-ef12c4e7bbed36a5c72d6f8a (context by lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00)

```text
Categorie 1
Gevaar
NEE
Is de stof/het mengsel verpakt in meer dan 3 m3?
JA
Categorie 2
Waarschuwing
NEE
Ontstaat gevaarlijke zelfverhitting bij een test met een
kubusvormig monster met een ribbe van 100 mm bij 120 °C?
NEE
NIET INGEDEELD
JA
Is de stof/het mengsel verpakt in een volume van meer dan
450 liter?
JA
Catégorie 2
Waarschuwing
NEE
Ontstaat gevaarlijke zelfverhitting bij een test met een
```

### eu-clp-regulation-1272-2008 p-123eb55f38a8f8051976a6b6 (cited by lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00)

```text
kubusvormig monster met een ribbe van 100 mm bij 100°?
JA
Catégorie 2
Waarschuwing
NEE
NIET INGEDEELD
2.12. Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen
2.12.1. Definitie
Onder „stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen” worden verstaan vaste of vloeibare stoffen en mengsels die door interactie met water spontaan kunnen ontvlammen of ontvlambare gassen kunnen ontwikkelen in gevaarlijke hoeveelheden.
2.12.2. Indelingscriteria
2.12.2.1. Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen, worden overeenkomstig tabel 2.12.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test N.5 in deel III, onderafdeling 33.4.1.4, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
▼M19
Tabel 2.12.1
Criteria voor stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen
Categorie | Criteria
1 | Stoffen en mengsels die bij kamertemperatuur heftig met water reageren waarbij het geproduceerde gas gewoonlijk spontaan ontbrandt, of die bij kamertemperatuur gemakkelijk met water reageren waarbij de gasontwikkeling per minuut ten minste 10 liter ontvlambaar gas per kilo stof bedraagt.
2 | Stoffen en mengsels die bij kamertemperatuur gemakkelijk met water reageren waarbij de maximale gasontwikkeling per uur ten minste 20 liter ontvlambaar gas per kilo stof bedraagt, en die niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die bij kamertemperatuur langzaam met water reageren waarbij de maximale gasontwikkeling per uur ten minste 1 liter ontvlambaar gas per kilo stof bedraagt, en die niet aan de criteria voor categorie 1 of 2 voldoen.
Noot:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of vervoer wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, moet de stof ook in de nieuwe vorm worden getest.
```

### eu-clp-regulation-1272-2008 p-762b88507dd5e0fa3df7ab2a (context by lk-c47f3901-5a92-4b74-b7c3-6db941cd3e00)

```text
▼B
2.12.2.2. Stoffen en mengsels worden ingedeeld als stoffen of mengsels die in contact met water ontvlambare gassen ontwikkelen, als bij een stap van de testprocedure zelfontbranding optreedt.
2.12.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.12.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.12.2.
Etiketteringselementen voor stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H260: In contact met water komen ontvlambare gassen vrij die spontaan kunnen ontbranden | H261: In contact met water komen ontvlambare gassen vrij | H261: In contact met water komen ontvlambare gassen vrij
Veiligheidsaanbevelingen i.v.m. preventie | P223 P231 + P232 P280 | P223 P231 + P232 P280 | P231 + P232 P280
Veiligheidsaanbevelingen i.v.m. reactie | P302 + P335 + P334 P370 + P378 | P302 + P335 + P334 P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P402 + P404 | P402 + P404 | P402 + P404
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.12.4. Aanvullende overwegingen bij de indeling
2.12.4.1. De indelingsprocedure voor deze klasse hoeft niet te worden toegepast als:
a) de chemische structuur van de stof of het mengsel geen metalen of metalloïden bevat; of
b) de ervaring met de vervaardiging of verwerking uitwijst dat de stof of het mengsel niet met water reageert (de stof is bijvoorbeeld met water vervaardigd of gereinigd); of
```

### eu-clp-regulation-1272-2008 p-2a56ff8fe43e2b4a656e3d66 (context by lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01)

```text
c) bekend is dat de stof of het mengsel in water oplosbaar is en dan een stabiel mengsel vormt.
2.13. Oxiderende vloeistoffen
2.13.1. Definitie
Onder „oxiderende vloeistoffen” worden verstaan vloeibare stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen.
2.13.2. Indelingscriteria
2.13.2.1. Een oxiderende vloeistof wordt overeenkomstig tabel 2.13.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test O.2 in deel III, onderafdeling 34.4.2, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Tabel 2.13.1.
Criteria voor oxiderende vloeistoffen
Categorie | Criteria
1 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose spontaan ontbranden; of die in een massaverhouding van 1:1 gemengd met cellulose een lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 50 % perchloorzuur en cellulose in een massaverhouding van 1:1.
2 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose een gelijke of lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 40 % natriumchloraatoplossing in water en cellulose in een massaverhouding van 1:1; en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose een gelijke of lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 65 % salpeterzuuroplossing in water en cellulose in een massaverhouding van 1:1; en niet aan de criteria voor de categorieën 1 en 2 voldoen.
2.13.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.13.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.13.2.
Etiketteringselementen voor oxiderende vloeistoffen
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
```

### eu-clp-regulation-1272-2008 p-7335a09750685a3b206c495c (cited by lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01, lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02)

```text
Gevarenaanduiding | H271: Kan brand veroorzaken of bevorderen; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.13.4. Aanvullende overwegingen bij de indeling
2.13.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.13.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.13.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.13.4.4. Als stoffen of mengsels een drukverhoging veroorzaken (te hoog of te laag) als gevolg van chemische reacties die niet typerend zijn voor de oxiderende eigenschappen van de stof of het mengsel, wordt de test in deel III, onderafdeling 34.4.2, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria herhaald met een inerte stof, zoals diatomiet (kieselgoer), in plaats van de cellulose teneinde meer duidelijkheid te krijgen over de aard van de reactie en na te gaan of er sprake is van vals-positieve resultaten.
2.14. Oxiderende vaste stoffen
2.14.1. Definitie
Onder „oxiderende vaste stoffen” worden verstaan vaste stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen.
2.14.2. Indelingscriteria
2.14.2.1. ►M12 Een oxiderende vaste stof wordt overeenkomstig tabel 2.14.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test O.1 in deel III, onderafdeling 34.4.1, of test O.3 in deel III, onderafdeling 34.4.3 van de UN RTDG, Manual of Tests and Criteria: ◄
▼M12
Tabel 2.14.1.
```

### eu-clp-regulation-1272-2008 p-c8aedc3091adc5e3fb52947f (cited by lk-c47f3902-5a92-4b74-b7c3-6db941cd3e01, lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02)

```text
Criteria voor oxiderende vaste stoffen
Categorie | Criteria bij gebruik van test O.1 | Criteria bij gebruik van test O.3
1 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:2. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 3:1.
2 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 2:3, en niet aan de criteria voor categorie 1 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:1, en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:7, en niet aan de criteria voor de categorieën 1 en 2 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:2, en niet aan de criteria voor de categorieën 1 en 2 voldoen.
▼B
Noot 1:
Sommige oxiderende vaste stoffen leveren ook onder bepaalde omstandigheden ontploffingsgevaar op (wanneer zij in grote hoeveelheden worden bewaard). Sommige soorten ammoniumnitraat leveren bij extreme omstandigheden ontploffingsgevaar op; dit gevaar kan worden beoordeeld met de „Resistance to detonation test” ►M12 (IMSBC-code (International Maritime Solid Bulk Cargoes Code, IMO), aanhangsel 2, punt 5) ◄ . Op het veiligheidsinformatieblad moet relevante informatie worden gegeven.
Noot 2:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.14.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.14.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.14.2.
Etiketteringselementen voor oxiderende vaste stoffen
| Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H271: Kan brand of ontploffingen veroorzaken; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
```

### eu-clp-regulation-1272-2008 p-aa26902f8ad12e68300d6829 (context by lk-c47f3903-5a92-4b74-b7c3-6db941cd3e02, lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.14.4. Aanvullende overwegingen bij de indeling
2.14.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.14.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.14.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.15. Organische peroxiden
2.15.1. Definitie
2.15.1.1. Onder „organische peroxiden” worden verstaan vloeibare of vaste organische stoffen die het bivalente structuurelement -O-O- bevatten en als derivaten van waterstofperoxide kunnen worden beschouwd, waarin één of beide waterstofatomen vervangen zijn door organische radicalen. Hieronder worden ook begrepen organische peroxidemengsels (samenstellingen) die ten minste één organisch peroxide bevatten. Organische peroxiden zijn stoffen en mengsels die thermisch instabiel zijn en vatbaar zijn voor exotherme zelfversnellende ontleding. Daarnaast kunnen zij een of meer van de volgende eigenschappen bezitten:
i) vatbaar zijn voor explosieve ontleding;
ii) snel verbranden;
iii) schok- of wrijvingsgevoelig zijn;
iv) gevaarlijk reageren met andere stoffen.
2.15.1.2. Organische peroxiden worden geacht explosieve eigenschappen te hebben wanneer laboratoriumproeven uitwijzen dat het mengsel (de formulering) kan detoneren, snel explosief kan verbranden of bij verwarming onder opsluiting een heftige reactie kan vertonen.
2.15.2. Indelingscriteria
2.15.2.1. Indeling in deze klasse wordt overwogen voor alle organische peroxiden, tenzij zij:
```

### eu-clp-regulation-1272-2008 p-98d75ac565ee3794e32b435b (cited by lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04, lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
a) niet meer dan 1,0 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij niet meer dan 1,0 % waterstofperoxide bevatten; of
b) niet meer dan 0,5 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij meer dan 1,0 %, maar niet meer dan 7,0 % waterstofperoxide bevatten.
Opmerking
Het beschikbare zuurstofgehalte ( %) van een organisch peroxidemengsel wordt gegeven door de formule:
[image: image]
waarbij:
ni | = | het aantal peroxygroepen per molecuul organisch peroxide i;
ci | = | de concentratie (gewichtspercent) van organisch peroxide i;
mi | = | de molecuulmassa van organisch peroxide i.
2.15.2.2. Organische peroxiden worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:
a) organische peroxiden die in de verpakking kunnen detoneren of snel explosief kunnen verbranden, worden ingedeeld als organisch peroxide van TYPE A;
b) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren of snel explosief kunnen verbranden, maar wel onder invloed van warmte in de verpakking kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE B;
c) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren, snel explosief kunnen verbranden of onder invloed van warmte kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE C;
d) organische peroxiden die bij laboratoriumproeven:
i) gedeeltelijk detoneren, niet snel explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
ii) in het geheel niet detoneren, langzaam explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
iii) in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een matige reactie vertonen,
worden ingedeeld als organisch peroxide van TYPE D;
e) organische peroxiden die bij laboratoriumproeven in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een geringe of geen reactie vertonen, worden ingedeeld als organisch peroxide van TYPE E;
f) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, een geringe of geen reactie vertonen bij verwarming onder opsluiting en een gering of geen explosief vermogen bezitten, worden ingedeeld als organisch peroxide van TYPE F;
```

### eu-clp-regulation-1272-2008 p-58e21344c233abde8bba2a84 (cited by lk-c47f3905-5a92-4b74-b7c3-6db941cd3e04, lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
g) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, geen reactie vertonen bij verwarming onder opsluiting en geen explosief vermogen bezitten, worden, mits zij thermisch stabiel zijn (SADT van 60 oC of hoger voor een verpakking van 50 kg) ( 11 ) en, voor vloeibare mengsels, een verdunningsmiddel met een kookpunt van ten minste 150 oC voor desensibilisatie wordt gebruikt, ingedeeld als organisch peroxide van TYPE G. Indien het organische peroxide niet thermisch stabiel is of een verdunningsmiddel met een kookpunt van minder dan 150 oC voor desensibilisatie wordt gebruikt, wordt het organische peroxide ingedeeld als organisch peroxide van TYPE F.
Wanneer de test in verpakte vorm wordt uitgevoerd en de verpakking wordt gewijzigd, wordt een nieuwe test uitgevoerd wanneer geoordeeld wordt dat de wijziging van de verpakking gevolgen heeft voor de uitkomst van de test.
2.15.2.3. Criteria voor temperatuurregeling
De volgende organische peroxiden worden aan temperatuurregeling onderworpen:
a) organische peroxiden van de typen B en C met een Sadt ≤ 50o C;
b) organische peroxiden van type D met een Sadt ≤ 50o C die bij verwarming onder opsluiting een matige reactie vertonen ( 12 ) of met een Sadt ≤ 45o C die bij verwarming onder opsluiting een geringe of geen reactie vertonen; en tevens
c) organische peroxiden van de typen E en F met een Sadt ≤ 45o C.
Deel II, afdeling 28, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria bevat testmethoden voor het bepalen van de Sadt en het afleiden van de controletemperatuur en de kritieke temperatuur. De gekozen test wordt verricht op een wijze die representatief is voor de omvang en de materialen van de verpakking.
2.15.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.15.1 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.15.1.
Etiketteringselementen voor organische peroxiden
Indeling | Type A | Type B | Type C & D | Type E & F | Type G
GHS-pictogrammen | [image: image] | [image: image] | [image: image] | [image: image] | Aan deze gevarencategorie zijn geen etiketteringselementen toegewezen
Signaalwoord | Gevaar | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H240: Ontploffingsgevaar bij verwarming | H241: Brand- of ontploffingsgevaar bij verwarming | H242: Brandgevaar bij verwarming | H242: Brandgevaar bij verwarming
Veiligheidsaanbevelingen i.v.m. preventie | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280 | P210 P234 P235 P240 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370 + P372 + P380 + P373 | P370 + P380 + P375 [+ P378] (1) | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P403 P410 P411 P420 | P403 P410 P411 P420 | P403 P410 P411 P420 | P403 P410 P411 P420
```

### eu-clp-regulation-1272-2008 p-af18768253bcb0e06e2b3c44 (context by lk-c47f3906-5a92-4b74-b7c3-6db941cd3e05)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501 | P501
(1) Zie de inleiding van bijlage IV voor details over het gebruik van vierkante haakjes.
▼B
Aan type G zijn geen gevarenvoorlichtingselementen toegewezen, het type komt aan bod in verband met eigenschappen die behoren tot andere gevarenklassen.
2.15.4. Aanvullende overwegingen bij de indeling
2.15.4.1. Organische peroxiden worden per definitie ingedeeld op grond van hun chemische structuur en het beschikbare zuurstofgehalte en het waterstofperoxidegehalte van het mengsel (zie punt 2.15.2.1). De voor de indeling benodigde gegevens over de eigenschappen van organische peroxiden worden proefondervindelijk bepaald. De indeling van organische peroxiden vindt plaats overeenkomstig de testreeksen A tot en met H in deel II van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria. De indelingsprocedure is beschreven in figuur 2.15.1.
2.15.4.2. Mengsels van reeds ingedeelde organische peroxiden mogen worden ingedeeld bij hetzelfde type organisch peroxide als het gevaarlijkste bestanddeel. Omdat twee stabiele componenten echter een thermisch minder stabiel mengsel kunnen vormen, wordt wel de temperatuur van zelfversnellende ontleding (Sadt) van het mengsel bepaald.
Noot: De som van de afzonderlijke delen kan gevaarlijker zijn dan de afzonderlijke bestanddelen.
▼M12
Figuur 2.15.1
Organische peroxiden
[image: image]
Tekst van het beeld
4.2 Ja, traag
4.3 Nee
Verbrandt het snel explosief in een verpakking?
Wat is het effect van verwarming onder gedefinieerde opsluiting?
3.2 Ja, traag
3.3 Nee
Kan het een deflagratie voortplanten?
```

### eu-clp-regulation-1272-2008 p-e66a61eb316ee406657dae84 (context by lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06)

```text
2.16.2. Indelingscriteria
2.16.2.1. Voor metalen bijtende stoffen en mengsels worden overeenkomstig Tabel 2.16.1 in de enige categorie van deze klasse ingedeeld aan de hand van de test in deel III, onderafdeling 37.4, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Tabel 2.16.1.
Criteria voor stoffen en mengsels die bijtend zijn voor metalen
Categorie | Criteria
1 | Corrosiesnelheid op oppervlakken van staal of aluminium overschrijdt 6,25 mm per jaar bij een testtemperatuur van 55 oC wanneer beide materialen worden getest.
Noot:
Wanneer uit de eerste test op staal of aluminium blijkt dat de stof of het mengsel bijtend is, hoeft de test op het andere materiaal niet te worden uitgevoerd.
2.16.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.16.2 vermelde etiketteringselementen gebruikt.
Tabel 2.16.2.
Etiketteringselementen voor stoffen en mengsels die bijtend zijn voor metalen
Indeling | categorie 1
GHS-pictogram | [image: image]
Signaalwoord: | Waarschuwing
Gevarenaanduiding | H290: Kan bijtend zijn voor metalen
Voorzorgsmaatregelen i.v.m. reactie | P234
Voorzorgsmaatregelen i.v.m. reactie | P390
Voorzorgsmaatregelen i.v.m. opslag | P406
Voorzorgsmaatregelen i.v.m. reactie
```

### eu-clp-regulation-1272-2008 p-01ada545e75ab6959d61d9e9 (cited by lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06, lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07)

```text
▼M4
Noot:
Op stoffen of mengsels die zijn ingedeeld als bijtend voor metalen doch niet als bijtend voor de huid en/of de ogen zijn de in punt 1.3.6 beschreven etiketteringsvoorschriften van toepassing.
▼B
2.16.4. Aanvullende overwegingen bij de indeling
2.16.4.1. De corrosiesnelheid kan worden gemeten volgens de testmethode van deel III, onderafdeling 37.4, van de ►M4 UN RTDG ◄ , Manual of tests and Criteria. De monsters die voor de test worden gebruikt, bestaan uit de volgende materialen:
a) voor de test op staal, de typen:
— S235JR + CR (1.0037 resp.St 37-2),
— S275J2G3 + CR (1.0144 resp. St 44-3), ISO 3574 zoals gewijzigd, Unified Numbering System (UNS) G 10200, of SAE 1020;
b) voor de test op aluminium: de niet-geanodiseerde typen 7075-T6 of AZ5GU-T6.
▼M19
2.17. Ongevoelig gemaakte ontplofbare stoffen
2.17.1. Definities en algemene overwegingen
2.17.1.1. | Ongevoelig gemaakte ontplofbare stoffen zijn vaste of vloeibare ontplofbare stoffen of mengsels die zijn geflegmatiseerd om hun explosieve eigenschappen zodanig te onderdrukken dat er geen gevaar van massaexplosie is en dat zij niet te snel branden, waardoor zij niet in de gevarenklasse „Ontplofbare stoffen” hoeven worden ingedeeld (zie ook punt 2.1.4.1, derde alinea) ( 13 )
2.17.1.2. | Onder de gevarenklasse ontplofbare stoffen vallen: a) vaste ongevoelig gemaakte ontplofbare stoffen: ontplofbare stoffen en mengsels die met water of alcohol worden bevochtigd of met andere stoffen worden verdund tot een vast homogeen mengsel om hun explosieve eigenschappen te onderdrukken; OPMERKING: Ongevoeligmaking door vorming van hydraten van de stoffen is hierbij inbegrepen. b) vloeibare ongevoelig gemaakte ontplofbare stoffen: ontplofbare stoffen en mengsels die worden opgelost of in suspensie gebracht in water of een andere vloeistof om een homogeen vloeistofmengsel te vormen om hun explosieve eigenschappen te onderdrukken.
2.17.2. Indelingscriteria
2.17.2.1. | Ontplofbare stoffen die ongevoelig zijn gemaakt kunnen in deze klasse worden ingedeeld tenzij in die toestand: a) het de bedoeling is een praktisch explosief of pyrotechnisch effect te produceren; b) er een gevaar voor massa-explosie bestaat volgens testseries 6a) of 6b) of de gecorrigeerde brandsnelheid volgens de in deel V, deel 51.4 van de UN Recommendations on the Transport of Dangerous Goods beschreven brandsnelheidstest groter is dan 1 200 kg/min, of c) de exotherme ontledingsenergie lager is dan 300 J/g. NOOT 1: Stoffen of mengsels die in ongevoelig gemaakte staat voldoen aan criterium a) of b), worden ingedeeld als ontplofbare stoffen (zie afdeling 2.1). Stoffen of mengsels die voldoen aan criterium c), kunnen vallen binnen het toepassingsgebied van andere fysische gevarenklassen. NOOT 2: De exotherme ontledingsenergie kan worden geschat met een geschikte calorimetrische techniek (zie deel 20, onderafdeling 20.3.3.3, van deel II van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria).
2.17.2.2. | Ongevoelig gemaakte ontplofbare stoffen worden in een van de vier categorieën van deze klasse ingedeeld en verpakt voor levering en gebruik op grond van de gecorrigeerde brandsnelheid (Ac), waarbij de brandsnelheid wordt bepaald aan de hand van de in deel V, onderafdeling 51.4, van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria beschreven brandsnelheidstest „burning rate test (external fire)” volgens tabel 2.17.1: Tabel 2.17.1 Criteria voor ongevoelig gemaakte ontplofbare stoffen Categorie | Criteria 1 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 300 kg/min maar niet meer dan 1 200 kg/min 2 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 140 kg/min maar minder dan 300 kg/min 3 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 60 kg/min maar minder dan 140 kg/min 4 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) van minder dan 60 kg/min Noot 1: Ongevoelig gemaakte ontplofbare stoffen moeten zo worden voorbereid dat zij homogeen blijven en niet gaan scheiden tijdens normale opslag en verwerking, met name als zij door middel van bevochtiging ongevoelig zijn gemaakt. De fabrikant/leverancier moet daarom in het veiligheidsinformatieblad informatie verstrekken over de houdbaarheid en over manieren om de ongevoeligheid te verifiëren. Onder bepaalde omstandigheden kan het gehalte aan ongevoeligheidsagentia (bv. flegmatisator, bevochtigingsmiddel of behandeling) tijdens levering en gebruik afnemen, en kan het gevaar van de ongevoelig gemaakte ontplofbare stof toenemen. Bovendien moet het veiligheidsinformatieblad aanbevelingen bevatten voor het vermijden van het gevaar op brand, luchtdrukwerking of scherfwerking wanneer de stof of het mengsel niet voldoende ongevoelig gemaakt is. Noot 2: De explosieve eigenschappen van ongevoelig gemaakte ontplofbare stoffen worden bepaald aan de hand van testserie 2 van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria, en worden vermeld op het veiligheidsinformatieblad. Noot 3: Wat opslag, levering en gebruik betreft, vallen ongevoelig gemaakte ontplofbare stoffen niet tevens onder afdelingen 2.1 (ontvlambare stoffen), 2.6 (ontvlambare vloeistoffen) en 2.7 (ontvlambare vaste stoffen).
2.17.3. Voorlichting over de gevaren
Voor vaste of vloeibare stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.17.2 vermelde etiketteringselementen gebruikt.
```

### eu-clp-regulation-1272-2008 p-8fe3897055308980fe61eea9 (cited by lk-c47f3907-5a92-4b74-b7c3-6db941cd3e06, lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07)

```text
Tabel 2.17.2
Etiketteringselementen voor ongevoelig gemaakte ontplofbare stoffen
| Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
GHS-pictogram | [image: image] | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H206: Gevaar voor brand, luchtdrukwerking of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H207: Gevaar voor brand of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H207: Gevaar voor brand of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H208: Gevaar voor brand; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd
Veiligheidsaanbeveling Preventie | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370+ P380+ P375 | P370+ P380+ P375 | P370+ P380+ P375 | P371+ P380 + P375
Veiligheidsaanbeveling i.v.m. opslag | P401 | P401 | P401 | P401
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501 | P501 | P501
2.17.4. Aanvullende overwegingen bij de indeling
[image: image]
Tekst van het beeld
Nee
Is de exotherme ontledingsenergie minder dan 300 J/g ?
Ontplofbaar
subklasse 1.1
Ontplofbaar
subklasse 1.1
Gevarenklasse "Ontplofbare stoffen" (zie de criteria in punt 2.1)
```

### eu-clp-regulation-1272-2008 p-2372e2f90b6ff4e88ff1d0c6 (context by lk-c47f3908-5a92-4b74-b7c3-6db941cd3e07)

```text
Ja
Nee
Niet ingedeeld als ongevoelig gemaakte ontplofbare stof
Valt mogelijk binnen het toepassingsgebied van andere fysische gevarenklassen
Ja
Ja
Gevaar
Gevaar
Ja
Is het resultaat een massaexplosie?
Test 6(a), 6(b)
Bevat de stof/het mengsel een ontplofbare stof of mengsel die/dat is geflegmatiseerd om de ontplofbare eigenschappen te onderdrukken?
Is de stof/het mengsel vast of vloeibaar?
Nee
Ja
Nee
AC &gt; 1 200 kg/min?
Is het resultaat een massaexplosie?
Brandsnelheidstest
(deel V, onderafdeling 51.4)
```

### eu-clp-regulation-1272-2008 p-c1e30e797e163324d3d4bc06 (context by lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

```text
[image: image]
Tekst van het beeld
AC ≥ 60 kg/min maar &lt; 140 kg/min
Categorie 4
Categorie 3
Categorie 2
AC &lt; 60 kg/min
Waarschuwing
Ja
Nee
AC ≥ 140 kg/min maar&lt; 300 kg/min
Nee
Waarschuwing
Gevaar
Gevaar
Categorie 1
Ja
Ja
Ja
AC ≥ 300 kg/min maar &lt; 1 200 kg/min
```

### eu-clp-regulation-1272-2008 p-53729d3a4c72322de6127b47 (cited by lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

```text
Nee
Nee
2.17.4.1. | De indelingsprocedure voor ongevoelig gemaakte ontplofbare stoffen is niet van toepassing als: a) de stoffen of mengsels geen ontplofbare stoffen volgens de criteria van afdeling 2.1 bevatten, of b) de exotherme ontledingsenergie lager is dan 300 J/g.
2.17.4.2. | De exotherme ontledingsenergie wordt bepaald met gebruikmaking van de reeds ongevoelig gemaakte ontplofbare stof (d.w.z. het homogene vaste of vloeibare mengsel dat wordt gevormd door de ontplofbare stof en de stof die wordt of stoffen die worden gebruikt om de explosieve eigenschappen van de stof te onderdrukken). De exotherme ontledingsenergie kan worden geschat met een geschikte calorimetrische techniek (zie deel 20, onderafdeling 20.3.3.3, van deel II van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria).
▼B
3. DEEL 3: GEZONDHEIDSGEVAREN
3.1. Acute toxiciteit
3.1.1. Definities
▼M19
3.1.1.1. Acute toxiciteit houdt in dat de stof of het mengsel bij eenmalige of kortstondige blootstelling via de mond, huid, of luchtwegen zeer schadelijk is voor de gezondheid (d.w.z. dodelijk).
▼B
3.1.1.2. De gevarenklasse acute toxiciteit is onderverdeeld in:
— acute orale toxiciteit;
— acute dermale toxiciteit;
— acute toxiciteit bij inademing.
3.1.2. Criteria voor de indeling van stoffen als acuut toxisch
▼M19
3.1.2.1. Stoffen kunnen overeenkomstig de numerieke criteria in de onderstaande tabel op basis van hun acute toxiciteit bij orale of dermale blootstelling of bij inademing in een van de vier gevarencategorieën worden ingedeeld. De acute toxiciteit wordt uitgedrukt in een (approximatieve) LD50-waarde (oraal, dermaal) of LC50-waarde (inademing), dan wel in een ATE-waarde (acute toxiciteitsschattingen). Hoewel sommige in-vivomethoden LD50/LC50-waarden direct bepalen, wordt bij nieuwere in-vivomethoden (e.g. met gebruikmaking van minder dieren) rekening gehouden met andere indicatoren van acute toxiciteit, zoals significante klinische tekenen van toxiciteit, die als referentie worden gebruikt om de gevarencategorie vast te stellen. De noten waarnaar in tabel 3.1.1 wordt verwezen, volgen na de tabel.
Tabel 3.1.1
Waarden van acute toxiciteitsschattingen en criteria voor gevarencategorieën van acute toxiciteit
```

### eu-clp-regulation-1272-2008 p-924d622110d8cc3fc69d64a1 (context by lk-c47f3909-5a92-4b74-b7c3-6db941cd3e08)

```text
▼M2
Blootstellingsroute | Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
Oraal (mg/kg lichaamsgewicht) | ATE ≤ 5 | 5 < ATE ≤ 50 | 50 < ATE ≤ 300 | 300 < ATE ≤ 2 000
Zie: | noot a) noot b)
Dermaal (mg/kg lichaamsgewicht) | ATE ≤ 50 | 50 < ATE ≤ 200 | 200 < ATE ≤ 1 000 | 1 000 < ATE ≤ 2 000
Zie: | noot a) noot b)
Gassen (ppmV (1)) | ATE ≤ 100 | 100 < ATE ≤ 500 | 500 < ATE ≤ 2 500 | 2 500 < ATE ≤ 20 000
Zie: | noot a) noot b) noot c)
Dampen (mg/l) | ATE ≤ 0,5 | 0,5 < ATE ≤ 2,0 | 2,0 < ATE ≤ 10,0 | 10,0 < ATE ≤ 20,0
Zie: | noot a) noot b) noot c) noot d)
Stofdeeltjes en nevels (mg/l) | ATE ≤ 0,05 | 0,05 < ATE ≤ 0,5 | 0,5 < ATE ≤ 1,0 | 1,0 < ATE ≤ 5,0
zie | noot a) noot b) noot c)
(1) Gasconcentraties worden uitgedrukt in volumedelen per miljoen (ppmV).
Noten bij tabel 3.1.1:
a) De acute toxiciteitsschatting (ATE) voor de indeling van een stof wordt gebaseerd op de LD50/LC50-waarde, indien beschikbaar.
b) De acute toxiciteitsschatting (ATE) voor de indeling van een stof in een mengsel wordt gebaseerd op:
— de LD50/LC50-waarde, indien beschikbaar,
— de conversiewaarde in tabel 3.1.2 voor de resultaten van een test naar het toxische bereik, of
— de conversiewaarde in tabel 3.1.2 voor een indelingscategorie.
▼M4
```

