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
  "seconds": 15.2,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 }
]
```

## lk-278071f6-16fb-4e55-9016-5439013ddf0f

- inputSha256: `28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context), flemish-permit-government-decree-2015/p-6cd419bdfea15651f0e7c0f2 (context), flemish-permit-government-decree-2015/p-e3514f916d29cfbe447b172e (cited), flemish-permit-government-decree-2015/p-296437d23c345a21076a9de7 (context), flemish-rainwater-decree-2023/p-c8a47cc8e4e4852933e7840c (context), flemish-rainwater-decree-2023/p-da557c0e46e3344e6ad37b43 (cited), flemish-rainwater-decree-2023/p-23e3f63568f9f8939ad78680 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","kind":"definition","title":"Rainwater Regulation 2023 art. 4 (in force from 2 October 2023): the regulation applies on private and public domain to building or rebuilding covered constructions, converting (verbouwen) existing covered constructions with works on the drainage or extending them, laying, relaying or extending paving, and laying drainage for them where rainwater previously infiltrated naturally, unless the rainwater infiltrates on own land in the unpaved zone without a drainage system other than gutters and downpipes; that zone must be at least a quarter of the draining surface, not counting areas above underground constructions that prevent infiltration; parts where rainwater becomes waste water are excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:\n1° overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden;\n2° verhardingen aanleggen, heraanleggen of uitbreiden;\n3° het aanleggen van een afwatering voor de constructies of de verhardingen vermeld in punt 1° of 2°, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater wordt beschouwd, vallen die delen niet onder dit besluit."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.\nDit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e3514f916d29cfbe447b172e","versionId":"1534814","versionStart":"2025-12-01","quote":"Zo wordt bijvoorbeeld het hemelwater dat op de tankplaats van een benzinestation valt, als afvalwater beschouwd."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-da557c0e46e3344e6ad37b43","quote":"Hierdoor is de verordening van toepassing ongeacht of constructies vergunningsplichtig dan wel vrijgesteld zijn."}],"actor":{"text":"Whoever builds, rebuilds, renovates with drainage works or extends covered constructions or lays, relays or extends paving, on private or public domain.","evidenceIds":["e1"]},"action":{"text":"Falls under the Rainwater Regulation 2023 unless the rainwater infiltrates on own land in a sufficiently large unpaved zone without a drainage system.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The unpaved zone is at least one quarter of the draining surface of art. 8 § 2, excluding areas above underground constructions that prevent infiltration.","evidenceIds":["e2"]},{"text":"Per the explanatory report, the regulation applies whether the works need a permit or are exempt.","evidenceIds":["e7"]}],"exceptions":[{"text":"Parts of paving where rainwater becomes so polluted that it is waste water (the form gives the filling area of a petrol station as an example).","evidenceIds":["e3","e6"]},{"text":"Transitional: not applicable to permit applications and notifications filed, or exempt works started, before entry into force.","evidenceIds":["e5"]}],"timing":[{"text":"Entry into force 2 October 2023.","evidenceIds":["e4"]}],"quantities":[{"text":"Unpaved zone at least 1/4 of the draining surface.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 22, second paragraph, sets a later date (7 January 2025) for public-domain obligations; see the companion proposition on public domain. Arts. 21 and 22 are assigned to batch P1-117 and were only cited here for timing.","Form text from the Omgevingsvergunningsbesluit (addendum B25a, version from 1 December 2025, SHA-256 e59bf004…) is cited as an example only.","Art. 4, fourth and fifth paragraphs, are not claimed here and are recorded in lk-79e5a18b-750e-40be-92ff-4198872fe339: replacing only the finishing layer of a paving is not relaying when a foundation layer is present and kept, and acts on public domain that are fully exempt from a permit under art. 10 of the exemption decree of 16 July 2010 fall outside the regulation. The report's statement that the regulation applies whether works need a permit or are exempt (e7) must be read with that public-domain exclusion. Arts. 21 and 22 are also recorded in lk-af24bb53-dc42-4d59-bed9-dac3b857de36.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-40b5938b-1243-48cf-b897-09b963cab401

- inputSha256: `60b7304d8223e66f8d443622638fb787c6b74d832458e6e50d270e88eecd9841`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-50078d8aa3150b14ad0ac494 (context), flemish-rainwater-decree-2023/p-c00a75c77bfe7fca58bfa324 (cited), flemish-rainwater-decree-2023/p-b9bb62197a1b895e2d3ed92c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-40b5938b-1243-48cf-b897-09b963cab401","kind":"obligation","title":"Flemish rainwater regulation 2023 art. 9 (version from 2 October 2023): if an infiltration facility cannot be built for technical reasons, a buffer facility is built where the counted drained surface is 1000 m² or more, with 43 litres per m² of that surface and a maximum discharge flow of 5 l/s/ha, its volume measured between the overflow and the delayed outlet; its emergency overflow follows VLAREM II art. 6.2.2.1.2 § 4 except the duty of use","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c00a75c77bfe7fca58bfa324","quote":"Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c00a75c77bfe7fca58bfa324","quote":"Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2.\nHet volume van de buffervoorziening wordt bepaald tussen de hoogte van de noodoverlaat en de vertraagde afvoer."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c00a75c77bfe7fca58bfa324","quote":"De noodoverlaat van de buffervoorziening wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik."}],"actor":{"text":"The permit applicant and whoever designs and builds the rainwater facilities where infiltration is technically impossible.","evidenceIds":["e1"]},"action":{"text":"Builds a buffer facility with delayed discharge sized at 43 l/m² and at most 5 l/s/ha discharge.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where no infiltration facility can be built for technical reasons and the counted drained surface (art. 8 § 2) is at least 1000 m².","evidenceIds":["e1"]}],"exceptions":[{"text":"The overflow rules of VLAREM II art. 6.2.2.1.2 § 4 apply without the duty of use.","evidenceIds":["e3"]}],"quantities":[{"text":"43 litres per m² of counted drained surface; maximum discharge 5 l/s/ha; volume between overflow and delayed outlet.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","What counts as a technical reason is not defined in this article; the permit authority judges it, and art. 12 allows reasoned exceptions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-67c68819-9177-47c4-a7f1-f42e255d3157

- inputSha256: `9fffafa3dc5095bf45766dd49c1053db1df6b6acadf7937596147ac7f965ef94`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-8281c20143db477b170b1bb9 (context), flemish-rainwater-decree-2023/p-d4734a86157a8be54a1371b6 (cited), flemish-rainwater-decree-2023/p-1d9be1dc2daecbd80806940c (cited), flemish-rainwater-decree-2023/p-1e8423ac283d9964237eb30a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-67c68819-9177-47c4-a7f1-f42e255d3157","kind":"definition","title":"Flemish rainwater regulation 2023 art. 8 § 2 (version from 2 October 2023): the drained surface counted to size an infiltration facility is the new, relaid or extended paving (except permeable paving with a slope below 2%), for extensions of existing private paving increased by at least twice the extension but never by more than the whole existing paving, plus the roof surface counted under art. 7 § 6; it may be reduced by 30 m² per dwelling connected to a compliant rainwater tank (30 m² if there are no dwellings), and further where a larger tank and use are shown","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-d4734a86157a8be54a1371b6","quote":"Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"a) de oppervlakte van de verhardingen die nieuw aangelegd of heraangelegd worden of de oppervlakte van de uitbreiding van de verharding, met uitzondering van de waterdoorlatende verhardingen die een hellingspercentage van minder dan 2% hebben;"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"b) bij uitbreiding van bestaande verhardingen, die niet tot het openbaar domein behoren, wordt de oppervlakte vermeld in punt a) vermeerderd met minimaal twee keer de oppervlakte vermeld in punt a), maar nooit meer dan de oppervlakte van de volledige bestaande verharding;\n2° als het dakoppervlakten betreft, de totale oppervlakte berekend in artikel 7, §6."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"kan de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter per aangesloten woongelegenheid. Als er geen woongelegenheden aanwezig zijn, mag de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"Wordt een grotere hemelwaterput aangelegd dan vereist door de verordening en een groter gebruik van het hemelwater in de hemelwaterput dan normaal verzekerd, mag de afwaterende oppervlakte met een overeenkomstig aantal vierkante meter verminderd worden, mits de vergunningsaanvrager dit gemotiveerd aantoont."}],"actor":{"text":"The permit applicant or builder who must provide an infiltration facility under art. 8 § 1, and the designer sizing it.","evidenceIds":["e1"]},"action":{"text":"Sizes the infiltration facility on the drained surface computed as the sum of the counted paving and roof surfaces.","evidenceIds":["e2","e3"]},"conditions":[{"text":"An infiltration facility is required for the acts of art. 4 unless the cadastral parcels of the property together are smaller than 120 m².","evidenceIds":["e1"]},{"text":"The 30 m² reduction applies only where a new rainwater tank meeting art. 7 is provided or an existing tank is connected under art. 7.","evidenceIds":["e4"]}],"exceptions":[{"text":"Permeable paving with a slope below 2% is not counted.","evidenceIds":["e2"]},{"text":"A larger reduction is allowed only if the applicant shows, with reasons, a larger tank and greater use than normal.","evidenceIds":["e5"]}],"quantities":[{"text":"Extension of existing paving outside the public domain: the extension's surface is increased by at least twice that surface, but never by more than the surface of the whole existing paving; the extension therefore counts at least three times unless that ceiling is reached. The ceiling is read here as a limit on the increase, which is how the sentence is built.","evidenceIds":["e3"]},{"text":"Reduction: 30 m² per connected dwelling, or 30 m² where there are no dwellings.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","Art. 7 § 6 (roof surface, extensions counted at least three times, green roofs with at least 50 l/m² storage halved) was read as context only.","A calculation aid in Flie would be a convenience for the office and designer; the permit and the designer's calculation govern.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321

- inputSha256: `d7ff0f1b5d00f48814fc1da64007181c689c5603f094db263d8b2dff8b632573`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-c6f958634064c866f7ee5033 (context), flemish-permit-government-decree-2015/p-18764b6c74793145d89df5de (cited), flemish-permit-government-decree-2015/p-0c67ca6956ccf0d47ef6f4fd (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321","kind":"reference","title":"Omgevingsvergunningsbesluit forms (version from 1 December 2025 and 3 November 2026): dewatering of rubrics 53.1.1° (test dewatering), 53.2 (temporary dewatering) and 53.5 (permanent dewatering) and discharge of dewatering water of rubric 3.8 are described in addendum R53B, boreholes of rubric 55 in addendum R55; R53B lists which questions apply to each rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"3.8 lozen van bemalingswater R53B"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"53.1.1°, 53.2, 53.5 bemalingen R53B"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-18764b6c74793145d89df5de","versionId":"1534556","versionStart":"2025-12-01","quote":"55 boringen R55"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;\nbij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15."}],"actor":{"text":"Applicant or notifier for a dewatering, a discharge of dewatering water or a borehole.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Attaches addendum R53B (dewatering and dewatering-water discharge) or R55 (boreholes) and answers the questions listed for the rubric concerned.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025 (OV-07 table) and 3 November 2026 (addendum R53B). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The classification list (VLAREM I annex 1, rubrics 3.8, 53 and 55) and its class thresholds were not read here; whether a given site dewatering is classified, and in which class, was not verified.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275

- inputSha256: `165785b3ebd9776c0d9035e0f702d50a0f4de490b243a52ae2704790146fed3f`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-bd9ae08de058341ce75ba672 (context), flemish-permit-government-decree-2015/p-b29784a2079ea17dd06c4703 (cited), flemish-permit-government-decree-2015/p-a54633c5e41619ccf46c035d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 162/3 (version from 1 June 2017): if a general technical failure occurred in the fourteen days before a mandatory digital application, request or notification is filed, and the filing date determines the applicable rules, the filing is deemed made on the filing day minus the number of days of the failure; a failure in the fourteen days before the start of the twelve-month period of art. 70, § 1, and the thirty-six-month period of art. 390, § 1, of the decree of 25 April 2014 reduces those periods by the days of failure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b29784a2079ea17dd06c4703","versionId":"1317613","versionStart":"2017-06-01","quote":"Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b29784a2079ea17dd06c4703","versionId":"1317613","versionStart":"2017-06-01","quote":"In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:\n1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;\n2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014."}],"actor":{"text":"A person filing a mandatory digital application, request or notification under the environmental permit rules.","evidenceIds":["e1"]},"action":{"text":"The filing is deemed made earlier, on the filing day minus the number of days of general technical failure in the preceding fourteen days, for determining the applicable rules.","evidenceIds":["e1"]},"conditions":[{"text":"Only where one or more (consecutive or not) days of general technical failure occurred in the fourteen days before filing, and the filing date matters for which rules apply.","evidenceIds":["e1"]}],"timing":[{"text":"A general technical failure in the fourteen days before the start of the twelve-month period (art. 70, § 1, second paragraph, of the decree of 25 April 2014) or the thirty-six-month period (art. 390, § 1, first paragraph, 1°) reduces that period by the number of failure days.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 162/3 is shown in its version from 1 June 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","What counts as a 'general technical failure' and how it is established or announced was not found in the assigned text. Arts. 70 and 390 of the decree of 25 April 2014 were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f

- inputSha256: `3000c57eb51ff8730d21793ee28aecb097158ebee06bb23afa9f368b76697e5b`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-d4ae9971ef48fb225f0c9888 (context), flemish-permit-government-decree-2015/p-860da2b5703d0d37a7f32299 (cited), flemish-permit-government-decree-2015/p-9e47b445e92103a209ba90d0 (cited), flemish-permit-government-decree-2015/p-7fd52e77b1a47c3c4c993261 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 62 (version from 1 December 2025): the competent authority makes the decision available by secure delivery within ten days of the decision (or of the expiry of the decision period) to the applicant, any appellant and, on request, the supervising architect for urban-planning works, digitally to listed authorities, and sends it to further bodies, including the operator of the public water distribution network and the sewer manager when the permit concerns demolition of buildings (VCRO art. 4.2.1, 1°, c))","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur stelt de beslissing met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende personen of instanties :\n1° de vergunningsaanvrager;\n2° in voorkomend geval, de beroepsindiener;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"4° in voorkomend geval, de toezichthoudende architect als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen en als hij daarom verzoekt."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur bezorgt de beslissing uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, aan de volgende instanties :"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"4° de exploitant van het openbaar waterdistributienetwerk en de rioolbeheerder als de vergunningsaanvraag betrekking heeft op het afbreken van gebouwen zoals bedoeld in artikel 4.2.1., 1°, c) van de VCRO."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"1° de toezichthouder die conform titel XVI van het DABM bevoegd is als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur stelt de beslissing met een digitale zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende instanties :\n1° het college van burgemeester en schepenen;"}],"actor":{"text":"The competent authority (bevoegde bestuur) that decided on the permit application.","evidenceIds":["e1","e3"]},"action":{"text":"Makes the decision available by secure delivery to the applicant, any appellant and, on request, the supervising architect; makes it available digitally to listed authorities, the college of mayor and aldermen among them; and sends it to further listed bodies, including the water distribution operator and sewer manager for demolition permits and the environmental supervisor for classified installations.","evidenceIds":["e1","e2","e6","e3","e4","e5"]},"conditions":[{"text":"The supervising architect receives the decision only for urban-planning works and only on request.","evidenceIds":["e2"]},{"text":"The water distribution operator and the sewer manager receive the decision when the application concerns demolition of buildings within VCRO art. 4.2.1, 1°, c).","evidenceIds":["e4"]}],"timing":[{"text":"At the latest ten days after the date of the decision or the expiry of the decision period (tacit decision).","evidenceIds":["e1","e6","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 62 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The first part of art. 62 (passage p-860da2b5…) was read as context outside the assigned passages. VCRO art. 4.2.1 was not checked, nor what the water and sewer operators do with the decision; nothing here creates a duty for the contractor.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ebfae28d-403c-4852-811e-d870e1d36c90

