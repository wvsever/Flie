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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-09ea4aa7-ed48-443a-baf9-a782fb419b48

- inputSha256: `9fbb330d04b1e4c25c620048db0c364198a07f2028e796c3fe2b71f3df262a8b`
- dependencyDigests: `{"lk-278071f6-16fb-4e55-9016-5439013ddf0f": "28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51"}`
- passages: flemish-rainwater-decree-2023/p-984a8ea5d8c4c9b46133884a (context), flemish-rainwater-decree-2023/p-b09ec17a05dacada80469ba9 (cited), flemish-rainwater-decree-2023/p-369c0c446e7550f408167c35 (context), flemish-permit-government-decree-2015/p-de0c7644818d7838b39f2f36 (context), flemish-permit-government-decree-2015/p-3ed50eab1dbd29b558e4d7ac (cited), flemish-permit-government-decree-2015/p-9ab73f9f7ede5f66384a3de0 (context), flemish-rainwater-decree-2023/p-b966857a560e7c6807187f90 (context), flemish-rainwater-decree-2023/p-5a6d41f43628ca1f7ebce54c (cited), flemish-rainwater-decree-2023/p-15410bb370483c5cba08d1ab (context), flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09ea4aa7-ed48-443a-baf9-a782fb419b48","kind":"threshold","title":"Rainwater Regulation 2023 art. 7 § 2 (in force from 2 October 2023): new building, rebuilding, renovation with drainage works or extension of a building with several dwellings requires rainwater tanks of at least 100 litres per m² of horizontal roof area, and at least one dwelling is connected per exceeded 5,000-litre block of tank volume, with a minimum of one, as far as there are enough dwellings; no extra tank is needed if one already serves the existing building; not where the water infiltrates on own land (art. 4) or an exception is granted (art. 12); the explanatory report's worked example counts started rather than exceeded blocks","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b09ec17a05dacada80469ba9","quote":"§2. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, met meerdere woongelegenheden is de plaatsing van een of meer hemelwaterputten verplicht."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b09ec17a05dacada80469ba9","quote":"Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte. Per overschreden schijf putvolume van 5000 liter wordt minimaal een woongelegenheid op de hemelwaterput aangesloten, met een minimum van één, voor zover er voldoende woongelegenheden aanwezig zijn."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-b09ec17a05dacada80469ba9","quote":"Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3ed50eab1dbd29b558e4d7ac","versionId":"1534814","versionStart":"2025-12-01","quote":"Dus als de inhoud I 4000 of 8000 liter bedraagt, moet u minstens één appartement aansluiten. Als de inhoud I 12.000 liter bedraagt, moet u minstens twee appartementen aansluiten. Als de inhoud I 16.000 liter bedraagt, moet u minstens drie appartementen aansluiten, tenzij er maar twee appartementen zijn, enzovoort."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-5a6d41f43628ca1f7ebce54c","quote":"Per begonnen putvolume van 5000 liter wordt minimaal een wooneenheid op de hemelwaterput aangesloten, voor zover er voldoende wooneenheden aanwezig zijn. Zo zal een tweegezinswoning met een dak van 110 m2 een put moeten voorzien van 11.000 liter, maar zullen er slechts 2 woongelegenheden op aangesloten worden. Bij een appartementsgebouw met 7 woongelegenheden en een dak van 110 m2 moet ook een put voorzien worden van 11.000 liter, maar moeten minstens 3 woongelegenheden worden aangesloten."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3ed50eab1dbd29b558e4d7ac","versionId":"1534814","versionStart":"2025-12-01","quote":"(Meerdere naast elkaar gelegen apart functionerende eengezinswoningen, die tesamen opgericht worden zijn geen gebouwen met meer dan één woongelegenheid, maar zijn meerdere gebouwen met juist één woongelegenheid, en vallen onder optie 1)"},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein"},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2."},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e10","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Builder or renovator of a building with several dwellings.","evidenceIds":["e1"]},"action":{"text":"Installs rainwater tanks of at least 100 l per m² of horizontal roof area and connects the required number of dwellings.","evidenceIds":["e2"]},"conditions":[{"text":"New building, rebuilding, renovation with drainage works, or extension.","evidenceIds":["e1"]},{"text":"Per the form, terraced single-family houses built together are several buildings with one dwelling each, not one building with several dwellings.","evidenceIds":["e6"]}],"exceptions":[{"text":"No additional tank where one already exists for the existing building.","evidenceIds":["e3"]},{"text":"The regulation does not apply where the rainwater infiltrates on own land in an unpaved zone of at least a quarter of the draining surface, without a drainage system other than gutters and downpipes (art. 4).","evidenceIds":["e7","e8"]},{"text":"The permitting authority may grant an exception at the reasoned request of the applicant, for specific reasons of use possibilities, legal rules or local site features (art. 12).","evidenceIds":["e9"]}],"quantities":[{"text":"100 l/m² of horizontal roof area; at least one dwelling connected per exceeded 5,000 l block, minimum one.","evidenceIds":["e2"]},{"text":"Form example: 4,000 or 8,000 l at least one dwelling, 12,000 l two, 16,000 l three (read as completed blocks).","evidenceIds":["e4"]},{"text":"Report example: 11,000 l with seven dwellings at least three connected (read as started blocks).","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 7 § 7 defines existing buildings or covered constructions for this article as mainly permitted or deemed permitted ones built at the time of the application (or, for exempt works, at their start); § 4 (pump installation, supply pipes to toilets, washing machine and garden) and §§ 5-6 (green roofs, calculation of the surface) are in another batch and were only read as context.","Possible conflict between sources: the article says 'per overschreden schijf' (per exceeded block of 5,000 l, minimum one), and the form B25a (Omgevingsvergunningsbesluit, version from 1 December 2025) counts exceeded blocks (12,000 l gives two), while the explanatory report says 'per begonnen putvolume' and gives three dwellings for 11,000 l. Both readings are recorded in the open-question register (docs/open-questions-details.md, row 51); the operative article is the legal instrument, the report and form are not.","LR5 improvement 2026-12-24: the scope exclusion of art. 4 and the exception of art. 12 are added, and the open-question register is referred to as it stands.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","evidenceIds":["e7"],"note":"That record holds the scope of the regulation (art. 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e4","e6","e10"],"note":"Latest start among the parts used: the form example and the reading on terraced houses come from addendum B25a in the archived Codex Vlaanderen version of 1 December 2025. The duty itself, Art. 7 § 2 of the Rainwater Regulation of 10 February 2023, is in force since 2 October 2023 (Art. 22), for files lodged from that day (Art. 21), and on public domain for permit applications from 7 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-18dc1643-adc0-430d-93fb-4587b50b8433

- inputSha256: `0d9ad0cf3463eac2994f184803377a6ad5479161dcb9725c3dbd80674ea82f8f`
- dependencyDigests: `{"lk-278071f6-16fb-4e55-9016-5439013ddf0f": "28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51", "lk-af24bb53-dc42-4d59-bed9-dac3b857de36": "c5d9f7e8c962fd8170e41a0d054f583923cef1f6deaf07ae46ce6d61f7d07fe5"}`
- passages: flemish-rainwater-decree-2023/p-77c0ef9e8592b31b2bf060e3 (context), flemish-rainwater-decree-2023/p-5a7a414670d1896b5cdad735 (cited), flemish-rainwater-decree-2023/p-91c8bfc5127ad0734c6b1e24 (context), flemish-rainwater-decree-2023/p-b88b1fea646c38550a49a2e4 (context), flemish-rainwater-decree-2023/p-c80f7293c32cac4ca86e5134 (cited), flemish-rainwater-decree-2023/p-b966857a560e7c6807187f90 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (cited), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context), flemish-rainwater-decree-2023/p-e3688f1408c29b7fd82ba8d4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18dc1643-adc0-430d-93fb-4587b50b8433","kind":"obligation","title":"Rainwater Regulation 2023 art. 6 (in force from 2 October 2023; on public domain for permit applications filed from 7 January 2025): rainwater is at all times kept separate from waste water; on public domain rainwater and waste water may only be discharged in a combined system where VLAREM allows it; for existing buildings (built before 1 February 2005 or not subject to the 2004 regulation as in force on 31 December 2013) without separation, a separate system is required only if no additional pipes under or through the existing building are needed","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-5a7a414670d1896b5cdad735","quote":"Het hemelwater wordt ten allen tijde gescheiden gehouden van het afvalwater. Op openbaar domein worden hemelwater en afvalwater enkel afgevoerd in een gemengd stelsel als dat op basis van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen toegelaten is."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-5a7a414670d1896b5cdad735","quote":"Voor bestaande gebouwen waarin afvalwater en hemelwater niet gescheiden zijn, is een gescheiden stelsel alleen verplicht als daarvoor geen bijkomende leidingen onder of door het bestaande gebouw moeten worden aangelegd."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-5a7a414670d1896b5cdad735","quote":"In het eerste lid wordt verstaan onder bestaande gebouwen: de gebouwen die gebouwd zijn voor 1 februari 2005, of de gebouwen waarop het besluit van de Vlaamse Regering van 1 oktober 2004 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, zoals van kracht op 31 december 2013, niet van toepassing was."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c80f7293c32cac4ca86e5134","quote":"Dit artikel moet gelezen worden samen met het toepassingsgebied van de verordening."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4d314f3b8558fb42708b064a","quote":"Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.\nDit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Whoever carries out acts within the scope of the Rainwater Regulation 2023.","evidenceIds":["e1","e4"]},"action":{"text":"Keeps rainwater separate from waste water.","evidenceIds":["e1"]},"conditions":[{"text":"On public domain a combined discharge only where VLAREM II allows it.","evidenceIds":["e1"]}],"exceptions":[{"text":"Existing buildings (built before 1 February 2005 or not subject to the 2004 regulation as in force on 31 December 2013) without separation: separation only required if no additional pipes under or through the existing building are needed.","evidenceIds":["e2","e3"]}],"timing":[{"text":"In force from 2 October 2023; not for permit applications and notifications filed, or exempt acts started, before that date (arts. 21 and 22).","evidenceIds":["e7","e6"]},{"text":"On public domain the obligations apply to permit applications filed from 7 January 2025. Public domain that is part of an application for subdividing land is left out of that later date (art. 22).","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","'Existing buildings' has this meaning only in art. 6; art. 7 § 7 uses a different definition (permitted or deemed permitted constructions at the time of the application). The parallel VLAREM II rule (art. 6.2.2.1.2 §§ 3-4) is covered by lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c.","The report (e4) says the article must be read with the scope of art. 4, so it binds only acts within that scope.","LR5 improvement 2026-12-24: the later date for public domain and the transitional rules of arts. 21 and 22 are added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","evidenceIds":["e4"],"note":"That record holds the scope of the regulation (art. 4)."},{"type":"DEPENDS_ON","target":"lk-af24bb53-dc42-4d59-bed9-dac3b857de36","evidenceIds":["e5"],"note":"That record holds the entry into force and the transitional rules."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-07","evidenceIds":["e5","e7","e6"],"note":"Latest start among the rules stated: on public domain the obligations of the Rainwater Regulation of 10 February 2023 apply to permit applications filed from 7 January 2025 (Art. 22, second paragraph). Elsewhere Art. 6 applies since 2 October 2023 (Art. 22, first paragraph), but not to files lodged or exempt works started before that day (Art. 21)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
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

## lk-4bb778cd-b951-495e-ab16-20117c1fab7d

