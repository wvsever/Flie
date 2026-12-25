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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at e52387fa01e17a128ec450176d629bf0f83edfe6"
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

## lk-1cc7208b-0c66-46c5-bc27-59950387edfb

- inputSha256: `3310046bc6acfe0880e0774482cb20e6d507e2462f3b94987129211ebf7d3e65`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-7d1698d4893cc97fd2612452 (context), flemish-permit-government-decree-2015/p-cd3b0dc342eb58dc77ccffc2 (cited), flemish-permit-government-decree-2015/p-fc63f370024689ea734e31c6 (context), flemish-permit-government-decree-2015/p-a45a7b0b7bebea39aa2e4355 (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (cited), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1cc7208b-0c66-46c5-bc27-59950387edfb","kind":"threshold","title":"Omgevingsvergunningsbesluit addenda R53A (groundwater extraction) and R53B question 18 (permanent dewatering), version from 3 November 2026: an application for groundwater extraction belonging to an extraction unit with a total capacity, including the planned extraction, of more than 2,500 m³ per day or 500,000 m³ per year adds a hydrogeological study (addendum RH) and a technical report on the effects, including on nature and the natural environment, on public and private above-ground property; dewatering to carry out works or lay utilities and test dewatering are not counted in the total capacity, and drainage is not part of the extraction unit","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-cd3b0dc342eb58dc77ccffc2","versionId":"1552759","versionStart":"2026-11-03","quote":"18 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?\nDe bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-cd3b0dc342eb58dc77ccffc2","versionId":"1552759","versionStart":"2026-11-03","quote":"een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;\neen technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9866069a63e559d5b7a456a5","versionId":"1552759","versionStart":"2026-11-03","quote":"De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid."}],"actor":{"text":"Applicant for a groundwater extraction (R53A) or permanent dewatering (R53B) belonging to a large extraction unit.","evidenceIds":["e1"]},"action":{"text":"Adds a hydrogeological study (addendum RH) and a technical report that studies and describes the effect of the planned extraction, including the consequences for nature and the natural environment, on public and private above-ground property.","evidenceIds":["e2"]},"conditions":[{"text":"Total capacity of the extraction unit, including the planned extraction, above 2,500 m³ per day or 500,000 m³ per year.","evidenceIds":["e1"]}],"exceptions":[{"text":"Dewatering for works or utilities and test dewatering are not counted; drainage is not part of the extraction unit.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"2,500 m³ per day or 500,000 m³ per year.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The exclusion only concerns counting toward this threshold in the form; it does not exempt a construction dewatering from its own classification or conditions. Passage p-9866069a63e559d5b7a456a5 is in addendum R53A and p-cd3b0dc342eb58dc77ccffc2 in addendum R53B (question 18 applies only to permanent dewatering, rubric 53.5); both attributions were inferred from neighbouring text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds addendum R53A and question 18 of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd

- inputSha256: `880e8de234e53fc3a4cc56c809f7aa2925893434231b3b14387ce9adbb55d62f`
- dependencyDigests: `{"lk-12614894-70fe-418c-9987-c4ed10580a42": "f9a92d68459baadfee38610f43fa0a5840be5700397984a71a10a7115094afbe"}`
- passages: flemish-renovation-obligation-circular-omg-veka-2022-1/p-883972d4fd90e42815fdae35 (context), flemish-renovation-obligation-circular-omg-veka-2022-1/p-e5d0a6be45e5193416b10c54 (cited), flemish-residential-renovation-obligation/p-f7f1919a72f37e78fd552c6f (context), flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (cited), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (context), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (cited), flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context), flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd","kind":"exception","title":"Circular OMG/VEKA 2022/1, point 3.2, and the VEKA guidance pages (not law): because the Energiedecreet excludes a split (splitsing) of a legal person and the Code of companies and associations treats a partial demerger as a split, a partial demerger does not trigger the renovation obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Een splitsing wordt door het Energiedecreet uitgesloten van het toepassingsgebied van de renovatieverplichting. De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen gelijkgesteld aan een splitsing. Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort."},{"id":"e2","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Daarnaast wordt ook meer duiding gegeven hoe omgegaan moet worden met de renovatieverplichting voor niet-residentiële gebouwen in geval van een ‘partiële splitsing’."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet."},{"id":"e4","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-0b622a04a81e93b2c3818fe5","quote":"De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid."}],"actor":{"text":"Legal persons owning a residential or non-residential building or unit that take part in a partial demerger, and their legal successors.","evidenceIds":["e1","e5"]},"action":{"text":"According to the circular and the pages, treat a partial demerger like a split: it creates no renovation obligation for the buildings concerned.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Binding basis of the reasoning: Energiedecreet art. 11.2/2.1, § 1, third paragraph (version from 1 September 2026): a split, merger or takeover of a legal person creates no obligation under the first paragraph.","evidenceIds":["e5"]},{"text":"The circular presents point 3.2 as guidance for the non-residential obligation; the residential page applies the same reading to residential buildings.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Partial demerger: no new obligation, according to the circular and the pages.","evidenceIds":["e1","e3","e4"]}],"limitations":["The VEKA web pages (flemish-residential-renovation-obligation and flemish-nonresidential-renovation-obligation, text-only snapshots, authority INSTRUCTION) and circular OMG/VEKA 2022/1 (flemish-renovation-obligation-circular-omg-veka-2022-1, authority INSTRUCTION, effect from 1 January 2023) are the administration's explanation, not law; they cannot change what the instruments require. The snapshot dates of the pages were not verified.","The Code of companies and associations (WVV) is not archived, so the equivalence of a partial demerger and a split rests on the circular. Where an obligation already applied before the split, merger or takeover, the legal successor must meet it within the remaining term (statutory, lk-12614894-70fe-418c-9987-c4ed10580a42).","LR5 improvement 2026-12-24: split from the compound records lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd and lk-4160b06e-7988-43dd-a4b5-86e905631c13 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the circular's reading on a partial demerger. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd","evidenceIds":["e3"],"note":"Atomic successor: because the Energiedecreet excludes a split (splitsing) of a legal person and the Code of companies and associations treats a partial demerger as a sp"},{"type":"SPLIT_FROM","target":"lk-4160b06e-7988-43dd-a4b5-86e905631c13","evidenceIds":["e4"],"note":"Atomic successor: because the Energiedecreet excludes a split (splitsing) of a legal person and the Code of companies and associations treats a partial demerger as a sp"},{"type":"DEPENDS_ON","target":"lk-12614894-70fe-418c-9987-c4ed10580a42","evidenceIds":["e1","e5"],"note":"The reading rests on the statutory exclusion of a split of a legal person, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e5","e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2/2.1 of the Flemish Energy Decree of 8 May 2009, which excludes a split and on which the reading rests; the latest start among the parts used. The circular OMG/VEKA 2022/1 has effect from 1 January 2023, so the reading is older. The web pages that repeat it are undated and are not used for the date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2f057a14-ad03-4f80-b323-e5e89264c686

- inputSha256: `65377072795e4437e74be162f5b586e67d1e769dcfd331ec0a9c3994ecde2fc4`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (context), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited), flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f057a14-ad03-4f80-b323-e5e89264c686","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum R53B question 12 (version from 3 November 2026): the form repeats the exceptions in VLAREM rubric 3.8 under which a discharge of dewatering water is not classified, each allowing prior treatment: no hazardous substances of annex 2C above the test values of art. 4.2.9.1 § 3, 4°; or not above ten times those values with at most 1000 m³ per day for at most six months; or not potentially polluted, at most 1000 m³ per day and at most six months; or not potentially polluted, at most 1000 m³ per day and needed for public line infrastructure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"12 Geef aan waarom de lozing van bemalingswater niet ingedeeld is in indelingsrubriek 3.8.\nIn alle vermelde mogelijkheden mag het bemalingswater eerst behandeld worden in een afvalwaterzuiveringsinstallatie.\nDe vermelde mogelijkheden zijn de uitzonderingen, zoals opgenomen in de rubriek 3.8 van bijlage 1 van titel II van het VLAREM."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM, en het lozingsdebiet is maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling is nodig voor de aanleg van lijninfrastructuur met openbaar karakter."}],"actor":{"text":"Applicant or notifier of a dewatering whose discharge is claimed not to be classified under rubric 3.8.","evidenceIds":["e1"]},"action":{"text":"States which rubric 3.8 exception applies to the discharge of dewatering water.","evidenceIds":["e1"]},"conditions":[{"text":"No annex 2C hazardous substances above the art. 4.2.9.1 § 3, 4° test values.","evidenceIds":["e2"]},{"text":"Or not above ten times those values, with a discharge of at most 1000 m³ per day and a dewatering of at most six months.","evidenceIds":["e3"]},{"text":"Or not potentially polluted, at most 1000 m³ per day and at most six months.","evidenceIds":["e4"]},{"text":"Or not potentially polluted, at most 1000 m³ per day and needed for building public line infrastructure.","evidenceIds":["e5"]}],"timing":[{"text":"Six months maximum duration for the second and third options.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"1000 m³ per day; ten times the test values.","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form says these are the exceptions in rubric 3.8 of VLAREM annex 1. The rubric itself is recorded from the archived VLAREM II text in lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506 and the definition of 'potentieel verontreinigd bemalingswater' in lk-275e6e10-d026-4b3e-810c-476d7523afe4; this proposition adds only that the file must state which exception is relied on. The rubric's fourth exception also says 'voor de duur van de werken' (for the duration of the works), which the form omits, and the rubric covers discharges from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5; the rubric is the legal instrument where the two differ. The annex 2C test values were not read here. An unclassified discharge still has to meet the general and part 6 conditions of VLAREM II.","Flie must not decide whether dewatering water is polluted or whether an exception applies; it could only record the company's own answer and its basis.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds question 12 of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The exceptions in rubric 3.8 of VLAREM II, which the form repeats, have their own start, not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721