- inputSha256: `161b3a74d8d14fcc67a02b50e53ac9c20664acf73f26ffa5c7fe8d71609998d5`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-8e49e2fdd7189641472349cd (cited), flemish-permit-government-decree-2015/p-b6561b7c92b9a03e699f2d70 (cited), flemish-permit-government-decree-2015/p-e256c483881efc18fcf677f8 (cited), flemish-permit-government-decree-2015/p-9fa2d95477bbc858edeb0161 (cited), flemish-permit-government-decree-2015/p-0cc569bcb54a1e445965f012 (cited), flemish-permit-government-decree-2015/p-4f23ea3a9853dc35f18ea663 (cited), flemish-permit-government-decree-2015/p-a18d6d13d01672b3aead957f (context), flemish-permit-government-decree-2015/p-b0f919ad534ef7c1f2d75367 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ebfae28d-403c-4852-811e-d870e1d36c90","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, arts. 134 and 135, §§ 1-2 (version from 23 February 2017): when the competent authority intends to suspend or revoke an operating permit, it asks the advising municipal college (unless that college decides itself) and the environmental supervisor for advice within a sixty-day lapse period, with certified copies of the official reports of infringements; the holder or operator is informed of the decision by secure delivery within ten days; unless the Flemish Government decided, the holder or operator may appeal to the Flemish Government by secure delivery within thirty days from the day after the notification, and the appeal suspends the decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 2. Op dezelfde dag als de verzending van de kennisgeving, vermeld in paragraaf 1, vraagt het bevoegde bestuur het advies van het adviserend schepencollege en de toezichthouder die conform titel XVI van het DABM bevoegd is, over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid wordt het adviserend schepencollege niet om advies gevraagd als het betrokken college van burgemeester en schepenen conform artikel 15 van het decreet van 25 april 2014 de bevoegde overheid is."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"Het adviserend schepencollege en de toezichthouder, vermeld in het eerste lid, verlenen hun advies over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen binnen een vervaltermijn van zestig dagen, samen met een eensluidend verklaard afschrift van de processen-verbaal van vaststelling van de overtredingen die door hen of in hun opdracht zijn opgesteld."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9fa2d95477bbc858edeb0161","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 4. Het bevoegde bestuur brengt met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen, de volgende personen en instanties op de hoogte van de beslissing :\n1° de vergunninghouder of exploitant;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-0cc569bcb54a1e445965f012","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 1. Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen de beslissing beroep instellen bij de Vlaamse Regering.\nHet beroep schorst de beslissing."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8e49e2fdd7189641472349cd","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 1. Als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, conform artikel 92 van het voormelde decreet het initiatief neemt om de omgevingsvergunning te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit, brengt het bevoegde bestuur de vergunninghouder of exploitant daarvan met een beveiligde zending op de hoogte.\nDe vergunninghouder of exploitant wordt gehoord op zijn verzoek."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e256c483881efc18fcf677f8","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 3. De bevoegde overheid neemt binnen honderdtwintig dagen na de verzending van de kennisgeving, vermeld in paragraaf 1, een beslissing over de al dan niet volledige of gedeeltelijke opheffing of schorsing van de omgevingsvergunning."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4f23ea3a9853dc35f18ea663","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 2. Het beroep, vermeld in paragraaf 1, wordt met een beveiligde zending bij de Vlaamse Regering, vertegenwoordigd door de Vlaamse minister, bevoegd voor het leefmilieu, ingediend binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag van kennisgeving, vermeld in artikel 134, § 4."}],"actor":{"text":"Competent authority suspending or revoking an environmental permit for the operation of a classified installation or activity; the permit holder or operator.","evidenceIds":["e1","e4","e5"]},"action":{"text":"The authority tells the holder or operator of its initiative by secure delivery, seeks advice on its intention, decides and informs the holder or operator by secure delivery; the holder or operator may ask to be heard and may appeal to the Flemish Government.","evidenceIds":["e6","e1","e7","e4","e5","e8"]},"conditions":[{"text":"The holder or operator is told of the initiative to suspend or revoke by secure delivery and is heard on request (art. 134, § 1).","evidenceIds":["e6"]},{"text":"The appeal suspends the suspension or revocation decision.","evidenceIds":["e5"]}],"exceptions":[{"text":"The advising municipal college is not asked for advice when the college of mayor and aldermen is itself the competent authority.","evidenceIds":["e2"]},{"text":"No appeal to the Flemish Government when the Flemish Government itself took the suspension or revocation decision.","evidenceIds":["e5"]}],"timing":[{"text":"Advice is requested on the day the notice of intention (§ 1) is sent and given within a sixty-day lapse period, together with certified copies of the official reports of infringements.","evidenceIds":["e1","e3"]},{"text":"The holder or operator is informed of the decision at the latest ten days after it is taken.","evidenceIds":["e4"]},{"text":"The authority decides within 120 days after sending the notice of its initiative (art. 134, § 3).","evidenceIds":["e7"]},{"text":"The appeal is filed by secure delivery with the Flemish Government, represented by the Flemish minister for the environment, within a lapse period of thirty days that starts on the day after the day of the notification of art. 134, § 4 (art. 135, § 2).","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 134 and 135 are shown in their version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 134, §§ 1 and 3, and art. 135, § 2, were outside the assigned passages; they were read at review and are quoted from the same archived version of 23 February 2017. Art. 135, § 3 (handling of the appeal under arts. 110 to 114 of this decree) was read but is not restated; arts. 15, 29 and 92 of the decree of 25 April 2014 were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7