- inputSha256: `a9d031bc6b3517615353217dd9bbae89512ec032740b363a7d99fcd8d89dcfba`
- dependencyDigests: `{}`
- passages: flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e9fd63c04d80dd7c2e7af45 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3e6ec4fb0300b26c5ccc4b00 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-012c9649bf4573273f082f6c (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5566286e9ed06aec86bcb6e1 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e457991cce9dea11f8d2e0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4bb778cd-b951-495e-ab16-20117c1fab7d","kind":"financial","title":"Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs, art. 10, first sentence (Codex Vlaanderen, article version from 5 April 2009): the cost of placing, maintaining and renewing traffic signs is borne by the authority that placed them, except the cost of marking an obstruction that the road authority did because whoever caused it failed to, which that person bears (art. 10, second sentence)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst."},{"id":"e2","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-44f7e9e233a6a0c33e63aefc","versionId":"1108484","versionStart":"2009-04-05","quote":"De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-7e9fd63c04d80dd7c2e7af45","versionId":"1108475","versionStart":"2009-04-05","quote":"Dit decreet regelt een gewestaangelegenheid."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5566286e9ed06aec86bcb6e1","versionId":"1108489","versionStart":"2009-04-05","quote":"De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt."}],"actor":{"text":"The authority that placed the traffic signs on a public road in the Flemish Region.","evidenceIds":["e1","e3"]},"action":{"text":"Bears the cost of placing, maintaining and renewing the traffic signs it placed.","evidenceIds":["e1"]},"exceptions":[{"text":"The cost of marking an obstruction to traffic that the authority managing the road did because whoever caused the obstruction failed to do so is borne by whoever caused it (art. 10, second sentence).","evidenceIds":["e2"]}],"timing":[{"text":"The decree entered into force on a date set by the Flemish Government (art. 15); the Codex document note gives 5 April 2009, and the quoted Codex article version starts on 5 April 2009.","evidenceIds":["e4"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs (source flemish-supplementary-traffic-regulations-decree-2008-05-16); the version dates are Codex's article-version dates and the quoted versions carry no end date in the copy. The Codex document note says the decree entered into force on 5 April 2009 (decree of the Flemish Government of 23 January 2009, art. 7); that implementing decree and the Belgian Official Gazette were not read. Whether the quoted versions are still in force on 25 December 2026, and any amendment after the copy was made, was not verified.","Who places traffic signs (art. 7, with art. 9) is in lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17. The duty to mark obstructions with the road-authority fallback, to which art. 10, second sentence, belongs, is in lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6; that sentence is repeated here only as the exception to the cost rule. For LEZ signs, art. 3 § 3 of the Flemish LEZ decree of 27 November 2015 refers to this decree (lk-f686d01b-8ead-433e-810c-5acfaa67ef99).","LR5 improvement 2026-12-25: split from lk-824b16a0-dd6f-40d7-86a0-9ea56788966c; this record states only who bears the cost of traffic signs under art. 10, first sentence, of the decree of 16 May 2008, with its second sentence as the exception. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-824b16a0-dd6f-40d7-86a0-9ea56788966c","evidenceIds":["e1"],"note":"Atomic successor of the compound original: who bears the cost of traffic signs (art. 10, first sentence, of the decree of 16 May 2008), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-04-05","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 10, Art. 1 and Art. 15, the latest version start among the quoted passages; the decree's entry into force is set by the Flemish Government (art. 15) and the Codex document note gives 5 April 2009. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-64bda19d-db4b-4e80-b55f-9c710b10de4e

- inputSha256: `8249e4ea9ff32887e4344184bf77a479011a4376704b9c34ac80bb516d92c6f2`
- dependencyDigests: `{"lk-278071f6-16fb-4e55-9016-5439013ddf0f": "28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51"}`
- passages: flemish-rainwater-decree-2023/p-1f66fb89900e310db76464ab (context), flemish-rainwater-decree-2023/p-74c699d55b97d636f784c199 (cited), flemish-rainwater-decree-2023/p-85c7c8de13fcf7dbe9bfb1d7 (context), flemish-rainwater-decree-2023/p-56e2e3be5445b3e86ee7e848 (context), flemish-rainwater-decree-2023/p-c4c217994722083135499f52 (cited), flemish-rainwater-decree-2023/p-0e2b826da31c506156d875fb (cited), flemish-rainwater-decree-2023/p-b17d2b85b00990a34e6b78f4 (context), flemish-rainwater-decree-2023/p-c8a47cc8e4e4852933e7840c (context), flemish-rainwater-decree-2023/p-da557c0e46e3344e6ad37b43 (cited), flemish-rainwater-decree-2023/p-23e3f63568f9f8939ad78680 (context), flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64bda19d-db4b-4e80-b55f-9c710b10de4e","kind":"definition","title":"Rainwater Regulation 2023 art. 2, 12° and explanatory report (in force from 2 October 2023): works on the drainage (werken aan de afwatering) are works on an existing building or covered construction that substantially change the discharge of both waste water and rainwater; per the report, only adapting the rainwater discharge when a separate street sewer is laid, or only changing internal bathroom and kitchen drains, does not qualify, while an extension does not need drainage works to fall under the regulation; all of this only where art. 4 does not exclude the act because the rainwater infiltrates on own land","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-74c699d55b97d636f784c199","quote":"12° werken aan de afwatering: werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"- wordt in de straat een gescheiden stelsel aangelegd, dan zal in de naastliggende woningen enkel de afvoer van hemelwater ingrijpend worden aangepast. De afvoer van afvalwater blijft meestal zo goed als ongewijzigd. Er is in zo'n geval dan ook geen enkele verplichting om een hemelwaterput of infiltratievoorziening te plaatsen."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"- Verandert een burger enkel de interne afvoeren van badkamer en keuken, dan blijft de afvoer van hemelwater ongewijzigd. Dit zijn dan ook geen \"werken aan de afwatering\"."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"Zowel het hemelwaterafvoersysteem als het afvoersysteem van afvalwater moeten beide ingrijpend worden gewijzigd, wil een verbouwing onder het toepassingsgebied van de verordening vallen."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0e2b826da31c506156d875fb","quote":"- Is het bovengronds of ook ondergronds?\n- Is het een loutere vervanging op dezelfde plek, of is het een wijziging van locatie?"},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-da557c0e46e3344e6ad37b43","quote":"Alle uitbreidingen van bestaande overdekte constructies vallen voortaan onder het toepassingsgebied van de verordening, ook al wordt het hemelwater- en afvalwatersysteem van de bestaande constructie niet grondig gewijzigd."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein"},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2."},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Renovator of an existing building or covered construction.","evidenceIds":["e1"]},"action":{"text":"A conversion of an existing covered construction falls under the regulation only if it includes works on the drainage in this sense. An extension does not need drainage works to fall under it. Like every other act, both stay outside where art. 4 excludes them.","evidenceIds":["e1","e4","e6","e7"]},"conditions":[{"text":"Both the waste-water and the rainwater discharge are substantially adapted.","evidenceIds":["e1","e4"]},{"text":"Per the report, whether a change is substantial depends on factors such as above or below ground, and replacement in place versus relocation.","evidenceIds":["e5"]}],"exceptions":[{"text":"Per the report: only rainwater discharge adapted for a new separate street sewer, or only internal bathroom and kitchen drains changed, are not works on the drainage.","evidenceIds":["e2","e3"]},{"text":"No act, extensions included, falls under the regulation where the rainwater infiltrates on own land in an unpaved zone of at least a quarter of the draining surface, without a drainage system other than gutters and downpipes (art. 4).","evidenceIds":["e7","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 2 (p-74c699d55b97d636f784c199) is assigned to another batch (P2-018) and is cited only for the operative definition; the examples come from the non-binding report. The concrete criteria announced by the report are in the archived technical background document (ciw-rainwater-regulation-2023-technical-background-v1-3), which is not quoted here.","For a renovation company Flie could let the office record whether a job includes works on the drainage, as the company's own assessment; it must not decide applicability.","LR5 improvement 2026-12-24: the exclusion of art. 4 is added; it also applies to extensions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","evidenceIds":["e7"],"note":"That record holds the scope of the regulation (art. 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e9","e1","e7"],"note":"Start of the Rainwater Regulation of 10 February 2023 (Art. 22), with the definition in Art. 2, 12° and the scope in Art. 4 unchanged since. The examples come from the report, which is not law. Files lodged and exempt works started before that day are not covered (Art. 21); on public domain the obligations apply only to permit applications from 7 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-67c68819-9177-47c4-a7f1-f42e255d3157

- inputSha256: `9fffafa3dc5095bf45766dd49c1053db1df6b6acadf7937596147ac7f965ef94`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-8281c20143db477b170b1bb9 (context), flemish-rainwater-decree-2023/p-d4734a86157a8be54a1371b6 (cited), flemish-rainwater-decree-2023/p-1d9be1dc2daecbd80806940c (cited), flemish-rainwater-decree-2023/p-1e8423ac283d9964237eb30a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-67c68819-9177-47c4-a7f1-f42e255d3157","kind":"definition","title":"Flemish rainwater regulation 2023 art. 8 § 2 (version from 2 October 2023): the drained surface counted to size an infiltration facility is the new, relaid or extended paving (except permeable paving with a slope below 2%), for extensions of existing private paving increased by at least twice the extension but never by more than the whole existing paving, plus the roof surface counted under art. 7 § 6; it may be reduced by 30 m² per dwelling connected to a compliant rainwater tank (30 m² if there are no dwellings), and further where a larger tank and use are shown","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-d4734a86157a8be54a1371b6","quote":"Als handelingen, vermeld in artikel 4, verricht worden, wordt in een of meerdere infiltratievoorzieningen voorzien volgens de bepalingen van dit besluit, behalve als de kadastrale percelen in kwestie die tot een eigendom behoren, samen kleiner dan 120 vierkante meter zijn."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"a) de oppervlakte van de verhardingen die nieuw aangelegd of heraangelegd worden of de oppervlakte van de uitbreiding van de verharding, met uitzondering van de waterdoorlatende verhardingen die een hellingspercentage van minder dan 2% hebben;"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"b) bij uitbreiding van bestaande verhardingen, die niet tot het openbaar domein behoren, wordt de oppervlakte vermeld in punt a) vermeerderd met minimaal twee keer de oppervlakte vermeld in punt a), maar nooit meer dan de oppervlakte van de volledige bestaande verharding;\n2° als het dakoppervlakten betreft, de totale oppervlakte berekend in artikel 7, §6."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"kan de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter per aangesloten woongelegenheid. Als er geen woongelegenheden aanwezig zijn, mag de in rekening te brengen afwaterende oppervlakte, vermeld in het eerste lid, verminderd worden met 30 vierkante meter."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-1d9be1dc2daecbd80806940c","quote":"Wordt een grotere hemelwaterput aangelegd dan vereist door de verordening en een groter gebruik van het hemelwater in de hemelwaterput dan normaal verzekerd, mag de afwaterende oppervlakte met een overeenkomstig aantal vierkante meter verminderd worden, mits de vergunningsaanvrager dit gemotiveerd aantoont."}],"actor":{"text":"The permit applicant or builder who must provide an infiltration facility under art. 8 § 1, and the designer sizing it.","evidenceIds":["e1"]},"action":{"text":"Sizes the infiltration facility on the drained surface computed as the sum of the counted paving and roof surfaces.","evidenceIds":["e2","e3"]},"conditions":[{"text":"An infiltration facility is required for the acts of art. 4 unless the cadastral parcels of the property together are smaller than 120 m².","evidenceIds":["e1"]},{"text":"The 30 m² reduction applies only where a new rainwater tank meeting art. 7 is provided or an existing tank is connected under art. 7.","evidenceIds":["e4"]}],"exceptions":[{"text":"Permeable paving with a slope below 2% is not counted.","evidenceIds":["e2"]},{"text":"A larger reduction is allowed only if the applicant shows, with reasons, a larger tank and greater use than normal.","evidenceIds":["e5"]}],"quantities":[{"text":"Extension of existing paving outside the public domain: the extension's surface is increased by at least twice that surface, but never by more than the surface of the whole existing paving; the extension therefore counts at least three times unless that ceiling is reached. The ceiling is read here as a limit on the increase, which is how the sentence is built.","evidenceIds":["e3"]},{"text":"Reduction: 30 m² per connected dwelling, or 30 m² where there are no dwellings.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","The obligations apply to the acts listed in art. 4 (building, rebuilding, extending or converting covered constructions with drainage works, laying or relaying paving, new drainage) unless rainwater infiltrates naturally on own land; the decree addresses the permit applicant and builder, and whether a contractor's own works trigger it was not assessed.","Art. 7 § 6 (roof surface, extensions counted at least three times, green roofs with at least 50 l/m² storage halved) was read as context only.","A calculation aid in Flie would be a convenience for the office and designer; the permit and the designer's calculation govern.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17

- inputSha256: `ef8ce26e218db7f8d35bcf62e71cc8d685207b1b1a9a5c53f56e735354fcd401`
- dependencyDigests: `{}`
- passages: flemish-supplementary-traffic-regulations-decree-2008-05-16/p-39c0b730522ee33b08f67242 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-c4b5c293552bad510c250e43 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-acdcc323c1d8e63d83885564 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3125e58fabc409bc9d5139c9 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-028d9b04174da38322faa5a4 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-44f7e9e233a6a0c33e63aefc (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e9fd63c04d80dd7c2e7af45 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3e6ec4fb0300b26c5ccc4b00 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c226cbc231005e4f753bca8 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-012c9649bf4573273f082f6c (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5566286e9ed06aec86bcb6e1 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-7e457991cce9dea11f8d2e0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17","kind":"obligation","title":"Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs, art. 7, with art. 9 (Codex Vlaanderen, article versions from 5 April 2009): traffic signs are placed by the authority managing the road; at a junction of roads of different road authorities by the highest authority managing one or more of those roads; on the forest and nature roads of art. 6 by the Flemish Region; by derogation the Flemish Government may, on its conditions, allow the municipality to place signs on provincial or regional roads or the roads of art. 6, first paragraph; signs on level crossings with railways are placed at the crossing by the railway operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft."},{"id":"e2","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"Verkeerstekens op een kruispunt waar wegen van verschillende wegbeheerders samenkomen, worden evenwel geplaatst door de hoogste overheid die één of meer van de samenkomende wegen beheert."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"Verkeerstekens die betrekking hebben op de in artikel 6 van dit decreet bedoelde wegen worden door het Vlaamse Gewest geplaatst."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-c4b5c293552bad510c250e43","versionId":"1108481","versionStart":"2009-04-05","quote":"In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen of de in artikel 6, eerste lid, van dit decreet bedoelde wegen."},{"id":"e5","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-39c0b730522ee33b08f67242","versionId":"1108480","versionStart":"2009-04-05","quote":"De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op voor het openbaar verkeer openstaande wegen in de domeinbossen en de bosreservaten zoals bedoeld in het bosdecreet van 13 juni 1990, en in de natuurreservaten, het VEN of onderdelen ervan en de speciale beschermingszones of onderdelen ervan zoals bedoeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e6","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-028d9b04174da38322faa5a4","versionId":"1108483","versionStart":"2009-04-05","quote":"Overeenkomstig artikel 15 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden de verkeerstekens met betrekking tot overwegen en kruisingen met spoorwegen ter hoogte van deze overwegen en kruisingen geplaatst door de exploitant van de spoorweg."},{"id":"e7","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-028d9b04174da38322faa5a4","versionId":"1108483","versionStart":"2009-04-05","quote":"Op een afstand van deze overwegen en kruisingen, worden deze verkeerstekens geplaatst door de overheid die het beheer over de weg heeft."},{"id":"e8","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3e6ec4fb0300b26c5ccc4b00","versionId":"1108476","versionStart":"2009-04-05","quote":"5° plaatsing : het plaatsen of wegnemen van verkeerstekens."},{"id":"e9","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-7e9fd63c04d80dd7c2e7af45","versionId":"1108475","versionStart":"2009-04-05","quote":"Dit decreet regelt een gewestaangelegenheid."},{"id":"e10","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5566286e9ed06aec86bcb6e1","versionId":"1108489","versionStart":"2009-04-05","quote":"De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt."}],"actor":{"text":"The authority managing the road in the Flemish Region (at a junction of roads of different road authorities, the highest of the authorities managing them; for the roads of art. 6, the Flemish Region).","evidenceIds":["e1","e2","e3","e9"]},"action":{"text":"Places the traffic signs on the road it manages.","evidenceIds":["e1"]},"conditions":[{"text":"At a junction where roads of different road authorities meet, the signs are placed by the highest authority managing one or more of the meeting roads.","evidenceIds":["e2"]},{"text":"Signs relating to the roads of art. 6 (roads open to public traffic in state forests and forest reserves under the forest decree of 13 June 1990, and in nature reserves, the VEN or parts of it and special protection zones or parts of them under the decree of 21 October 1997) are placed by the Flemish Region.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"By derogation from the previous paragraphs of art. 7, the Flemish Government may, under conditions it sets, also allow the municipality to place traffic signs on provincial or regional roads or on the roads of art. 6, first paragraph.","evidenceIds":["e4"]},{"text":"Under art. 9, in accordance with art. 15 of the coordinated laws of 16 March 1968 on road traffic police, traffic signs relating to level crossings and crossings with railways are placed at those crossings by the railway operator; at a distance from them they are placed by the authority managing the road.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The decree entered into force on a date set by the Flemish Government (art. 15); the Codex document note gives 5 April 2009, and the quoted Codex article versions start on 5 April 2009.","evidenceIds":["e10"]}],"limitations":["Quoted from the Codex Vlaanderen copy of the Flemish decree of 16 May 2008 on supplementary traffic regulations and the placing and cost of traffic signs (source flemish-supplementary-traffic-regulations-decree-2008-05-16); the version dates are Codex's article-version dates and the quoted versions carry no end date in the copy. The Codex document note says the decree entered into force on 5 April 2009 (decree of the Flemish Government of 23 January 2009, art. 7); that implementing decree and the Belgian Official Gazette were not read. Whether the quoted versions are still in force on 25 December 2026, and any amendment after the copy was made, was not verified.","Art. 2, 5°, defines 'plaatsing' as placing or removing traffic signs; art. 7 uses the verb 'plaatsen', and whether the definition also makes the same authority responsible for removing signs is not settled by the quoted text. The conditions the Flemish Government sets for a municipality under the derogation are not in this decree and were not read. Art. 15 of the coordinated laws of 16 March 1968, to which art. 9 refers, was not read.","Who bears the cost of placing, maintaining and renewing traffic signs (art. 10, first sentence) is in lk-4bb778cd-b951-495e-ab16-20117c1fab7d; the marking of obstructions and works on the public road (art. 8) is in lk-b953ad9e-298a-4af9-aa90-5ae2df761bb6 and lk-82141ab7-c789-40fe-95bd-a9bcd96db281. For LEZ signs, art. 3 § 3 of the Flemish LEZ decree of 27 November 2015 refers to this decree (lk-f686d01b-8ead-433e-810c-5acfaa67ef99).","LR5 improvement 2026-12-25: split from lk-824b16a0-dd6f-40d7-86a0-9ea56788966c; this record states only who places traffic signs under art. 7 (all four paragraphs) of the decree of 16 May 2008, with the level-crossing rule of art. 9 as an exception. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-824b16a0-dd6f-40d7-86a0-9ea56788966c","evidenceIds":["e1","e4"],"note":"Atomic successor of the compound original: who places traffic signs (art. 7 of the decree of 16 May 2008), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-04-05","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 7, Art. 6, Art. 9, Art. 2, Art. 1 and Art. 15, the latest version start among the quoted passages; the decree's entry into force is set by the Flemish Government (art. 15) and the Codex document note gives 5 April 2009. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d2a99271-c504-44ba-baf7-724a0c5115a6

- inputSha256: `a61d63f136ad1a723aba4eb53bc43795a286e7f10b64c503ef3b8f2c9a27c9f1`
- dependencyDigests: `{"lk-278071f6-16fb-4e55-9016-5439013ddf0f": "28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51"}`
- passages: flemish-rainwater-decree-2023/p-b09ec17a05dacada80469ba9 (context), flemish-rainwater-decree-2023/p-369c0c446e7550f408167c35 (cited), flemish-rainwater-decree-2023/p-0df3d7900a5b86d2279d7853 (context), flemish-permit-government-decree-2015/p-3ed50eab1dbd29b558e4d7ac (context), flemish-permit-government-decree-2015/p-9ab73f9f7ede5f66384a3de0 (cited), flemish-permit-government-decree-2015/p-29e80eb3963dfdedeb182dc0 (context), flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-18a7fac83783015e8050afec (context), flemish-rainwater-decree-2023/p-e230f7c7fa07d865dd073e3a (cited), flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2a99271-c504-44ba-baf7-724a0c5115a6","kind":"threshold","title":"Rainwater Regulation 2023 art. 7 § 3 (in force from 2 October 2023): new building, rebuilding, renovation with drainage works or extension of a covered construction without any dwelling requires rainwater tanks of at least 100 litres per m² of horizontal roof area unless it is shown that there are no use possibilities (the water is infiltrated or buffered if none can reasonably be expected in the future either) or that the use possibilities are out of proportion to the volume; where a tank already exists, an additional tank for the additional volume is only required if it would have to be at least 10,000 litres; not where the water infiltrates on own land (art. 4) or an exception is granted (art. 12)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-369c0c446e7550f408167c35","quote":"§3. Bij nieuwbouw of herbouw van een overdekte constructie, bij verbouwing van een bestaande overdekte constructie met werken aan de afwatering of uitbreiding van een bestaande overdekte constructie, die geen enkele woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht tenzij kan worden aangetoond dat er geen gebruiksmogelijkheden zijn voor opgevangen hemelwater. Als er geen gebruiksmogelijkheden zijn en ook in de toekomst redelijkerwijze niet beschikbaar zullen zijn voor het opgevangen hemelwater wordt het water geïnfiltreerd of gebufferd."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-369c0c446e7550f408167c35","quote":"Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij wordt aangetoond dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-369c0c446e7550f408167c35","quote":"Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput voor het bijkomend volume pas verplicht als die bijkomende put minimaal 10.000 liter zou moeten zijn."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9ab73f9f7ede5f66384a3de0","versionId":"1534814","versionStart":"2025-12-01","quote":"Het gaat hierbij NIET om een bijgebouw dat hoort bij een hoofdgebouw waar één of meerdere woongelegenheden aanwezig zijn."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein"},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-e230f7c7fa07d865dd073e3a","quote":"kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is."},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Builder or renovator of a covered construction without any dwelling (for example a warehouse or workshop).","evidenceIds":["e1"]},"action":{"text":"Installs rainwater tanks of at least 100 l per m² of horizontal roof area, unless no or disproportionate use possibilities are shown.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New building, rebuilding, renovation with drainage works, or extension.","evidenceIds":["e1"]},{"text":"Per the form, an outbuilding belonging to a main building with one or more dwellings is not in this category.","evidenceIds":["e4"]}],"exceptions":[{"text":"No tank if it is shown that there are no use possibilities; if none can reasonably be expected in the future either, the water is infiltrated or buffered.","evidenceIds":["e1"]},{"text":"Lower volume if use possibilities are shown to be out of proportion.","evidenceIds":["e2"]},{"text":"Existing tank: an additional tank only if it would need to be at least 10,000 l.","evidenceIds":["e3"]},{"text":"The regulation does not apply where the rainwater infiltrates on own land in an unpaved zone of at least a quarter of the draining surface, without a drainage system other than gutters and downpipes (art. 4).","evidenceIds":["e5","e6"]},{"text":"The permitting authority may grant an exception at the reasoned request of the applicant, for specific reasons of use possibilities, legal rules or local site features (art. 12).","evidenceIds":["e7"]}],"quantities":[{"text":"100 l/m²; 10,000 l threshold for an additional tank.","evidenceIds":["e2","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 7 § 7 defines existing buildings or covered constructions for this article as mainly permitted or deemed permitted ones built at the time of the application (or, for exempt works, at their start); § 4 (pump installation, supply pipes to toilets, washing machine and garden) and §§ 5-6 (green roofs, calculation of the surface) are in another batch and were only read as context.","LR5 improvement 2026-12-24: the scope exclusion of art. 4, the exception of art. 12 and the condition on future use are added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","evidenceIds":["e5"],"note":"That record holds the scope of the regulation (art. 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e4","e8"],"note":"Latest start among the parts used: the statement on outbuildings comes from addendum B25a in the archived Codex Vlaanderen version of 1 December 2025. The tank duty itself, Art. 7 § 3 of the Rainwater Regulation of 10 February 2023, is in force since 2 October 2023 (Art. 22), for files lodged from that day (Art. 21), and on public domain for permit applications from 7 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-rainwater-decree-2023 p-984a8ea5d8c4c9b46133884a (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48)

```text
§1. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, dat een woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht.
Het minimale volume van de hemelwaterput of hemelwaterputten bedraagt:
1° bij een horizontale dakoppervlakte kleiner dan 80 vierkante meter: 5000 liter;
2° bij een horizontale dakoppervlakte vanaf 80 vierkante meter, maar kleiner dan 120 vierkante meter: 7500 liter;
3° bij een horizontale dakoppervlakte vanaf 120 vierkante meter, maar kleiner dan 200 vierkante meter: 10.000 liter;
4° bij een horizontale dakoppervlakte vanaf 200 vierkante meter: minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-b09ec17a05dacada80469ba9 (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
§2. Bij nieuwbouw of herbouw van een gebouw, bij verbouwing van een bestaand gebouw met werken aan de afwatering of uitbreiding van een bestaand gebouw, met meerdere woongelegenheden is de plaatsing van een of meer hemelwaterputten verplicht.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte. Per overschreden schijf putvolume van 5000 liter wordt minimaal een woongelegenheid op de hemelwaterput aangesloten, met een minimum van één, voor zover er voldoende woongelegenheden aanwezig zijn.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput niet verplicht.
```

### flemish-rainwater-decree-2023 p-369c0c446e7550f408167c35 (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
§3. Bij nieuwbouw of herbouw van een overdekte constructie, bij verbouwing van een bestaande overdekte constructie met werken aan de afwatering of uitbreiding van een bestaande overdekte constructie, die geen enkele woongelegenheid bevat, is de plaatsing van een of meer hemelwaterputten verplicht tenzij kan worden aangetoond dat er geen gebruiksmogelijkheden zijn voor opgevangen hemelwater. Als er geen gebruiksmogelijkheden zijn en ook in de toekomst redelijkerwijze niet beschikbaar zullen zijn voor het opgevangen hemelwater wordt het water geïnfiltreerd of gebufferd.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte tenzij wordt aangetoond dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Als het een herbouw of verbouwing met werken aan de afwatering of uitbreiding betreft en er al een hemelwaterput voor het bestaande gebouw aanwezig is, dan is de plaatsing van een bijkomende hemelwaterput voor het bijkomend volume pas verplicht als die bijkomende put minimaal 10.000 liter zou moeten zijn.
```

### flemish-permit-government-decree-2015 p-de0c7644818d7838b39f2f36 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48)

```text
Hemelwaterput
8 Is er een reden waarom u bij sommige gebouwen of overdekte constructies geen hemelwaterput hoeft te plaatsen?
ja. Kruis aan waarom u geen waterput hoeft te plaatsen.
Het betreft een gebouw dat of een overdekte constructie die volledig voorzien is van een groendak. Ook als het louter een uitbreiding betreft en die uitbreiding volledig voorzien is van een groendak, mag dit vakje aangekruist worden.
Een groendak is een dak waarbij het water wordt opgeslagen onder of in de afwerkingslaag en waarbij de afwerkingslaag uit een vegetatielaag bestaat.
Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht.
Het betreft een herbouw, verbouwing of uitbreiding van een gebouw met één woongelegenheid. Er is al een hemelwaterput aanwezig die in gebruik zal blijven. Voor dit gebouw of voor deze overdekte constructie hoeft u geen hemelwaterput te plaatsen.
Het betreft een herbouw, verbouwing of uitbreiding van een gebouw met meer dan één woongelegenheid. Er is al minstens één hemelwaterput aanwezig die in gebruik zal blijven. Voor dit gebouw of voor deze overdekte constructie hoeft u geen put te plaatsen.
Het betreft een gebouw dat of een constructie die geen enkele woongelegenheid bevat. Er zijn geen gebruiksmogelijkheden voor het opgevangen water.
Als er geen gebruiksmogelijkheden zijn en ook in de toekomst redelijkerwijze niet beschikbaar zullen zijn voor het opgevangen hemelwater, wordt het water geïnfiltreerd of gebufferd. Neem een motivering op in een document dat u bij dit formulier voegt.
nee. Ga naar vraag 10.
9 Vallen alle gebouwen of overdekte constructies waar handelingen aan gebeuren onder een van de aankruishokjes, vermeld in vraag 8?
Als dat het geval is, hoeft u geen hemelwaterput te plaatsen.
ja. Plaatst u toch vrijwillig een hemelwaterput of wordt het hemelwater van een bestaande hemelwaterput nuttig aangewend?
ja. Ga naar vraag 12.
nee. Ga naar vraag 17.
nee. Ga naar vraag 10.
10 Hoeveel woongelegenheden zijn er na de werken?
U kunt een of meer hokjes aankruisen.
Er zijn gebouwen met juist één woongelegenheid.
```

### flemish-permit-government-decree-2015 p-3ed50eab1dbd29b558e4d7ac (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Als er nog geen hemelwaterput aanwezig is of als de aanwezige hemelwaterput niet meer gebruikt zal worden, moet u een hemelwaterput plaatsen.
Het minimale volume van de hemelwaterput(ten) is afhankelijk van de horizontale dakoppervlakte A, B, of F, zoals berekend per gebouw of constructie zoals in vraag 4, 5 en 6 gedefinieerd, behalve als het (deels) groendaken betreft die vrijwillig op de hemelwaterput worden aangesloten. Voor de berekening van het minimale volume van de hemelwaterput mag de oppervlakte van het groendak volledig afgetrokken worden van de horizontale dakoppervlakte in plaats van voor 50%.
Hieronder vindt u het minimale volume van de hemelwaterput op basis van de horizontale dakoppervlakte:
- de dakoppervlakte is kleiner dan 80 m²: minimaal 5000 liter, vermenigvuldigd met aantal gebouwen:
5000 liter x gebouwen = liter;
- de dakoppervlakte is groter dan of gelijk aan 80 m², maar kleiner dan 120 m²: minimaal 7500 liter, vermenigvuldigd met het aantal gebouwen:
7500 liter x gebouwen = liter;
- de dakoppervlakte is groter dan of gelijk aan 120 m², maar kleiner dan 200 m²: minimaal 10.000 liter, vermenigvuldigd met het aantal gebouwen:
10.000 liter x gebouwen = liter;
de dakoppervlakte is groter dan of gelijk aan 200 m²: minimaal 100 liter per m², vermenigvuldigd met 100
100 liter x m² = liter.
De som van al die volumes is liter. Dat is inhoud H.
Er zijn gebouwen met meer dan één woongelegenheid. (Meerdere naast elkaar gelegen apart functionerende eengezinswoningen, die tesamen opgericht worden zijn geen gebouwen met meer dan één woongelegenheid, maar zijn meerdere gebouwen met juist één woongelegenheid, en vallen onder optie 1)
Als er nog geen hemelwaterput aanwezig is of als de aanwezige hemelwaterput niet meer gebruikt zal worden, moet u een hemelwaterput plaatsen.
Het minimale volume van de hemelwaterput(ten) bedraagt 100 liter per vierkante meter horizontale dakoppervlakte, zoals berekend in vraag 4, 5 en 6, behalve als het (deels) groendaken betreft die vrijwillig op de hemelwaterput worden aangesloten. Voor de berekening van het minimale volume van de hemelwaterput mag de oppervlakte van het groendak volledig afgetrokken worden van de horizontale dakoppervlakte in plaats van voor 50%.
De totale oppervlakte van die daken bedraagt m².
Vermenigvuldig die dakoppervlakte met 100:
m² x 100 = liter. Dat is inhoud I.
Per overschreden schijf putvolume van 5000 liter wordt minimaal één woongelegenheid op de hemelwaterput aangesloten als er voldoende woongelegenheden zijn. Dus als de inhoud I 4000 of 8000 liter bedraagt, moet u minstens één appartement aansluiten. Als de inhoud I 12.000 liter bedraagt, moet u minstens twee appartementen aansluiten. Als de inhoud I 16.000 liter bedraagt, moet u minstens drie appartementen aansluiten, tenzij er maar twee appartementen zijn, enzovoort.
aantal minimaal aan te sluiten woongelegenheden: woongelegenheden.
```

### flemish-permit-government-decree-2015 p-9ab73f9f7ede5f66384a3de0 (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
aantal woongelegenheden die effectief aangesloten zullen worden: woongelegenheden.
Er zijn gebouwen of overdekte constructies zonder woongelegenheid en er is al een hemelwaterput aanwezig die in gebruik zal blijven. Het gaat hierbij NIET om een bijgebouw dat hoort bij een hoofdgebouw waar één of meerdere woongelegenheden aanwezig zijn.
Als er al minstens één hemelwaterput aanwezig is die in gebruik zal blijven, moet u een bijkomende hemelwaterput plaatsen voor het bijkomende volume als die bijkomende put minimaal 10.000 liter moet zijn.
Voor de berekening van de horizontale dakoppervlakte, kan uitgegaan worden van de oppervlaktes zoals berekend in vraag 4, 5 en 6, behalve als het (deels) groendaken betreft die vrijwillig op de hemelwaterput worden aangesloten. Voor de berekening van het minimale volume van de hemelwaterput mag de oppervlakte van het groendak volledig afgetrokken worden van de horizontale dakoppervlakte in plaats van voor 50%.
totale horizontale dakoppervlakte van al deze daken: m².
Vermenigvuldig die oppervlakte met 100:
m² x 100 = liter. Dat is inhoud J.
inhoud van de bestaande put(ten): liter. Dat is inhoud K.
Bereken J – K: Dat is inhoud L.
Als inhoud L groter is dan 10.000 liter, moet u een hemelwaterput plaatsen van minstens L liter. In dat geval is de inhoud M gelijk aan de inhoud L. Als inhoud L kleiner is dan of gelijk is aan 10.000 liter, is inhoud M gelijk aan nul.
Als u kunt aantonen dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume, kan van de bovenstaande maten worden afgeweken. Neem die motivering op in een document dat u bij dit formulier voegt.
Er zijn gebouwen of overdekte constructies zonder woongelegenheid en er is nog geen hemelwaterput aanwezig of de aanwezige hemelwaterput zal niet meer gebruikt worden. Het gaat hierbij NIET om een bijgebouw dat hoort bij een hoofdgebouw waar één of meerdere woongelegenheden aanwezig zijn.
Als er nog geen hemelwaterput aanwezig is of als de aanwezige hemelwaterput niet meer gebruikt zal worden, moet u een hemelwaterput plaatsen.
Het volume van de hemelwaterput of hemelwaterputten bedraagt minimaal 100 liter per vierkante meter horizontale dakoppervlakte.
Voor de berekening van de horizontale dakoppervlakte, kan uitgegaan worden van de oppervlaktes zoals berekend in vraag 4, 5 en 6, behalve als het (deels) groendaken betreft die vrijwillig op de hemelwaterput worden aangesloten. Voor de berekening van het minimale volume van de hemelwaterput mag de oppervlakte van het groendak volledig afgetrokken worden van de horizontale dakoppervlakte in plaats van voor 50%.
totale horizontale dakoppervlakte van al deze daken: m².
Vermenigvuldig die oppervlakte met 100:
m² x 100 = liter. Dat is inhoud N.
Als u kunt aantonen dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume, kan van de bovenstaande maten worden afgeweken. Neem die motivering op in een document dat u bij dit formulier voegt.
11 Hoeveel bedraagt de totale vereiste minimale inhoud van de hemelwaterput of -putten volgens de verordening?
```

### flemish-rainwater-decree-2023 p-b966857a560e7c6807187f90 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-18dc1643-adc0-430d-93fb-4587b50b8433)

```text
Artikel 7(Hemelwaterput)
Het artikel 7 van de Hemelwaterverordening van 2013 wordt sterk uitgebreid om enerzijds het opvangvolume van regenwaterputten te vergroten om droogteperiodes te kunnen overbruggen en anderzijds om maximaal gebruik van regenwater op te leggen. In de huidige situatie volstaat één aftappunt, bijvoorbeeld een buitenkraantje, waardoor de functie van hemelwaterputten in het integrale waterbeheer uiterst beperkt is.
•Verplichting bij welbepaalde handelingen
De plaatsing van een of meer hemelwaterputten is verplicht bij:
- nieuwbouw of herbouw van een overdekte constructie
- verbouwing van een bestaande overdekte constructie, met werken aan de afwatering
In de realiteit blijkt bij renovatie het gebruik van regenwater voor sanitair e.d. vandaag de dag niet systematisch ingebouwd te worden. Het is echter van belang om van deze gelegenheid gebruik te maken om dit gebruik mee te voorzien. Indien gebruik niet mogelijk blijkt omwille van technische redenen, kan dit natuurlijk steeds via een uitzonderingsaanvraag gemotiveerd worden.
- uitbreiding van een bestaande overdekte constructie.
Hierbij wordt een onderscheid gemaakt tussen
- alle gebouwen, zodra ze juist 1 woongelegenheid bevatten. Dus ook op een groot gebouw met een inpandige conciërgewoning. ( § 1)
- alle gebouwen die meerdere woongelegenheden bevatten, ook als ze andere functies omvatten. ( § 2)
- alle overdekte constructies die geen enkele woongelegenheid bevatten. ( § 3)
Bij kleine constructies zoals tuinhuizen en carports wordt uiteraard de voorkeur gegeven aan infiltratie ter plekke.
De hemelwaterverordening 2013 verplichtte een hemelwaterput bij nieuwbouw of herbouw. Hierbij werd geen uitzondering gemaakt voor bestaande, onvergunde gebouwen. Met andere woorden, de verordening 2013 was ook van toepassing bij regularisatie-aanvragen.
Het is niet de bedoeling om bestaande, onvergunde overdekte constructies of gebouwen buiten het toepassingsgebied van de Hemelwaterverordening 2023 te laten vallen.
Vandaar dat verduidelijkt wordt wat onder bestaande gebouwen of bestaande overdekte constructies moet worden begrepen, nl. de hoofdzakelijk vergunde of vergund geachte gebouwen of hoofdzakelijk vergunde of vergund geachte overdekte constructies die gebouwd zijn op het ogenblik van de vergunningsaanvraag of, als het over van vergunning vrijstelde handelingen betreft, op het ogenblik van de start van deze vrijgestelde handelingen. ( § 6)
Deze definitie is bewust verschillend van de definitie in artikel 6, waar het gaat over de verplichting van gescheiden afvoer van hemelwater en afvalwater.
De SARO vindt het positief dat de plaatsing van een hemelwaterput ook in het geval van uitbreidingen en verbouwingen met werken aan de afwatering wordt verplicht. De raad merkt op dat de plaatsing van een hemelwaterput bij een bestaande constructie technisch niet altijd evident is, en vindt het positief dat voorliggend besluit hiertoe afwijkingsmogelijkheden voorziet.
Wat betreft de vraag tot verdere verduidelijking van de begrippen `verbouwen' en `uitbreiden', wordt verwezen naar de bespreking van artikel 4. (SARO randnr. 12)
•Minimaal volume van de hemelwaterput
```

### flemish-rainwater-decree-2023 p-5a6d41f43628ca1f7ebce54c (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48)

```text
De minimale volumes van hemelwaterputten worden gekoppeld aan de horizontale dakoppervlaktes bij nieuwbouw of herbouw.
Er wordt een minimaal volume vastgelegd voor ééngezinswoningen ( § 1) dat afgestemd is op de beschikbare klimaatscenario's en een standaard verbruik. Hierbij is een getrapt systeem ingeschreven waarbij bij grotere dakoppervlaktes ook grotere hemelwaterputten worden opgelegd.
Het is steeds toegestaan om grotere putten te installeren, maar op basis van modelleringen blijkt dat dit niet steeds nuttig is. In bepaalde situaties is de grootte van de dakoppervlakte limiterend voor de waterbeschikbaarheid en niet het volume van de hemelwaterput.
De regelgeving voorziet dus niet dat een grotere opvang verplicht is als uit de aanvraag blijkt dat de gebruiksmogelijkheden niet in verhouding zijn tot het vastgelegde volume.
Dit biedt een voldoende garantie dat er geen nodeloze investeringen gebeuren en in specifieke situaties kan altijd steeds via een uitzondering gemotiveerd worden waarom voor een bepaalde oplossing gekozen is.
Hoewel de berekening van de inhoud volgens sommigen zorgt voor onlogische situaties, is dit het gevolg van het werken met sprongen. Een regeling met bv. een minimaal bijkomend volume per vierkante meter horizontale dakoppervlakte maakt de berekening alleen maar complex. Op basis van het huidige voorstel is het heel duidelijk hoeveel volume hemelwaterput er bij een bepaalde woning moet voorzien worden.
Hoewel een hemelwaterput van 5 000 liter bij een woning tot 80 m2 klein lijkt, en niet aangepast aan de klimaatverandering, wordt niet verplicht om een grotere put te plaatsen bij een gebouw kleiner dan 80 m2 omdat de toevoerende dakoppervlakte anders te beperkt is om de put te vullen.
Er wordt bij de berekening geen variatie in gezinsgrootte in rekening gebracht. Hoewel bij grotere gezinnen meer gebruik mogelijk zal zijn dan bij kleinere gezinnen, is er geen relatie te leggen tussen gezinsgrootte en dakoppervlakte. Het is echter steeds toegelaten om grotere regenwaterputten te steken als men verwacht dat er veel meer hergebruik is. Hierbij moet er rekening mee gehouden worden dat de toevoerende dakoppervlakte eveneens maatgevend is om een vulling van de regenwaterputten te krijgen.
Daarnaast wordt aangegeven dat bij verbouwingen met werken aan de afwatering of uitbreidingen een bijkomende hemelwaterput niet verplicht is als er al een hemelwaterput voor het bestaande gebouw aanwezig is.
Er is voor gebouwen met meerdere woongelegenheden ( § 2) eveneens een aparte passage opgenomen. De gebruiksmogelijkheden bij nieuwbouw of herbouw zijn hier zeer groot, maar vaak worden deze sterk onderbenut. Gezien de ligging in vaak meer verstedelijkt gebied met soms weinig andere mogelijkheden voor opvang van hemelwater, is een maximale inzet op gebruik van hemelwater aan de orde.
Er wordt een minimaal volume voorzien per vierkante meter horizontale dakoppervlakte.
Per begonnen putvolume van 5000 liter wordt minimaal een wooneenheid op de hemelwaterput aangesloten, voor zover er voldoende wooneenheden aanwezig zijn. Zo zal een tweegezinswoning met een dak van 110 m2 een put moeten voorzien van 11.000 liter, maar zullen er slechts 2 woongelegenheden op aangesloten worden. Bij een appartementsgebouw met 7 woongelegenheden en een dak van 110 m2 moet ook een put voorzien worden van 11.000 liter, maar moeten minstens 3 woongelegenheden worden aangesloten.
Het spreekt voor zich dat de verplichting tot maximaal hergebruik ( § 5) van toepassing is op elke aangesloten wooneenheid, en niet op de niet-aangesloten wooneenheden.
Bij verbouwingen met werken aan de afwatering of uitbreidingen waar er al een hemelwaterput voor het bestaande gebouw aanwezig is, is een bijkomende hemelwaterput niet verplicht.
Ook voor andere overdekte constructies die geen enkele woongelegenheid bevatten ( § 3), is de plaatsing van een of meer hemelwaterputten verplicht. Van het verplichte minimale volume kan worden afgeweken als uit de aanvraag blijkt dat de hergebruiksmogelijkheden niet in verhouding zijn tot het voorziene volume.
Als er geen gebruiksmogelijkheden zijn en ook in de toekomst redelijkerwijze niet beschikbaar zullen zijn, moet het water geïnfiltreerd of gebufferd worden.
Hier geldt dat bij een verbouwing met werken aan de afwatering of uitbreiding waar er al een hemelwaterput voor het bestaande gebouw aanwezig is, een bijkomende hemelwaterput pas verplicht is als hij minimaal 10.000 liter groot zou moeten zijn. Deze bijkomende hemelwaterput dient het bijkomend volume te bevatten.
•Gebruik van het opgevangen hemelwater ( § 4)
Zoals aangegeven is hemelwater een belangrijke bron van water die het gebruik van andere hoogwaardige waterbronnen kan beperken. Vandaar dat maximaal moet worden ingezet op het gebruik van hemelwater, waar dit omwille van kwaliteitsredenen mogelijk is.
Om dit mogelijk te maken wordt voorzien dat elke hemelwaterput moet worden uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden.
```

### flemish-rainwater-decree-2023 p-15410bb370483c5cba08d1ab (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48)

```text
Voorliggende verordening doet geen uitspraak over prioritering van gebruik (toiletspoeling, poetswater, wasmachine of gebruik buiten). Dit is ook niet nodig. In geval van watertekorten zal immers steeds expliciet gecommuniceerd worden bepaalde watergebruiken te beperken. Dit wordt als afdoende beschouwd. In geval van te weinig hemelwater, kan bijgevuld worden met drinkwater maar in eerste instantie moet het hemelwater wel maximaal gebruikt worden.
Indien er geen gebruiksmogelijkheden zijn voor het opgevangen hemelwater, moet het water geïnfiltreerd of gebufferd worden.
De SARO meent dat de mogelijkheden inzake nuttig hergebruik met deze bepalingen beter benut zullen worden en kan deze dan ook ondersteunen. (SARO randnr. 14)
De onmogelijkheid tot hergebruik zal bij de vergunningsaanvraag gemotiveerd moeten worden (cfr. art. 11). Voor bepaalde constructies, zoals bv. een bushokje of elektriciteitscabine lijkt dit niet moeilijk te motiveren. Echter, voor vrijgestelde constructies brengt dit motiveren mee dat deze constructies niet langer vrijgesteld zijn maar een vergunning dienen te bekomen. Vandaar dat kleine constructies (< 10m2) op openbaar domein niet onder het toepassingsgebied van voorliggende verordening vallen.
Dit komt deels tegemoet aan de bedenking van de VVSG dat het voor van vergunning vrijgestelde werken in het openbaar domein mogelijk moet zijn om van de verordening af te wijken. Kleine handelingen zullen niet onder het toepassingsgebied van de verordening vallen, zodat ook geen afwijking gevraagd dient te worden.
Het is echter niet mogelijk om afwijkingen te laten motiveren, zonder dat dit gebeurt in het kader van een vergunningsprocedure. Immers, er zal altijd uitspraak gedaan moeten worden over deze motivering. Doordat de mogelijkheid tot uitzondering in de verordening zelf voorzien is, zal dit niet als afwijkend gezien worden voor de organisatie van een openbaar onderzoek.
Een hemelwaterput waar alleen een externe partij occasioneel water uit afneemt, zal niet het gewenste effect hebben naar het afwaartse waterstelsel aangezien deze bijna permanent vol zal staan. Ook dan is het beter om te infiltreren of te bufferen met vertraagde afvoer, of te voorzien in collectieve voorzieningen.
Zoals aangegeven bij het toepassingsgebied, gaat voorliggende verordening over hemelwater en gebruik hiervan. Andere systemen die voorzien in herbruik van het water van douche, bad, wasmachine en condenswater van de droger, worden niet uitgesloten, maar zullen via een uitzondering moeten aangevraagd worden. Er zal in dat opzicht moeten bekeken worden of infiltratie van regenwater gemengd met zogenaamd grijs water wel wenselijk is of dat dit dan eerder als droogweerafvoer moet beschouwd worden.
•Uitzondering op de verplichte plaatsing van een hemelwaterput ( § 5)
Voor de delen van het dakoppervlak die voorzien zijn van een groendak, is de aansluiting op een hemelwaterput niet verplicht. Dit omdat het water dat afstroomt van een groendak meestal niet helder genoeg is om zinnig te gebruiken.
De verplichte aansluiting op een hemelwaterput speelt nog steeds voor die delen van het dakoppervlak die niet voorzien zijn van een groendak. (zie SARO randnr. 15)
Mogelijke uitzondering op de verplichte plaatsing van een hemelwaterput
De op 15 juli 2022 principieel goedgekeurde tekst bevatte een regeling voor retentiedaken, waaronder een vrijstelling van aansluiting op een hemelwaterput mits voldaan werd aan bepaalde voorwaarden.
Uit de reacties die werden ontvangen op deze principieel goedgekeurde tekst bleek dat deze regeling meer vragen opriep dan dat ze oplossingen bood.
Zo werd er gewezen op verschillende definities, moeilijkheden bij het berekenen van de horizontale dakoppervlakte voor de dimensionering van de hemelwaterput in geval retentiedaken al dan niet een bepaalde opvangcapaciteit hadden, hoe het zat met aansluitingen op waterput en afvoer dan wel hergebruik...
Vandaar dat voorliggende verordening de regeling rond retentiedak niet langer als algemene mogelijkheid voorziet. Gebruik van retentiedaken en gevolgen hiervan naar verplichte plaatsing van een waterput, de berekening van de in mindering te brengen afwaterende oppervlakte voor de dimensionering van een infiltratievoorziening zullen worden opgevangen in het kader van de uitzonderingsregel en het technisch achtergronddocument dat duiding hierbij zal geven.
Geen uitzondering
Daken waar al het water wordt vastgehouden in een waterreservoirlaag zonder gebruik, hebben niet het gewenste effect naar impact op waterafvoer. Bij hevige neerslag zal er immers geen bergingscapaciteit beschikbaar zijn en zal alles zeer snel afstromen. Dit geldt tevens voor een groendak, opgebouwd zonder retentielaag - waar onder de substraatlaag een waterreservoirlaag (noppenplaat) met een zekere minimuminhoud zou worden geplaatst. Hoewel een dergelijke laag het water vasthoudt totdat het door de planten wordt opgenomen, heeft dergelijk systeem onvoldoende impact op piekafvoeren.
Alleen groendaken die de minimale opvangcapaciteit hebben van 50 l/m2 worden in mindering gebracht bij de dimensionering van de infiltratie-of buffervoorziening.
Groendaken met een te beperkte opvangcapaciteit hebben een veel te beperkte impact op de afwatering bij piekevents. Daarom is het van belang dat enkel groendaken die met een voldoende opvangcapaciteit een gedeeltelijke vrijstelling kennen. Combinaties met minder opslagcapaciteit in het groendak dat gecompenseerd wordt in de nageschakelde bronmaatregel (bv. infiltratievoorziening minder dan de helft reduceren) worden niet voorzien. Groendaken met verminderde capaciteit maar met nageschakelde maatregelen kunnen mogelijks leiden tot uitzondering op dimensionering van de infiltratie-of buffervoorziening via de uitzonderingsregel.
```

### flemish-rainwater-decree-2023 p-7f7c3c0f6cd4cf1c1043fac6 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 3. ( 02/10/2023 - ... )
Deze verordening bevat bepalingen over:
1° het omgaan met hemelwater en de scheiding van hemelwater en afvalwater;
2° het gebruik van hemelwater;
3° de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
```

### flemish-rainwater-decree-2023 p-ee8b8648599b4ed5b6bd6ebb (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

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

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Hoofdstuk 3. Algemene bepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-18a7fac83783015e8050afec (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 11. ( 02/10/2023 - ... )
Aan de bepalingen van dit besluit kan worden voldaan door de aanleg van afzonderlijke voorzieningen of door de aanleg van collectieve voorzieningen voor verschillende overdekte constructies of verhardingen. Collectieve voorzieningen worden gedimensioneerd op basis van de som van de oppervlakten die erop aangesloten worden. Het geheel van afzonderlijke voorzieningen die onderling uitwisselbaar zijn, wordt beschouwd als collectieve voorziening.
Als de aanvrager ervoor kiest om aan de verplichtingen, opgenomen in dit besluit, gedeeltelijk of volledig collectief te voldoen, wordt dat in de omgevingsvergunningsaanvraag afdoende aangetoond. In de aanvraag wordt bijgevolg duidelijk opgenomen welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9.
Voor elk project met nieuwe of her aan te leggen wegenis is een collectieve infiltratievoorziening verplicht, gedimensioneerd conform artikel 8, §4. Als er om technische redenen geen collectieve infiltratievoorziening kan worden aangelegd, wordt een collectieve buffervoorziening, gedimensioneerd conform artikel 9, aangelegd als de in rekening te brengen afwaterende oppervlakte groter dan of gelijk is aan 1000 vierkante meter. De afwaterende oppervlakte is gelijk aan de aan te sluiten wegverharding vermeerderd met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein. De verplichtingen op de individuele percelen, vermeld in de artikelen 7, 8 en 9 van dit besluit, blijven van toepassing.
```

### flemish-rainwater-decree-2023 p-e230f7c7fa07d865dd073e3a (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 12. ( 02/10/2023 - ... )
Op gemotiveerd verzoek van de vergunningsaanvrager, kan de bevoegde overheid, vermeld in artikel 15 of 52 van het decreet van 25 april 2014 betreffende de omgevingsvergunning, bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van dit besluit als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is.
De bevoegde overheid houdt daarbij rekening met de bepalingen vermeld in titel I van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, in het bijzonder met de bepalingen vermeld in artikel 1.3.1.1 van het voormelde decreet wat de watertoets betreft.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-18dc1643-adc0-430d-93fb-4587b50b8433, lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-18dc1643-adc0-430d-93fb-4587b50b8433, lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-18dc1643-adc0-430d-93fb-4587b50b8433, lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-rainwater-decree-2023 p-77c0ef9e8592b31b2bf060e3 (context by lk-18dc1643-adc0-430d-93fb-4587b50b8433)

```text
Artikel 5. ( 02/10/2023 - ... )
De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer wordt uiterlijk bij de ingebruikname van de overdekte constructie of de verharding geplaatst en in gebruik genomen. De hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer blijft vanaf dan in gebruik. De personen die de hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer gebruiken, handelen als voorzichtig en redelijk persoon waarbij waterverspilling en -verontreiniging wordt vermeden.
```

### flemish-rainwater-decree-2023 p-5a7a414670d1896b5cdad735 (cited by lk-18dc1643-adc0-430d-93fb-4587b50b8433)

```text
Artikel 6. ( 02/10/2023 - ... )
Het hemelwater wordt ten allen tijde gescheiden gehouden van het afvalwater. Op openbaar domein worden hemelwater en afvalwater enkel afgevoerd in een gemengd stelsel als dat op basis van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen toegelaten is. Voor bestaande gebouwen waarin afvalwater en hemelwater niet gescheiden zijn, is een gescheiden stelsel alleen verplicht als daarvoor geen bijkomende leidingen onder of door het bestaande gebouw moeten worden aangelegd.
In het eerste lid wordt verstaan onder bestaande gebouwen: de gebouwen die gebouwd zijn voor 1 februari 2005, of de gebouwen waarop het besluit van de Vlaamse Regering van 1 oktober 2004 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, zoals van kracht op 31 december 2013, niet van toepassing was.
```

### flemish-rainwater-decree-2023 p-91c8bfc5127ad0734c6b1e24 (context by lk-18dc1643-adc0-430d-93fb-4587b50b8433)

```text
Hoofdstuk 4. Normen voor de verplichte plaatsing van een hemelwaterput, infiltratievoorziening of buffervoorziening met vertraagde afvoer (... - ...)
```

### flemish-rainwater-decree-2023 p-b88b1fea646c38550a49a2e4 (context by lk-18dc1643-adc0-430d-93fb-4587b50b8433)

```text
Artikel 5(Ingebruikname)
Uiterlijk bij de ingebruikname van de overdekte constructie of de verharding, moet de hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer in gebruik worden genomen. Vanaf dan moet de hemelwaterput, de infiltratie- of buffervoorziening of de vertraagde afvoer in gebruik blijven.
Bij een uitbreiding van een reeds bestaande constructie of verharding, zal men de uitbreiding pas in gebruik mogen nemen na de plaatsing van de hemelwaterput, infiltratie- of buffervoorziening of de vertraagde afvoer.
Aan dit artikel is een passage toegevoegd dat de voorzieningen als een goede huisvader/moeder moeten onderhouden worden. Een hemelwaterput of infiltratievoorziening werkt immers maar afdoende wanneer ze goed onderhouden wordt.
Tips voor het onderhoud van de installaties (hemelwaterput, toestellen hergebruik) of om bv. geurhinder te voorkomen - kunnen, omwille van hun technische aard, worden opgenomen in het achtergronddocument.
Ten opzichte van de Hemelwaterverordening van 2013 is de oplijsting geschrapt over de elementen die op de plannen moeten staan.
Daarnaast is dit vandaag de dag reeds opgenomen in het normenboek van departement Omgeving en zouden dossiers in principe niet volledig mogen verklaard worden als de gevraagde gegevens niet of niet correct zijn opgenomen. Het zal er dus vooral op aankomen om vergunningverleners hierop te wijzen om een betere toepassing af te dwingen. Het behoud van deze oplijsting op deze locatie heeft alleszins geen meerwaarde meer.
Op de vraag van de SERV-Minaraad om de ingebruikname van alle opgelegde voorzieningen te verplichten (door gebruik van het woord `en' in plaats van `of') wordt niet ingegaan. Het is immers niet zo dat de drie mogelijke voorzieningen ook altijd in elk geval van toepassing zijn. Legistiek gezien wordt het voegwoord `of' gebruikt als men 'of x, of y, of allebei' bedoelt. Het voegwoord `of' sluit de betekenis van `en' niet uit. (SERV-Minaraad p.15)
```

### flemish-rainwater-decree-2023 p-c80f7293c32cac4ca86e5134 (cited by lk-18dc1643-adc0-430d-93fb-4587b50b8433)

```text
Artikel 6(Verhouding met afvalwater)
Dit artikel bevat de verplichting van gescheiden afvoer van hemelwater en afvalwater.
Voor wat verstaan moet worden onder afvalwater wordt aangesloten bij de definitie van VLAREM.
Pro memorie:
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen;
Dit artikel omvat geen belangrijke wijzigingen. Er wordt enkel wel verduidelijkt wat er in dit artikel (en enkel in dit artikel) met bestaande gebouwen wordt bedoeld, namelijk deze bebouwing die reeds aanwezig was voor de vorige verordening uit 2004 in voege was getreden.
Aldus is deze bepaling afgestemd met VLAREM en worden twee verschillende bepalingen voor dezelfde ingreep vermeden.
Dit artikel is toegevoegd om te vermijden dat voor gebouwen die reeds onderworpen waren aan de hemelwaterverordening bijkomende maatregelen genomen moeten worden. In dat opzicht kan deze bepaling niet geschrapt worden.
Systemen inzake grijs- of zwartwaterrecuperatie zijn niet gevat door de verordening. Dit zit grotendeels nog in de proefprojectfase en kan via een uitzondering opgevangen worden. Het is aangewezen om dergelijke zaken in het technisch achtergronddocument al kort aan te halen.
Dit artikel moet gelezen worden samen met het toepassingsgebied van de verordening.
Hoofstuk 4. Normen inzake de verplichte plaatsing van een hemelwaterput, infiltratievoorziening of buffervoorziening met vertraagde afvoer
```

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-18dc1643-adc0-430d-93fb-4587b50b8433, lk-278071f6-16fb-4e55-9016-5439013ddf0f)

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

### flemish-rainwater-decree-2023 p-c8a47cc8e4e4852933e7840c (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-rainwater-decree-2023 p-da557c0e46e3344e6ad37b43 (cited by lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-rainwater-decree-2023 p-23e3f63568f9f8939ad78680 (context by lk-278071f6-16fb-4e55-9016-5439013ddf0f, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-028d9b04174da38322faa5a4 (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
Overeenkomstig artikel 15 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden de verkeerstekens met betrekking tot overwegen en kruisingen met spoorwegen ter hoogte van deze overwegen en kruisingen geplaatst door de exploitant van de spoorweg. Op een afstand van deze overwegen en kruisingen, worden deze verkeerstekens geplaatst door de overheid die het beheer over de weg heeft.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-44f7e9e233a6a0c33e63aefc (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
De kosten, verbonden aan het plaatsen, onderhouden en vernieuwen van de verkeerstekens, worden gedragen door de overheid die ze heeft geplaatst.
De kosten van de aanduiding van de verkeersbelemmering die de overheid die het beheer over de weg heeft, heeft gedaan ingeval degene die de hindernis heeft doen ontstaan dit nalaat, worden evenwel door die laatste gedragen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c3ae8d803aed96d20c5818e (context by lk-4bb778cd-b951-495e-ab16-20117c1fab7d)

```text
De aanvullende reglementen en de locaties van de verkeersborden worden opgenomen in een gegevensbank die beheerd wordt door de overheidsdienst die de Vlaamse Regering heeft aangewezen.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot het beheer, de werking, en de toegang tot de gegevensbank.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-7e9fd63c04d80dd7c2e7af45 (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
Dit decreet regelt een gewestaangelegenheid.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-3e6ec4fb0300b26c5ccc4b00 (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
In dit decreet wordt verstaan onder :
1°gewestweg : openbare weg die wordt beheerd door het Vlaamse Gewest;
2° autosnelweg : gewestweg die bij de categorie van de autosnelwegen is ingedeeld overeenkomstig artikel 1 van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen;
3° provincieweg : openbare weg die wordt beheerd door de provincie;
4° gemeenteweg : openbare weg die wordt beheerd door de gemeente;
5° plaatsing : het plaatsen of wegnemen van verkeerstekens.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-012c9649bf4573273f082f6c (context by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
In artikel 12 van de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden na de woorden "krachtens de artikelen 2 en 3 van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen" de volgende woorden ingevoegd : ", of krachtens het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens".
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-5566286e9ed06aec86bcb6e1 (cited by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
De Vlaamse Regering bepaalt de datum waarop dit decreet in werking treedt.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-7e457991cce9dea11f8d2e0c (context by lk-4bb778cd-b951-495e-ab16-20117c1fab7d, lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
§ 1. Onder voorbehoud van artikel 6, stelt de gemeente de aanvullende reglementen vast op de gemeentewegen die zich op haar grondgebied bevinden.
In afwijking van artikel 43, § 2, 2°, van het Gemeentedecreet van 15 juli 2005 kan de gemeenteraad die bevoegdheid toevertrouwen aan het college van burgemeester en schepenen.
De gemeente deelt de tekst van de aanvullende reglementen op de gemeentewegen mee aan de Vlaamse Regering.
De gemeente vermeldt in die mededeling de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst.
```

### flemish-rainwater-decree-2023 p-1f66fb89900e310db76464ab (context by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
Artikel 1. ( 02/10/2023 - ... )
Dit besluit wordt aangehaald als: de Hemelwaterverordening van 2023.
```

### flemish-rainwater-decree-2023 p-74c699d55b97d636f784c199 (cited by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
Artikel 2. ( 02/10/2023 - ... )
In dit besluit wordt verstaan onder:
1° aftappunt: de plaats waar hemelwater uit de hemelwaterput wordt afgetapt voor gebruik;
2° afvalwater: het water dat overeenkomstig artikel 1.1.2. van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne als afvalwater wordt beschouwd;
3° buffervoorziening: een voorziening om hemelwater tijdelijk te bufferen, waarbij in de lediging wordt voorzien met een vertraagde lozing en indien relevant een noodoverlaat;
4° groendak: een dak waar het water wordt opgeslagen onder of in de afwerkingslaag en waarbij de afwerkingslaag uit een vegetatielaag bestaat;
5° hemelwater: de verzamelnaam voor regen, sneeuw, hagel, met inbegrip van dooiwater;
6° hemelwaterput: een constructie voor de opvang van hemelwater die geledigd wordt door het water te gebruiken;
7° horizontale dakoppervlakte: de oppervlakte van de verticale projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak zonder de gebruikelijke dakgoten;
8° infiltratie: het insijpelen van hemelwater in de bodem en de ondergrond;
9° infiltratievoorziening: een voorziening voor de opvang van hemelwater die geledigd wordt door de infiltratie van hemelwater;
10° lozing: de emissie naar afvoerkanalen die daarvoor bestemd zijn;
11° waterdoorlatende verharding: een verharding die is uitgevoerd met waterdoorlatende materialen, in voorkomend geval geplaatst op een waterdoorlatende funderingslaag en onderfunderingslaag;
12° werken aan de afwatering: werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast.
```

### flemish-rainwater-decree-2023 p-85c7c8de13fcf7dbe9bfb1d7 (context by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
Hoofdstuk 2. Toepassingsgebied (... - ...)
```

### flemish-rainwater-decree-2023 p-56e2e3be5445b3e86ee7e848 (context by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
De definitie verplicht niet dat de put een ondergrondse constructie moet zijn. Een bovengronds reservoir is eveneens mogelijk. Zo kan een echt retentiedak zonder vegetatielaag beschouwd worden als een hemelwaterput die zich op het dak bevindt, als hij voldoet aan de vereisten van de verordening, zoals het uitgerust zijn met een pompinstallatie die onder andere de WC's bedient.
7° horizontale dakoppervlakte
De definitie van de hemelwaterverordening van 2013 wordt verduidelijkt in die zin dat het gaat over de verticale projectie, zonder de gebruikelijke dakgoten. Het is deze maatvoering die wordt vermeld op architectuurplannen, en die daardoor controleerbaar is voor een adviesverlener. (VVP overlegvergadering & bemerking tijdens openbaar onderzoek)
Als een hellend dak uitgeeft op een plat dakje, dan kan dit plat dakje niet beschouwd worden als een gebruikelijke dakgoot en moet zijn oppervlakte wel in rekening worden gebracht.
8° Infiltratie
Deze definitie is nagenoeg identiek overgenomen uit de hemelwaterverordening van 2013. Er is enkel aan toegevoegd dat infiltratie gaat over het indringen in de ondergrond.
9° infiltratievoorziening
De definitie van infiltratievoorziening werd verduidelijkt in vergelijking met de hemelwaterverordening van 2013. Daarnaast is toegevoegd dat het hier gaat over infiltratievoorzieningen voor hemelwater.
10° lozing
Deze definitie stemt overeen met de definitie, opgenomen in de Hemelwaterverordening van 2013.
11° waterdoorlatende verharding
Waterdoorlatende verhardingen worden gedefinieerd, aangezien de delen die uitgevoerd zijn als waterdoorlatende verharding niet mee worden opgenomen. (zie art. 8, § 2)
Dit zijn verhardingen die zijn uitgevoerd met waterdoorlatende materialen, zoals waterpasserende stenen, waterdoorlatend beton, ... in voorkomend geval geplaatst op een waterdoorlatende funderingslaag en een waterdoorlatende onderfunderingslaag waar het water gebufferd wordt.
Zo kan steenslagverharding vallen onder verharding die met waterdoorlatende materialen is uitgevoerd. De aanwezigheid van een funderingslaag en onderfunderingslaag (die eveneens waterdoorlatend dient te zijn) is niet verplicht. Het feit dat de steentjes zelf (vanzelfsprekend) niet waterdoorlatend zijn, is irrelevant. Het water infiltreert tussen de steentjes.
Het begrip `onderfunderingslaag' krijgt geen nadere invulling. De opbouw van waterdoorlatende wegenis inclusief de term onderfundering is o.a. duidelijk opgenomen en verduidelijkt in de technische richtlijnen van het onderzoekscentrum voor de wegenbouw: https://brrc.be/sites/default/files/2019-10/dossier05_nl.pdf
Op basis van de besprekingen binnen het CIW lijkt het aangewezen om te streven naar een minimaal nuttig bergingsvolume van 330 m3/ha waarbij de volledige opbouw een minimale doorlatendheid moet hebben van 5,4 x 10 -5 m/s in combinatie met maatregelen om te vermijden dat water bovengronds afstroomt naar derden indien het hellingspercentage hoger is dan 0,5%. Bij grotere hellingspercentages moeten er sowieso in de onderfundering extra maatregelen worden genomen, waardoor dit enkel via bijkomende motivatie kan aangevraagd worden zodat de vergunningverlener de garantie heeft dat er ook effectief een goede en werkbare uitvoering op terrein wordt voorzien.
Het hellingspercentage wordt voor de duidelijkheid in de verordening zelf opgenomen. Wel brengen we dit van 0.5% (wat volgens meerdere inspraakreacties vrij onrealistisch is aangezien elke oprit of verharding wel een bepaalde hellingsgraad heeft) naar 2%.
Hellingspercentages die hoger zijn dan 2% hebben tot gevolg dat er zonder extra maatregelen water op het lager gelegen stuk zal uittreden als de verharding volledig waterverzadigd is. Bij hogere hellingen zullen zoals gesteld maatregelen moeten genomen worden om dit te vermijden. Als dat niet haalbaar is, zullen andere uitvoeringsmethodes voorzien moeten worden waarbij bv. een rooster tot de mogelijkheden behoort. Dit is detailontwerp en kan echter niet opgenomen worden in een uitvoeringsbesluit, zonder elke ontwerpvrijheid en innovatie te beknotten.
Deze randvoorwaarden zijn niet zijn opgenomen in voorliggende vordering.
Er wordt immers voor geopteerd om in het besluit geen eisen te stellen aan waterdoorlatende materialen. Het technisch achtergronddocument zal dit verder uitwerken en verduidelijken welke types materialen en funderingsmaterialen al dan niet waterdoorlatend zijn. Hier kan eventueel nagegaan worden of een globale technische norm voor waterdoorlaatbaarheid mogelijk is (SERV-Minaraad p. 13).
```

### flemish-rainwater-decree-2023 p-c4c217994722083135499f52 (cited by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
In tegenstelling tot Waterwegwijzer of andere publicaties die bedoeld zijn om tips te geven, is het niet aangewezen in een reglementair besluit voorbeelden of een limitatieve lijst op te nemen. Niet alleen zou dit zeer complex worden, het gevaar bestaat dat hierdoor mogelijk bestaande of nieuwe types verhardingen worden uitgesloten die wel voldoen.
Tijdens het openbaar onderzoek werd gevraagd om de eisen omtrent waterdoorlatende verhardingen in overeenstemming te brengen met hetgeen beschreven in het Standaardbestek 250. Dit standaardbestek is zeer technisch en gericht op het aanbesteden van projecten en omvat daarnaast verschillende soorten waterdoorlatende verhardingen, onderfunderingslagen e.d. Een eenduidige definitie van een waterdoorlatende verharding is hierin niet opgenomen. Zoals gesteld wordt het hellingspercentage op een meer realistische 2% gebracht en opgenomen in het besluit zelf. Boven dit percentage zullen extra maatregelen nodig zijn om te voorkomen dat water te snel afwatert naar lager gelegen delen van de verharding. Er kan dus perfect gewerkt worden met waterdoorlatende verhardingen met hogere hellingspercentages, mits het respecteren van een correcte uitvoeringswijze. Dit dient echter in een technisch achtergronddocument uitgewerkt te worden en vormt geen onderdeel van het besluit.
Dit technisch achtergronddocument kan ook nader ingaan op de waterdoorlatendheid van niet-uniforme oppervlakten, vereiste waterdoorlatendheid van de voegen, ... Dit document zal ook de nodige concrete voorbeelden bevatten, zodat de beoordeling door de gemeente mogelijk wordt en de burger kan inschatten wat dit betekent. (zie SARO randnr.11)
Bij het verlenen van een vergunning kan rekening gehouden worden met het feit dat waterdoorlatende verhardingen op termijn hun werking kunnen verliezen. Hoe hiermee kan worden omgegaan, zal in het technisch achtergronddocument uitgewerkt worden.
Bovendien kan de vergunningverlenende overheid in concrete gevallen alsnog beslissen geen steenslag toe te staan op locaties met zeer zware belastingen (zoals frequent vrachtwagenverkeer).
Daar waar de op 15 juli 2022 principieel goedgekeurde tekst nog sprak over "bufferen", werd terecht opgemerkt dat deze term verwijst naar een vorm van vertraagde afvoer, wat niet noodzakelijk is bij een waterdoorlatende verharding (bv. als deze wordt geplaatst op een voldoende drainerende ondergrond). Deze term wordt dan ook niet langer gehanteerd.
De richtlijnen van het WTCB voor waterdoorlatende verhardingen koppelen het al dan niet voorzien van een afvoer aan de doorlatendheid van de onderliggende grond. De definitie verplicht aldus geen (vertraagde) afvoer noch verbiedt deze, dit kan dus perfect afgestemd worden op lokale terrein-condities.
12° Werken aan de afwatering
Werken aan de afwatering worden gedefinieerd als werken aan een bestaande overdekte constructie of gebouw waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast.
Enkele voorbeelden:
- wordt in de straat een gescheiden stelsel aangelegd, dan zal in de naastliggende woningen enkel de afvoer van hemelwater ingrijpend worden aangepast. De afvoer van afvalwater blijft meestal zo goed als ongewijzigd. Er is in zo'n geval dan ook geen enkele verplichting om een hemelwaterput of infiltratievoorziening te plaatsen.
- Verandert een burger enkel de interne afvoeren van badkamer en keuken, dan blijft de afvoer van hemelwater ongewijzigd. Dit zijn dan ook geen "werken aan de afwatering". Een dergelijke verbouwing valt niet onder het toepassingsgebied van de verordening.
Is ook geen ingrijpende werken aan de afwatering, maar een punctuele ingreep:
- Het afbuigen van de regenpijpen naar het gazon met de plaatsing van een bijkomende douche op zolder
Zowel het hemelwaterafvoersysteem als het afvoersysteem van afvalwater moeten beide ingrijpend worden gewijzigd, wil een verbouwing onder het toepassingsgebied van de verordening vallen.
De SARO vraagt te verduidelijken waarom een aanpassing van zowel het afval- als het hemelwatertracé als voorwaarde wordt gehanteerd. Dit impliceert immers dat voorliggend besluit niet van toepassing zou zijn in het geval van horizontale dak-uitbreidingen of van verbouwingen waarbij de volledige dakconstructie wordt vernieuwd, zonder aanleg van een afvoerpunt van het afvalwatertracé. De raad meent dat met deze voorwaarde een aantal evidente opportuniteiten onbenut blijven. (SARO randnr.8)
Het lijkt ons toch verregaand om bij verbouwingen waarbij ofwel enkel het afvalwatersysteem gewijzigd wordt ofwel enkel het hemelwatersysteem gewijzigd wordt, de verordening toe te passen. Dit neemt niet weg dat ook in die situaties de burgers er voor kunnen kiezen om alvast voorzieningen te plaatsen, ook al is dat niet verplicht.
Een aantal bezwaarindieners vroeger om concrete criteria vast te leggen voor aanpassingen die als `ingrijpend' beschouwd worden.
Het is quasi onmogelijk om eenvoudige criteria in een regelgevende tekst vast te leggen die moeten bepalen of een werk een ingrijpende wijziging is of niet gelet op de veelheid van situaties die zich kan voordoen. Dit kan enkel via voorbeelden in het technisch achtergronddocument gebeuren.
Het gaat immers niet enkel over het aantal lopende meter afvoer die wordt aangepakt, en de verhouding ervan tot de rest van de afvoerinstallatie, maar ook om vragen als:
```

### flemish-rainwater-decree-2023 p-0e2b826da31c506156d875fb (cited by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
- Is het bovengronds of ook ondergronds?
- Is het een loutere vervanging op dezelfde plek, of is het een wijziging van locatie?
Een combinatie van antwoorden op dergelijke vragen kan aangeven of iets ingrijpend is of niet.
Ten opzichte van de huidige hemelwaterverordening zijn een aantal definities verwijderd zoals het volume van de infiltratievoorziening en buffervoorziening, aangezien deze in meer detail aan bod komen in de relevante artikels.
Daarnaast bevatte de op 15 juli 2022 principieel goedgekeurde tekst een definitie voor het begrip "retentiedak". Retentiedaken bergen een bepaald volume water en houden dit vast, terwijl het via gebruik, een vertraagde afvoer, een slimme sturing, e.d. kan geledigd worden.
Gelet op de verschillende bezwaren die wijzen op verschillende knelpunten met retentiedaken (verschillende definities, concrete toepassing, verschil in het in mindering brengen,...) wordt de definitie van retentiedak geschrapt.
Ook voor de VVP was niet geheel duidelijk hoe moest worden omgegaan met retentiedaken. (VVP overlegvergadering)
Een echt retentiedak zonder vegetatielaag kan beschouwd worden als een hemelwaterput die zich op het dak bevindt, als hij voldoet aan de vereisten van de verordening, zoals als hij is uitgerust met een pompinstallatie die onder andere de WC's bedient. (=bovengrondse hemelwaterput)
Het gebruik van andere retentiedaken die niet volledig aan de eisen van de hemelwaterput voldoen, om de afwaterende oppervlakte in mindering te brengen (dimensionering van de infiltratie-of buffervoorziening) zal voortaan geregeld worden via de uitzonderingsmogelijkheid. Op die manier kan rekening gehouden worden met nieuwe, innovatieve oplossingen.
Het technisch achtergronddocument zal hier verder op ingaan.
Op de vraag om een definitie voor een kunstmatige afvoerweg voor hemelwater toe te voegen, wordt niet ingegaan. Dit begrip wordt immers nergens in de verordening zelf gehanteerd. Dit geldt eveneens voor begrippen zoals duurzaamheid, ontharding of verdroging.
Op de vraag van de SARO om een definitie te voorzien voor `uitbreiden' wordt niet ingegaan. Als dit begrip al gedefinieerd zou moeten worden, is voorliggende verordening niet de juiste plaats. (SARO randnr. 10). Dit geldt eveneens voor het voorzien van een definitie voor het begrip "verharding". (SERV-Minaraad p. 13)
Het moge wel duidelijk zijn dat met uitbreiden hier horizontale uitbreidingen worden beoogd. Een hellend dak plaatsen op een gebouw dat momenteel een plat dak heeft, willen we niet vatten met de verordening.
Hoofstuk 2. Toepassingsgebied
```

### flemish-rainwater-decree-2023 p-b17d2b85b00990a34e6b78f4 (context by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
Artikel 3(Doelstelling)
Dit artikel blijft nagenoeg ongewijzigd ten opzichte van de hemelwaterverordening van 2013. Enkel in punt 2° en 3° is het woord minimaal geschrapt aangezien dit geen toegevoegde waarde had.
Zo bevat dit besluit bepalingen rond het gebruik van hemelwater, de scheiding van hemelwater en afvalwater, bepalingen over de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
Het spreekt voor zich dat indien van toepassing de advies- en/of vergunningverlener voor verontreinigd water eveneens bijkomende maatregelen kan opleggen naar opvang toe, en dit in het kader van de watertoets.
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

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-39c0b730522ee33b08f67242 (cited by lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op voor het openbaar verkeer openstaande wegen in de domeinbossen en de bosreservaten zoals bedoeld in het bosdecreet van 13 juni 1990, en in de natuurreservaten, het VEN of onderdelen ervan en de speciale beschermingszones of onderdelen ervan zoals bedoeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
In afwijking van het eerste lid kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeenten eveneens toelaten aanvullende reglementen vast te stellen op de in het eerste lid bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-c4b5c293552bad510c250e43 (cited by lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
De verkeerstekens worden geplaatst door de overheid die het beheer over de weg heeft.
Verkeerstekens op een kruispunt waar wegen van verschillende wegbeheerders samenkomen, worden evenwel geplaatst door de hoogste overheid die één of meer van de samenkomende wegen beheert.
Verkeerstekens die betrekking hebben op de in artikel 6 van dit decreet bedoelde wegen worden door het Vlaamse Gewest geplaatst.
In afwijking van de vorige leden, kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeente eveneens toelaten verkeerstekens te plaatsen op provincie- of gewestwegen of de in artikel 6, eerste lid, van dit decreet bedoelde wegen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-acdcc323c1d8e63d83885564 (context by lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
Verkeersbelemmeringen worden aangeduid door degene die ze heeft doen ontstaan. Ingeval hij hierin tekortschiet neemt de overheid die het beheer over de weg heeft die verplichting op zich.
Werken in uitvoering op de openbare weg worden aangeduid door degene die de werken uitvoert.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-3125e58fabc409bc9d5139c9 (context by lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
§ 2. Het aanvullend reglement, vermeld in § 1, wordt ter goedkeuring voorgelegd aan de Vlaamse Regering.
De gemeente vermeldt bij haar goedkeuringsaanvraag de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst.
De Vlaamse Regering kan het aanvullend reglement :
1° goedkeuren;
2° afkeuren;
3° wijzigen;
4° door haar eigen beslissing vervangen.
Het aanvullend reglement kan pas in werking treden nadat de Vlaamse Regering een beslissing genomen heeft als vermeld in het derde lid, 1°, 3° of 4°.
Als de Vlaamse Regering binnen een termijn van 60 dagen vanaf de kennisgeving van het aanvullend reglement niet heeft beslist, wordt het aanvullend reglement geacht te zijn goedgekeurd.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c226cbc231005e4f753bca8 (context by lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17)

```text
De Vlaamse Regering stelt de aanvullende reglementen op de gewest- en provinciewegen vast.
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op de aanwijzing van de bebouwde kommen, wanneer die zich over meer dan één gemeente uitstrekken.
```

### flemish-rainwater-decree-2023 p-0df3d7900a5b86d2279d7853 (context by lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
§4. Elke hemelwaterput wordt uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden. Er worden aanvoerleidingen aangelegd naar elk toilet en naar de plaats waar de wasmachine is gepland, van elke aan te sluiten woongelegenheid, en naar de tuin, indien aanwezig. Het opgevangen hemelwater wordt maximaal gebruikt voor toepassingen waar geen drinkwaterkwaliteit voor nodig is, waaronder toiletspoeling, poetswater, wasmachine en gebruik buiten.
De noodoverlaat van de hemelwaterput wordt aangesloten op een infiltratievoorziening of een buffervoorziening als die aanwezig of verplicht is conform artikel 8 of 9 van dit besluit. Als dat niet het geval is, voldoet de noodoverlaat aan de bepalingen, vermeld in artikel 6.2.2.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
Het volume van de hemelwaterput wordt bepaald als het volledige volume water dat opgevangen kan worden onder de noodoverlaat of onder het peil waarop het water op een andere wijze de hemelwaterput kan verlaten in geval van gecombineerde voorzieningen.
```

### flemish-permit-government-decree-2015 p-29e80eb3963dfdedeb182dc0 (context by lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
De vereiste inhoud is de som van H, I, M en N in vraag 10.
liter. Dat is inhoud O.
12 Wat is de totale inhoud van de hemelwaterput of -putten die u gaat plaatsen ?
Indien u enkel een bestaande hemelwaterput verder blijft gebruiken, vult u hier 0 in.
................. liter. Dat is inhoud P.
13 Voor welke toepassingen gaat u gebruikmaken van het water in de hemelwaterput of -putten?
Elke hemelwaterput wordt uitgerust met een operationele pompinstallatie en een of meer aftappunten die het gebruik van het opgevangen hemelwater mogelijk maken, tenzij de aftappunten gravitair gevoed kunnen worden. Er worden aanvoerleidingen aangelegd naar elk toilet en naar de plaats waar de wasmachine is gepland, van elke aan te sluiten woongelegenheid, en naar de tuin, als die aanwezig is. Het opgevangen hemelwater wordt maximaal gebruikt voor toepassingen waar geen drinkwaterkwaliteit voor nodig is, waaronder toiletspoeling, poetswater, wasmachine en gebruik buiten..
14 Vermindering van de horizontale dakoppervlakte door aansluiting op een hemelwaterput
De oppervlakte G mag worden verminderd met 30 m² per aangesloten woongelegenheid, waarin hemelwater nuttig gebruikt wordt.
Hoeveel woongelegenheden sluit u aan op een bestaande of nieuwe hemelwaterput?
aangesloten woongelegenheden, waarin hemelwater gebruikt wordt. Als het aantal woongelegenheden nul is, gaat u naar vraag 15.
Verminder hieronder de oppervlakte G, vermeld in vraag 7, met 30 m² vermenigvuldigd met het aantal aangesloten woongelegenheden.
m². Dat is oppervlakte GA. Als oppervlakte GA negatief is, vult u nul in. Ga naar vraag 16.
15 Als op het goed geen woongelegenheden aanwezig zijn, mag u per project eenmaal een vermindering doorvoeren van 30m² als u een gebouw of constructie aansluit op een bestaande of nieuwe hemelwaterput, zodat het hemelwater nuttig gebruikt wordt. Een bijgebouw dat hoort bij een hoofdgebouw waar één of meerdere woongelegenheden aanwezig zijn, valt hier niet onder.
Er zal geen nuttig gebruik gemaakt worden van het water van de hemelwaterput. Oppervlakte G is gelijk aan oppervlakte GN.
U sluit gebouwen of constructies aan op een hemelwaterput zodat het water nuttig gebruikt wordt. U trekt éénmaal 30 m2 af van de oppervlakte G, vermeld in vraag 7.
m². Dat is oppervlakte GB. Als oppervlakte GB negatief is, vult u nul in. Ga naar vraag 16.
16 Vul hieronder de oppervlakte GA in, zoals verkregen in vraag 14 of GB, zoals verkregen in vraag 15.
m². Dat is oppervlakte GN.
Verplichte plaatsing van een infiltratievoorziening
```

