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
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 07e9384dad36d61cc0c775342bcea8f35af8f53b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 07e9384dad36d61cc0c775342bcea8f35af8f53b"
 }
]
```

## lk-028cb308-2d55-49ea-855d-4c5ea73d391a

- inputSha256: `6593ebf6c07618c4d0c21c61958e34f2540bccd5cc238f4e1c7ea78219601bef`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (context), flemish-energy-decree-2009/p-504bc532561cc058cf0dbe8c (cited), flemish-energy-decree-2009/p-9723766962829dff467316c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-028cb308-2d55-49ea-855d-4c5ea73d391a","kind":"reference","title":"Designation of general energy-decree supervisors","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-504bc532561cc058cf0dbe8c","versionId":"1311450","versionStart":"2017-04-01","quote":"§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Designate staff authorised to supervise compliance with the decree and implementing provisions and record noncompliance in a findings report.","evidenceIds":["e1"]},"conditions":[{"text":"No specific supervisor is provided by the decree.","evidenceIds":["e1"]}],"limitations":["Article 13.1.1 §1. Scope and inspection powers require separate verification; designation does not confer authority on Flie.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-02b5a13e-f524-4f4e-a43a-522b45d09969

- inputSha256: `d3aed9dddb62a671c4a58436436afd9137858c73baf63e35abc3244918f3718e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c07c8ffbde4168f0df8f04c7 (context), flemish-energy-decree-2009/p-63acf5654125526d28906da7 (cited), flemish-energy-decree-2009/p-e68f5dee88768b24f2583436 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02b5a13e-f524-4f4e-a43a-522b45d09969","kind":"reference","title":"Flemish energy-house loan processing and construction invoice evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"3° de zakelijke rechten waarvan de kredietnemer houder is;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"a) de aard;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"b) de ligging;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"c) de ouderdom;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"d) de eigendom of zakelijke rechten die erop zijn gevestigd;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;"}],"actor":{"text":"Energy houses performing the statutory task under article 9.1.1(1).","evidenceIds":["e1"]},"action":{"text":"Article 9.1.4(1) enumerates personal-data categories that energy houses may request and process for their loan task, including building characteristics, property rights and records of completed works including invoices.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Only an energy-house statutory permission; it does not authorise Flie or a contractor to collect sensitive household information. The assigned fragment ends before further purpose, loan-type, lawful basis, minimisation and retention qualifications; read the complete version and implementing conditions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f

- inputSha256: `2202a82a4729dfb9aa7c90c3855c7f96dbb9ad65025b3c64c6c149da127bc0eb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-33aa0f1a8e0abe7401267136 (context), flemish-energy-decree-2009/p-e369fce7f9dc173e60a4808b (cited), flemish-energy-decree-2009/p-14c6e3d9ff649aeca3c50e1b (cited), flemish-energy-decree-2009/p-e8e8ad12db72c133fe4a08f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f","kind":"reference","title":"Energy regulatory sandbox enabling power and limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e369fce7f9dc173e60a4808b","versionId":"1507436","versionStart":"2025-01-01","quote":"§ 1. De Vlaamse Regering kan regelluwe zones vaststellen waarbinnen in afwijking van de door of krachtens titel IV, IV/1, VII, IX, XI, vastgestelde bepalingen binnen een bepaald kader en binnen een beperkt geografisch afgebakend gebied tijdelijk kan worden geëxperimenteerd met een andere toepassing dan de door of krachtens die bepalingen vastgelegde regels. Indien het een afwijking betreft van de door of krachtens titel IV vastgestelde bepalingen, dan wint de Vlaamse Regering hierbij het advies in van de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e369fce7f9dc173e60a4808b","versionId":"1507436","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan categorieën van regelluwe zones bepalen. De Vlaamse Regering stelt de voorwaarden vast waaronder dan binnen een dergelijke regelluwe zone voor een bepaald doel wordt opgetreden en bepaalt van welke bepalingen mag worden afgeweken. De Vlaamse Regering kan voor de toepassing in die zones echter geen bepalingen aannemen of afwijkingen toestaan die strijdig zijn met artikel 4.1.7 tot en met artikel 4.1.8/1, of met de verplichtingen van Europese richtlijnen, verordeningen en besluiten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-14c6e3d9ff649aeca3c50e1b","versionId":"1507436","versionStart":"2025-01-01","quote":"§ 2. De Vlaamse Regering legt de voorwaarden vast waaraan een project moet voldoen om in aanmerking te komen voor de erkenning als regelluwe zone. De Vlaamse Regering legt de procedure en de voorwaarden voor de aanvraag en voor de erkenning als regelluwe zone vast."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-14c6e3d9ff649aeca3c50e1b","versionId":"1507436","versionStart":"2025-01-01","quote":"De Vlaamse Regering legt de voorwaarden voor de schorsing of intrekking van de erkenning als regelluwe zone vast."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May establish geographically limited temporary experimental regulatory zones with defined purpose, conditions and specified derogations; determine recognition, suspension and withdrawal conditions and procedures.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Experiment under specified titles; regulator advice for title IV derogations.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"No derogation conflicting with articles 4.1.7 through 4.1.8/1 or obligations of EU directives, regulations and decisions.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14/1.1.1. No automatic exemption for innovative construction or energy projects; verify zone recognition and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-366ce029-c94c-4054-b823-5a69795ba29b

- inputSha256: `14138cf67e76c2d744cb901233288f6d57c0782a88e456d646bfd2c0246049c0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-534851e61df5c0ac2c57b980 (context), flemish-energy-decree-2009/p-278911e944d21fbaf2cf93db (cited), flemish-energy-decree-2009/p-dc88555836c15db2327c9721 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-366ce029-c94c-4054-b823-5a69795ba29b","kind":"financial","title":"Free regulated energy tariff comparison for smaller businesses","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-278911e944d21fbaf2cf93db","versionId":"1507373","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator stelt op zijn website een vergelijkingsinstrument ter beschikking waarmee het aanbod van de leveranciers aan huishoudelijke afnemers en ondernemingen met een verwacht jaarlijks elektriciteitsverbruik van minder dan 100.000 kWh en een verwacht jaarlijks aardgasverbruik van minder dan 150.000 kWh, gratis vergeleken kan worden."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Make a free energy supplier comparison tool available for households and enterprises within the consumption thresholds.","evidenceIds":["e1"]},"quantities":[{"text":"Expected annual electricity consumption <100,000 kWh and expected annual gas consumption <150,000 kWh.","evidenceIds":["e1"]}],"limitations":["Article 4.4.3: not a promise of savings; verify available instrument and scope.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-380869e8-7604-4f99-88ca-de90b0932d39

- inputSha256: `6e6a84083b5d7da33ace37c9a38b4c5e717501bf8b40642494373f488fcce358`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (context), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (cited), flemish-energy-decree-2009/p-78bd27882ef3bd0999971848 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-380869e8-7604-4f99-88ca-de90b0932d39","kind":"reference","title":"Delegated public-utility rights for lines and equipment on private property","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren."}],"actor":{"text":"Flemish Government and network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Government may determine public-utility cases and conditions for laying lines on undeveloped private land or placing distribution equipment on private property; operator then has the specified installation, supervision, maintenance and repair rights.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Relevant government public-utility determination and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.23 §§3 and 3/1. Distinguish the two property categories; verify applicable decision and land rights.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-51db0f17-2309-465c-884e-bc68af2c4c67

- inputSha256: `755911aca9166ea30268d6eb9a3f65f1ead031d5116ef33ad5cc637affc4cce6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6013fb08782c53bab94bd319 (context), flemish-energy-decree-2009/p-3438f2c8ae1829df234f740a (cited), flemish-energy-decree-2009/p-61e16781b0dd0f7eda93262e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51db0f17-2309-465c-884e-bc68af2c4c67","kind":"deadline","title":"Direct line crossing own-site boundary: regulator decision period","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3438f2c8ae1829df234f740a","versionId":"1507375","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3438f2c8ae1829df234f740a","versionId":"1507375","versionStart":"2025-01-01","quote":"Deze adviestermijn bedraagt vijftien dagen."}],"actor":{"text":"Flemish Utilities Regulator and consulted network operator","evidenceIds":["e1","e2"]},"action":{"text":"Decide on the cross-boundary direct line or pipe authorisation and obtain network operator advice.","evidenceIds":["e1","e2"]},"timing":[{"text":"Decision period 60 days after receipt of application; advisory period 15 days.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.5.1 §2: other procedural provisions, possible interruption and relevant application facts need checking.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7a1206bc-1a44-46fc-9daa-a178c423c52a

- inputSha256: `7a5d6bc1ab972ec814d8ee72a851cc935425105b9783aada0012658459bcec2a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d916cead1eab083d5dce658a (context), flemish-energy-decree-2009/p-2e55f9ff5c354597b7e657cc (cited), flemish-energy-decree-2009/p-1cdbd8cded5838463b086d65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a1206bc-1a44-46fc-9daa-a178c423c52a","kind":"reference","title":"Energy-house cooperation conditions for noncommercial lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2e55f9ff5c354597b7e657cc","versionId":"1450012","versionStart":"2022-06-14","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced lending channel, conclude cooperation agreement with each energy house and optionally contribute personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.4.2 §2. Verify §1 and implementing rules; not a direct lending entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-8f8b239e-6380-4b51-bd41-073244630f61

- inputSha256: `7274b13fbb99728962ba6656e5f769e8c45fb6777556c676e4950ffc4972ce96`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8602650a37c0bfd62c5d6480 (context), flemish-energy-decree-2009/p-0646adc542ed9ee05ad71865 (cited), flemish-energy-decree-2009/p-a24546719eb4616f617c6803 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f8b239e-6380-4b51-bd41-073244630f61","kind":"reference","title":"Delegated loans for home energy efficiency and quality","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"2° het rechtstreeks verstrekken van deze leningen aan eindafnemers."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0646adc542ed9ee05ad71865","versionId":"1463228","versionStart":"2023-01-23","quote":"De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May provide loans via energy houses for eligible investments in primary private residences or common parts of buildings containing owned private dwellings, or directly to end consumers; may set loan modalities, application procedure and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Eligible investment in rational energy use or housing quality; exact applicant categories and conditions to be verified.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 8.2.2 §1. Potential EPC, minimum energy performance and housing-quality requirements are delegated conditions, not universal eligibility guarantees.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681

- inputSha256: `ef14e7359ce2ad3977789729dd3b1c4d5f59ae9abb66ca47dbd7e9bd72a7c06d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-71790c4164a455d6318b777b (context), flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (cited), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681","kind":"financial","title":"Energy specialist and reporter fees","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4d75801e13e1667bd954725a","versionId":"1410207","versionStart":"2011-12-15","quote":"De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers."}],"actor":{"text":"EPB reporter or energy expert","evidenceIds":["e1"]},"action":{"text":"Pay the fee to the recipient designated by the Flemish Government.","evidenceIds":["e1"]},"timing":[{"text":"Within the period determined by the Flemish Government.","evidenceIds":["e1"]}],"limitations":["Article 11.3.1 §3: §§1–2 concern examinations or training and delegated fee rules; verify when fees actually apply.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9972e52d-3d6c-4c75-9e44-4c104986450e

- inputSha256: `ad04bd56961a7f89391b604e250754a3c9d7fdd322cb7963850112bcfd939a97`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-11c1666eff56d1bbe1a20e1a (context), flemish-energy-decree-2009/p-ece2138c7fba1978dc5c6c4a (cited), flemish-energy-decree-2009/p-83fd66b81172fddba6f832a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9972e52d-3d6c-4c75-9e44-4c104986450e","kind":"reference","title":"Delegated technical conditions for EV charging installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ece2138c7fba1978dc5c6c4a","versionId":"1409363","versionStart":"2020-12-05","quote":"§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May determine conditions for electrical installation components, including charging points, conduits, cable trays, connection and switchboards.","evidenceIds":["e1"]},"limitations":["Article 11/1.1.1 §4. Delegation only; verify implementing regulations and electrical installation requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0

- inputSha256: `32b95cbf456ec54a9555cb81128459b492e4d8d865ee051f675b1990f6eecc2d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (context), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (cited), flemish-energy-decree-2009/p-1dd889999a5643fed6bf7dd0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0","kind":"deadline","title":"Combined electricity or gas domain and planning permit procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-087d19dd62d67cb0224086aa","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning."}],"actor":{"text":"Applicant, permit-granting authority and affected domain managers","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Submit both applications together when both permits are needed; authority requests domain decisions and communicates decisions by registered or otherwise secure delivery.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Planned works under article 4.1.27 §1 require both domain authorisation and environmental permit for urban planning acts.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"If domain manager does not decide within the applicable period, domain authorisation is deemed granted; this does not establish grant of the environmental permit.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Authority requests decisions within 10 days of receipt; decision notification within 30 days from day after public inquiry ends, or otherwise day after request received; latter period may be extended once by reasoned 15 days.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4.1.27 §2. Verify valid application, procedural triggers, implementing rules and exact counting; do not infer permission to begin works.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b072a4b7-6159-450d-9693-7d29d29119a4

- inputSha256: `93beec39694039146a52b52b87728d344d6ab9c5dd3928c4915317630fc3f8e9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d32ff53954b9b758119f4f10 (context), flemish-energy-decree-2009/p-132f4121102cbf2aa97c9bf7 (cited), flemish-energy-decree-2009/p-b589f9b92863daad79e3ee96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b072a4b7-6159-450d-9693-7d29d29119a4","kind":"reference","title":"Energy-house cooperation conditions for cooperative lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-132f4121102cbf2aa97c9bf7","versionId":"1450011","versionStart":"2022-06-14","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced lending channel, conclude cooperation agreement with each energy house and optionally contribute personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.3.1/1 §2. Verify §1 and implementing rules; not a direct lending entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e6af6767-061b-4590-a124-ef6efdc9d085

- inputSha256: `f39b62720bdd5fb2ea45b56aaa166464625525efaad064f2ca0381e3aa2ebc4e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e34a3c7201ca98ee7888c183 (context), flemish-energy-decree-2009/p-66a0edf05becc1915f8f41a8 (cited), flemish-energy-decree-2009/p-3684105e16f48011aa3ed40a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6af6767-061b-4590-a124-ef6efdc9d085","kind":"deadline","title":"Flemish guarantees of origin disclosure and retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-66a0edf05becc1915f8f41a8","versionId":"1540851","versionStart":"2026-03-21","quote":"Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-66a0edf05becc1915f8f41a8","versionId":"1540851","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-66a0edf05becc1915f8f41a8","versionId":"1540851","versionStart":"2026-03-21","quote":"De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn."}],"actor":{"text":"Flemish Utilities Regulator as controller for the guarantees-of-origin database.","evidenceIds":["e1"]},"action":{"text":"Article 7.1/1.1(3) requires annual public disclosure by 31 January of guarantees of origin awarded to legal persons in the previous calendar year; personal data processed for awards are kept until one year after validity expiry.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Annual disclosure by 31 January; retention until one year after validity expiry.","evidenceIds":["e1","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Guarantees of origin are distinct from support certificates. Read public disclosure fields and authorised database access in full; no general private-sector retention duty inferred.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd

- inputSha256: `1c557e85990f35652eb6a18074247dd288e4db5436572983d0f2cd38ad0ccdac`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f760941ee08764781a375518 (context), flemish-energy-decree-2009/p-6744c877c597dc6bc96f64bd (cited), flemish-energy-decree-2009/p-b0446014140a71b8450e00f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd","kind":"reference","title":"Delegated training provider and instructor requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan voorwaarden vastleggen waaraan de opleidingsinstellingen voor de energiedeskundigen, de verslaggevers of de aannemers, vermeld in artikel 10.1.5, dienen te voldoen. De Vlaamse Regering kan ook voorwaarden vastleggen waaraan de lesgevers van een opleidingsinstelling moeten voldoen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan de procedure voor de erkenning van de opleidingsinstellingen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vastleggen. De Vlaamse Regering kan ook kwaliteitseisen vastleggen voor de opleiding en de lesgevers en wijst de instantie aan die belast is met de controle op hun werkzaamheden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan tevens de inhoud van de door de erkende opleidingsinstellingen aan de energiedeskundigen, de verslaggevers en de aannemers te verstrekken opleidingen bepalen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"May set training provider and instructor conditions, recognition and suspension/withdrawal procedures, quality requirements, supervisory body and curriculum for the relevant professionals.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Training of energy experts, EPB reporters or contractors mentioned in article 10.1.5.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 10.1.4. Delegated authority only; verify implementing requirements and article 10.1.5.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa

- inputSha256: `9c667db9ecb1dd1865b73c9e8e4628ec74516be07f0973e576c7b075f9808173`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7642a14ea9868ffd34a363b7 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (cited), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa","kind":"obligation","title":"Energy house minimum credit-intermediation requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"1° het beschikt over rechtspersoonlijkheid;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen."}],"actor":{"text":"Energy house acting as credit intermediary or lender","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Have legal personality, technical/legal/financial/accounting expertise and critical capacity, ability to work on third-investor principle and act as local ESCO, and guarantee social guidance for specified target group.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Acting as intermediary or lender referred to in article 9.1.1 point 1.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 9.1.2. Verify additional government acceptance conditions and credit regulation.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-2810816b518b890a08cd77e2 (context by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel.
De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-504bc532561cc058cf0dbe8c (cited by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-9723766962829dff467316c9 (context by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
§ 2. De Vlaamse Regering wijst de bepalingen van dit decreet aan waarvoor de personeelsleden, vermeld in paragraaf 1, bevoegd zijn.
```

### flemish-energy-decree-2009 p-c07c8ffbde4168f0df8f04c7 (context by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
Een overheidsinstantie die een verwarmd of gekoeld gebouw of gebouweenheid gebruikt waarvan het zelf geen volle eigenaar is of waarvoor het niet over een erfpacht of opstalrecht beschikt, treedt in onderhandeling over het sluiten van een overeenkomst met respectievelijk de volle eigenaar, erfpachtgever of opstalgever van het gebouw of de gebouweenheid in kwestie met het oog op de renovatie van het gebouw of de gebouweenheid tot de minimale energieprestatieniveaus, vermeld in artikel 7.8.2, §1.
De onderhandeling, vermeld in het eerste lid, vindt minstens plaats in de volgende gevallen:
1° het gebruiksrecht van de overheidsinstantie op het gebouw wordt verlengd; 2° aan het gebouw worden stedenbouwkundige handelingen uitgevoerd als ver-
meld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° er worden meldingsplichtige handelingen uitgevoerd als vermeld in artikel 2, 3, 4 en 5/1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening.
Als de partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-63acf5654125526d28906da7 (cited by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de volgende gegevens over de kredietnemer:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de kredietnemer;
c) de handicap van de persoon van de kredietnemer, of van de personen die samenwonen met de kredietnemer;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de kredietnemer, of het inkomen van de personen met wie de kredietnemer samenwoont:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming voor personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de kredietnemer houder is;
4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;
6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;
```

### flemish-energy-decree-2009 p-e68f5dee88768b24f2583436 (context by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
7° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 6°, die verband houden met de leningsvoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de lening toe te kennen.
De Vlaamse Regering bepaalt voor welk type lening welke persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt kunnen worden.
Om na te gaan of de kredietnemer recht heeft op de lening, kan het energiehuis, conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep doen op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op het VEKA, op de lokale besturen, op het uniek loket in de zin van artikel 12.6.1 van dit decreet en artikel 5.75/1 van de Vlaamse Codex Wonen van 2021 en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens, conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden.
De vastgestelde handicap van de kredietnemer of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens over een handicap worden opgevraagd en verwerkt om het aantal personen ten laste te bepalen. Alleen het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de verwerking van persoonsgegevens in het kader van de toekenning van een lening zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering bepaalt voor de verwerking van persoonsgegevens een bewaartermijn. De voormelde termijn is niet langer dan noodzakelijk is voor de toepassing van de regels die bij of krachtens dit artikel en artikel 8.2.2 zijn vastgesteld, of voor de toepassing van artikel 13.4.13, en is niet langer dan dertig jaar.
```

### flemish-energy-decree-2009 p-33aa0f1a8e0abe7401267136 (context by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
De elektriciteitsdistributienetbeheerder in wiens geografisch gebied de directe lijn, vermeld in artikel 14.3.1, gelegen is, meet de elektriciteit die op jaarbasis in de directe lijn geïnjecteerd wordt. De Vlaamse Regering kan nadere regels bepalen aangaande hoe die elektriciteit wordt gemeten.
De elektriciteitsdistributienetbeheerder, vermeld in het eerste lid, zorgt ervoor dat voor een nieuwe toegelaten directe lijn als vermeld in artikel 4.5.1, § 2, in gebruik wordt genomen, ze wordt uitgerust met een meter die toelaat de elektriciteit die in de directe lijn geïnjecteerd wordt te meten als vermeld in dit hoofdstuk. De Vlaamse Nutsregulator bezorgt de elektriciteitsdistributienetbeheerders de nodige informatie om die installatie mogelijk te maken. De kost van deze meter en de plaatsing ervan is ten laste van de beheerder van de directe lijn.
De elektriciteitsdistributienetbeheerders, vermeld in het eerste lid, melden voor 1 februari van het jaar dat volgt op het heffingsjaar aan de Vlaamse Belastingdienst voor elke directe lijn die in hun gebied ligt als vermeld in artikel 14.3.1, de hoeveelheid elektriciteit die gedurende het vorige kalenderjaar in die lijn werd geïnjecteerd.
```

### flemish-energy-decree-2009 p-e369fce7f9dc173e60a4808b (cited by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 1. De Vlaamse Regering kan regelluwe zones vaststellen waarbinnen in afwijking van de door of krachtens titel IV, IV/1, VII, IX, XI, vastgestelde bepalingen binnen een bepaald kader en binnen een beperkt geografisch afgebakend gebied tijdelijk kan worden geëxperimenteerd met een andere toepassing dan de door of krachtens die bepalingen vastgelegde regels. Indien het een afwijking betreft van de door of krachtens titel IV vastgestelde bepalingen, dan wint de Vlaamse Regering hierbij het advies in van de Vlaamse Nutsregulator.
De Vlaamse Regering kan categorieën van regelluwe zones bepalen. De Vlaamse Regering stelt de voorwaarden vast waaronder dan binnen een dergelijke regelluwe zone voor een bepaald doel wordt opgetreden en bepaalt van welke bepalingen mag worden afgeweken. De Vlaamse Regering kan voor de toepassing in die zones echter geen bepalingen aannemen of afwijkingen toestaan die strijdig zijn met artikel 4.1.7 tot en met artikel 4.1.8/1, of met de verplichtingen van Europese richtlijnen, verordeningen en besluiten.
```

### flemish-energy-decree-2009 p-14c6e3d9ff649aeca3c50e1b (cited by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 2. De Vlaamse Regering legt de voorwaarden vast waaraan een project moet voldoen om in aanmerking te komen voor de erkenning als regelluwe zone. De Vlaamse Regering legt de procedure en de voorwaarden voor de aanvraag en voor de erkenning als regelluwe zone vast.
De Vlaamse Regering legt de voorwaarden voor de schorsing of intrekking van de erkenning als regelluwe zone vast.
```

### flemish-energy-decree-2009 p-e8e8ad12db72c133fe4a08f4 (context by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 3. Voor zover er door dit decreet niet van wordt afgeweken zijn de bepalingen van artikel III.119 tot en met III.122 van het Bestuursdecreet van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-534851e61df5c0ac2c57b980 (context by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, iedere leverancier die elektriciteit of aardgas levert aan afnemers in het Vlaamse Gewest openbaredienstverplichtingen opleggen met betrekking tot :
1° de facturatie van het elektriciteits- en aardgasverbruik;
2° de informatieverlening;
3° de behandeling van klachten van hun klanten;
4° maatregelen van sociale aard, zoals beschermingsmaatregelen bij wanbetaling en opzegging van het leveringscontract.
```

### flemish-energy-decree-2009 p-278911e944d21fbaf2cf93db (cited by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De Vlaamse Nutsregulator stelt op zijn website een vergelijkingsinstrument ter beschikking waarmee het aanbod van de leveranciers aan huishoudelijke afnemers en ondernemingen met een verwacht jaarlijks elektriciteitsverbruik van minder dan 100.000 kWh en een verwacht jaarlijks aardgasverbruik van minder dan 150.000 kWh, gratis vergeleken kan worden. Dat instrument bestrijkt de hele markt in het Vlaamse Gewest en alle aanbiedingen van leveranciers die daarin publiek beschikbaar zijn, waaronder aanbiedingen voor dynamische prijscontracten en teruglevercontracten. Het vergelijkingsinstrument maakt het voor klanten ook mogelijk om hun huidige leveringsvoorwaarden te vergelijken met het actuele aanbod op de markt.
Het vergelijkingsinstrument, vermeld in het eerste lid, voldoet aan alle onderstaande vereisten:
1° alle leveranciers worden gelijk behandeld in de zoekresultaten;
2° er worden objectieve criteria gebruikt als basis voor de vergelijking en die criteria worden duidelijk vermeld op de website;
3° er wordt gebruikgemaakt van duidelijke en ondubbelzinnige bewoordingen;
4° de informatie is nauwkeurig en actueel, en vermeldt het tijdstip van de meest recente actualisering;
5° er is een doeltreffende procedure om onjuiste informatie over gepubliceerde aanbiedingen te melden;
6° de opgevraagde persoonlijke gegevens blijven beperkt tot de gegevens die noodzakelijk zijn voor de gevraagde vergelijking.
Met behoud van toepassing van artikel II.16 van het Bestuursdecreet van 7 december 2018 is het vergelijkingsinstrument, vermeld in het eerste lid, toegankelijk voor personen met een handicap door waarneembaar, bedienbaar, begrijpelijk en robuust te zijn.
De leveranciers bezorgen de Vlaamse Nutsregulator nauwkeurige en geactualiseerde informatie over de prijzen en voorwaarden, inclusief de aangeboden diensten, van de producten, vermeld in het eerste lid, alsook over het aantal klanten per versie van dat product, met het oog op de opname daarvan in het vergelijkingsinstrument, vermeld in het eerste lid, en de uitvoering van de taken, vermeld in hoofdstuk 2, afdeling 2, van het decreet van […] over de operationalisering van een Vlaamse Nutsregulator. De Vlaamse Nutsregulator legt na overleg met de betrokken stakeholders de methode en procedure vast voor de voormelde informatieoverdracht.
```

### flemish-energy-decree-2009 p-dc88555836c15db2327c9721 (context by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De volgende persoonsgegevens of categorieën van persoonsgegevens kunnen opgevraagd en verwerkt worden in het kader van het gebruik en het beheer van het vergelijkingsinstrument, vermeld in artikel 4.4.3:
1° het energietype;
2° de adres- en contactgegevens;
3° de gegevens over de aansluiting en de meter;
4° de meetgegevens;
5° de gegevens over aanwezige decentrale productie-installaties;
6° de contractvoorkeuren;
7° de huidige leveringsvoorwaarden;
8° het profiel, vermeld in het derde lid;
9° de identificatiegegevens, vermeld in het vierde lid.
Na de toestemming van de betrokkene, conform artikel 4, 11), van de algemene verordening gegevensbescherming, kan de Vlaamse Nutsregulator de persoonsgegevens, vermeld in het eerste lid, 1° tot en met 5°, automatisch laten verwerken via een koppeling met de databanken van de distributienetbeheerder of zijn werkmaatschappij. Via die koppeling verleent de netbeheerder of zijn werkmaatschappij de Vlaamse Nutsregulator toegang tot de gegevens, vermeld in het eerste lid, 1° tot en met 5°, waartoe de betrokkene toegang heeft in zijn databanken.
Na de toestemming van de betrokkene, conform artikel 4, 11), van de algemene verordening gegevensbescherming, kunnen de persoonsgegevens, vermeld in het eerste lid, in een profiel worden bijgehouden met het oog op het gebruik en het beheer van het vergelijkingsinstrument, vermeld in het eerste lid. Het profiel wordt maximaal bewaard voor een periode van vijf jaar nadat de betrokkene daarvoor zijn toestemming heeft verleend.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van:
1° de automatische verwerking van de gegevens, vermeld in het tweede lid;
2° de aanmaak en het beheer van het profiel, vermeld in het derde lid.
De Vlaamse Nutsregulator kan de verwerkte gegevens en de resultaten van de uitgevoerde vergelijkingen gedurende twaalf maanden na de uitvoering van de vergelijking geanonimiseerd bewaren met het oog op het gebruik voor monitoring, evaluatie en onderzoek.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het vergelijkingsinstrument, vermeld in artikel 4.4.3, is de Vlaamse Nutsregulator de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Nutsregulator neemt passende maatregelen opdat de betrokkene overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
```

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (context by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (cited by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-78bd27882ef3bd0999971848 (context by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 4. De aangelegde installaties, kabels, lijnen, leidingen en de bijbehorende uitrustingen blijven eigendom van de netbeheerder. Hij is ertoe gemachtigd alle nodige instandhoudingswerken daarvoor uit te voeren.
```

### flemish-energy-decree-2009 p-6013fb08782c53bab94bd319 (context by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 1. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site niet overschrijdt om elektriciteit of aardgas te leveren, is altijd toegelaten.
De beheerder van de directe lijn of directe leiding, vermeld in het eerste lid, meldt elektronisch binnen de dertig dagen volgende op de ingebruikname dat die directe lijn of directe leiding in gebruik werd genomen en de ligging ervan:
1° aan de Vlaamse Nutsregulator wanneer het eilandwerking betreft. De Vlaamse Nutsregulator stelt daarvoor een meldingsformulier ter beschikking op zijn website;
2° aan de netbeheerder op wiens net de afnemer van die directe lijn is aangesloten. De netbeheerder stelt daarvoor een meldingsformulier ter beschikking op zijn website. De netbeheerder stelt de ontvangen gegevens op eerste vraag ter beschikking aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-3438f2c8ae1829df234f740a (cited by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 2. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt om elektriciteit of aardgas te leveren, is alleen toegestaan na een voorafgaande toelating van de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt daarvoor een aanvraagformulier ter beschikking op zijn website. De Vlaamse Regering kan voorwaarden vastleggen waaraan een directe lijn of directe leiding die de grenzen van de eigen site overschrijdt moet voldoen om te worden toegelaten.
De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen. De Vlaamse Nutsregulator wint in het kader van een aanvraag tot het verkrijgen van de toelating het advies in van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is. Deze adviestermijn bedraagt vijftien dagen.
De Vlaamse Nutsregulator kan een aanvraag als vermeld in het eerste lid alleen weigeren in een van de hierna volgende gevallen:
1° de installaties die achter verschillende toegangspunten liggen worden met elkaar verbonden;
2° de rechten van afnemers worden niet gewaarborgd;
3° er is niet voldaan aan de voorwaarden, vermeld in het eerste lid, die de Vlaamse Regering vastgesteld heeft;
4° de veiligheid van het net van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding is gelegen, komt aantoonbaar in het gedrang.
Onverminderd het derde lid houdt de Vlaamse Nutsregulator bij het beoordelen van een aanvraag als vermeld in het eerste lid met betrekking tot bestaande productie-installaties die voor 1 januari 2019 reeds zijn aangesloten op een net en die vanaf 1 januari 2019 hun aansluiting willen wijzigen om een directe lijn of directe leiding aan te leggen, bijkomend rekening met de risico's inzake inefficiëntie en de impact op de distributienettarieven.
De Vlaamse Nutsregulator brengt de aanvrager van de toelating en de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is, op de hoogte van zijn beslissing.
De Vlaamse Nutsregulator publiceert op zijn website een actuele lijst van de directe lijnen en de directe leidingen, waarvoor conform deze paragraaf een toelating is verleend, alsook van de beheerders van die directe lijnen en directe leidingen.
De beslissing tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, vervalt, bij gebrek aan indienststelling, van rechtswege vijf jaar na datum van de beslissing tot toelating.
De Vlaamse Nutsregulator heft de beslissing op tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, in de volgende gevallen:
1° in een van de gevallen, vermeld in het derde lid;
2° als de directe lijn of directe leiding de grenzen van de eigen site niet meer overschrijdt;
3° bij buitendienststelling van de directe lijn of directe leiding.
In afwijking van het eerste lid is een directe lijn of directe leiding die voorheen is toegelaten, maar waarvan de beslissing tot toelating conform het achtste lid, 2°, is opgeheven, en die, zonder enige andere wijziging te hebben ondergaan, opnieuw de grenzen van de eigen site overschrijdt, van rechtswege toegelaten.
```

### flemish-energy-decree-2009 p-61e16781b0dd0f7eda93262e (context by lk-51db0f17-2309-465c-884e-bc68af2c4c67)

```text
§ 3. Als de aanleg van een directe lijn of een directe leiding de eigen site overschrijdt en als het openbaar domein of een gemeenteweg daarbij wordt doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De beheerder van de directe lijn of de directe leiding kan de procedure pas starten als hij de toelating van de Vlaamse Nutsregulator, vermeld in paragraaf 2, gekregen heeft.
```

### flemish-energy-decree-2009 p-d916cead1eab083d5dce658a (context by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan niet-commerciële instellingen te verstrekken voor de financiering van investeringen in gebouwen;
2° het rechtstreeks verstrekken van deze leningen aan niet-commerciële instellingen.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-2e55f9ff5c354597b7e657cc (cited by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-1cdbd8cded5838463b086d65 (context by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-8602650a37c0bfd62c5d6480 (context by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§4. Als het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, informatie als vermeld in paragraaf 1, 2 en 3, heeft bezorgd die door het VEKA is opgevraagd en die volgens de feiten die op dat moment bekend zijn, niet consistent of niet in overeenstemming is met de realiteit, en dat een correcte toepassing van de in paragraaf 1, 2 en 3 vermelde bepalingen van dit decreet in de weg staat, zon- der dat daarvoor onterecht steun is toegekend, kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, een administratieve geldboete opleggen. De administratieve geldboete is niet lager dan 500 euro en niet hoger dan 500.000 euro.
```

### flemish-energy-decree-2009 p-0646adc542ed9ee05ad71865 (cited by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan eigenaars of aan eindafnemers te verstrekken voor de financiering van investeringen in privéwoningen die dienen als hoofdverblijfplaats, of voor de financiering van investeringen aan de gemene delen van het gebouw waartoe een privéwoning waarvan ze eigenaar zijn, behoort;
2° het rechtstreeks verstrekken van deze leningen aan eindafnemers.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-a24546719eb4616f617c6803 (context by lk-8f8b239e-6380-4b51-bd41-073244630f61)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-71790c4164a455d6318b777b (context by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 2. Met inachtneming van de ter zake geldende grondwettelijke regelen bepaalt de Vlaamse Regering het tarief van de retributie alsook de wijze waarop en de instantie waardoor de retributie wordt geïnd.
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (cited by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (context by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof.
De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald.
De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren.
De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is.
De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing.
Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister.
De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister.
Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting.
```

### flemish-energy-decree-2009 p-11c1666eff56d1bbe1a20e1a (context by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 3. De Vlaamse Regering kan uitzonderingen bepalen op de verplichtingen, vermeld in paragraaf 1 en paragraaf 2.
```

### flemish-energy-decree-2009 p-ece2138c7fba1978dc5c6c4a (cited by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen.
```

### flemish-energy-decree-2009 p-83fd66b81172fddba6f832a4 (context by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 1. De Vlaamse Regering kan de deelname aan examens of opleidingen afhankelijk stellen van de betaling van een retributie.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (context by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (cited by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-energy-decree-2009 p-1dd889999a5643fed6bf7dd0 (context by lk-a57ad1e6-aa53-46f2-ade9-900a45b7f4d0)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-d32ff53954b9b758119f4f10 (context by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan coöperatieve vennootschappen te verstrekken voor de financiering van investeringen in gebouwen;
2° het rechtstreeks verstrekken van deze leningen aan coöperatieve vennootschappen.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat , het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-132f4121102cbf2aa97c9bf7 (cited by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-b589f9b92863daad79e3ee96 (context by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-e34a3c7201ca98ee7888c183 (context by lk-e6af6767-061b-4590-a124-ef6efdc9d085)

```text
§ 2. De Vlaamse Regering legt de nadere toepassingsregels en procedures vast voor de vorm, de inhoud, de aanvraag en de toekenning van de garanties van oorsprong, en voor de meting, bepaling en controle van de geproduceerde hoeveelheid elektriciteit, gas, warmte of koude waarvoor de garanties van oorsprong worden toegekend.
§ 2/1. De Vlaamse Regering kan uitzonderingen vastleggen voor de toekenning van garanties van oorsprong, afhankelijk van een minimumcapaciteit van de productie-installatie, het ontvangen van financiële steun en het al dan niet verbruiken van energie ter plaatse op de site van opwekking.
```

### flemish-energy-decree-2009 p-66a0edf05becc1915f8f41a8 (cited by lk-e6af6767-061b-4590-a124-ef6efdc9d085)

```text
§ 3. De garanties van oorsprong die de Vlaamse Nutsregulator toegekend heeft, worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per garantie van oorsprong in de centrale databank worden opgenomen.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
Voor de uitvoering van de taken die hen door of krachtens dit artikel zijn opgedragen hebben de volgende instanties lees- en schrijfrecht in de centrale databank:
1° wat betreft elektriciteit: de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder;
2° wat betreft gas: de aardgasdistributienetbeheerder en de beheerder van het vervoersnet;
3° wat betreft warmte of koude: de warmte- en koudenetbeheerders.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt. De voormelde openbaarmaking bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de ontvanger van de garanties van oorsprong en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijkbaar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de garanties van oorsprong terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie, vermeld in paragraaf 1, en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal garanties van oorsprong dat per jaar gedurende de vorige tien jaar is toegekend.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de import, de export, de vernietiging en de inlevering van garanties van oorsprong, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de markt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn.
```

### flemish-energy-decree-2009 p-3684105e16f48011aa3ed40a (context by lk-e6af6767-061b-4590-a124-ef6efdc9d085)

```text
§1. De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren. De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt.
De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh.
In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh. Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh.
De Vlaamse Regering kan hierbij bepalen dat de verplichting, vermeld in het eerste lid, niet van toepassing is als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren meer dan 10 procent lager is dan de verbruiken, vermeld in het tweede en derde lid. De Vlaamse Regering kan in afwijking hiervan bepalen dat de verplichting, vermeld in het eerste lid en tweede lid, van toepassing blijft als er in minstens een van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De Vlaamse Regering kan de voorwaarden bepalen waaronder fotovoltaïsche zonnepanelen niet in dienst genomen op de dakoppervlakte, andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject ook in aanmerking worden genomen voor het voldoen aan de verplichting, vermeld in het eerste lid.
De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen. Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel. De Vlaamse Regering kan in ieder geval uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen die zullen worden gesloopt of waarvan het dak of een deel van het dak zal worden vervangen binnen een door de Vlaamse Regering te bepalen termijn. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw, niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen.
```

### flemish-energy-decree-2009 p-f760941ee08764781a375518 (context by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering wijst de personeelsleden aan die belast zijn met de controle en het onderzoek in verband met de toepassing van de heffing, bedoeld in titel XIV. Die personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtigen en bij derden inlichtingen te nemen, gegevens op te zoeken en te verzamelen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde gegevens beschikt, is verplicht die inlichtingen te verstrekken op eenvoudig verzoek van de personeelsleden.
De personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtige en bij derden alle boeken, stukken of registers op te vragen en in te kijken die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde boeken, stukken of registers beschikt, is verplicht die voor te leggen op ieder verzoek van de personeelsleden. De personeelsleden kunnen de boeken, stukken of registers ter plaatse inkijken of meenemen tegen afgifte van een ontvangstbewijs.
De personeelsleden hebben toegang, na voorlegging van hun legitimatiebewijs en met een voorafgaande rechterlijke machtiging van de politierechtbank, tot de bedrijfslokalen van de heffingsplichtige om vaststellingen te kunnen doen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige.
Alle inlichtingen, stukken, processen-verbaal, of akten die de personeelsleden in de uitoefening van hun functie ontdekken of krijgen, rechtstreeks of door tussenkomst van een bestuursdienst van de Staat, met inbegrip van de parketten en de griffies van de hoven en de rechtbanken, de administraties van de gemeenschappen en gewesten, de provincies en de gemeenten en de organen en de instellingen van openbaar nut, kunnen door het Vlaamse Gewest worden aangewend om de juiste heffing ten laste van de heffingsplichtige vast te stellen.
```

### flemish-energy-decree-2009 p-6744c877c597dc6bc96f64bd (cited by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering kan voorwaarden vastleggen waaraan de opleidingsinstellingen voor de energiedeskundigen, de verslaggevers of de aannemers, vermeld in artikel 10.1.5, dienen te voldoen. De Vlaamse Regering kan ook voorwaarden vastleggen waaraan de lesgevers van een opleidingsinstelling moeten voldoen.
De Vlaamse Regering kan de procedure voor de erkenning van de opleidingsinstellingen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vastleggen. De Vlaamse Regering kan ook kwaliteitseisen vastleggen voor de opleiding en de lesgevers en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering kan tevens de inhoud van de door de erkende opleidingsinstellingen aan de energiedeskundigen, de verslaggevers en de aannemers te verstrekken opleidingen bepalen.
```

### flemish-energy-decree-2009 p-b0446014140a71b8450e00f3 (context by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering zorgt voor een certificatieregeling voor aannemers van hernieuwbare energiesystemen en energie-efficientiesystemen, in ieder geval voor kleinschalige warmwaterketels en verwarmingsketels op biomassa, fotovoltaïsche en thermische systemen op zonne-energie, ondiepe geothermische systemen en warmtepompen en aannemers van daarmee verband houdende energiediensten.
De Vlaamse Regering legt de procedure voor de certificering en de procedure en voorwaarden voor de schorsing en intrekking van die certificering vast. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering erkent certificaten als gelijkwaardig die door andere lidstaten of andere gewesten overeenkomstig de criteria van de richtlijn 2009/28/EG zijn afgegeven.
```

### flemish-energy-decree-2009 p-7642a14ea9868ffd34a363b7 (context by lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa)

```text
Het op ondernemingsniveau of vestigingsniveau verschuldigde bedrag van de door financieringssteun voor hernieuwbare energie en kwalitatieve warmte-krachtkoppeling ontstane kosten wordt beperkt tot 0,5% van de bruto toegevoegde waarde van de betrokken onderneming of vestiging, wanneer deze deel uitmaakt van een sector die een aanzienlijk risico loopt op delokalisatie, en tot 1% van de bruto toegevoegde waarde van de betrokken onderneming of vestiging, wanneer deze deel uitmaakt van een sector die risico loopt op delokalisatie. Dit houdt in dat in afwijking van artikel 7.1.10, § 3, en artikel 7.1.11, § 2/1, de factor Ev, vermeld in artikel 7.1.10, § 2, en artikel 7.1.11, § 2, wordt verminderd met 100% van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt van de betrokken onderneming of vestigingseenheid naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in artikel 7.1.10, § 1, en artikel 7.1.11, § 1, toegangshouder was.
De Vlaamse Regering bepaalt de te volgen procedures, alsmede de modaliteiten en voorwaarden waaraan moet worden voldaan voor het verkrijgen van deze vermindering. De Vlaamse Regering maakt de toepassing van deze paragraaf afhankelijk van het storten van een bijdrage in het Energiefonds in het jaar n-1.
De Vlaamse Regering zorgt met toepassing van het eerste en het tweede lid en alleen als er op het federale niveau een gelijkaardige regeling bestaat, in het jaar N voor een verrekening of terugbetaling van een bedrag ter grootte van het door de federale overheid vastgestelde op ondernemingsniveau of vestigingsniveau in het jaar N-1 door die onderneming of vestiging verschuldigde en betaalde bedrag van de door financieringssteun voor hernieuwbare energie en kwalitatieve warmtekrachtkoppeling op federaal niveau ontstane kosten. De Vlaamse Regering stelt in het kader van die verrekening of terugbetaling echter een plafond vast van een percentage van het in het jaar n-1 in totaal verschuldigde bedrag, vermeld in het eerste lid, dat die verrekening of terugbetaling niet mag overschrijden.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (cited by lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (context by lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