- inputSha256: `c61699cb41cc686bc220187e15ac0742439d8fc41e4793c3bd4af30a1028a221`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-6e3e9fa2ff25eccdc9acf570 (context), flemish-permit-government-decree-2015/p-c93b136aacede46842d8cb1f (cited), flemish-permit-government-decree-2015/p-d1622ac9c89d841b30daeb5f (cited), flemish-permit-government-decree-2015/p-56635c8b4898ed410d004b82 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7","kind":"reference","title":"Omgevingsvergunningsbesluit notification form OV-07, part 2.1 (version from 1 December 2025): the form summarises urban-development acts that can be notified instead of permitted under the notification decree of 16 July 2010 (whose arts. 2 to 5 were repealed from 1 March 2026 by the government decree of 6 February 2026, so the form's parts c), d) and e) are outdated), including stability works inside buildings and on side and rear facades and roofs without a permit-requiring change of use, change in the number of dwellings or change of volume and floor area, and outbuildings attached to a dwelling up to 40 m² in total, 3 m from the boundaries in a side garden or 2 m in a rear garden and at most 4 m high","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c93b136aacede46842d8cb1f","versionId":"1534556","versionStart":"2025-12-01","quote":"De stedenbouwkundige handelingen die gemeld kunnen worden zijn opgesomd in enerzijds de Vlaamse Codex Ruimtelijke Ordening en anderzijds het besluit van de Vlaamse Regering (BVR) van 16 juli 2010."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c93b136aacede46842d8cb1f","versionId":"1534556","versionStart":"2025-12-01","quote":"c) handelingen met stabiliteitswerken, waarbij\nnoch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,\nen het fysiek bouwvolume en bouwoppervlakte ongewijzigd blijven.\nbinnen in gebouwen (BVR artikel 2)."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c93b136aacede46842d8cb1f","versionId":"1534556","versionStart":"2025-12-01","quote":"aan zijgevels, achtergevels en daken van gebouwen (BVR artikel 3)."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d1622ac9c89d841b30daeb5f","versionId":"1534556","versionStart":"2025-12-01","quote":"d) de oprichting van bijgebouwen die aangebouwd zijn aan de woning, waarbij\nnoch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,\nen de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen maximaal 40 vierkante meter bedraagt\nen de gebouwen geplaatst worden in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen\nen de hoogte beperkt is tot 4 meter."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d1622ac9c89d841b30daeb5f","versionId":"1534556","versionStart":"2025-12-01","quote":"g) andere handelingen, die enkel meldingsplichtig zijn op grond van een gemeentelijke stedenbouwkundige verordening"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d1622ac9c89d841b30daeb5f","versionId":"1534556","versionStart":"2025-12-01","quote":"Ook mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. (BVR artikel 4)."},{"id":"e7","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"1° artikel 2 tot en met 4;\n2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e8","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person (building owner or the party carrying out the works for them) notifying urban-development acts.","evidenceIds":["e1"]},"action":{"text":"Uses the notification route, with the indicated addendum per building, for the listed acts instead of a permit application.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Stability works: no permit-requiring change of use, no change in the number of dwellings, physical building volume and floor area unchanged; inside buildings (BVR art. 2) or on side facades, rear facades and roofs (BVR art. 3).","evidenceIds":["e2","e3"]},{"text":"Attached outbuildings: existing plus new attached outbuildings at most 40 m² in total, in the side garden up to 3 m or the rear garden up to 2 m from the boundaries, height at most 4 m.","evidenceIds":["e4"]},{"text":"Other acts (part g) are notifiable only where a municipal urban-development regulation requires it.","evidenceIds":["e5"]}],"exceptions":[{"text":"Attached outbuildings: where the main building stands on or against the parcel boundary, the outbuilding may also be built on or against that boundary, against an existing adjoining building, if the existing party wall is not changed and its building depth does not exceed that of the adjoining building (the form refers to BVR art. 4).","evidenceIds":["e6"]},{"text":"Arts. 2 to 5 of the notification decree, on which parts c), d) and e) of the form rest, were repealed by art. 2 of the Flemish Government decree of 6 February 2026, in force 1 March 2026, so the notification route printed by the form no longer exists for notifications from that date; acts notified before 1 March 2026 are handled under the procedural rules valid on the date of notification. The form text is kept here as the history of those conditions.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"40 m² total, 3 m (side garden) or 2 m (rear garden) from boundaries, 4 m height.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form calls itself a brief summary ('bondig samengevat') of the notification decree of 16 July 2010 and the VCRO; the VCRO and the conditions not repeated in the form (for example the ban on notification in certain areas, art. 6 of the decree) were not read here. In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) arts. 2 to 5 are marked repealed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026 (see lk-72979cee-72b3-41bc-a522-72c4120461fc). The stability works of parts c) (BVR arts. 2 and 3), the attached outbuildings of part d) (BVR art. 4) and the seaport acts of part e) (BVR art. 5) rest on those repealed articles; arts. 5/1 and 5/2 (parts a) and f)) remain in the archived text. This form version is dated from 1 December 2025, before the repeal, and the archive holds no later version of the form. Since 10 December 2026 the repealing decree is archived (flemish-notification-acts-amendment-decree-2026-02-06) and summarised in lk-72979cee-72b3-41bc-a522-72c4120461fc: arts. 2 to 5 of the notification decree are repealed from 1 March 2026 (acts notified before that date are handled under the procedural rules valid on the date of notification). Per that decree's report and the permit-free acts decree, the stability works of part c) (old arts. 2 and 3) became permit-free under arts. 2.1 and 3.1, 2° and 4° (with an architect required for stability works in the Codex version from 5 September 2026), the attached outbuildings of part d) (old art. 4) are no longer notifiable and stay subject to a permit, and the seaport acts of part e) (old art. 5) are only exempt, under arts. 4.1 to 4.4. For part g), the decree of 6 February 2026 on the limitative list of municipal permit duties (lk-2172a676-6e1f-4525-a76d-5d17552973bf) lets a municipal regulation impose only a permit duty and only for the acts on that list; per its report, older municipal regulations with other permit or notification duties lapse by law on 1 March 2028 unless adapted, while art. 4.2.6 of the VCRO (vcro-codex) counts the two years from the date on which the Flemish Government established the list (the decree is dated 6 February 2026), so the date of the lapse is not settled here. The archive holds no form version after 1 December 2025, so the form text is outdated for notifications from 1 March 2026. Acts listed under g) are notifiable only where a municipal regulation requires it.","Whether specific works of a company need a permit, a notification or nothing is a question for the client and its architect; Flie should not decide it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6

- inputSha256: `7cb5a9976b5ea76405f127c48737f9fcc21e808accda6bae05753c9291bba51f`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 11 (version from 23 October 2020): the simplified permit procedure applies, among other cases, to limited changes of classified installations (art. 12), to classified installations consisting only of temporary installations or activities (DABM art. 5.1.1, 11°) and extensions consisting only of such temporary installations, to changes adding only class 3 rubrics, to projects of urban-planning works listed in art. 13, and to mixed projects listed in art. 14, without prejudice to art. 17, §§ 3 and 4, of the Environmental Permit Decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;\nb) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;\nc) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;\nd) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;\ne) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."}],"actor":{"text":"Permit applicant and competent authority for an environmental permit application in Flanders.","evidenceIds":["e1"]},"action":{"text":"Apply the simplified permit procedure to the listed categories of applications instead of the ordinary procedure.","evidenceIds":["e1"]},"conditions":[{"text":"For projects only about the operation of classified installations: limited changes (art. 12), installations consisting only of temporary installations or activities and changes to them, installations that became subject to a permit through a change of the classification list, changes adding only a class 3 rubric, and extensions consisting only of temporary installations.","evidenceIds":["e2"]},{"text":"For projects only about urban-planning works, parcelling of land or adjusting a parcelling permit: the projects listed in art. 13 or changes to them.","evidenceIds":["e3"]},{"text":"For projects combining at least two permit duties of art. 5, 1°, of the decree of 25 April 2014: the projects listed in art. 14 or changes to them.","evidenceIds":["e4"]}],"exceptions":[{"text":"The application of art. 17, §§ 3 and 4, of the decree of 25 April 2014 is preserved; those paragraphs were not read for this proposition.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 11 is shown in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Points 3° (retail of at most 20,000 m²) and 4° (vegetation changes) of the article are not restated here. Art. 14 (mixed projects) and art. 17 of the decree of 25 April 2014 were not read; DABM art. 5.1.1, 11° (definition of temporary installations) was not checked.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-fda7d3ee-533a-48b4-973b-f492ba8f0040