- inputSha256: `7af036c4b5a996781e55168c246ce69d18c4bdf9111df8240305d3c1945b1fed`
- dependencyDigests: `{}`
- passages: flemish-renovation-obligation-circular-omg-veka-2022-1/p-883972d4fd90e42815fdae35 (context), flemish-renovation-obligation-circular-omg-veka-2022-1/p-e5d0a6be45e5193416b10c54 (cited), flemish-residential-renovation-obligation/p-5bada4b7a72658ea28c8fb03 (context), flemish-residential-renovation-obligation/p-f7f1919a72f37e78fd552c6f (cited), flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (context), flemish-nonresidential-renovation-obligation/p-c2f308e27cda6bcac8716eac (context), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (cited), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (context), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (context), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (cited), flemish-energy-decree-2010/p-3d78a705446151c2c4ea14da (context), flemish-energy-decree-2010/p-ee957b3fdd557d6fbe00279c (context), flemish-energy-decree-2010/p-5eb3bef47bdb76d4e93dd815 (cited), flemish-energy-decree-2010/p-2163353dacfe20a89d31ad49 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721","kind":"definition","title":"Circular OMG/VEKA 2022/1, point 3.1, and the VEKA guidance pages (not law): creating a building right (opstal) or long lease (erfpacht) on a residential or non-residential building or unit between different parties, and transferring such a right to a third party, fall within the renovation obligation; merely extending an existing right between the same parties does not","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Bij het nieuw vestigen van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid tussen verschillende partijen, valt het residentieel of niet-residentieel gebouw of de gebouweenheid binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e2","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e3","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e4","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Deze omzendbrief heeft uitwerking met ingang van 1 januari 2023."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing."},{"id":"e6","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-8631ffa049d7bd30de2feea5","quote":"Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-63ce7e93b188b2bc53636011","versionId":"1546005","versionStart":"2026-09-01","quote":"het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht"},{"id":"e9","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 43 tot en met 47 treden in werking op 1 september 2026."}],"actor":{"text":"Parties creating, transferring or extending a building right or long lease on a residential or non-residential building or unit, as the circular describes them.","evidenceIds":["e1","e2","e3"]},"action":{"text":"According to the circular, treat a new building right or long lease between different parties and the transfer of such a right to a third party as within the scope, and a mere extension between the same parties as outside it.","evidenceIds":["e1","e2","e3","e5","e6"]},"conditions":[{"text":"The binding texts name 'het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht' (Energiebesluit arts. 9.3.4 and 9.3.1, § 1, versions from 1 September 2026); the circular reads an extension as not being a creation.","evidenceIds":["e7","e8","e3"]},{"text":"The circular has effect from 1 January 2023.","evidenceIds":["e4"]}],"exceptions":[{"text":"A mere extension of an existing building right or long lease between the same parties: outside the scope according to the circular and both pages.","evidenceIds":["e3","e5","e6"]}],"limitations":["The VEKA web pages (flemish-residential-renovation-obligation and flemish-nonresidential-renovation-obligation, text-only snapshots, authority INSTRUCTION) and circular OMG/VEKA 2022/1 (flemish-renovation-obligation-circular-omg-veka-2022-1, authority INSTRUCTION, effect from 1 January 2023) are the administration's explanation, not law; they cannot change what the instruments require. The snapshot dates of the pages were not verified.","The circular gives as its reason that an extension cannot be regarded as the creation of a right; the instruments read do not address extensions. Creating or transferring a building right or long lease on the roof is exempt by Energiebesluit art. 9.3.5 (residential, lk-adc709ec-f8de-4d08-825a-a480efe9a538) and art. 9.3.2 (non-residential, held in lk-0e7f7f50-4bea-4a58-9cac-8f181e2c6cb4).","The circular speaks of five years; the instruments now say six years (decision of 12 December 2025, arts. 74 and 76).","LR5 improvement 2026-12-24: split from the compound records lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd and lk-4160b06e-7988-43dd-a4b5-86e905631c13 after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b6a0d47c28327a18351ee108) found separate rules of different authority in one record; this record states the circular's reading of the building-right and long-lease transactions. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd","evidenceIds":["e5"],"note":"Atomic successor: creating a building right (opstal) or long lease (erfpacht) on a residential or non-residential building or unit between different parties, and transf"},{"type":"SPLIT_FROM","target":"lk-4160b06e-7988-43dd-a4b5-86e905631c13","evidenceIds":["e6"],"note":"Atomic successor: creating a building right (opstal) or long lease (erfpacht) on a residential or non-residential building or unit between different parties, and transf"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e7","e8","e4","e9"],"note":"Start of the archived wording of Arts. 9.3.1 and 9.3.4 of the Energy Government Decree of 19 November 2010, changed by the Decree of 29 May 2026 from that day (its Art. 69); the latest start among the parts used. The circular OMG/VEKA 2022/1, which gives the reading, has effect from 1 January 2023, so the reading is older. The undated web pages are not used for the date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3459d0d1-d124-4857-805d-04dd4a606238

- inputSha256: `2a1f9f0c2dde4d698f8064e8285823cd9402b6fd38fb78a29c718b0e36da6ec4`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (cited), flemish-permit-government-decree-2015/p-5a19a08ff843ac755c309566 (context), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (cited), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3459d0d1-d124-4857-805d-04dd4a606238","kind":"definition","title":"Omgevingsvergunningsbesluit addendum R53B (dewatering, version from 3 November 2026): a dewatering unit groups installations of the same type drawing from the same aquifer in the same rubric; the maximum lowering of the groundwater level is set at 0.5 m below the intended excavation level of the pit or trench; the net flow is the pumped volume minus the volume returned to the same aquifer per unit of time; for rubrics 53.1.1° and 53.2 the volume per classified installation or activity is given instead of a yearly flow","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"De maximale verlaging van het grondwaterpeil wordt gedefinieerd als de verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf. U geeft die weer in meter onder het maaiveld."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Het jaardebiet is het debiet per kalenderjaar, behalve voor de rubrieken 53.1.1° en 53.2. Bij de rubrieken 53.1.1° en 53.2 gebruikt u het volume per IIOA."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f502453b0b7e5f00cb55615d","versionId":"1552759","versionStart":"2026-11-03","quote":"maximaal netto dagdebiet (m³/dag)"}],"actor":{"text":"Applicant or notifier for a test or temporary dewatering (rubrics 53.1.1° and 53.2).","evidenceIds":["e1","e4"]},"action":{"text":"Reports per dewatering unit the type, maximum depth, maximum lowering of the groundwater level, aquifer and maximum net daily flow, using the form's definitions.","evidenceIds":["e1","e2","e3","e5"]},"quantities":[{"text":"Maximum lowering fixed at 0.5 m below the intended excavation level, expressed in metres below ground level.","evidenceIds":["e2"]},{"text":"For rubrics 53.1.1° and 53.2 the volume per classified installation or activity (IIOA) is used instead of a calendar-year flow.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","These are definitions for filling in the form; whether the same values bind the operator during the works depends on the permit or acknowledgement and VLAREM II subsection 5.53.6.1, which were not re-read here.","A site record in Flie could hold the excavation level and the declared lowering as the company's own planning data; it is not an official register.","VLAREM II art. 1.1.2 defines 'verlaging van het grondwaterpeil bij een bemaling' as the minimum lowering needed to carry out the intended work, set at 0.5 metre below the intended excavation level (recorded in lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, in an article version shown as ending on 10 December 2026); the form gives the same value under the name 'maximale verlaging'. The VLAREM definition is the legal instrument; the form's wording is a filling-in instruction.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds the definitions of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The definition of the lowering in VLAREM II Art. 1.1.2 has its own versions and is not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-45146358-23e0-40cc-ad6a-a7ae8603c83e

- inputSha256: `ddcb53eba1bf44b56484bdbb283ebfea3bbff905bf6cb1f3790bf4c0ed2aa219`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-1f66fb89900e310db76464ab (context), flemish-rainwater-decree-2023/p-74c699d55b97d636f784c199 (cited), flemish-rainwater-decree-2023/p-85c7c8de13fcf7dbe9bfb1d7 (context), flemish-rainwater-decree-2023/p-10df3a5c3d9334df2a754865 (context), flemish-rainwater-decree-2023/p-56e2e3be5445b3e86ee7e848 (cited), flemish-rainwater-decree-2023/p-c4c217994722083135499f52 (cited), flemish-rainwater-decree-2023/p-0e2b826da31c506156d875fb (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45146358-23e0-40cc-ad6a-a7ae8603c83e","kind":"reference","title":"Rainwater Regulation 2023, explanatory report on art. 2, 11° (permeable paving): per the non-binding report, paving of permeable materials such as permeable pavers, permeable concrete and gravel (steenslag) can count as permeable paving, and a permeable foundation and sub-foundation are not required; the slope limit below which permeable paving is left out of the draining surface was raised from 0.5% in the draft to 2%, steeper permeable paving needs extra measures, and the permitting authority may refuse gravel at locations with very heavy loads","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-74c699d55b97d636f784c199","quote":"11° waterdoorlatende verharding: een verharding die is uitgevoerd met waterdoorlatende materialen, in voorkomend geval geplaatst op een waterdoorlatende funderingslaag en onderfunderingslaag;"},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-56e2e3be5445b3e86ee7e848","quote":"Dit zijn verhardingen die zijn uitgevoerd met waterdoorlatende materialen, zoals waterpasserende stenen, waterdoorlatend beton, ... in voorkomend geval geplaatst op een waterdoorlatende funderingslaag en een waterdoorlatende onderfunderingslaag waar het water gebufferd wordt.\nZo kan steenslagverharding vallen onder verharding die met waterdoorlatende materialen is uitgevoerd. De aanwezigheid van een funderingslaag en onderfunderingslaag (die eveneens waterdoorlatend dient te zijn) is niet verplicht."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-56e2e3be5445b3e86ee7e848","quote":"Wel brengen we dit van 0.5% (wat volgens meerdere inspraakreacties vrij onrealistisch is aangezien elke oprit of verharding wel een bepaalde hellingsgraad heeft) naar 2%."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"Er kan dus perfect gewerkt worden met waterdoorlatende verhardingen met hogere hellingspercentages, mits het respecteren van een correcte uitvoeringswijze."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"Bovendien kan de vergunningverlenende overheid in concrete gevallen alsnog beslissen geen steenslag toe te staan op locaties met zeer zware belastingen (zoals frequent vrachtwagenverkeer)."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Paving contractor or applicant laying permeable paving.","evidenceIds":["e1"]},"action":{"text":"Per the report, gravel paving can count as permeable paving and a permeable foundation is not required; permeable paving with a slope below 2% is left out of the draining surface.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Steeper permeable paving needs a correct execution method, to be set out in a technical background document.","evidenceIds":["e4"]}],"exceptions":[{"text":"The permitting authority may refuse gravel at locations with very heavy loads such as frequent lorry traffic.","evidenceIds":["e5"]}],"quantities":[{"text":"2% slope (raised from 0.5% in the draft).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","The binding 2% rule is in art. 8 § 2, 1°, a) (assigned to another batch); this proposition records the report's explanation of the definition only. The report's CIW guidance values (330 m³/ha, 5.4 × 10^-5 m/s) are recommendations and are not recorded as rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e6","e1"],"note":"Start of the Rainwater Regulation of 10 February 2023 (Art. 22), whose definition of permeable paving in Art. 2, 11° the report explains. The report is not law and has no start of its own. Files lodged before that day are not covered (Art. 21); on public domain the obligations apply only to permit applications from 7 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-64bda19d-db4b-4e80-b55f-9c710b10de4e

- inputSha256: `8249e4ea9ff32887e4344184bf77a479011a4376704b9c34ac80bb516d92c6f2`
- dependencyDigests: `{"lk-278071f6-16fb-4e55-9016-5439013ddf0f": "28ec97d907998fc81752012f9c7d6e319d9ab18d01573c85818e0a0aa1498f51"}`
- passages: flemish-rainwater-decree-2023/p-1f66fb89900e310db76464ab (context), flemish-rainwater-decree-2023/p-74c699d55b97d636f784c199 (cited), flemish-rainwater-decree-2023/p-85c7c8de13fcf7dbe9bfb1d7 (context), flemish-rainwater-decree-2023/p-56e2e3be5445b3e86ee7e848 (context), flemish-rainwater-decree-2023/p-c4c217994722083135499f52 (cited), flemish-rainwater-decree-2023/p-0e2b826da31c506156d875fb (cited), flemish-rainwater-decree-2023/p-b17d2b85b00990a34e6b78f4 (context), flemish-rainwater-decree-2023/p-c8a47cc8e4e4852933e7840c (context), flemish-rainwater-decree-2023/p-da557c0e46e3344e6ad37b43 (cited), flemish-rainwater-decree-2023/p-23e3f63568f9f8939ad78680 (context), flemish-rainwater-decree-2023/p-7f7c3c0f6cd4cf1c1043fac6 (context), flemish-rainwater-decree-2023/p-ee8b8648599b4ed5b6bd6ebb (cited), flemish-rainwater-decree-2023/p-b3b325da54cf5b29399eb0f7 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64bda19d-db4b-4e80-b55f-9c710b10de4e","kind":"definition","title":"Rainwater Regulation 2023 art. 2, 12° and explanatory report (in force from 2 October 2023): works on the drainage (werken aan de afwatering) are works on an existing building or covered construction that substantially change the discharge of both waste water and rainwater; per the report, only adapting the rainwater discharge when a separate street sewer is laid, or only changing internal bathroom and kitchen drains, does not qualify, while an extension does not need drainage works to fall under the regulation; all of this only where art. 4 does not exclude the act because the rainwater infiltrates on own land","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-74c699d55b97d636f784c199","quote":"12° werken aan de afwatering: werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast."},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"- wordt in de straat een gescheiden stelsel aangelegd, dan zal in de naastliggende woningen enkel de afvoer van hemelwater ingrijpend worden aangepast. De afvoer van afvalwater blijft meestal zo goed als ongewijzigd. Er is in zo'n geval dan ook geen enkele verplichting om een hemelwaterput of infiltratievoorziening te plaatsen."},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"- Verandert een burger enkel de interne afvoeren van badkamer en keuken, dan blijft de afvoer van hemelwater ongewijzigd. Dit zijn dan ook geen \"werken aan de afwatering\"."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-c4c217994722083135499f52","quote":"Zowel het hemelwaterafvoersysteem als het afvoersysteem van afvalwater moeten beide ingrijpend worden gewijzigd, wil een verbouwing onder het toepassingsgebied van de verordening vallen."},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-0e2b826da31c506156d875fb","quote":"- Is het bovengronds of ook ondergronds?\n- Is het een loutere vervanging op dezelfde plek, of is het een wijziging van locatie?"},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-da557c0e46e3344e6ad37b43","quote":"Alle uitbreidingen van bestaande overdekte constructies vallen voortaan onder het toepassingsgebied van de verordening, ook al wordt het hemelwater- en afvalwatersysteem van de bestaande constructie niet grondig gewijzigd."},{"id":"e7","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"Tenzij het hemelwater dat erop valt op eigen terrein in de onverharde zone infiltreert zonder dat hiervoor een afvoersysteem moet worden aangelegd, met uitzondering van dakgoten en standpijpen, is dit besluit van toepassing op volgende handelingen op privaat en openbaar domein"},{"id":"e8","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ee8b8648599b4ed5b6bd6ebb","quote":"De onverharde zone, vermeld in het eerste lid, heeft een minimale oppervlakte van een vierde van de afwaterende oppervlakte, vermeld in artikel 8, §2."},{"id":"e9","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Renovator of an existing building or covered construction.","evidenceIds":["e1"]},"action":{"text":"A conversion of an existing covered construction falls under the regulation only if it includes works on the drainage in this sense. An extension does not need drainage works to fall under it. Like every other act, both stay outside where art. 4 excludes them.","evidenceIds":["e1","e4","e6","e7"]},"conditions":[{"text":"Both the waste-water and the rainwater discharge are substantially adapted.","evidenceIds":["e1","e4"]},{"text":"Per the report, whether a change is substantial depends on factors such as above or below ground, and replacement in place versus relocation.","evidenceIds":["e5"]}],"exceptions":[{"text":"Per the report: only rainwater discharge adapted for a new separate street sewer, or only internal bathroom and kitchen drains changed, are not works on the drainage.","evidenceIds":["e2","e3"]},{"text":"No act, extensions included, falls under the regulation where the rainwater infiltrates on own land in an unpaved zone of at least a quarter of the draining surface, without a drainage system other than gutters and downpipes (art. 4).","evidenceIds":["e7","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 10 February 2023 establishing a regional urban-development regulation on rainwater (Hemelwaterverordening van 2023), 'Geconsolideerde versie die geldt op 07/12/2026' (SHA-256 c9b2685c…). The articles are shown as '( 02/10/2023 - ... )'; any amendment after the archive date was not verified.","Quotations from the report to the Flemish Government and the Council of State advice reproduced in the same Codex document are explanatory legislative history, not binding text; the operative article governs where they differ.","Art. 2 (p-74c699d55b97d636f784c199) is assigned to another batch (P2-018) and is cited only for the operative definition; the examples come from the non-binding report. The concrete criteria announced by the report are in the archived technical background document (ciw-rainwater-regulation-2023-technical-background-v1-3), which is not quoted here.","For a renovation company Flie could let the office record whether a job includes works on the drainage, as the company's own assessment; it must not decide applicability.","LR5 improvement 2026-12-24: the exclusion of art. 4 is added; it also applies to extensions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-278071f6-16fb-4e55-9016-5439013ddf0f","evidenceIds":["e7"],"note":"That record holds the scope of the regulation (art. 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e9","e1","e7"],"note":"Start of the Rainwater Regulation of 10 February 2023 (Art. 22), with the definition in Art. 2, 12° and the scope in Art. 4 unchanged since. The examples come from the report, which is not law. Files lodged and exempt works started before that day are not covered (Art. 21); on public domain the obligations apply only to permit applications from 7 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7acab53e-2b8d-4824-9529-89c8ae6429cc

- inputSha256: `2a80b13e5c06be75217a8b3162d286397901e4998fa8b335b511631e1057a344`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-5a19a08ff843ac755c309566 (context), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (cited), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7acab53e-2b8d-4824-9529-89c8ae6429cc","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R53B question 6 (version from 3 November 2026): the dewatering description applies and describes the dewatering cascade and the measures, including best available techniques, justifies the requested flow and maximum lowering with at least the calculation method, determines the settlement risk from the calculated radius of influence (with a calculation if there is a risk), drought-sensitive elements, salinisation risk, whether filters lie on or within 20 m of a parcel with expected groundwater pollution and the effect on known soil pollution, and adds any dewatering or calculation note","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Pas de bemalingscascade toe en beschrijf ze. Beschrijf de maatregelen, met inbegrip van de beste beschikbare technieken, die worden ingezet om de effecten op de omgeving te voorkomen of te beperken."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Onderbouw het aangevraagde debiet en de aangevraagde maximale verlaging van het grondwaterpeil en geef aan op welke wijze die werden berekend. Geef aan wat er met de bemaling wordt beoogd en gedurende welke periode de bemaling wordt uitgevoerd. De onderbouwing van het gevraagde debiet en de verlaging van het grondwaterpeil bevat minstens de berekeningswijze."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Bepaal het zettingsrisico. Het zettingsrisico wordt bepaald op basis van de berekende invloedstraal en de aanwezigheid van zettingsgevoelige gronden, constructies … binnen de invloedstraal. Als een zettingsrisico bestaat, moet een berekening toegevoegd worden."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Bevinden er zich binnen de invloedstraal verdrogingsgevoelige elementen? Bepaal de verwachte verlaging van het grondwaterpeil ter plaatse.\nGebeurt de bemaling in (mogelijk) verzilt gebied? Bepaal het risico op verstoring van het contactvlak tussen zoet en zout grondwater."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Geef aan of de bemalingsfilters of onttrekkingspunten hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel waar verontreiniging in het grondwater verwacht kan worden (zie artikel 5.53.6.1.6 van titel II van het VLAREM).\nBepaal het effect van de bemaling op de bekende bodemverontreinigingen binnen de invloedstraal."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Elke berekening vermeldt de gebruikte formule, aannames en variabele parameters. Als een bemalingsnota of rekennota is opgemaakt, moet die toegevoegd worden."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;"}],"actor":{"text":"Applicant or notifier for a dewatering (question 6 applies to rubrics 53.2 and 53.5, and not to test dewatering).","evidenceIds":["e7","e8","e9"]},"action":{"text":"Describes the dewatering cascade and mitigation measures and justifies the requested flow and lowering with calculations.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"A settlement calculation is added if a settlement risk exists within the calculated radius of influence.","evidenceIds":["e3"]},{"text":"Drought-sensitive elements, salinisation and filters on or within 20 m of parcels with expected groundwater pollution are assessed.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The description states for which period the dewatering will run.","evidenceIds":["e2"]}],"quantities":[{"text":"20 m distance to a parcel where groundwater pollution can be expected.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","Whether a temporary site dewatering is subject to a permit, a class 3 notification or nothing depends on VLAREM I thresholds that were not read; the question list (e7 to e9) makes question 6 apply to rubrics 53.2 and 53.5 and leaves it out for a test dewatering (rubric 53.1.1°).","The settlement and pollution assessments are technical work for the dewatering designer; Flie could at most keep the submitted note and calculation as site documents, not judge them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds question 6 of addendum R53B and the list of which dewatering must answer it. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e

- inputSha256: `edca7107ca7bfd91e5da51e75180dbfc7324b320c75d6c17302d508d3ca7acd0`
- dependencyDigests: `{"lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506": "aa65157504ad75ff10a7cc30de0f6043feefdca540ce9932396128c235c7798d"}`
- passages: flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context), flemish-permit-government-decree-2015/p-1f971b702be55614b33177a4 (cited), flemish-permit-government-decree-2015/p-7d1698d4893cc97fd2612452 (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (context), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum R53B question 15 (version from 3 November 2026): where the discharge of dewatering water is classified in rubric 3.8, its acute impact on surface water is calculated with the VMM Wezertool for rubric 53.2 dewatering above 2,500 m³ per day and for class 1 or 2 discharges from rubric 53.5 dewatering above 1,000 m³ per day; if such a dewatering lasts longer than six months the chronic impact is also calculated; the expected concentrations of annex 2C hazardous substances above the test values are stated per discharge point","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1f971b702be55614b33177a4","versionId":"1552759","versionStart":"2026-11-03","quote":"Vermeld minstens de te verwachten concentraties aan gevaarlijke stoffen van bijlage 2C bij titel II van het VLAREM die worden geloosd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1f971b702be55614b33177a4","versionId":"1552759","versionStart":"2026-11-03","quote":"Bereken de acute impact (toetsing MAC-MKN) op het oppervlaktewater met de Wezertool in de volgende gevallen:\n- bij lozingen van bemalingswater afkomstig van bemalingen ingedeeld in de rubriek 53.2 met een maximaal debiet van meer dan 2.500 m³/d;\n- bij klasse 1 of klasse 2 lozingen van bemalingswater afkomstig van bemalingen ingedeeld in de rubriek 53.5 met een maximaal debiet van meer dan 1000 m3/d."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1f971b702be55614b33177a4","versionId":"1552759","versionStart":"2026-11-03","quote":"Als in bovenstaande gevallen de bemaling langer dan 6 maanden duurt, wordt bijkomend ook de chronische impact (toetsing jaargemiddelde norm – JG-MKN) berekend met de Wezertool."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1f971b702be55614b33177a4","versionId":"1552759","versionStart":"2026-11-03","quote":"Bij de directe of indirecte lozing van bemalingswater, ingedeeld in klasse 1 of 2, die kan resulteren in een achteruitgang van de toestand van het ontvangende oppervlaktewaterlichaam, wordt aangetoond dat voldaan wordt aan de voorwaarden voor een toegestane achteruitgang van de toestand van het ontvangende oppervlaktewaterlichaam volgens artikel 1.7.2.5.4, §4, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 (waterwetboek)."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"nee. Vul vraag 12 in en ga vervolgens naar vraag 16 in geval van een permanente bemaling."}],"actor":{"text":"Applicant or notifier for a discharge of dewatering water classified in rubric 3.8.","evidenceIds":["e1","e5"]},"action":{"text":"States expected hazardous-substance concentrations and, above the flow thresholds, adds a Wezertool impact assessment.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Question 15 is answered only where the discharge is classified in rubric 3.8 (question 11 answered yes); an unclassified discharge goes to question 12 instead.","evidenceIds":["e5","e6"]},{"text":"Rubric 53.2 dewatering discharging more than 2,500 m³/d, or class 1 or 2 discharges from rubric 53.5 dewatering above 1,000 m³/d.","evidenceIds":["e2"]},{"text":"A class 1 or 2 discharge that may deteriorate the receiving water body must show the conditions for permitted deterioration under art. 1.7.2.5.4 § 4 of the Water Code are met.","evidenceIds":["e4"]}],"timing":[{"text":"Chronic impact is added when the dewatering lasts longer than six months.","evidenceIds":["e3"]}],"quantities":[{"text":"2,500 m³/d (53.2) and 1,000 m³/d (53.5).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The Wezertool, the Water Code article and the classification of the discharge were not checked. The thresholds are form requirements for the file, not discharge limits.","LR5 improvement 2026-12-24: the question is limited to discharges classified in rubric 3.8.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506","evidenceIds":["e6"],"note":"That record holds the question whether the discharge is classified in rubric 3.8."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds question 15 of addendum R53B, with the flow limits for the Wezertool. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9357d3ca-2b90-4708-91bf-53b088598a04

- inputSha256: `850eeafa373a49d92ca2460911fc5095d826549433e71d3b6d2a7358ab548f2d`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-76849167ca202f83d6c86e9e (context), flemish-permit-government-decree-2015/p-9f4c4da3c6656edeb33363b6 (cited), flemish-permit-government-decree-2015/p-740e8953309035019e1cdb5e (cited), flemish-permit-government-decree-2015/p-ff03da5f38063fdd9f952554 (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-60fe2b56aaa37f10dac36447 (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-ae27f9f84c4f58008ac03cef (cited), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-bc5a3b6907b37eb83303e94a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9357d3ca-2b90-4708-91bf-53b088598a04","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum B25a questions 22-28 (version from 1 December 2025): the form sizes the infiltration facility at a minimum of 33 litres per m² of draining surface Z and a minimum area of 8% of Z (Z divided by 12.5), requires a groundwater-level measurement and at least three infiltration tests when Z exceeds 1000 m² and the facility is deeper than 50 cm, asks for justification of an underground facility, and where infiltration is technically impossible and Z exceeds 1000 m² requires a buffer of at least 43 litres per m² with a maximum discharge of 5 l/s/ha","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Het volume van de infiltratievoorziening bedraagt minimaal 33 liter per m² afwaterende oppervlakte Z, berekend in vraag 21.\nDe oppervlakte van de infiltratievoorziening bedraagt minimaal 8 procent van de afwaterende oppervlakte Z, berekend in vraag 21. Om de minimale oppervlakte te berekenen, deelt u oppervlakte Z door 12,5."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Als de afwaterende oppervlakte Z, berekend in vraag 21, groter dan 1000 vierkante meter is, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Infiltratievoorzieningen worden bovengronds aangelegd, tenzij u gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-740e8953309035019e1cdb5e","versionId":"1534814","versionStart":"2025-12-01","quote":"U moet een buffervoorziening plaatsen waarvan het maximale lozingsdebiet 5 l/s/ha bedraagt van de in rekening te brengen afwaterende oppervlakte Z. Het volume van de buffervoorziening bedraagt minimaal 43 liter per m² afwaterende oppervlakte Z."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-740e8953309035019e1cdb5e","versionId":"1534814","versionStart":"2025-12-01","quote":"U hebt aangegeven dat u om technische redenen geen infiltratievoorziening kunt plaatsen en dat de afwaterende oppervlakte groter dan 1000 m² is."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Als uw voorziening het minimale volume of de minimale oppervlakte, vermeld in vraag 23, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft."},{"id":"e7","sourceId":"flemish-permit-annexes-ministerial-amendment-2025-11-21","passageId":"p-ae27f9f84c4f58008ac03cef","quote":"Op vergunningsaanvragen die zijn ingediend vóór 1 december 2025, zijn de bijlagen bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals van kracht op 30 november 2025, van toepassing."}],"actor":{"text":"Applicant or notifier of acts subject to the Rainwater Regulation 2023 who must provide an infiltration or buffer facility.","evidenceIds":["e1","e5"]},"action":{"text":"Dimensions the infiltration facility (or, where infiltration is technically impossible above 1000 m², the buffer facility) and justifies deviations in an attached document.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Groundwater-level measurement and at least three infiltration tests when Z > 1000 m² and depth > 50 cm.","evidenceIds":["e2"]},{"text":"Underground construction only with a reasoned demonstration that it is unavoidable.","evidenceIds":["e3"]}],"exceptions":[{"text":"A smaller facility may be proposed with reasons showing sufficient buffer and infiltration capacity.","evidenceIds":["e6"]}],"quantities":[{"text":"Infiltration: at least 33 l/m² of Z and 8% of Z. Buffer: at least 43 l/m² of Z with a maximum discharge of 5 l/s/ha.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The binding sizing rules are arts. 8 and 9 of the Rainwater Regulation 2023, recorded from the regulation itself in lk-67c68819-9177-47c4-a7f1-f42e255d3157, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d and lk-40b5938b-1243-48cf-b897-09b963cab401. The form's figures match them, with two differences. Art. 9 requires the buffer facility where the draining surface is 1000 m² or more ('groter dan of gelijk is aan 1000 vierkante meter'), while the form says larger than 1000 m². And arts. 8 and 9 contain no option of a smaller facility with reasons (form questions 24 and 28); the regulation's own route for deviating is an exception granted by the competent authority on a reasoned request under art. 12. The regulation is the legal instrument where they differ. Art. 8 § 1 also leaves out properties whose cadastral parcels are together smaller than 120 m², which these form questions do not repeat. The draining surface Z is calculated in earlier questions of the form that were not all part of this batch.","A display in Flie could at most reproduce the company's own design figures; it must not compute or claim compliance of a design.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","The binding sizing rules are arts. 8 and 9 of the Rainwater Regulation 2023, which are in another research batch and were only read as context here (they match the form's figures, except that art. 9 requires the buffer facility from a counted surface 'groter dan of gelijk aan 1000 vierkante meter', where the form says 'groter dan 1000 m²'; the article governs). The draining surface Z is calculated in earlier questions of the form that were not all part of this batch."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e4","e7"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 that holds addendum B25a. Under Art. 8 of the Ministerial Decree of 21 November 2025, permit applications filed before 1 December 2025 keep the earlier annexes. The sizing rules in Arts. 8 and 9 of the Rainwater Regulation 2023 are older, and the earlier form may have asked the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-97593bd2-9af9-49e3-bf11-6beece4b87f2

- inputSha256: `0f77d6486342c4740e7246d8877748f68456c58c5ba33a17bd61815f1c59090c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (cited), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited), flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-97593bd2-9af9-49e3-bf11-6beece4b87f2","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R53B questions 9-10 (version from 3 November 2026): the file for a temporary or permanent dewatering states, where water is returned underground, the minimum flow to be returned and its quality and, where water is put to use, how and for what; an applicant who wants to use the VLAREM II adjustment options on the quality of returned water, on the duty to return water, on useful use of water from parcels with expected groundwater pollution or on the hours in which water may be made available adds the study, evidence or hindrance measures the form names and a Q2 request for adjustment of the sectoral conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Specificeer het debiet dat u minimaal beoogt weer in de ondergrond te brengen, en de kwaliteit van het bemalingswater."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het bemalingswater zal worden teruggebracht en de verwachte kwaliteit van het bemalingswater (gestaafd met analyses), een beschrijving van de omgeving van de retourzone en de verwachte effecten van de retour (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het bemalingswater dat weer in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, van titel II van VLAREM met betrekking tot de verplichting om bemalingswater weer in de ondergrond te brengen, moet ook een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot het nuttige gebruik van bemalingswater, afkomstig van percelen waar verontreiniging in het grondwater wordt verwacht, voegt u bewijsstukken toe waaruit blijkt dat de kwaliteit van het bemalingswater geschikt is voor nuttig gebruik."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot de uren waarin het bemalingswater ter beschikking mag worden gesteld, duidt u welke maatregelen genomen worden om de hinder te beperken."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1e1387f6ab0fb476f20e5e6d","versionId":"1552759","versionStart":"2026-11-03","quote":"weer in de ondergrond brengen. Vul vraag 8 en 9 in.\nnuttige aanwending van bemalingswater. Vul vraag 10 in."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Beschrijf hoe en waarvoor het bemalingswater nuttig aangewend zal worden."}],"actor":{"text":"Applicant or notifier for a temporary (rubric 53.2) or permanent (rubric 53.5) dewatering.","evidenceIds":["e1","e7"]},"action":{"text":"Describes the return of dewatering water underground and its useful use, and adds the required study, evidence and Q2 request when deviating from the VLAREM II sectoral conditions.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Question 9 only where water is returned underground; question 10 only where it is put to use.","evidenceIds":["e6","e8"]},{"text":"Neither question is asked for a test dewatering (rubric 53.1.1°).","evidenceIds":["e7"]},{"text":"Quality deviation for returned water: study with quality of the aquifer and of the water, the surroundings and expected effects, proposed quality norms and, where relevant, an analysis and monitoring protocol.","evidenceIds":["e2"]},{"text":"Useful use of water from parcels with expected groundwater pollution: evidence that the quality is suitable.","evidenceIds":["e4"]},{"text":"Deviation on the hours water may be made available: measures to limit hindrance.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The VLAREM II articles referred to (5.53.6.1.3 §§ 2-3 and 5.53.6.1/1.3 §§ 3-4) are covered by existing propositions from batch P1-090 (for example lk-864c8646-c0df-43cf-a00f-48977a8401b6); this proposition records only what the file must contain to ask for an adjustment.","LR5 improvement 2026-12-24: the two questions are limited to the dewaterings that must answer them, and the quote on the content of the study is extended.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e8"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds questions 9 and 10 of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The adjustment options in VLAREM II section 5.53.6.1 have their own start, not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c

- inputSha256: `3453b9bb2d2a2b73ee67fba40b10772091525c17dad29d1643ea8f4b6c1433ab`
- dependencyDigests: `{"lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd": "fe024807e451dc194919051393b0a7a4e9e9481619b6908be5b9bd70ef2e0919"}`
- passages: flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (context), flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (cited), flemish-permit-government-decree-2015/p-1f971b702be55614b33177a4 (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (context), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R53B questions 13 and 14 (version from 3 November 2026): for a discharge of dewatering water classified in rubric 3.8 the file lists each discharge point with Lambert coordinates, receiving medium and requested maximum daily flow; for a discharge into the public sewer it gives the reference of any Aquafin sanitation contract, and a Q2 request is added to use the adjustment option of VLAREM II art. 5.53.6.1.3 § 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8ceb41955f3238539e2dced1","versionId":"1552759","versionStart":"2026-11-03","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter, te rekenen vanaf de locatie waar de bemalingspomp staat. Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §5, van titel II van VLAREM, moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8ceb41955f3238539e2dced1","versionId":"1552759","versionStart":"2026-11-03","quote":"O3 13 Als u voor de lozing van bemalingswater over een saneringscontract met Aquafin beschikt, geef dan het referentienummer op (zie punt 8. Kennisgeving van het contract)."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8ceb41955f3238539e2dced1","versionId":"1552759","versionStart":"2026-11-03","quote":"Druk de coördinaten uit in Lambertcoördinaten.\nBij medium waarin geloosd wordt vermeldt u oppervlaktewater, kunstmatige afvoerweg voor hemelwater, het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, openbare riolering of andere."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8ceb41955f3238539e2dced1","versionId":"1552759","versionStart":"2026-11-03","quote":"aangevraagd maximaal dagdebiet (m³/dag)"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1e1387f6ab0fb476f20e5e6d","versionId":"1552759","versionStart":"2026-11-03","quote":"lozing in de openbare riolering. Vul vraag 11, 12 en 13 in."}],"actor":{"text":"Applicant or notifier for a dewatering whose water is discharged.","evidenceIds":["e1","e7"]},"action":{"text":"State the discharge points and the sanitation contract in the file, and add the Q2 request when the adjustment is sought.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Discharge points (question 14) only where the discharge is classified in rubric 3.8.","evidenceIds":["e6"]},{"text":"Aquafin contract reference (question 13) only for a discharge into the public sewer and only if such a contract exists.","evidenceIds":["e7","e2"]},{"text":"Q2 request for adjustment of the sectoral conditions only when the option of art. 5.53.6.1.3 § 5 is used.","evidenceIds":["e1"]}],"quantities":[{"text":"Per discharge point: the requested maximum daily flow in m³ per day.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form also restates the ban of VLAREM II art. 5.53.6.1.3 § 5 on discharging into the public sewer when a rainwater drain or surface water can be reached within 200 m. That ban is not claimed here: lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd holds it. VLAREM II is stricter than the form suggests: discharge into the public sewer is allowed only if no other way is possible under the best available techniques.","Flie could hold discharge points and coordinates for a site as the company's own record; whether a drain is reachable is a technical judgement Flie should not make.","LR5 improvement 2026-12-24: the record now states only what the file must contain; the ban on discharging into the sewer is left to the VLAREM II record, and the discharge points are limited to rubric 3.8.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd","evidenceIds":["e1"],"note":"That record holds the ban and the adjustment option of VLAREM II."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e5"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds questions 13 and 14 of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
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

### flemish-rainwater-decree-2023 p-7f7c3c0f6cd4cf1c1043fac6 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 3. ( 02/10/2023 - ... )
Deze verordening bevat bepalingen over:
1° het omgaan met hemelwater en de scheiding van hemelwater en afvalwater;
2° het gebruik van hemelwater;
3° de infiltratie, buffering en lozing van hemelwater afkomstig van verhardingen en overdekte constructies.
```

### flemish-rainwater-decree-2023 p-ee8b8648599b4ed5b6bd6ebb (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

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

### flemish-rainwater-decree-2023 p-b3b325da54cf5b29399eb0f7 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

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

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-18dc1643-adc0-430d-93fb-4587b50b8433, lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-18dc1643-adc0-430d-93fb-4587b50b8433, lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-09ea4aa7-ed48-443a-baf9-a782fb419b48, lk-18dc1643-adc0-430d-93fb-4587b50b8433, lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e, lk-d2a99271-c504-44ba-baf7-724a0c5115a6)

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

### flemish-rainwater-decree-2023 p-e3688f1408c29b7fd82ba8d4 (context by lk-18dc1643-adc0-430d-93fb-4587b50b8433)

```text
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 16.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 13.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 14.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 17.
Heft op 05/07/2013 Besluit van de Vlaamse Regering houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater 18.
Inhoud
Het besluit van de Vlaamse Regering van 5 juli 2013 houdende vaststelling van een gewestelijke stedenbouwkundige verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozing van afvalwater en hemelwater, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016 en 26 april 2019, wordt opgeheven.
```

### flemish-permit-government-decree-2015 p-7d1698d4893cc97fd2612452 (context by lk-1cc7208b-0c66-46c5-bc27-59950387edfb, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e)

```text
Bij diepte put geeft u de diepte van de peilput ten opzichte van het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Bij top van de filter en basis van de filter geeft u de diepte ten opzichte van het maaiveld.
Geef aan of het een nieuwe peilput betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een peilput.
peilputten
naam: naam:
X-coördinaat
Y-coördinaat
diepte put (m)
aantal filters
watervoerende laag (HCOV, per filter)
top van de filter (m) (per filter)
basis van de filter (m) (per filter)
3 17 Als het aanleggen en/of monitoren van peilputten verplicht is vanwege sectorale of bijzondere voorwaarden, geef dan de aanvullende gegevens van de peilputten.
U kunt hiervoor de onderstaande tabel gebruiken.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam gebruikt u dezelfde naam als in vraag 16.
Conform bijlage 5.53.1 van titel II van het VLAREM voegt u een boorverslag en putschema toe als de put al geboord is. De gegevens die hierop te vinden zijn, hoeven niet bijkomend in de tabel te worden opgenomen.
peilputten
naam: naam:
```

### flemish-permit-government-decree-2015 p-cd3b0dc342eb58dc77ccffc2 (cited by lk-1cc7208b-0c66-46c5-bc27-59950387edfb)

```text
nummer op het uitvoeringsplan
(verwachte) datum aanleg
(verwachte) boorfirma
boorverslag ja nee ja nee
putschema ja nee ja nee
18 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?
De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid.
ja. Voeg de volgende documenten bij het formulier:
een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;
een technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven.
nee
Addendum R54 Kunstmatige aanvulling van grondwater
Voeg de gegevens als bijlage R54 bij het formulier, tenzij anders vermeld.
OS 1 Vul de gegevens van de kunstmatige aanvulling van grondwater in.
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM. Als de infiltratie gebeurt in de onverzadigde zone, vult u hier “A000 Onbepaald” in.
Bij benaming put of infiltratievoorziening gebruikt u dezelfde naam als op het uitvoeringsplan.
benaming put of infiltratievoorziening bestaand / nieuw / verandering / (gedeeltelijke) stopzetting watervoe-rende laag (HCOV) maximaal aangevuld debiet (m³/dag) maximaal aangevuld debiet (m³/jaar) diepte put of infiltratievoorziening ten opzichte van het maaiveld (m)
2 Als de kunstmatige aanvulling ingedeeld is in de indelingsrubrieken 54.a) 2° of 54.a) 3° of 54.b), voeg dan als bijlage RH bij het formulier een hydrogeologische studie, zoals beschreven in addendum RH.
3 Beschrijf de kunstmatige aanvulling.
Vermeld daarbij de volgende gegevens:
```

### flemish-permit-government-decree-2015 p-fc63f370024689ea734e31c6 (context by lk-1cc7208b-0c66-46c5-bc27-59950387edfb)

```text
de infiltratietechniek;
de periodes waarin de kunstmatige aanvulling zal plaatsvinden (als dat relevant is);
de herkomst en de kwaliteit van het water dat in de ondergrond zal worden ingebracht;
de apparatuur of middelen voor de meting van de hoeveelheid water die ingebracht is als kunstmatige aanvulling;
het peilputtenmeetnet voor de opvolging van:
- het grondwaterpeil;
- de grondwaterkwaliteit;
- de invloed op de bovengrondse eigendommen.
Voeg ter verduidelijking een plan toe van het peilputtenmeetnet.
4 Beschrijf de potentiële effecten van de kunstmatige aanvulling van grondwater op het watersysteem, en de maatregelen die genomen worden om de impact te beperken.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.54.4, §1, van titel II van VLAREM met betrekking tot de kwaliteit van het in de ondergrond gebrachte water, voegt u een studie toe waarin de effecten van het in de ondergrond gebrachte water op de omgeving beschreven worden. De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het water zal worden teruggebracht en de verwachte kwaliteit van het water dat in de ondergrond zal worden gebracht (gestaafd met analyses), een beschrijving van de omgeving van de aanvulzone en de verwachte effecten van de aanvulling (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het water dat in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol, voor zover dat afwijkt van de sectorale voorwaarden. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag gevoegd worden.
Addendum R55 Boringen
Voeg de gegevens als bijlage R55 bij het formulier.
OS3 1 Vul de gegevens van de boringen in.
Als er op verschillende dieptes wordt geboord, vult u voor elke diepte een andere kolom in. De eenheid van de diepte is meter onder het maaiveld.
Geef aan of het een nieuwe boring betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een boring.
boringen
diepte (m)
aantal
nummer(s) op uitvoeringsplan
```

### flemish-permit-government-decree-2015 p-a45a7b0b7bebea39aa2e4355 (context by lk-1cc7208b-0c66-46c5-bc27-59950387edfb)

```text
nee. Ga naar vraag 12.
11 Verklaar dat de grondwaterwinning verenigbaar is met de bestemmingsvoorschriften.
OS3
12 Als het aanleggen en/of monitoren van peilputten verplicht is vanwege sectorale of bijzondere voorwaarden, vul dan de basisgegevens van de peilputten in.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Druk de coördinaten uit in Lambertcoördinaten.
Bij diepte put geeft u de diepte van de peilput ten opzichte van het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Bij top van de filter en basis van de filter geeft u de diepte ten opzichte van het maaiveld.
Geef aan of het een nieuwe peilput betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een peilput.
peilputten
naam: naam:
X-coördinaat
Y-coördinaat
diepte put (m)
aantal filters
watervoerende laag (HCOV, per filter)
top van de filter (m) (per filter)
basis van de filter (m) (per filter)
3 13 Als het aanleggen en/of monitoren van peilputten verplicht is vanwege sectorale of bijzondere voorwaarden, geef dan de aanvullende gegevens van de peilputten.
```

### flemish-permit-government-decree-2015 p-9866069a63e559d5b7a456a5 (cited by lk-1cc7208b-0c66-46c5-bc27-59950387edfb, lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c)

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

### flemish-permit-government-decree-2015 p-ad48a4af4c997e9ac0b3dca8 (cited by lk-1cc7208b-0c66-46c5-bc27-59950387edfb, lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c)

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

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-883972d4fd90e42815fdae35 (context by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd, lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
1. Algemeen
Sinds 1 januari 2022 moeten alle niet-residentiële gebouwen en eenheden binnen de vijf jaar na het verlijden van de akte voor overdracht in volle eigendom, het vestigen of overdragen van een recht van opstal of van een erfpacht, voldoen aan vier energetische renovatiemaatregelen (i.e. dakisolatie, beglazing, centrale warmte-opwekkers voor ruimteverwarming en koelinstallaties). Bijkomend moet een minimale energieprestatie behaald worden binnen de vijf jaar na het verlijden van de authentieke akte. De invulling van deze verplichting verschilt voor kleine en grote niet-residentiële gebouw(eenheden). Kleine niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen met een akte verleden vanaf 1 januari 2022 moeten daarnaast ook een energieprestatielabel C halen. Kleine niet-residentiële eenheden in gebouwen die niet in totaliteit worden overgedragen vanaf 1 januari 2023, moeten binnen vijf jaar na overdracht minimaal energieprestatielabel D behalen. Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%.
Bijkomend treedt vanaf 1 januari 2023 de renovatieverplichting voor residentiële gebouwen in werking. De residentiële gebouwen die notarieel worden overgedragen in volle eigendom of waarop een vestiging of overdracht gebeurt van een recht van opstal of van een erfpacht, moeten binnen de vijf jaar na het verlijden van de akte minimaal energieprestatielabel D behalen.
Deze omzendbrief geeft meer duiding bij de draagwijdte van het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen. De renovatieverplichting voor residentiële gebouwen treedt vanaf 1 januari 2023 in werking. Vanaf die datum wordt Omzendbrief OMG/VEKA 2021/1 van 17 december 2021 opgeheven.
2. Toepassingsgebied
Deze omzendbrief is van toepassing op alle gebouwen en gebouweenheden die tot het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen behoren.
Wat betreft de instanties behorende tot de Vlaamse overheid en instanties waarop de Vlaamse overheid controle uitoefent, kan het gaan om gebouwen of gebouweenheden van:
- De Vlaamse overheid
o Het Vlaams Parlement en autonome diensten onder toezicht van het Vlaams Parlement
o De Vlaamse Regering
o De Vlaamse administratie, zoals bepaald in artikel I.3, 2° van het Bestuursdecreet
o Provinciegouverneurs en arrondissementscommissarissen
o De Vlaamse openbare instellingen opgesomd in artikel I.3, 4° van het Bestuursdecreet
o De Vlaamse adviesorganen zoals bepaald in artikel I.3, 3° van het Bestuursdecreet
o De Vlaamse administratieve rechtscolleges
- De lokale overheden
o Gemeenten
o Districten
o Provincies
o Openbare centra voor maatschappelijk welzijn
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-e5d0a6be45e5193416b10c54 (cited by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd, lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
o Samenwerkingsvormen
o Intergemeentelijke onderwijsverenigingen
o Welzijnsverenigingen
o Autonome verzorgingsinstellingen
o Verzelfstandigde agentschappen opgericht door een provincie of gemeente
o Polders en wateringen
o Besturen van erkende kerk- of geloofsgemeenschappen van erkende erediensten
- Andere instellingen met een publieke taak die voldoen aan al de kenmerken vermeld in artikel I.3, 6° van het Bestuursdecreet.
3. Onderwerp
In artikel 9.3.1 en artikel 9.3.4 van het Energiebesluit wordt het toepassingsgebied van de renovatieverplichtingen voor residentiële gebouwen en niet-residentiële gebouwen omschreven als “het verlijden van de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht”. Deze Omzendbrief handelt over de draagwijdte van de begrippen ‘recht van opstal’ en ‘erfpacht’ binnen het toepassingsgebied van de renovatieverplichting voor residentiële gebouwen en niet-residentiële gebouwen. Daarnaast wordt ook meer duiding gegeven hoe omgegaan moet worden met de renovatieverplichting voor niet-residentiële gebouwen in geval van een ‘partiële splitsing’. Voor de ‘fusie’, ‘overneming’ en ‘splitsing’ wordt in het Energiedecreet al omschreven dat deze buiten het toepassingsgebied van de renovatieverplichting vallen.
3.1 Recht van opstal en erfpacht
Bij het nieuw vestigen van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid tussen verschillende partijen, valt het residentieel of niet-residentieel gebouw of de gebouweenheid binnen het toepassingsgebied van de renovatieverplichting.
Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting.
Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting. Artikel 9.3.1 en 9.3.4 van het Energiebesluit bepalen namelijk dat bij het “vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht” het gebouw binnen het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen valt. Een verlenging van een bestaand(e) recht van opstal of erfpacht kan hierbij niet beschouwd worden als het “vestigen” van een recht van opstal of erfpacht. Op deze wijze wordt ook vermeden dat gebouwen die geen overgang van de zakelijke rechten van de ene partij naar de andere partij doormaken, onderworpen worden aan een renovatieverplichting.
3.2 Partiële splitsing
Een splitsing wordt door het Energiedecreet uitgesloten van het toepassingsgebied van de renovatieverplichting. De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen gelijkgesteld aan een splitsing. Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort.
4. Inwerkingtreding
Deze omzendbrief heeft uitwerking met ingang van 1 januari 2023.
```

### flemish-residential-renovation-obligation p-f7f1919a72f37e78fd552c6f (cited by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd, lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
In een beperkt aantal gevallen van overdracht van volle eigendom van een residentieel gebouw tussen natuurlijke personen is de renovatieverplichting niet van toepassing:
als in het kader van echtscheiding of de beëindiging van een (al dan niet wettelijke) samenwoning er een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen al eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen renovatieverplichting.
in geval van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom, tussen natuurlijke personen die allen al eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, is er geen renovatieverplichting.
Echter, als er al een renovatieverplichting van toepassing was op het overgedragen residentieel gebouw, dan blijft die gelden.
De bovenstaande twee uitzonderingen zijn niet van toepassing bij overdracht in volle eigendom van niet-residentiële gebouwen of bij overdracht in volle eigendom tussen rechtspersonen. Daarvoor geldt de renovatieverplichting wél.
Overdracht van opstalrecht
of erfpacht aan
een derde partij
Renovatie-
verplichting
geldt wel Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt.
Verlenging van opstalrecht
of erfpacht Renovatie-
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
```

### flemish-residential-renovation-obligation p-dd45628cdc4da693260935df (cited by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd, lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel:
een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 5-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
als de ene erfgenaam de andere uitkoopt, spreken we niet meer van ‘erfenis’. Bekijk dan de andere types overdracht. Bij een overdracht in volle eigendom, geldt de renovatieverplichting.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
```

### flemish-residential-renovation-obligation p-35d1243f066e3dcfd751ce15 (context by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd)

```text
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Informatieverplichting voor verkoper en notaris
Iedereen die een residentieel gebouw met slechte energieprestatie (label E of F) in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
Indien er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Zodra de residentiële gebouweenheid die u huurt, verkocht wordt, zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor residentiële gebouwen geen verplichtingen in voor huurders.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ) en na het vestigen van erfpacht of opstalrecht, geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
Hierin wordt een onderscheid gemaakt voor het boetebedrag tussen residentiële en niet-residentiële gebouwen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met 200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5.000 euro.
```

### flemish-nonresidential-renovation-obligation p-8631ffa049d7bd30de2feea5 (cited by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd, lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel, een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 6-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
```

### flemish-nonresidential-renovation-obligation p-0b622a04a81e93b2c3818fe5 (cited by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd, lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Bijzondere situaties
Wat als er slechts één niet-residentiële gebouweenheid in een gebouw verkocht wordt?
De renovatieverplichting blijft beperkt tot de onderdelen van de gebouweenheid (open definitie) die overgedragen worden.
Renovatiemaatregelen worden om praktische en bouwtechnische redenen echter eerder op gebouwniveau genomen dan op gebouweenheidsniveau. Bijvoorbeeld: het plaatsen van dakisolatie of het vervangen van een collectieve verwarmingsinstallatie.
Minimaal maatregelenpakket
Voor het minimale maatregelenpakket betekent dit dat de gebouweenheden die niet overgedragen worden en de collectieve delen (vb. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) niet aan de renovatieverplichting voor niet-residentiële gebouwen moeten voldoen.
Minimaal energielabel
Voor het minimale energielabel betekent dat:
Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling.
Eenheden die samen een volledig niet-residentieel gebouw vormen én in totaliteit overgedragen worden, moeten aan het minimale energielabel of het minimale aandeel hernieuwbare energie voldoen.
Wat als er ook andere dan niet-residentiële gebouweenheden (vb. industrie) voorkomen?
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-25f2682e-c6a2-4bea-b9ec-75eff4c366fd)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-permit-government-decree-2015 p-1e1387f6ab0fb476f20e5e6d (cited by lk-2f057a14-ad03-4f80-b323-e5e89264c686, lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c)

```text
weer in de ondergrond brengen. Vul vraag 8 en 9 in.
nuttige aanwending van bemalingswater. Vul vraag 10 in.
lozing in oppervlaktewater of in een kunstmatige afvoerweg voor hemelwater. Vul vraag 11 en 12 in.
lozing in de openbare riolering. Vul vraag 11, 12 en 13 in.
OS3
8 Vul de gegevens in over de plaats waar het bemalingswater weer in de ondergrond wordt gebracht.
Vul een nieuwe kolom in per plaats.
Bij naam mag u een vrij te kiezen naam invullen.
Bij locatie beschrijft u de plaats waar het bemalingswater weer in de ondergrond wordt gebracht.
Bij type vermeldt u retourput, infiltratie of ander type van weer in de ondergrond brengen.
Bij maximale diepte geeft u het diepste punt op van de plaats waar het bemalingswater weer in de ondergrond wordt gebracht ten opzichte van het maaiveld.
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Geef aan of het een nieuwe plaats betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een plaats.
plaats waar het bemalingswater weer in de ondergrond wordt gebracht
naam: naam: naam: naam:
locatie
type
maximale diepte (m)
watervoerende laag (HCOV)
3
```

### flemish-permit-government-decree-2015 p-bf41269b50a6c999837ff4ac (cited by lk-2f057a14-ad03-4f80-b323-e5e89264c686, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c)

```text
9 Geef een beschrijving van het weer in de ondergrond brengen van bemalingswater.
Specificeer het debiet dat u minimaal beoogt weer in de ondergrond te brengen, en de kwaliteit van het bemalingswater. Geef, als dat relevant is, een beschrijving van de zuiveringsinstallatie en vermeld het verwijderingsrendement als dat bekend is.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, of van artikel 5.53.6.1/1.3, §3, van titel II van VLAREM met betrekking tot de kwaliteit van het weer in de ondergrond gebrachte bemalingswater, voegt u een studie toe waarin de effecten van het weer in de ondergrond gebrachte bemalingswater op de omgeving beschreven worden. De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het bemalingswater zal worden teruggebracht en de verwachte kwaliteit van het bemalingswater (gestaafd met analyses), een beschrijving van de omgeving van de retourzone en de verwachte effecten van de retour (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het bemalingswater dat weer in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, van titel II van VLAREM met betrekking tot de verplichting om bemalingswater weer in de ondergrond te brengen, moet ook een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
3
10 Beschrijf hoe en waarvoor het bemalingswater nuttig aangewend zal worden.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot het nuttige gebruik van bemalingswater, afkomstig van percelen waar verontreiniging in het grondwater wordt verwacht, voegt u bewijsstukken toe waaruit blijkt dat de kwaliteit van het bemalingswater geschikt is voor nuttig gebruik.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot de uren waarin het bemalingswater ter beschikking mag worden gesteld, duidt u welke maatregelen genomen worden om de hinder te beperken.
Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
OS3 11 Is de lozing van bemalingswater ingedeeld in de indelingsrubriek 3.8?
ja. Duid bij de eerste vraag het vierde hokje ‘bij een lozing van bemalingswater (indelingsrubriek 3.8)’ aan en ga vervolgens naar vraag 16 in geval van een permanente bemaling.
nee. Vul vraag 12 in en ga vervolgens naar vraag 16 in geval van een permanente bemaling.
3
12 Geef aan waarom de lozing van bemalingswater niet ingedeeld is in indelingsrubriek 3.8.
In alle vermelde mogelijkheden mag het bemalingswater eerst behandeld worden in een afvalwaterzuiveringsinstallatie.
De vermelde mogelijkheden zijn de uitzonderingen, zoals opgenomen in de rubriek 3.8 van bijlage 1 van titel II van het VLAREM.
Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM.
Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM, en het lozingsdebiet is maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden.
Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden.
Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling is nodig voor de aanleg van lijninfrastructuur met openbaar karakter.
```

### flemish-permit-government-decree-2015 p-8ceb41955f3238539e2dced1 (cited by lk-2f057a14-ad03-4f80-b323-e5e89264c686, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c)

```text
Motiveer bijkomend.
Voeg bijvoorbeeld analyseresultaten toe als die beschikbaar zijn. Geef een beschrijving van de lozing. Verduidelijk hier bijvoorbeeld waarin het bemalingswater geloosd wordt (welke openbare riolering, kunstmatige afvoerweg hemelwater, oppervlaktewater …). Gebruik dezelfde namen die u bij het overzicht van de bemalingseenheden hebt ingevuld.
Geef daarbij ook een beschrijving van de eventuele zuiveringsinstallatie als die al bekend is.
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter, te rekenen vanaf de locatie waar de bemalingspomp staat. Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §5, van titel II van VLAREM, moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
O3 13 Als u voor de lozing van bemalingswater over een saneringscontract met Aquafin beschikt, geef dan het referentienummer op (zie punt 8. Kennisgeving van het contract).
OS3
14 Geef een overzicht van de lozingspunten.
Vul een nieuwe kolom in per lozingspunt.
Bij naam mag u een vrij te kiezen naam invullen.
Druk de coördinaten uit in Lambertcoördinaten.
Bij medium waarin geloosd wordt vermeldt u oppervlaktewater, kunstmatige afvoerweg voor hemelwater, het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, openbare riolering of andere.
Bij benaming riolering/oppervlaktewater vermeldt u naargelang het geval de straat waar de riolering zich bevindt, of de naam van het oppervlaktewater.
Geef aan of het een nieuw lozingspunt betreft, een bestaand waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een lozingspunt.
lozingspunten
naam: naam: naam: naam:
X-coördinaat
Y-coördinaat
medium waarin wordt geloosd
benaming riolering/waterloop
aangevraagd maximaal dagdebiet (m³/dag)
```

### flemish-residential-renovation-obligation p-5bada4b7a72658ea28c8fb03 (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
Type overdracht
Renovatie-
verplichting? Toelichting
verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom
Renovatie-
verplichting
geldt wel
Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.
Het maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen. Ook als slechts een bepaald percentage in volle eigendom wordt overgedragen, is de renovatieverplichting van toepassing.
Het maakt niet uit over welk type transactie het gaat: een schenking, ruil, verkoop,… Van zodra er overdracht is van volle eigendom via notariële authentieke akte, treedt de renovatieverplichting in werking.
Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing.
Enkel voor residentiële gebouwen is een specifieke uitzondering voorzien op de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom tussen natuurlijke personen in geval van scheiding, beëindiging van samenwoning en een specifieke vorm van uit onverdeeldheid treden.
verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom bij
echtscheiding, beëindiging
van samenwoning of
uit onverdeeldheid treden Renovatie-
verplichting
geldt niet
```

### flemish-nonresidential-renovation-obligation p-c2f308e27cda6bcac8716eac (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
verplichting
geldt niet Bij akten met een declaratieve werking geldt de renovatieverplichting niet
Verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom
Renovatie-
verplichting
geldt wel
Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.
Het maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen. Ook als slechts een bepaald percentage in volle eigendom wordt overgedragen, is de renovatieverplichting van toepassing.
Het maakt niet uit over welk type transactie het gaat: een schenking, ruil, verkoop, uit onverdeeldheid treden of ander type. Van zodra er overdracht is van volle eigendom via notariële authentieke akte, treedt de renovatieverplichting in werking.
Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing.
Enkel voor residentiële gebouwen is een specifieke uitzondering voorzien op de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom tussen natuurlijke personen in geval van scheiding, beëindiging van samenwoning en een specifieke vorm van uit onverdeeldheid treden.
Overdracht van opstalrecht
of erfpacht aan
een derde partij
Renovatie-
verplichting
geldt wel Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt.
Verlenging van opstalrecht
of erfpacht Renovatie-
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-3d78a705446151c2c4ea14da (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
In afwijking van artikel 9.3.4 zijn residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is een residentieel gebouw dat een beschermd monument is, stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.4.
In afwijking van artikel 9.3.4 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan de wijze waarop aangetoond wordt dat het residentieel gebouw valt onder de uitzonderingen, vermeld in het eerste tot en met vierde lid, nader regelen.
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-2f745f2c-a366-4144-b4f2-6d6b7b03a721)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-permit-government-decree-2015 p-f502453b0b7e5f00cb55615d (cited by lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c)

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

### flemish-permit-government-decree-2015 p-5a19a08ff843ac755c309566 (context by lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc)

```text
De maximale verlaging van het grondwaterpeil is de beoogde verlaging van het grondwaterpeil. Bij verpomping vanuit een verzamelput vult u hier het afslagpeil van de pomp in. Die geeft u weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de rubrieken 53.5.1°, 53.5.3° en 53.11.1° vult u een nettodebiet in, voor de rubrieken 53.5.2° en 53.11.2° vult u een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
indelingsrubriek
ook ingedeeld in 53.11
OS3 4 Definieerde u meerdere bemalingseenheden?
ja. Ga naar vraag 5.
nee. Ga naar vraag 6.
OS3
5 Vul de maximale bemalingsdebieten in per watervoerende laag (HCOV).
Gebruik een kolom per watervoerende laag én per indelingsrubriek.
```

### flemish-permit-government-decree-2015 p-4c1f84f6cbdfd12e5ce64fdd (cited by lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2, lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c)

```text
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de rubrieken 53.1.1°, 53.2, 53.5.1°, 53.5.3° en 53.11.1° vult u een nettodebiet in, voor de rubrieken 53.5.2° en 53.11.2° vult u een brutodebiet in. Het jaardebiet is het debiet per kalenderjaar, behalve voor de rubrieken 53.1.1° en 53.2. Bij de rubrieken 53.1.1° en 53.2 gebruikt u het volume per IIOA.
watervoerende lagen
HCOV: HCOV: HCOV: HCOV:
indelingsrubriek
maximaal dagdebiet m³/dag m³/dag m³/dag m³/dag
maximaal jaardebiet (permanente bemalingen) m³/jaar m³/jaar m³/jaar m³/jaar
maximaal volume per IIOA (proef- en tijdelijke bemalingen) m³ m³ m³ m³
3
6 Geef een beschrijving van de bemaling.
Pas de bemalingscascade toe en beschrijf ze. Beschrijf de maatregelen, met inbegrip van de beste beschikbare technieken, die worden ingezet om de effecten op de omgeving te voorkomen of te beperken. Baseer u hiervoor in voorkomend geval op de resultaten van de debiet-, peilmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere en sectorale vergunningsvoorwaarden van de bestaande vergunning.
Onderbouw het aangevraagde debiet en de aangevraagde maximale verlaging van het grondwaterpeil en geef aan op welke wijze die werden berekend. Geef aan wat er met de bemaling wordt beoogd en gedurende welke periode de bemaling wordt uitgevoerd. De onderbouwing van het gevraagde debiet en de verlaging van het grondwaterpeil bevat minstens de berekeningswijze.
Bepaal het zettingsrisico. Het zettingsrisico wordt bepaald op basis van de berekende invloedstraal en de aanwezigheid van zettingsgevoelige gronden, constructies … binnen de invloedstraal. Als een zettingsrisico bestaat, moet een berekening toegevoegd worden.
Bevinden er zich binnen de invloedstraal verdrogingsgevoelige elementen? Bepaal de verwachte verlaging van het grondwaterpeil ter plaatse.
Gebeurt de bemaling in (mogelijk) verzilt gebied? Bepaal het risico op verstoring van het contactvlak tussen zoet en zout grondwater.
Geef aan of de bemalingsfilters of onttrekkingspunten hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel waar verontreiniging in het grondwater verwacht kan worden (zie artikel 5.53.6.1.6 van titel II van het VLAREM).
Bepaal het effect van de bemaling op de bekende bodemverontreinigingen binnen de invloedstraal.
Elke berekening vermeldt de gebruikte formule, aannames en variabele parameters. Als een bemalingsnota of rekennota is opgemaakt, moet die toegevoegd worden.
OS3 7 Wat gebeurt er met het bemalingswater?
U kunt een of meer hokjes aankruisen.
```

### flemish-rainwater-decree-2023 p-1f66fb89900e310db76464ab (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
Artikel 1. ( 02/10/2023 - ... )
Dit besluit wordt aangehaald als: de Hemelwaterverordening van 2023.
```

### flemish-rainwater-decree-2023 p-74c699d55b97d636f784c199 (cited by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-rainwater-decree-2023 p-85c7c8de13fcf7dbe9bfb1d7 (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

```text
Hoofdstuk 2. Toepassingsgebied (... - ...)
```

### flemish-rainwater-decree-2023 p-10df3a5c3d9334df2a754865 (context by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e)

```text
Artikel 2(Definities)
Voorliggende verordening voorziet volgende definities:
1° aftappunt
Deze definitie wordt overgenomen uit de huidige Hemelwaterverordening van 2013.
2° afvalwater
In de definitie van afvalwater wordt verwezen naar de definitie die opgenomen is in VLAREM. Deze luidt:
"- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen;"
Op deze manier kan er nooit een verschil zijn tussen afvalwater zoals beschouwd in VLAREM en voorliggende hemelwaterverordening.
3° buffervoorziening
De definitie van buffervoorziening wordt beperkt verfijnd in vergelijking met de hemelwaterverordening van 2013 om dit meer af te stemmen op de realiteit.
Tijdens het openbaar onderzoek werd de vraag gesteld wanneer een noodoverlaat niet relevant zou zijn. Een mogelijkheid tot overloop, in welke vorm ook, zou steeds aanwezig moeten zijn.
"Indien relevant" laat maatwerk toe. Een noodoverlaat is een fysische constructie zoals een buis. Maar een andere aanleg kan er ook uit bestaan dat de constructie bovengronds overloopt zonder dat er schade te verwachten is, waarbij er dus geen specifieke aanleg van een noodoverlaat nodig is.
4° groendak
Een groendak wordt gedefinieerd als een dak waar het water opgeslagen wordt onder of in de afwerkingslaag en waarbij de afwerkingslaag uit een vegetatielaag bestaat.
Niet eender welk groendak bevat voldoende hemelwaterbuffercapaciteit om als waterberging te fungeren. In praktijk wordt een `groendak' soms gebruikt om aan de hemelwaterbuffering en hergebruik onderuit te komen blijkt - eerder vanuit het economisch dan van het ecologisch of waterbergend principe. Echter, ook daken met een lage buffercapaciteit zijn te beschouwen als groendaken.
In de definitie wordt dan ook geen minimale opvangcapaciteit voorzien, wel in de inhoudelijke bepaling waar de de in rekening te brengen afwaterende oppervlakte berekend wordt. Regelgevende elementen, zoals de opvangcapaciteit van een groendak, dienen niet opgenomen te worden in de definities.
5° hemelwater
Deze definitie stemt overeen met de definitie, gehanteerd in de Hemelwaterverordening van 2013.
6° hemelwaterput
Aan de definities is een definitie van een hemelwaterput toegevoegd aangezien deze ontbrak bij de definities van de hemelwaterverordening van 2013.
```

### flemish-rainwater-decree-2023 p-56e2e3be5445b3e86ee7e848 (cited by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-rainwater-decree-2023 p-c4c217994722083135499f52 (cited by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-rainwater-decree-2023 p-0e2b826da31c506156d875fb (cited by lk-45146358-23e0-40cc-ad6a-a7ae8603c83e, lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-rainwater-decree-2023 p-c8a47cc8e4e4852933e7840c (context by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-rainwater-decree-2023 p-da557c0e46e3344e6ad37b43 (cited by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-rainwater-decree-2023 p-23e3f63568f9f8939ad78680 (context by lk-64bda19d-db4b-4e80-b55f-9c710b10de4e)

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

### flemish-permit-government-decree-2015 p-1f971b702be55614b33177a4 (cited by lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-d1e6c969-e8e8-4461-8b9c-0a19970c4f5c)

```text
3 15 Geef een beschrijving van de lozing.
Bespreek de effecten van de lozing op het ontvangende oppervlaktewater/riolering.
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter, te rekenen vanaf de locatie waar de bemalingspomp staat. Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §5, van titel II van VLAREM, moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
Vermeld de karakteristieken van het geloosde bemalingswater per lozingspunt. Baseer u daarvoor op analyses, als die bekend zijn, en op het vooronderzoek. Geef, indien relevant, een beschrijving van de zuiveringsinstallatie en vermeld, indien bekend, het verwijderingsrendement.
Gebruik dezelfde namen als in vraag 14.
Vermeld minstens de te verwachten concentraties aan gevaarlijke stoffen van bijlage 2C bij titel II van het VLAREM die worden geloosd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM. Als er geen indelingscriteria gelden voor een gevaarlijke stof, wordt die gevaarlijke stof vermeld als ze relevant is voor het geloosde bemalingswater.
Als er bijzondere lozingsvoorwaarden noodzakelijk zijn, moet een verzoek tot bijstelling van de bijzondere milieuvoorwaarden als bijlage Q bij deze aanvraag gevoegd worden. Bereken de acute impact (toetsing MAC-MKN) op het oppervlaktewater met de Wezertool in de volgende gevallen:
- bij lozingen van bemalingswater afkomstig van bemalingen ingedeeld in de rubriek 53.2 met een maximaal debiet van meer dan 2.500 m³/d;
- bij klasse 1 of klasse 2 lozingen van bemalingswater afkomstig van bemalingen ingedeeld in de rubriek 53.5 met een maximaal debiet van meer dan 1000 m3/d.
Als in bovenstaande gevallen de bemaling langer dan 6 maanden duurt, wordt bijkomend ook de chronische impact (toetsing jaargemiddelde norm – JG-MKN) berekend met de Wezertool.
Als u een impactbeoordeling voor de lozing van het bemalingswater hebt uitgevoerd, voegt u de volgende documenten toe:
- het resultaat van de ingevulde rekentool (zowel Excel- als pdf-bestand) https://vmm.vlaanderen.be/diensten-producten/impactbeoordeling-bedrijfsafvalwater. Bij afwijking tussen de twee documenten geldt de pdf;
- het databankrapport stroomopwaartse concentratie;
- het databankrapport evaluatie halen doelstellingen einde waterlichaam indien van toepassing.
Bij de directe of indirecte lozing van bemalingswater, ingedeeld in klasse 1 of 2, die kan resulteren in een achteruitgang van de toestand van het ontvangende oppervlaktewaterlichaam, wordt aangetoond dat voldaan wordt aan de voorwaarden voor een toegestane achteruitgang van de toestand van het ontvangende oppervlaktewaterlichaam volgens artikel 1.7.2.5.4, §4, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 (waterwetboek). Voor meer info wordt verwezen naar de handleiding - Handelingskader voor de directe of indirecte lozing van bemalingswater in oppervlaktewater https://omgeving.vlaanderen.be/nl/lozen-van-bemalingswater-vlarem-ii-rubriek-38
OS3 16 Als het aanleggen en/of monitoren van peilputten verplicht is vanwege sectorale of bijzondere voorwaarden, vul dan de basisgegevens van de peilputten in.
U hoeft deze gegevens niet in te vullen voor de peilput(ten) die alleen gebruikt worden voor de sturing van de bemalingspompen (overeenkomstig artikel 5.53.6.1/1.2 van titel II van het VLAREM).
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam mag u een vrij te kiezen naam invullen.
Druk de coördinaten uit in Lambertcoördinaten.
```

### flemish-permit-government-decree-2015 p-76849167ca202f83d6c86e9e (context by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Oppervlakte T is drie keer oppervlakte QU als oppervlakte R kleiner is dan of gelijk is aan oppervlakte S.
m². Dat is oppervlakte T.
19 Wat is de som van oppervlakte GN, QN en T, vermeld in vraag 16 en 18?
m². Dat is oppervlakte X.
20 Betreft het een project met nieuwe of opnieuw aan te leggen publiek toegankelijke wegen, waarvoor geen verkavelingsaanvraag ingediend hoeft te worden?
ja. Als het een project met nieuwe of opnieuw aan te leggen publiek toegankelijke wegen betreft, vermeerder dan de afwaterende oppervlakte X met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein.
Oppervlakte Y is de som van (het aantal bebouwbare percelen maal 80 m²) en oppervlakte X.
aantal bebouwbare percelen
m². Dat is oppervlakte Y.
nee. Oppervlakte X is gelijk aan oppervlakte Y.
21 Voorziet u in een grotere hemelwaterput dan vereist is door de verordening en in een groter gebruik van het hemelwater in de hemelwaterput dan normaal?
ja. De in rekening te brengen afwaterende oppervlakte Y (voor de bepaling van de afmetingen van de infiltratie- of buffervoorziening) wordt volgens u verminderd naar m². Dat is oppervlakte Z. Neem de motivering daarvoor op in een document dat u bij dit formulier voegt.
nee. Oppervlakte Z is gelijk aan oppervlakte Y.
```

### flemish-permit-government-decree-2015 p-9f4c4da3c6656edeb33363b6 (cited by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Afmetingen van de infiltratie- en buffervoorziening
22 Kunt u om technische redenen geen infiltratievoorziening plaatsen?
ja. Licht die technische redenen toe in een document dat u bij dit formulier voegt. Als de afwaterende oppervlakte Z groter is dan 1000 m², gaat u naar vraag 27. Anders gaat u naar opmerking 29.
nee. Ga naar vraag 23.
23 Hoeveel bedragen volgens de verordening het minimale buffervolume en de minimale oppervlakte van de infiltratievoorziening?
Het volume van de infiltratievoorziening bedraagt minimaal 33 liter per m² afwaterende oppervlakte Z, berekend in vraag 21.
De oppervlakte van de infiltratievoorziening bedraagt minimaal 8 procent van de afwaterende oppervlakte Z, berekend in vraag 21. Om de minimale oppervlakte te berekenen, deelt u oppervlakte Z door 12,5.
liter
m²
24 Hoeveel bedragen het buffervolume en de oppervlakte van de infiltratievoorziening die u gaat plaatsen?
Het buffervolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit metingen blijkt dat dit anders is.
Als uw voorziening het minimale volume of de minimale oppervlakte, vermeld in vraag 23, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft. Neem die motivering op in een document dat u bij dit formulier voegt.
liter
m²
25 Hoeveel bedraagt de diepte van de infiltratievoorziening die u gaat plaatsen?
Als de afwaterende oppervlakte Z, berekend in vraag 21, groter dan 1000 vierkante meter is, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is.
Neem de metingen op in een document dat u bij dit formulier voegt.
centimeter
26 Wordt de infiltratievoorziening bovengronds aangelegd?
Infiltratievoorzieningen worden bovengronds aangelegd, tenzij u gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is.
```

### flemish-permit-government-decree-2015 p-740e8953309035019e1cdb5e (cited by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
ja. Ga naar opmerking 29.
nee. Neem de motivering op in een document dat u bij dit formulier voegt. Ga naar opmerking 29.
27 Hoeveel bedragen volgens de verordening het maximale lozingsdebiet en het minimale volume van de buffervoorziening?
U hebt aangegeven dat u om technische redenen geen infiltratievoorziening kunt plaatsen en dat de afwaterende oppervlakte groter dan 1000 m² is. U moet een buffervoorziening plaatsen waarvan het maximale lozingsdebiet 5 l/s/ha bedraagt van de in rekening te brengen afwaterende oppervlakte Z. Het volume van de buffervoorziening bedraagt minimaal 43 liter per m² afwaterende oppervlakte Z.
maximaal lozingsdebiet liter/seconde
minimaal volume liter
28 Hoeveel bedraagt het volume van de buffervoorziening die u gaat plaatsen?
Als uw voorziening het minimale buffervolume, vermeld in vraag 27, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffercapaciteit heeft. Neem die motivering op in een document dat u bij dit formulier voegt.
liter
29 Opmerking over collectieve voorzieningen
Als u, met toepassing van artikel 11 van de gewestelijke Hemelwaterverordening, ervoor kiest om aan de verplichtingen gedeeltelijk of volledig collectief te voldoen, moet u dat afdoende aantonen. Motiveer in een apart document welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9 van de verordening.
```

### flemish-permit-government-decree-2015 p-ff03da5f38063fdd9f952554 (context by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Uitzonderingen op de verplichtingen van de verordening
30 Vraagt u een uitzondering op de verplichtingen van de verordening?
Op uw gemotiveerd verzoek kan de bevoegde overheid bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van de verordening als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is. De bevoegde overheid houdt daarbij rekening met de wettelijke bepalingen rond de watertoets.
ja. Neem de motivering waarom u een uitzondering aanvraagt, op in een document dat u bij dit formulier voegt.
nee
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-60fe2b56aaa37f10dac36447 (context by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Artikel 7. ( 01/12/2025 - ... )
Bijlage 20 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 10 februari 2017 en het laatst gewijzigd bij het ministerieel besluit van 30 september 2024, wordt vervangen door bijlage 6, die bij dit besluit is gevoegd.
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-ae27f9f84c4f58008ac03cef (cited by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Artikel 8. ( 01/12/2025 - ... )
Op vergunningsaanvragen die zijn ingediend vóór 1 december 2025, zijn de bijlagen bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals van kracht op 30 november 2025, van toepassing.
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-bc5a3b6907b37eb83303e94a (context by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Artikel 9. ( 01/12/2025 - ... )
Dit besluit treedt in werking op 1 december 2025.
BIJLAGE 1 ( 01/12/2025 - ... )
Vervanging van bijlage 1 bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning
Aanvraag van een omgevingsvergunning voor:
- stedenbouwkundige handelingen
- de exploitatie van een ingedeelde inrichting of activiteit
- kleinhandelsactiviteiten
- vegetatiewijzigingen
OV-01-20251201
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
Met dit formulier kunt u een vergunning aanvragen voor de uitvoering van stedenbouwkundige handelingen, voor kleinhandelsactiviteiten of voor vegetatiewijzigingen.
Bij de exploitatie van een ingedeelde inrichting of activiteit van klasse 1 of 2 kunt u met dit formulier een vergunning aanvragen voor:
de exploitatie van een nieuwe ingedeelde inrichting of activiteit;
de hernieuwing van een vergunning voor de exploitatie van een bestaande ingedeelde inrichting of activiteit;
een verandering van de exploitatie van een ingedeelde inrichting of activiteit;
de exploitatie van een uitsluitend tijdelijk ingedeelde inrichting of activiteit;
de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door een aanvulling of wijziging van de indelingslijst.
U kunt met dit formulier ook een vergunning aanvragen voor:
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