- inputSha256: `fa19d761550cfc9d6357113580c84e5d11854ec468918ae81104820117e0c695`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-5dacc4afd2541b163b4e696f (context), flemish-permit-government-decree-2015/p-88a64c4a9ca61c7bc4baa5e4 (cited), flemish-permit-government-decree-2015/p-a4e8f44ff7cf038b07219e43 (cited), flemish-permit-government-decree-2015/p-3251a060db8bd37f70862c11 (cited), flemish-permit-government-decree-2015/p-de682da48f662371f2f96359 (cited), flemish-permit-government-decree-2015/p-7ee9afad90facb1f3318e1bd (cited), flemish-permit-government-decree-2015/p-c0dc845b480bb675770c833f (cited), flemish-permit-government-decree-2015/p-e85be1157b0ea4657f16c6c1 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fda7d3ee-533a-48b4-973b-f492ba8f0040","kind":"threshold","title":"Omgevingsvergunningsbesluit addenda B35 and B36 (notification in seaport areas, version from 3 November 2026), quoting art. 5 §§ 1, 2 and 4 of the notification decree (an article repealed from 1 March 2026 by the government decree of 6 February 2026; the same acts are now permit-free under arts. 4.1, 4.2 and 4.4 of the permit-free acts decree): in the seaports of Ostend, Zeebrugge, Ghent and Antwerp, constructions other than buildings or paving serving existing industry may be notified instead of permitted if within 50 m of a permitted building or paving, at most 20 m high, at most 300 m² together with other exempt and notified constructions, at least 30 m from residential and spatially vulnerable areas and 5 m from all boundaries, without reducing access for emergency vehicles; paving may be notified within 50 m, with a special or spatial implementation plan, at most 500 m² and 100% of the permitted paving area, at least 10 m from residential and spatially vulnerable areas and 3 m from boundaries","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-88a64c4a9ca61c7bc4baa5e4","versionId":"1552757","versionStart":"2026-11-03","quote":"ART. 5. §1. Voor de plaatsing van constructies wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:\n1° het betreft geen gebouwen of verhardingen;\n2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;\n3° de constructies worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;\n4° de constructies zijn niet hoger dan twintig meter;\n5° de van vergunning vrijgestelde en gemelde constructies samen zijn niet groter dan 300 vierkante meter;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-88a64c4a9ca61c7bc4baa5e4","versionId":"1552757","versionStart":"2026-11-03","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-a4e8f44ff7cf038b07219e43","versionId":"1552757","versionStart":"2026-11-03","quote":"1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;\n2° ze liggen niet voor de rooilijn;\n3° ze gaan niet gepaard met een ontbossing;\n4° ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-de682da48f662371f2f96359","versionId":"1552757","versionStart":"2026-11-03","quote":"ART. 5. §2. Voor het aanleggen of uitbreiden van verhardingen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:\n1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;\n2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;\n3° de verhardingen worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-de682da48f662371f2f96359","versionId":"1552757","versionStart":"2026-11-03","quote":"4° de grondoppervlakte van de van vergunning vrijgestelde en gemelde verhardingen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de verharding;\n5° de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3251a060db8bd37f70862c11","versionId":"1552757","versionStart":"2026-11-03","quote":"Nee. De constructie mag niet gemeld worden."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0dc845b480bb675770c833f","versionId":"1552757","versionStart":"2026-11-03","quote":"Deze afstand moet minstens 10 meter bedragen."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-7ee9afad90facb1f3318e1bd","versionId":"1552757","versionStart":"2026-11-03","quote":"De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is maximaal 100 percent van de reeds vergunde grondoppervlakte van de verhardingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e10","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e11","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person notifying constructions or paving serving existing industry in a seaport area.","evidenceIds":["e1","e4"]},"action":{"text":"Uses the notification route instead of a permit only if all listed conditions are met.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Location inside the seaport boundaries of Ostend, Zeebrugge, Ghent or Antwerp, not in front of the building line, no deforestation, not contrary to planning rules.","evidenceIds":["e3"]},{"text":"Constructions: not buildings or paving, within 50 m of a permitted building or paving, at most 20 m high, at most 300 m² with other exempt and notified constructions, 30 m from residential and vulnerable areas and 5 m from boundaries, access for emergency vehicles maintained.","evidenceIds":["e1","e2","e6"]},{"text":"Paving: special or spatial implementation plan exists, within 50 m, at most 500 m² and 100% of the permitted paving area, 10 m from residential and vulnerable areas, 3 m from boundaries.","evidenceIds":["e4","e5","e7","e8"]}],"exceptions":[{"text":"Art. 5 of the notification decree was repealed by art. 2 of the Flemish Government decree of 6 February 2026, in force 1 March 2026, so the notification route printed by the form no longer exists for notifications from that date; acts notified before 1 March 2026 are handled under the procedural rules valid on the date of notification. The form text is kept here as the history of those conditions.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"Constructions: 50 m, 20 m, 300 m², 30 m, 5 m. Paving: 50 m, 500 m², 100%, 10 m, 3 m.","evidenceIds":["e1","e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form quotes art. 5 §§ 1, 2 and 4 of the notification decree ('meldingsbesluit'). In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) arts. 2 to 5 are marked repealed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026 (see lk-72979cee-72b3-41bc-a522-72c4120461fc). These form versions, dated from 3 November 2026, still print the article as an extract from that decree. Since 10 December 2026 the repealing decree is archived (flemish-notification-acts-amendment-decree-2026-02-06) and summarised in lk-72979cee-72b3-41bc-a522-72c4120461fc: arts. 2 to 5 of the notification decree are repealed from 1 March 2026 (acts notified before that date are handled under the procedural rules valid on the date of notification). The seaport acts of old art. 5 are now only exempt, under arts. 4.1, 4.2 and 4.4 of the permit-free acts decree (Codex Vlaanderen version from 1 March 2026), whose seaport limits for constructions (50 m, 20 m, 300 m² per project zone, 30 m and 5 m) and paving (50 m, 500 m² per project zone and 100%, 10 m and 3 m) match the figures of these forms; the forms' notification route is outdated and these conditions now matter only as exemption conditions, under the wording of arts. 4.1 to 4.4, not of the form. Art. 4.4 of the permit-free acts decree (Codex Vlaanderen version from 24 August 2024) sets general conditions that differ from old art. 5, § 4 as printed by the form: the acts lie in an industrial area in the broad sense, not in front of the building line and not in a zone of the ecological infrastructure network, involve no deforestation, do not conflict with planning prescriptions, and the rainwater falling on them is not drained off the site. The limits of arts. 4.1 to 4.4 outside seaport areas are in lk-2e8a6068-877a-4b31-9d1f-92be269b39e1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-rainwater-decree-2023 p-7f7c3c0f6cd4cf1c1043fac6 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 3. ( 02/10/2023 - ... )
Deze verordening bevat bepalingen over:
1° het omgaan met hemelwater en de scheiding van hemelwater en afvalwater;
2° het gebruik van hemelwater;
3° de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
```

### flemish-rainwater-decree-2023 p-ee8b8648599b4ed5b6bd6ebb (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 4. ( 02/10/2023 - ... )
Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein:
1° overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden;
2° verhardingen aanleggen, heraanleggen of uitbreiden;
3° het aanleggen van een afwatering voor de constructies of de verhardingen vermeld in punt 1° of 2°, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone.
Als hemelwater door contact met delen van de verharding zo vervuild is dat het als afvalwater wordt beschouwd, vallen die delen niet onder dit besluit.
Het vervangen van de afwerkingslaag van een verharding wordt niet beschouwd als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft.
Handelingen op openbaar domein die volledig van vergunning vrijgesteld zijn op basis van artikel 10 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, vallen niet onder dit besluit. Deze handelingen worden uitgevoerd conform het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
```

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Hoofdstuk 3. Algemene bepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### flemish-permit-government-decree-2015 p-6cd419bdfea15651f0e7c0f2 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
De onverharde zone moet minstens een oppervlakte hebben die een vierde van de afwaterende oppervlakte bedraagt. De oppervlakte waaronder zich ondergrondse constructies bevinden, die verhinderen dat het hemelwater infiltreert, wordt niet in rekening gebracht bij de onverharde zone.
```

### flemish-permit-government-decree-2015 p-e3514f916d29cfbe447b172e (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Het kan bijvoorbeeld gaan over een klein gebouw dat afwatert in de tuin of over een verharding (al dan niet in waterdoorlatende materialen) die overloopt in de tuin die groot genoeg is.
Het hemelwater wordt door contact met delen van de verharding zo vervuild dat het als afvalwater moet worden beschouwd.
Artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne bepaalt wat beschouwd wordt als afvalwater. Zo wordt bijvoorbeeld het hemelwater dat op de tankplaats van een benzinestation valt, als afvalwater beschouwd. Vermoedelijk hebt u in dit geval een omgevingsvergunning of melding nodig voor de ingedeelde inrichtingen of activiteiten.
2 Vallen alle gebouwen, overdekte constructies of verhardingen waarvoor handelingen worden aangevraagd, onder een van de aankruishokjes, vermeld in vraag 1?
ja. Ga naar vraag 31.
nee. Ga naar vraag 3.
3 Onder welke categorie vallen de aangevraagde stedenbouwkundige handelingen?
Als u de aanvraag indient voor verschillende gebouwen of overdekte constructies, kunt u verschillende hokjes aankruisen.
nieuwbouw of herbouw van een gebouw of overdekte constructie. Vul vraag 4 in.
verbouwing van een bestaand gebouw of overdekte constructie met werken aan de afwatering, eventueel gecombineerd met uitbreiding. Vul vraag 5 in.
Werken aan de afwatering zijn werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast.
uitbreiding van een bestaand gebouw, waarbij aan het bestaande gebouw geen verbouwing met werken aan de afwatering wordt doorgevoerd. Vul vraag 6 in.
geen van de bovenstaande categorieën. Ga naar vraag 17.
```

### flemish-permit-government-decree-2015 p-296437d23c345a21076a9de7 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Berekening van de horizontale dakoppervlakte
Voor het invullen van vraag 4, 5 en 6 geldt:
Voor groendaken en dakterrassen hebt u, omwille van de waterkwaliteit, drie keuzes:
u sluit ze niet aan op een hemelwaterput: de oppervlakte wordt niet bij vraag 4, 5 of 6 gerekend, maar in vraag 18 in rekening gebracht. Indien de volledige dakoppervlakte van de voorziene handelingen als groendak wordt aangelegd, dan vult u bij vraag 4, 5 of 6 nul in
u sluit ze vrijwillig aan op een hemelwaterput en het groendak heeft een opslagcapaciteit kleiner dan 50 liter per vierkante meter: de oppervlakte wordt volledig bij vraag 4, 5 of 6 gerekend
u sluit ze vrijwillig aan op een hemelwaterput en het groendak heeft een minimale opslagcapaciteit van 50 liter per vierkante meter: de oppervlakte wordt bij vraag 4, 5 of 6 gerekend, maar gedeeld door twee.
4 Vul per gebouw dat of overdekte constructie die nieuw gebouwd of herbouwd wordt, de onderstaande tabel in.
De horizontale dakoppervlakte is de oppervlakte van de verticale projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak zonder de gebruikelijke dakgoten. Als bijgebouwen niet ter plaatse op natuurlijke wijze op eigen terrein infiltreren, wordt hun dakoppervlakte bij de oppervlakte van het hoofdgebouw bijgeteld.
De totale horizontale dakoppervlakte is oppervlakte A.
naam gebouw of constructie
(bijvoorbeeld woning 1 + carport, winkel B) aantal woongelegenheden na de werken horizontale dakoppervlakte
woongelegenheden m²
woongelegenheden m²
woongelegenheden m²
woongelegenheden m²
woongelegenheden m²
totaal: oppervlakte A m²
5 Vul per gebouw dat of overdekte constructie die verbouwd wordt met werken aan de afwatering, eventueel aangevuld met een uitbreiding, de onderstaande tabel in.
De horizontale dakoppervlakte is de oppervlakte van de verticale projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak zonder de gebruikelijke dakgoten. Als bijgebouwen niet ter plaatse op natuurlijke wijze op eigen terrein infiltreren, wordt hun dakoppervlakte bij de oppervlakte van het hoofdgebouw bijgeteld.
De totale horizontale dakoppervlakte is oppervlakte B.
```

### flemish-rainwater-decree-2023 p-c8a47cc8e4e4852933e7840c (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Artikel 3 en artikel 4 van de Hemelwaterverordening van 2013 worden samengenomen en sterk vereenvoudigd. Op deze manier moet het toepassingsgebied van de hemelwaterverordening duidelijk zijn, zonder dat het onderscheid tussen welke aspecten er onder toepassingsgebied van de verordening vallen en welke niet verspreid is over twee artikels.
Het toepassingsgebied wordt verder verfijnd en afgebakend.
• Hemelwater
• Overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden
• Verhardingen aanleggen, heraanleggen of uitbreiden
• Aanleggen van een afwatering voor de constructies of de verhardingen waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde
• Ook van toepassing op openbaar wegdomein
• Buiten het toepassingsgebied van de verordening
Het artikel verduidelijkt dat het om verhardingen of daken moet gaan waar het regenwater op valt. In dat opzicht vallen verhardingen waar er geen rechtstreekse regenval is, niet onder de verordening. Hier kan bijvoorbeeld gedacht worden aan verhardingen in tunnels, in ondergrondse garages, e.d.
Omdat de vrijgestelde werken binnen het openbaar domein niet onderworpen worden aan de hemelwaterverordening, wordt de link gelegd met de code van goede praktijk voor het ontwerp, de aanleg en het onderhoud van de rioleringssystemen (het ministerieel besluit van 20 augustus 2012 tot vaststelling van een code van goede praktijk voor het ontwerp en de aanleg van rioleringssystemen in uitvoering van artikel 2.3.6.3, § 3, tweede lid, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne).
•Hemelwater
Voorliggende verordening gaat niet over het water van douche, bad, wasmachine en condenswater van de droger, zogenaamd grijs water, dat eventueel hergebruikt zou worden.
Of infiltratie van regenwater gemengd met zogenaamd grijs water wel wenselijk is of dat dit dan eerder als droogweerafvoer moet beschouwd worden, moet verder onderzocht worden. Eens er een duidelijk kader is voor dergelijke pilootprojecten, moet bekeken worden in welke regelgeving dit best wordt geïntegreerd. Vermoedelijk zal dit niet de hemelwaterverordening zijn.
De SARO merkt op dat er best een uitzondering wordt voorzien voor vervuild hemelwater dat op het eigen terrein wordt gezuiverd (bv. middels een KWS-afscheider of coalescentiefilter) en volgens de VLAREM regelgeving vervolgens geloosd kan worden, aangezien dit ook een impact heeft op het watersysteem. (SARO randnr. 11) Dit hoort evenwel eerder tot VLAREM dan tot de hemelwaterverordening.
•Overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering of uitbreiden
Voorliggende verordening wordt genomen in uitvoering van de VCRO, zodat de in de VCRO opgenomen definities ook gelden voor deze verordening. Dit betreft (zie art. 4.1.1 VCRO):
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
6° herbouwen : een constructie volledig afbreken, of méér dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
12° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden. Het aanbrengen van isolatie aan de buitenzijde van een woning tot een maximum van 26 centimeter wordt beschouwd als aanpassingswerken binnen het bestaande bouwvolume;
De term verbouwen wordt mee opgenomen in de verordening, op deze manier kunnen ook ingrijpende renovaties onder het toepassingsgebied van de verordening vallen. Aangezien niet elke renovatie even ingrijpend is, wordt de mogelijkheid gegeven aan de vergunningverlener om dit te beoordelen en al dan niet randvoorwaarden op te leggen. Er wordt al wel verduidelijkt dat het verbouwingen moeten zijn met werken aan de afwatering.
```

### flemish-rainwater-decree-2023 p-da557c0e46e3344e6ad37b43 (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
Tijdens het openbaar onderzoek gaf één bezwaarindiener aan dat de koppeling het toepassingsgebied te zeer inperkt. Elke verbouwing waarbij het afvoerstelsel van afval- en hemelwater kan aangepast worden, zou moeten leiden tot het plaatsen van een hemelwaterput.
De VVSG merkt op dat het feit dat er bij verbouwingen zowel werken aan de afvalwaterafvoer als aan de regenwaterafvoer moeten zijn, vooraleer de verordening van toepassing is, er voor zorgt dat enkele evidente opportuniteiten onbenut blijven. (VVSG overlegvergadering)
Er wordt echter voor geopteerd om niet bij quasi elke verbouwing een hemelwaterput te verplichten, maar dit enkel te doen als naast de afvoer van hemelwater, ook deze van afvalwater ingrijpend wordt aangepast. Het is niet de bedoeling om verbouwers grote bijkomende kosten te laten maken voor werken aan de afwatering indien deze niet gepland waren.
Bij het uitbreiden van bestaande constructies is de link met werken aan de afwatering niet (langer) opgenomen. Alle uitbreidingen van bestaande overdekte constructies vallen voortaan onder het toepassingsgebied van de verordening, ook al wordt het hemelwater- en afvalwatersysteem van de bestaande constructie niet grondig gewijzigd.
De op 15 juli 2022 principieel goedgekeurde tekst koppelde bij het toepassingsgebied uitbreidingen en verbouwingen van overdekte constructies aan werken aan de afwatering. Dit zou een versoepeling inhouden op het vlak van het uitbreiden van overdekte constructies, alsook wat betreft de aanleg van een afwatering voor overdekte constructies of verhardingen groter dan 40m2 waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde. (SARO randnr. 8, SERV-Minaraad p.10, VVSG overlegvergadering)
Wat betreft uitbreidingen kan worden meegegeven dat alle uitbreidingen nu gevat zijn, ook deze zonder werken aan de afwatering.
Doordat bij een uitbreiding niet langer de koppeling gemaakt wordt met werken aan de afwatering, is het niet langer nodig het onderscheid tussen uitbreidingen en nieuwbouw te verduidelijken. Wel zal bij uitbreiding in een aantal gevallen rekening gehouden worden met de reeds bestaande constructie. Elke situatie waarbij een overdekte constructie tegen een andere overdekte constructie van dezelfde eigenaar wordt gebouwd, is een uitbreiding (bijvoorbeeld een carport tegen een woning).(SERV-Minaraad p. 10)
Er wordt afgestapt van de oppervlakte eenheid van 40 m2 vanaf wanneer de verordening van toepassing zou zijn. Dit om de boodschap mee te geven dat ongeacht de gebouwde of verharde oppervlakte, er steeds aandacht moet zijn voor het watersysteem. Hierdoor is de verordening van toepassing ongeacht of constructies vergunningsplichtig dan wel vrijgesteld zijn.
Verder wordt verduidelijkt vanaf wanneer er voldoende onverharde zone aanwezig is om te spreken van infiltratie op eigen terrein, namelijk een minimale onverharde zone van 25% waarin respectievelijk het gebouw of de verharding kan afwateren. Die zone kan bestaan uit planten of gewoon gazon. Daar het hemelwater moet kunnen infiltreren in deze onverharde zone zonder dat hiervoor een afvoersysteem moet worden voorzien, houdt dit in dat de onverharde zone in de buurt ligt (en op eigen terrein). Dit is een principe dat al langer werd opgelegd via het watertoetsadvies en bijgevolg ook best een juridische verankering krijgt. Het kan immers niet de bedoeling zijn om een zeer grote verharde oppervlakte op een heel kleine groenzone aan te sluiten, waardoor er vooral bovengrondse afstroming zal plaatsvinden.
De SARO ondersteunt deze keuze om de ondergrenzen voor de verplichte plaatsing van een hemelwaterput te schrappen. (SARO randnr. 12)
Voor kleine verhardingen (zoals een terras, een oprit, een tuinpad, ...) en kleine daken (zoals van een tuinhuis, een veranda, ...) is het aangewezen dat men het water gewoon in de tuin laat infiltreren. Doet men dat, dan is de verordening met zijn berekeningen niet van toepassing.
De SARO is van oordeel dat met de uitbreiding van het toepassingsgebied (geen ondergrens & verbouwen) aandacht zal gaan naar het waterbeheer van een brede range aan projecten. Door de uitbreiding wordt er bovendien verder ingezet op het `win-backprincipe'.
De SARO kan deze beslissingen dan ook ondersteunen.
•Verhardingen aanleggen, heraanleggen of uitbreiden
De verordening is verder enkel van toepassing als verhardingen worden aangelegd of heraangelegd.
Met heraanleg wordt bedoeld dat ook de funderingslaag wordt vervangen. Het vervangen van de afwerkingslaag van een verharding is geen heraanleg als een funderingslaag aanwezig is en behouden blijft. Dit wordt ook beschouwd als een louter onderhoudswerk, zoals gedefinieerd in de VCRO.
•Aanleggen van een afwatering voor de constructies of de verhardingen waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde
De op 15 juli 2022 principieel goedgekeurde tekst bevatte niet langer dit onderdeel van het toepassingsgebied. De SARO merkte terecht op dat dit een versoepeling zou inhouden op het vlak van het uitbreiden van overdekte constructies, alsook wat betreft de aanleg van een afwatering voor overdekte constructies of verhardingen groter dan 40m2 waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde. (SARO randnr. 8)
Ook de SERV en de Minaraad merkten terecht op dat dit niet langer de verordening zou vallen. (SERV-Minaraad p. 9)
Dit onderdeel van het toepassingsgebied wordt dan ook hernomen uit de hemelwaterverordening van 2013.
```

### flemish-rainwater-decree-2023 p-23e3f63568f9f8939ad78680 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f)

```text
•Ook van toepassing op openbaar wegdomein
De bepaling dat de verordening niet van toepassing is op openbaar wegdomein wordt niet langer behouden.
Op deze manier wordt niet langer de boodschap gegeven dat maatregelen voor het openbaar domein niet van toepassing of relevant zijn. Hoewel heel wat wegbeheerders en rioolbeheerders dit op een correcte en duurzame wijze integreren in projecten, blijft dit voor meerdere projecten terugkomen als argument om geen maatregelen toe te passen op openbaar domein.
Hierbij wordt wel gewezen op het feit dat heel wat projecten op openbaar wegdomein kunnen genieten van een vrijstelling van vergunning. Vallen deze handelingen onder artikel 10 van het Vrijstellingenbesluit, dan is deze verordening niet van toepassing. (zie verder)
Op openbaar domein gaat de voorkeur naar globale of collectieve oplossingen voor grote gehelen wegenis. Dat is praktisch zeer moeilijk bij kleine ingrepen, zoals de heraanleg van een kruispunt, of de plaatsing van een bushokje.
Deze ingrepen zijn vandaag de dag vrijgesteld van vergunning op openbaar domein. Voorliggende verordening sluit zich hier dan ook bij aan: in die situaties waarin er een vrijstelling van vergunning geldt op openbaar domein, geldt ook de niet-toepassing van de verordening. Op die manier vallen kleine constructies op openbaar domein, zoals bushokjes, buiten toepassing van de verordening (en dienen ze ook geen beroep te doen op de uitzonderingsregel).
De VVSG vraagt duidelijkheid wanneer een werk in bestaande infrastructuur moet voldoen aan de nieuwe normen. Meer bepaald zou het moeten gaan om ingrijpende werken (in principe een volledige herinrichting) waarbij de afwatering kan aangepast worden of wordt aangepast.
Zoals aangegeven wordt verduidelijkt dat het vervangen van de afwerkingslaag van een verharding niet beschouwd wordt als het heraanleggen van een verharding, als een funderingslaag aanwezig is en behouden blijft. Daarnaast wordt voorliggende verordening afgestemd met het Vrijstellingenbesluit, door die handelingen op openbaar domein die vrijgesteld zijn van een vergunning, ook buiten het toepassingsgebied te houden. Hierdoor zullen deze niet langer moeten voldoen aan de verordening en in voorkomend geval een uitzondering moeten aanvragen.
Zoals door de adviesraden wordt opgemerkt is het mogelijk dat de gekozen voorziening bij wegenisprojecten een eind van de wegenwerken zelf vandaan ligt. Het is mogelijk om één omgevingsvergunning te vragen voor twee locaties tegelijk (de wegenis en de voorziening). (SARO randnr. 25, SERV-Minaraad p. 9)
Op openbaar domein ligt de focus doorgaans op infiltratie, maar ook hier kunnen initiatiefnemers denken aan mogelijkheden tot gebruik.
Daarnaast is het ook niet zo dat de strenger wordende verordening een negatieve impact zal hebben op de `time to permit' en de kost voor een heel aantal wegenisprojecten op openbaar domein. Openbaar domein moet nu ook reeds voldoen aan de code van goede praktijk voor rioleringssystemen, die ook stelt dat er moet geïnfiltreerd worden.
•Buiten het toepassingsgebied van de verordening
Infiltratie op eigen terrein zonder noodzaak van een afvoersysteem
De verordening is niet van toepassing als het hemelwater op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, dakgoten en standpijpen uitgezonderd.
De onverharde zone moet een minimale oppervlakte hebben van een vierde van de afwaterende oppervlakte die in rekening moet worden gebracht en aangesloten moet worden voor de dimensionering van een infiltratievoorziening.
Tijdens het openbaar onderzoek werd gevraagd om naast een minimale oppervlakte van de onverharde zone ook een minimaal volume te voorzien, om te vermijden dat het hemelwater bij hevige regenval onmiddellijk afvloeit naar andere percelen.
Het is echter niet de bedoeling om de dimensionering van een infiltratievoorziening aan de onverharde zone te koppelen. Er kan in principe op twee manieren voldaan worden door ofwel een voldoende grote onverharde oppervlakte te gebruiken om het water naar af te voeren ofwel door een infiltratievoorziening aan te leggen. Bij hevige neerslag zullen beide steeds afvoer van water genereren, daar zit immers geen verschil op.
Door de oppervlakte van de onverharde zone te koppelen aan de afwaterende oppervlakte, zal deze oppervlakte voor infiltratie groter worden naarmate de overdekte constructies of verhardingen groter worden.
De SARO vindt het evident dat de oppervlakte waarop het water kan insijpelen voldoende groot moet zijn om het hemelwater op te vangen. Het is in die zin positief dat het voorliggend besluit verduidelijkt dat de onverharde zone een minimale oppervlakte van een vierde van de afwaterende oppervlakte moet hebben. De raad merkt daarnaast op dat het desgevallend wenselijk kan zijn om de onverharde zone -met het oog op de creatie van extra buffervolume- uit te voeren als een verlaging van het maaiveld en dat de onverharde zone niet mag afwateren naar percelen van derden. (SARO randnr. 11) De verordening maakt dit mogelijk. Bovendien blijven de bepalingen van het Burgerlijk Wetboek van toepassing.
Zijn er in de onverharde zone ondergrondse constructies aanwezig die verhinderen dat het hemelwater infiltreert, zal de oppervlakte boven deze constructies niet in aanmerking komen. Hierbij kan bijvoorbeeld gedacht worden aan kelders, ondergrondse parkings en dergelijke.
```

### flemish-rainwater-decree-2023 p-50078d8aa3150b14ad0ac494 (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
§6. De noodoverlaat van infiltratievoorzieningen wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik. De noodoverlaat bevindt zich op minder dan 30 centimeter onder het maaiveld.
```

### flemish-rainwater-decree-2023 p-c00a75c77bfe7fca58bfa324 (cited by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 9. ( 02/10/2023 - ... )
Als er om technische redenen geen infiltratievoorziening kan worden aangelegd, wordt een buffervoorziening aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. Het volume van de buffervoorziening bedraagt 43 liter per vierkante meter van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2, met een maximaal lozingsdebiet van 5 l/s/ha van de in rekening te brengen afwaterende oppervlakte, die is bepaald conform artikel 8, §2.
Het volume van de buffervoorziening wordt bepaald tussen de hoogte van de noodoverlaat en de vertraagde afvoer.
De noodoverlaat van de buffervoorziening wordt aangelegd conform artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, met uitzondering van de verplichting voor gebruik.
```

### flemish-rainwater-decree-2023 p-b9bb62197a1b895e2d3ed92c (context by lk-40b5938b-1243-48cf-b897-09b963cab401)

```text
Artikel 10. ( 02/10/2023 - ... )
Met betrekking tot het aansluiten van daken en verhardingen op de geplande voorzieningen zijn de volgende regels van toepassing.
Een deel van of alle daken van de overdekte constructie of het gebouw in kwestie, met inbegrip van de bestaande daken, voor zover deze nog niet zijn aangesloten, worden op de hemelwaterput, de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de daken, berekend overeenkomstig artikel 8, §2, 2°.
Een deel van of alle verhardingen, met inbegrip van de bestaande verhardingen, voor zover deze nog niet zijn aangesloten, worden op de infiltratievoorziening of de buffervoorziening aangesloten, behalve als daarvoor bijkomende leidingen onder of door bestaande gebouwen moeten worden aangelegd of als dat door andere regelgeving wordt verboden. Het aan te sluiten deel is minstens zo groot als de in rekening te brengen afwaterende oppervlakte van de verhardingen, berekend overeenkomstig artikel 8, §2, 1°.
```

### flemish-rainwater-decree-2023 p-8281c20143db477b170b1bb9 (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
Artikel 8. ( 02/10/2023 - ... )
```

### flemish-rainwater-decree-2023 p-d4734a86157a8be54a1371b6 (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§1. Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn.
```

### flemish-rainwater-decree-2023 p-1d9be1dc2daecbd80806940c (cited by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§2. De in rekening te brengen afwaterende oppervlakte voor de dimensionering van een infiltratievoorziening is de som van:
1° als het verhardingen betreft:
a) de oppervlakte van de verhardingen die nieuw aangelegd of heraangelegd worden of de oppervlakte van de uitbreiding van de verharding, met uitzondering van de waterdoorlatende verhardingen die een hellingspercentage van minder dan 2% hebben;
b) bij uitbreiding van bestaande verhardingen, die niet tot het openbaar domein behoren, wordt de oppervlakte vermeld in punt a) vermeerderd met minimaal twee keer de oppervlakte vermeld in punt a), maar nooit meer dan de oppervlakte van de volledige bestaande verharding;
2° als het dakoppervlakten betreft, de totale oppervlakte berekend in artikel 7, §6.
Als in een nieuwe hemelwaterput wordt voorzien die voldoet aan de bepalingen van artikel 7 of als reeds een bestaande hemelwaterput aanwezig is waarop wordt aangesloten conform artikel 7, kan de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter per aangesloten woongelegenheid. Als er geen woongelegenheden aanwezig zijn, mag de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter. Wordt een grotere hemelwaterput aangelegd dan vereist door de verordening en een groter gebruik van het hemelwater in de hemelwaterput dan normaal verzekerd, mag de afwaterende oppervlakte met een overeenkomstig aantal vierkante meter verminderd worden, mits de vergunningsaanvrager dit gemotiveerd aantoont.
```

### flemish-rainwater-decree-2023 p-1e8423ac283d9964237eb30a (context by lk-67c68819-9177-47c4-a7f1-f42e255d3157)

```text
§3. Infiltratievoorzieningen worden bovengronds aangelegd, tenzij de vergunningsaanvrager gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is.
```

### flemish-permit-government-decree-2015 p-c6f958634064c866f7ee5033 (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
3. Gegevens van de ingedeelde inrichting of activiteit
U vult dit onderdeel in voor de exploitatie van elke ingedeelde inrichting of activiteit waarop uw melding betrekking heeft.
3.1 Geef een korte, niet-technische omschrijving van het voorwerp van de melding in een document dat u als bijlage C1 bij dit formulier voegt.
3.2 Waar ligt de ingedeelde inrichting of activiteit, of waar is ze gepland?
Als de ingedeelde inrichting of activiteit geen adres heeft, beschrijft u de ligging in een document dat u als bijlage C2 bij dit formulier voegt. Het inrichtingsnummer hoeft u alleen in te vullen als de ingedeelde inrichting of activiteit al over een inrichtingsnummer beschikt.
straat en nummer
postnummer en gemeente
inrichtingsnummer
3.3 Kruis aan waarop de melding betrekking heeft.
de melding van een nieuwe ingedeelde inrichting of activiteit van klasse 3
de melding van een verandering van een al eerder gemelde ingedeelde inrichting of activiteit die na de verandering ingedeeld blijft als inrichting of activiteit van klasse 3
de melding van een niet-ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst
3.4 Welke indelingsrubrieken zijn van toepassing op de ingedeelde inrichting of activiteit?
Vul hiervoor de tabel, vermeld in addendum C4A, in. Voeg de tabel als bijlage C4 bij dit formulier.
3.5 Als de melding betrekking heeft op een of meer van de indelingsrubrieken en omschrijvingen uit de onderstaande tabel, voegt u de gegevens die gevraagd worden in het bijbehorende addendum, als bijlage bij dit formulier. U hoeft alleen de vragen te beantwoorden die gekenmerkt zijn met een 3.
Nummer de bijlagen zoals aangegeven in deel 8 van dit formulier.
indelingsrubriek omschrijving van de inrichting of activiteit addendum
2.2 of 2.3 of 2.4 verwerking van afvalstoffen R2A
3, behalve 3.8 lozing van afvalwater en koelwater (ander dan bemalingswater) R3
3.2 of 3.6.1 lozing van huishoudelijk afvalwater R3A
```

### flemish-permit-government-decree-2015 p-18764b6c74793145d89df5de (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
3.4 of 3.6.3 of 3.6.6 of 3.6.7 lozing van bedrijfsafvalwater R3B
3.8 lozen van bemalingswater R53B
9.8 pelsdieren R9 en R9A
20.1.6 windturbines R20.1.6
31.1 stationaire motoren R43
43 stookinstallaties R43
53.1.2°, 53.3, 53.6 of 53.8 andere grondwaterwinning dan bemalingen R53A
53.1.1°, 53.2, 53.5 bemalingen R53B
55 boringen R55
3.6 Teken het uitvoeringsplan voor de ingedeelde inrichting of activiteit volgens de richtlijnen in addendum C8B. Voeg het uitvoeringsplan als bijlage C8B bij dit formulier.
3.7 Worden er stoffen vervaardigd of gebruikt die aan autorisatie of beperkingen volgens de REACH-Verordening onderworpen zijn?
ja. Vul addendum C9 in en voeg het als bijlage C9 bij dit formulier.
nee
3.8 Vraagt u een bijstelling van de bijzondere milieuvoorwaarden uit de meldingsakte?
ja. Vul addendum Q1 in en voeg het als bijlage Q1 bij dit formulier.
nee
3.9 Vraagt u een bijstelling van de milieuvoorwaarden in afwijking van de algemene of sectorale voorwaarden van titel II van het VLAREM?
U kunt de bijstelling alleen vragen als die mogelijkheid expliciet is opgenomen in het desbetreffende artikel.
ja. Vul addendum Q2 in en voeg het als bijlage Q2 bij dit formulier.
nee
```

### flemish-permit-government-decree-2015 p-0c67ca6956ccf0d47ef6f4fd (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
4. Relevante potentiële effecten van de melding op de omgeving (mens en milieu)
4.1 Heeft het project mogelijke effecten op biodiversiteit of kan de aanvraag een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone veroorzaken, zodat een voortoets, impactscoreberekening of een passende beoordeling nodig is?
ja. Voeg de gegevens die gevraagd worden in addendum E6 als bijlage E6 bij dit formulier.
nee. Er zijn geen effecten denkbaar.
4.2 Als de melding betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit, beschrijf dan de relevante potentiële effecten van de melding op de omgeving in een document dat u als bijlage E bij dit formulier voegt.
Er kunnen relevante potentiële effecten zijn op gebied van onder meer mobiliteit, bodem, watersysteem, luchtkwaliteit, geluid en trillingen, biodiversiteit, zware ongevallen of rampen, onroerend erfgoed, ruimtelijke aspecten, gezondheid en klimaat. Mogelijk zijn er relevante cumulatieve effecten met andere projecten.
Geef ook aan welke milderende maatregelen genomen zullen worden om geen effecten te veroorzaken.
```

### flemish-permit-government-decree-2015 p-9866069a63e559d5b7a456a5 (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
U kunt hiervoor de onderstaande tabel gebruiken.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam gebruikt u dezelfde naam als in vraag 12.
Conform bijlage 5.53.1 van titel II van het VLAREM voegt u een boorverslag en putschema toe als de put al geboord is. De gegevens die hierop te vinden zijn, hoeven niet bijkomend in de tabel te worden opgenomen.
peilputten
naam: naam:
nummer op het uitvoeringsplan
(verwachte) datum aanleg
(verwachte) boorfirma
boorverslag ja nee ja nee
putschema ja nee ja nee
3 14 Voeg bij het formulier de resultaten van de debiet-, peil- en temperatuursmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere vergunningsvoorwaarden van de bestaande vergunning, of ter uitvoering van artikel 5.53.6.2.9 en artikel 5.53.6.4.5 van titel II van het VLAREM, voor zover van toepassing. De resultaten worden toegevoegd in overzichtelijke tabellen en grafieken. U hoeft deze bijlage alleen toe te voegen als die resultaten niet gerapporteerd zijn via het IMJV.
15 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?
De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid.
ja. Voeg de volgende documenten bij het formulier:
een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;
een technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven.
nee
```

### flemish-permit-government-decree-2015 p-ad48a4af4c997e9ac0b3dca8 (cited by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
Addendum R53B Bemalingen
Voeg de gegevens als bijlage R53B bij het formulier.
U moet de volgende vragen beantwoorden:
bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;
bij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;
bij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;
bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15.
OS3 1 Vul de gegevens van de proef- en tijdelijke bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u spanningsbemaling of ander type bemaling.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
De maximale verlaging van het grondwaterpeil wordt gedefinieerd als de verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf. U geeft die weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
```

### flemish-permit-government-decree-2015 p-f502453b0b7e5f00cb55615d (context by lk-9a75d1f6-4fa2-49d1-b5ff-1a7ad16ab321)

```text
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
termijn (aantal dagen)
indelingsrubriek
ook ingedeeld in 53.11
3
2 Geef aan wat er met het onttrokken grondwater, afkomstig van de proefbemaling (indelingsrubriek 53.1.1°), gebeurt.
weer in de ondergrond brengen
nuttig gebruik
lozing in oppervlaktewater of kunstmatige afvoerweg voor hemelwater. Ga naar vraag 11.
lozing in openbare riolering. Ga naar vraag 11.
Motiveer de bovenstaande keuze.
Bespreek de noodzaak van de proefbemaling, en welke parameters u zult onderzoeken.
OS3 3 Vul de gegevens van de permanente bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u verbuisde boorput, niet-verbuisde boorput, filterput, batterij, ringput/steenput, drainagebuis of ander type.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
```

### flemish-permit-government-decree-2015 p-bd9ae08de058341ce75ba672 (context by lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275)

```text
Het departement houdt een lijst bij van de dagen waarop zich een algemene technische storing voordoet.
Het departement publiceert onmiddellijk en uiterlijk de eerste werkdag nadat de storing zich voordoet de geactualiseerde lijst op zijn website en stelt de lijst ter beschikking op eenvoudig verzoek.
```

### flemish-permit-government-decree-2015 p-b29784a2079ea17dd06c4703 (cited by lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275)

```text
In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:
1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;
2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014.
Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken.
```

### flemish-permit-government-decree-2015 p-a54633c5e41619ccf46c035d (context by lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275)

```text
Als zich tijdens het behandelen van een aanvraag, een verzoek, een melding of een beroep gedurende een of meer dagen een algemene technische storing heeft voorgedaan, worden alle advies- en beslissingstermijnen, vermeld in het decreet van 25 april 2014 en dit besluit, opgeschort op de dag of de dagen van de algemene technische storing.
De termijn van het openbaar onderzoek wordt ook opgeschort op de dag of de dagen van de algemene technische storing.
De termijn voor het indienen van beroepen wordt niet opgeschort.
```

### flemish-permit-government-decree-2015 p-d4ae9971ef48fb225f0c9888 (context by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
§ 3. De Vlaamse minister, bevoegd voor de ruimtelijke ordening en de Vlaamse minister, bevoegd voor het leefmilieu, kunnen een of meer modelbesluiten vaststellen.
```

### flemish-permit-government-decree-2015 p-860da2b5703d0d37a7f32299 (cited by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
Het bevoegde bestuur stelt de beslissing met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende personen of instanties :
1° de vergunningsaanvrager;
2° in voorkomend geval, de beroepsindiener;
3° ...;
4° in voorkomend geval, de toezichthoudende architect als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen en als hij daarom verzoekt.
Het bevoegde bestuur stelt de beslissing met een digitale zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende instanties :
1° het college van burgemeester en schepenen;
2° de afdeling RO, bevoegd voor de omgevingsvergunning, als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen of het verkavelen van gronden;
3° de afdeling Milieu, bevoegd voor de omgevingsvergunning, als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;
3° /1 het Agentschap Innoveren en Ondernemen, als de vergunningsaanvraag betrekking heeft op kleinhandelsactiviteiten;
3° /2 het Agentschap voor Natuur en Bos, als de vergunningsaanvraag betrekking heeft op wijzigingen van de vegetatie;
4° de adviesinstanties, vermeld in artikel 35, 37, 38/1 of 38/3, die advies verlenen in eerste, respectievelijk tweede aanleg;
5° in voorkomend geval, de POVC of de GOVC;
6° het VECM als de vergunningsaanvraag een project-MER omvat;
6°/1 de afdeling, bevoegd voor veiligheidsrapportage in de volgende gevallen:
a) als het gaat om een inrichting waarop indelingsrubriek 17.2 van toepassing is;
b) als de vergunningsaanvraag een OVR omvat;
7° de nv Aquafin als de vergunningsaanvraag betrekking heeft op de indelingsrubrieken 3, 53.1 tot en met 53.5, 53.9 en 53.11;
8° de VLM als de vergunningsaanvraag betrekking heeft op de exploitatie van een inrichting of activiteit die ingedeeld is in een of meer van de indelingsrubrieken 9.3 tot en met 9.8 of 28.2.
Het bevoegde bestuur bezorgt de beslissing uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, aan de volgende instanties :
```

### flemish-permit-government-decree-2015 p-9e47b445e92103a209ba90d0 (cited by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
1° de toezichthouder die conform titel XVI van het DABM bevoegd is als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;
2° OVAM als de vergunningsaanvraag betrekking heeft op de indelingsrubriek 2 en niet gevat is onder het tweede lid, 4° ;
3° de afdeling van de VMM bevoegd voor grondwater als de vergunningsaanvraag betrekking heeft op de indelingsrubrieken 52 tot en met 56 en niet gevat is onder het tweede lid, 4°;
4° de exploitant van het openbaar waterdistributienetwerk en de rioolbeheerder als de vergunningsaanvraag betrekking heeft op het afbreken van gebouwen zoals bedoeld in artikel 4.2.1., 1°, c) van de VCRO. Onder rioolbeheerder moet worden verstaan de exploitant van een openbaar waterdistributienetwerk wanneer hij de sanering, zoals bedoeld in artikel 2.1.2, 23° van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, zelf organiseert of de derde entiteit waarop de exploitant van het openbaar waterdistributienetwerk beroep doet om de sanering uit te voeren;
5° de afdeling van de VMM, bevoegd voor het lozen van afvalwater en de emissie van afvalgassen in de atmosfeer, als de vergunningsaanvraag betrekking heeft op de indelingsrubriek 3 en niet onder de toepassing van het tweede lid, 4°, valt.
```

### flemish-permit-government-decree-2015 p-7fd52e77b1a47c3c4c993261 (context by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
Elke beslissing over een vergunningsaanvraag waarop artikel 27 of artikel 28 van toepassing is, wordt door het bevoegde bestuur meegedeeld aan de bevoegde autoriteit. Het bevoegde bestuur stuurt daarvoor een kopie van de uitdrukkelijke beslissing of een notificatie van de stilzwijgende beslissing naar de voormelde bevoegde autoriteit op het tijdstip waarop het de beslissing aan de vergunningsaanvrager meedeelt.
Voor elke beslissing over een vergunningsaanvraag waarvoor een project-MER is opgesteld is artikel 57, §3, van het m.e.r.-besluit van toepassing.
```

### flemish-permit-government-decree-2015 p-8e49e2fdd7189641472349cd (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 1. Als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, conform artikel 92 van het voormelde decreet het initiatief neemt om de omgevingsvergunning te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit, brengt het bevoegde bestuur de vergunninghouder of exploitant daarvan met een beveiligde zending op de hoogte.
De vergunninghouder of exploitant wordt gehoord op zijn verzoek.
```

### flemish-permit-government-decree-2015 p-b6561b7c92b9a03e699f2d70 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 2. Op dezelfde dag als de verzending van de kennisgeving, vermeld in paragraaf 1, vraagt het bevoegde bestuur het advies van het adviserend schepencollege en de toezichthouder die conform titel XVI van het DABM bevoegd is, over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit.
In afwijking van het eerste lid wordt het adviserend schepencollege niet om advies gevraagd als het betrokken college van burgemeester en schepenen conform artikel 15 van het decreet van 25 april 2014 de bevoegde overheid is.
Het adviserend schepencollege en de toezichthouder, vermeld in het eerste lid, verlenen hun advies over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen binnen een vervaltermijn van zestig dagen, samen met een eensluidend verklaard afschrift van de processen-verbaal van vaststelling van de overtredingen die door hen of in hun opdracht zijn opgesteld.
Artikel 29 van het decreet van 25 april 2014 is van overeenkomstige toepassing.
```

### flemish-permit-government-decree-2015 p-e256c483881efc18fcf677f8 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 3. De bevoegde overheid neemt binnen honderdtwintig dagen na de verzending van de kennisgeving, vermeld in paragraaf 1, een beslissing over de al dan niet volledige of gedeeltelijke opheffing of schorsing van de omgevingsvergunning.
```

### flemish-permit-government-decree-2015 p-9fa2d95477bbc858edeb0161 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 4. Het bevoegde bestuur brengt met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen, de volgende personen en instanties op de hoogte van de beslissing :
1° de vergunninghouder of exploitant;
2° de toezichthouder, vermeld in paragraaf 2, eerste lid;
3° het betrokken college van burgemeester en schepenen, tenzij het zelf de beslissing heeft genomen.
```

### flemish-permit-government-decree-2015 p-0cc569bcb54a1e445965f012 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 1. Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen de beslissing beroep instellen bij de Vlaamse Regering.
Het beroep schorst de beslissing.
```

### flemish-permit-government-decree-2015 p-4f23ea3a9853dc35f18ea663 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 2. Het beroep, vermeld in paragraaf 1, wordt met een beveiligde zending bij de Vlaamse Regering, vertegenwoordigd door de Vlaamse minister, bevoegd voor het leefmilieu, ingediend binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag van kennisgeving, vermeld in artikel 134, § 4.
```

### flemish-permit-government-decree-2015 p-a18d6d13d01672b3aead957f (context by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
De aanvraag tot het bijstellen van de omgevingsvergunning voor het verkavelen van gronden, vermeld in artikel 86 van het decreet van 25 april 2014, wordt met een beveiligde zending ingediend bij de bevoegde overheid, vermeld in artikel 15 van het voormelde decreet.
De aanvrager gebruikt hiertoe :
1° het formulier, opgenomen in bijlage 6 die bij dit besluit is gevoegd;
2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
De aanvraag omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn gemachtigd gezamenlijk het formulier en de addenda-bibliotheek, vermeld in het tweede lid, en de dossiersamenstelling te wijzigen, waarbij minstens de volgende gegevens worden gevraagd :
1° het voorwerp van de bijstelling;
2° de identificatiegegevens van de plaats waar de bijstelling uitgevoerd zal worden;
3° in voorkomend geval, plannen;
4° in voorkomend geval, gegevens omtrent de milieueffectrapportage of de omgevingsveiligheidsrapportage;
5° in voorkomend geval, gegevens omtrent de passende beoordeling;
6° de identificatiegegevens van de aanvrager.
```

### flemish-permit-government-decree-2015 p-b0f919ad534ef7c1f2d75367 (context by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 3. Voor de behandeling, de beslissing en de bekendmaking van de beslissing over het beroep zijn de bepalingen van artikel 110 tot en met artikel 114 van overeenkomstige toepassing.
```

### flemish-permit-government-decree-2015 p-6e3e9fa2ff25eccdc9acf570 (context by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7)

```text
1. Algemene projectgegevens
1.1 Vul de identificatiegegevens van het project in.
projectnaam
eigen referentie
1.2 Waarop heeft het project betrekking?
U kunt een of meer hokjes aankruisen. Als het project elementen bevat die onderworpen zijn aan verschillende meldingsplichten en die aspecten onlosmakelijk met elkaar verbonden zijn, wordt de melding ingediend voor de aspecten in kwestie gezamenlijk
de uitvoering van stedenbouwkundige handelingen. Vul hiervoor onderdeel 2 in.
de exploitatie van een ingedeelde inrichting of activiteit. Vul hiervoor onderdeel 3 in.
1.3 Teken het situeringsplan volgens de richtlijnen, vermeld in addendum A1, en voeg het als bijlage A1 bij dit formulier.
```

### flemish-permit-government-decree-2015 p-c93b136aacede46842d8cb1f (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7)

```text
2. Gegevens van de stedenbouwkundige handelingen
U vult dit onderdeel in als uw aanvraag betrekking heeft op de uitvoering van stedenbouwkundige handelingen.
2.1 Welke stedenbouwkundige handelingen wil u melden?
De stedenbouwkundige handelingen die gemeld kunnen worden zijn opgesomd in enerzijds de Vlaamse Codex Ruimtelijke Ordening en anderzijds het besluit van de Vlaamse Regering (BVR) van 16 juli 2010. De mogelijkheden worden hieronder bondig samengevat.
a) ondergeschikte wooneenheid: het maken van een ondergeschikte wooneenheid in of bij een woning
zorgwonen: het maken van een ondergeschikte wooneenheid in of bij een woning. Zorgwonen betreft een vorm van wonen met het oog op:
1) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon 65 jaar of ouder is;
2) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon die zorgbehoevend is. Een zorgbehoevende persoon is een persoon met een handicap, een persoon die in aanmerking komt voor een zorgbudget voor zwaar zorgbehoevenden, een zorgbudget voor ouderen met een zorgnood of een basisondersteuningsbudget als vermeld in artikel 4, eerste lid, 1°, 2° en 3°, van het decreet van 18 mei 2018 houdende de Vlaamse sociale bescherming, of een persoon die behoefte heeft aan ondersteuning om zich in zijn thuismilieu te kunnen handhaven. De kinderen ten laste van de zorgbehoevende persoon worden niet meegerekend bij het bepalen van het maximum van twee personen;
3) de huisvesting van de zorgverlener als de personen, vermeld in punt 1) of 2), gehuisvest blijven in de hoofdwooneenheid;
De eigendom, of ten minste de blote eigendom, op enerzijds de hoofdwooneenheid en anderzijds de ondergeschikte wooneenheid, of de grond waarop die ondergeschikte wooneenheid tijdelijk wordt geplaatst, berust bij dezelfde titularis of titularissen.
Vul voor elk gebouw addendum B39 in en voeg het als bijlage B39 bij dit formulier.
de tijdelijke (maximaal 3 jaar per goed) creatie van een ondergeschikte wooneenheid met het oog op het huisvesten van hetzij asielzoekers en vluchtelingen, hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden (BVR artikel 5/1, §1).
Vul voor elk gebouw addendum B39 in en voeg het als bijlage B39 bij dit formulier.
b) de beëindiging van het maken van een ondergeschikte wooneenheid
c) handelingen met stabiliteitswerken, waarbij
noch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,
en het fysiek bouwvolume en bouwoppervlakte ongewijzigd blijven.
binnen in gebouwen (BVR artikel 2).
Vul voor elk gebouw addendum B17 in en voeg het als bijlage B17 bij dit formulier.
aan zijgevels, achtergevels en daken van gebouwen (BVR artikel 3).
```

### flemish-permit-government-decree-2015 p-d1622ac9c89d841b30daeb5f (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7)

```text
Vul voor elk gebouw addendum B17 in en voeg het als bijlage B17 bij dit formulier.
d) de oprichting van bijgebouwen die aangebouwd zijn aan de woning, waarbij
noch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,
en de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen maximaal 40 vierkante meter bedraagt
en de gebouwen geplaatst worden in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen
en de hoogte beperkt is tot 4 meter.
Ook mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. (BVR artikel 4).
Vul voor elk bijgebouw addendum B38 in en voeg het als bijlage B38 bij dit formulier.
e) handelingen in zeehavengebied.
constructies (niet zijnde verhardingen of gebouwen) in zeehavengebied (BVR artikel 5, §1). Vul voor elke constructie addendum B35 in en voeg het als bijlage B35 bij dit formulier.
verhardingen in zeehavengebied (BVR artikel 5, §2). Vul voor elke verharding addendum B36 in en voeg het als bijlage B36 bij dit formulier.
gebouwen in zeehavengebied (BVR artikel 5, §3). Vul voor voor elk gebouw addendum B37 in en voeg het als bijlage B37 bij dit formulier.
f) het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, door of in opdracht van de overheid, met het oog op het huisvesten van hetzij asielzoekers en vluchtelingen hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden (BVR artikel 5/2). Vul de volgende gegevens in.
m2 totale oppervlakte van de verplaatsbare constructies
aantal verplaatsbare constructies
g) andere handelingen, die enkel meldingsplichtig zijn op grond van een gemeentelijke stedenbouwkundige verordening
handelingen aan bijgebouwen. Vul addendum B18 in en voeg het als bijlage B18 bij dit formulier
niet overdekte lage constructies. Vul addendum B19 in en voeg het als bijlage B19 bij dit formulier
andere handelingen op en rond het gebouw. Dit kunnen onder meer zijn: de plaatsing van zonnepanelen of zonneboilers, schotelantennes, kleine windturbines, airco's, stacaravans of kleine tuinconstructies, of de opslag van materialen.Vul addendum B21 in en voeg het als bijlage B21 bij dit formulier
handelingen aan gevels en daken van gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
```

### flemish-permit-government-decree-2015 p-56635c8b4898ed410d004b82 (context by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7)

```text
handelingen binnen in gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
vellen van bomen of reliëfwijzigingen. Vul addendum B20 in en voeg het als bijlage B20 bij dit formulier
2.2 Bent u al begonnen met de uitvoering van de stedenbouwkundige handelingen die u nu meldt?
Ja, er is geen proces-verbaal opgesteld.
Ja, er is een proces-verbaal opgesteld. Vul de gegevens in van het proces-verbaal.
datum dag maand jaar
opsteller
Ja, er is een rechterlijke uitspraak gedaan. Vul de gegevens in van de rechterlijke uitspraak.
datum dag maand jaar
opsteller
nee
2.3 Ga na of de voorziene stedenbouwkundige handelingen geen problemen met zich meebrengen op het vlak van waterhuishouding.
Vul hiertoe addendum B25 in en voeg het als bijlage B25 bij dit formulier.
"
2.4 Voeg de plannen en de documenten over de stedenbouwkundige handelingen bij dit formulier. Maak het dossier op volgens het van toepassing zijnde normenboek, dat de Vlaamse administratie ter beschikking stelt. Voeg de plannen en documenten als bijlage B27.X bij dit formulier, waarbij u de X invult overeenkomstig het normenboek.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (context by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
De gewestelijke omgevingsambtenaar is in eerste administratieve aanleg bevoegd om een beslissing te nemen over de volgende vergunningsaanvragen :
1° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de vereenvoudigde vergunningsprocedure;
2° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de gewone procedure en het advies van de gewestelijke omgevingsvergunningscommissie in de desbetreffende aanleg niet hoeft te worden gevraagd.
De gewestelijke omgevingsambtenaar is bevoegd om een beslissing te nemen over beroepen tegen beslissingen over vergunningsaanvragen, waarvoor de deputatie in eerste administratieve aanleg bevoegd is, als de aanvragen behandeld zijn conform de vereenvoudigde vergunningsprocedure.
In procedures waarvoor de beslissingsbevoegdheid zich op gewestelijk niveau situeert, is de gewestelijke omgevingsambtenaar gemachtigd om:
1° te beslissen over de toepassing van:
a) de administratieve lus, vermeld in artikel 13 van het decreet van 25 april 2014;
b) het toestaan van wijzigingen aan de vergunningsaanvraag, vermeld in artikel 30, 45 en 64 van het decreet van 25 april 2014;
2° het vergunningsbesluit aan te passen conform artikel 79 van het decreet van 25 april 2014.
De regeling, vermeld in het eerste, tweede en derde lid, houdt niet in dat de Vlaamse Regering de mogelijkheid om beslissingen te nemen, verliest.
```

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :
1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :
a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;
b) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;
c) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;
d) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;
e) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM.
2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;
3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;
4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan.
```

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (context by lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

```text
De vereenvoudigde vergunningsprocedure is van toepassing op :
1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :
a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;
b) de handelingen hebben geen betrekking op :
1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;
ii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;
iii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;
2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;
3) uitgevoerd buiten industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;
ii) het verbouwen van kleinere gebouwen en constructies waardoor die dezelfde oppervlakte bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 500 vierkante meter;
4) uitgevoerd buiten een industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;
ii) het verbouwen van kleinere gebouwen of constructies waardoor die een brutovolume van meer dan 3000 kubieke meter bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 3000 kubieke meter;
5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :
i) het ontbossen;
ii) het aanmerkelijk wijzigen van het reliëf van de bodem;
iii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;
```

### flemish-permit-government-decree-2015 p-5dacc4afd2541b163b4e696f (context by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B34 Advies hulpverleningszone (brandweer)
1
Voeg het vooradvies van de hulpverleningszone toe, in voorkomend geval aangevuld met een beschrijving van de wijze waarop u met de geformuleerde opmerkingen bent omgegaan.
```

### flemish-permit-government-decree-2015 p-88a64c4a9ca61c7bc4baa5e4 (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B35 Melding constructies in zeehavengebied (niet zijnde gebouwen of verhardingen)
1
Vul dit addendum in voor elke constructie waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5. §1. Voor de plaatsing van constructies wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;
4° de constructies zijn niet hoger dan twintig meter;
5° de van vergunning vrijgestelde en gemelde constructies samen zijn niet groter dan 300 vierkante meter;
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden.
```

### flemish-permit-government-decree-2015 p-a4e8f44ff7cf038b07219e43 (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
§4. De regeling, vermeld in de paragrafen 1, 2 en 3, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;
2° ze liggen niet voor de rooilijn;
3° ze gaan niet gepaard met een ontbossing;
4° ze zijn niet strijdig met stedenbouwkundige voorschriften.
2
Wat is de grondoppervlakte van de nieuwe constructie?
m2
3
Wat is de grondoppervlakte van de bestaande vergunningsvrije en gemelde constructies?
De grondoppervlakte van de vergunningsvrije en gemelde constructies samen is niet groter dan 300 vierkante meter.
m2
4
Wat is de afstand van de nieuwe constructie tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 5 meter bedragen.
m
5
Wat is de afstand van de nieuwe constructie tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 30 meter bedragen.
m
```

### flemish-permit-government-decree-2015 p-3251a060db8bd37f70862c11 (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
6
Wat is de hoogte van de nieuwe constructie?
De constructie mag niet hoger zijn dan 20 meter.
m
7
Ligt de nieuwe constructie volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw of verharding?
Nee. De constructie mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-de682da48f662371f2f96359 (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B36 Melding verhardingen in zeehavengebied
1
Vul dit addendum in voor elke verharding waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5. §2. Voor het aanleggen of uitbreiden van verhardingen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;
4° de grondoppervlakte van de van vergunning vrijgestelde en gemelde verhardingen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de verharding;
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen
```

### flemish-permit-government-decree-2015 p-7ee9afad90facb1f3318e1bd (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
§4. De regeling, vermeld in de paragrafen 1, 2 en 3, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;
2° ze liggen niet voor de rooilijn;
3° ze gaan niet gepaard met een ontbossing;
4° ze zijn niet strijdig met stedenbouwkundige voorschriften.
2
Wat is de grondoppervlakte van de nieuwe verharding?
m2
3
Wat is de grondoppervlakte van de bestaande vergunningsvrije en gemelde verharding?
De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is niet groter dan 500 vierkante meter.
m2
4
Wat is de grondoppervlakte van de bestaande vergunde en vergund geachte verharding?
De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is maximaal 100 percent van de reeds vergunde grondoppervlakte van de verhardingen.
m2
5
Wat is de afstand van de nieuwe verharding tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 3 meter bedragen.
m
```

### flemish-permit-government-decree-2015 p-c0dc845b480bb675770c833f (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
6
Wat is de afstand van de nieuwe verharding tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 10 meter bedragen.
m
7
Ligt de nieuwe verharding volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw of verharding?
Nee. De constructie mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-e85be1157b0ea4657f16c6c1 (context by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B37 Melding gebouwen in zeehavengebied
1
Vul dit addendum in voor elk gebouw waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5 §3. Voor het oprichten van gebouwen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw ligt binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° de grondoppervlakte van de vergunningsvrije en gemelde gebouwen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de gebouwen;
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan één bouwlaag en dan twintig meter;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2.
```

