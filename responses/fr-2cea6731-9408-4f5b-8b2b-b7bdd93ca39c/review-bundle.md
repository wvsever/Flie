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
  "seconds": 16.0,
  "detail": "run by the remote factory executor at c16adbd8005fa28cf8ff841ef5b8da1711afac76"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.0,
  "detail": "run by the remote factory executor at c16adbd8005fa28cf8ff841ef5b8da1711afac76"
 }
]
```

## lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d

- inputSha256: `3223ae64b7718368b0db970347cc2cf75b368c8f4f8505f32cdfa92ae3bb30b2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (cited), flemish-vlarem-ii-1995/p-7ee5286c659bd263c4a4e843 (cited), flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (context), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (cited), flemish-vlarem-ii-1995/p-c8eb700680193220d0870d35 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-e517171b6597abbe70e9f07e (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d84b8e628dc600f92183834c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5db11d8d594b93ed784f2803 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d","kind":"obligation","title":"VLAREM II art. 5.53.3.2 § 1 (chapter 5.53, classified groundwater extractions, version from 6 October 2024): unless the environmental permit states otherwise, the measuring device of a groundwater extraction is a Woltman vane or screw meter, a dynamic turbine meter, an electromagnetic meter, an ultrasonic meter or a combined meter of these types in one housing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e134a9e5c214bd1d237095e7","versionStart":"2024-10-06","quote":"ART. 5.53.3.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ee5286c659bd263c4a4e843","versionStart":"2024-10-06","quote":"§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:\n1° een vleugelradmeter of meter met schroef van het Woltman type;\n2° een dynamische turbinemeter;\n3° een elektromagnetische meter;\n4° een ultrasone meter;\n5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64c0d467e1dd4c0c24f6dcdb","versionStart":"2024-10-06","quote":"In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-d84b8e628dc600f92183834c","versionStart":"2024-10-06","quote":"2° paragraaf 2 wordt opgeheven."}],"actor":{"text":"Operator of a groundwater extraction classified under rubric 53 that must be fitted with a measuring device (art. 5.53.3.1).","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Uses as measuring device a Woltman-type vane or screw meter, a dynamic turbine meter, an electromagnetic meter, an ultrasonic meter, or a combined meter that combines these types in one housing.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to installations of rubric 53 of the classification list (chapter 5.53, art. 5.53.1.1 § 1) that must have a measuring device under art. 5.53.3.1: a groundwater extraction, unless it is operated only by a hand, foot or nose pump; by derogation from art. 5.53.3.1, drainages of subrubric 53.3 need no measuring device (art. 5.53.6.1/2.3).","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation or activity may provide otherwise.","evidenceIds":["e2"]},{"text":"No measuring device is required for a groundwater extraction operated only by a hand, foot or nose pump (art. 5.53.3.1).","evidenceIds":["e4"]},{"text":"By derogation from art. 5.53.3.1, the obligation to provide a measuring device does not apply to drainages of subrubric 53.3 of the classification list (art. 5.53.6.1/2.3, version from 6 October 2024; that exemption is stated on its own in lk-440f909f-6cb9-4470-8f39-052bc6265508).","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 6 October 2024; from that date art. 19 of the Flemish Government decree of 21 June 2024 inserted the permit clause in § 1 and repealed § 2.","evidenceIds":["e1","e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.3.2 and 5.53.3.3 in their versions from 6 October 2024 and arts. 5.53.1.1 and 5.53.3.1 in their versions from 26 November 2022 and art. 5.53.6.1/2.3 in its version from 6 October 2024, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text and permit conditions were not checked. Special rules for particular subrubrics (for example art. 5.53.6.2.4 on extractions pumping in several directions) are not stated.","Art. 5.53.3.2 § 2 is shown only as '...' in the archived VLAREM II copies; it was repealed by art. 19, 2° of the Flemish Government decree of 21 June 2024 (Codex version from 6 October 2024; the Belgian Official Gazette publication was not checked). The requirements on what every meter must measure and how it is installed (art. 5.53.3.3 § 2) are in lk-ad220bef-ecc8-4694-83ad-5763ff18a250.","LR5 improvement 2026-12-25: split from the compound record lk-5330707d-f3f9-4867-adaf-19901f1f3faf; this record states art. 5.53.3.2 § 1 (permitted meter types, with the permit exception). Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: added the art. 5.53.6.1/2.3 exemption of subrubric 53.3 drainages from the art. 5.53.3.1 measuring device to the scope condition and the exceptions. Recorded that § 2 was repealed by art. 19, 2° of the decree of 21 June 2024.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5330707d-f3f9-4867-adaf-19901f1f3faf","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.3.2 § 1 (meter types)."}]}
```

## lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7

- inputSha256: `b4f6641d4c679b9eb3ffb9e02c7a8cf389781e970326f7f20c6736270ec0ce89`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (context), flemish-vlarem-ii-1995/p-f1f4d7ddbbcae6c739923629 (cited), flemish-vlarem-ii-1995/p-ae3701476f7e79e5faa5231a (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7","kind":"obligation","title":"VLAREM II art. 5.16.1.3, second paragraph (chapter 5.16 on the handling of gases, rubric 16 installations, version from 1 March 2009): for pressure equipment or assemblies with an EC declaration of conformity, the legal provisions on marking and labelling must continue to be observed after entry into service","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"ART. 5.16.1.3. (vanaf 2009-03-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."}],"actor":{"text":"Operator of an installation of rubric 16 of the classification list (chapter 5.16) with pressure equipment or assemblies that have an EC declaration of conformity. The paragraph is worded impersonally and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Keeps observing the legal provisions on marking and labelling also after the equipment is put into service.","evidenceIds":["e1"]},"conditions":[{"text":"Pressure equipment or assemblies with an EC declaration of conformity, in an installation within chapter 5.16 (rubric 16, art. 5.16.1.1 § 1).","evidenceIds":["e1","e3"]}],"timing":[{"text":"After entry into service ('ook na de inbedrijfstelling'). Article version from 1 March 2009.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.16.1.3 in its version from 1 March 2009 and art. 5.16.1.1 in its version from 1 June 2015, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows art. 5.16.1.3 with the same wording and version. The authentic Belgian Official Gazette text, the VLAREM I wording of rubric 16 and the federal pressure-equipment legislation behind the EC declaration and CE marking were not read. Empty arrays are not findings of absence. No executable rule.","The marking and labelling provisions themselves are not in VLAREM II and were not read. The presumption of compliance of the first paragraph is lk-a814782d-cd94-4505-a67d-c786b488b955; the parallel rule for section 5.17.3 is in art. 5.17.3.1.3 (lk-b9f30594-a877-43e6-8e2d-10d16d05c425).","LR5 improvement 2026-12-25: split from lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e by paragraph: the second paragraph is a continuing marking and labelling duty, separate from the presumption of the first paragraph. Article, chapter scope and version named. Quotations re-checked against the archived text.","Research proposition, not validated. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.1.3, second paragraph (marking and labelling after entry into service)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e2","e1"],"note":"Start of the archived version of art. 5.16.1.3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461

- inputSha256: `dd33f3945d2990c00b3c896e86e1b626201af0cd7ad36ed40aff1310647e3e68`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (cited), flemish-vlarem-ii-1995/p-2d72fa730f31273990bc64b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461","kind":"definition","title":"VLAREM II art. 4.2.1.2, second paragraph, third sentence (chapter 4.2 on discharges of waste water, version from 8 April 2025): for a dewatering of rubric 53.5 needed to make or keep possible the use or operation of constructions or sites already built, the environmental permit or the acknowledgement of the notification may set a method to determine, when a mixed stream of dewatering water and unpolluted rainwater is discharged, the share of both streams in the total daily and annual flow and the emission limit values","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"ART. 4.2.1.2. (vanaf 2025-04-08)"}],"actor":{"text":"The authority granting the environmental permit or acknowledging the notification of a rubric 53.5 dewatering; the operator of that dewatering is bound by the method once set.","evidenceIds":["e3"]},"action":{"text":"May set, in the environmental permit or in the acknowledgement of the notification, a method to determine the share of the dewatering water and of the rainwater not in contact with polluting substances in the total daily and annual flow of a mixed discharge, and the emission limit values.","evidenceIds":["e3"]},"conditions":[{"text":"Only for a dewatering of rubric 53.5 of the classification list that is necessary to make or keep possible the use or operation of constructions or sites already built, discharging a mixed stream of dewatering water and unpolluted rainwater.","evidenceIds":["e3"]},{"text":"Chapter 4.2 applies, among other discharges, to the discharge of dewatering water mentioned in rubric 3.8 (listed with industrial waste water and cooling water of rubrics 3.4, 3.5 and 3.7) (art. 4.2.1.1).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article versions from 8 April 2025.","evidenceIds":["e1","e4"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 4.2.1.1 and 4.2.1.2 in their versions from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both articles with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text, the VLAREM I wording of rubrics 3.8 and 53.5 and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The general rule that such a mixture counts entirely as dewatering water, and the permit's power to set limits by stream ratio, are in lk-d9494604-7e0b-434d-a710-812badd21ebe. The text does not say what applies where no method is set, nor what the method must contain beyond the shares of both streams and the emission limit values.","LR5 improvement 2026-12-25: split from lk-f519654b-f34b-43ee-9451-8083497ceba6 by sentence: the rubric 53.5 apportioning method is a power of the permit or the acknowledgement of the notification for one kind of dewatering, recorded separately from the deeming rule. Quotations re-checked against the archived text.","Research proposition, not validated. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f519654b-f34b-43ee-9451-8083497ceba6","evidenceIds":["e3"],"note":"Atomic successor: art. 4.2.1.2, second paragraph, third sentence (rubric 53.5 apportioning method in the permit or notification acknowledgement)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e4","e3"],"note":"Start of the archived version of art. 4.2.1.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ad220bef-ecc8-4694-83ad-5763ff18a250

- inputSha256: `c3642121f71388e39f8f7941fed48082b5bed50e08f4e91aa59f593220882611`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-1995/p-5829ddef002ea86939b960f7 (cited), flemish-vlarem-ii-1995/p-8b2349def96e30da584c932b (context), flemish-vlarem-ii-1995/p-380d3c87ca72fe574fc7b03a (cited), flemish-vlarem-ii-1995/p-15e1b946640b58900f7538e3 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (context), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (cited), flemish-vlarem-ii-1995/p-c8eb700680193220d0870d35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad220bef-ecc8-4694-83ad-5763ff18a250","kind":"obligation","title":"VLAREM II art. 5.53.3.3 § 2 (chapter 5.53, classified groundwater extractions, version from 6 October 2024): every meter measures and totalises the volume of water flowing through, the total volume can easily be read on site, and the meter is placed and connected so that all water flowing through is measured","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5829ddef002ea86939b960f7","versionStart":"2024-10-06","quote":"ART. 5.53.3.3. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-380d3c87ca72fe574fc7b03a","versionStart":"2024-10-06","quote":"§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64c0d467e1dd4c0c24f6dcdb","versionStart":"2024-10-06","quote":"In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst."}],"actor":{"text":"Operator of a groundwater extraction classified under rubric 53 that must be fitted with a measuring device (art. 5.53.3.1).","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Ensures that every meter measures and totalises the volume of water flowing through, that the total volume can easily be read at the place of measurement, and that the meter is placed and connected so that all water flowing through is measured, in particular where the measurement needs electricity.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to installations of rubric 53 of the classification list (chapter 5.53, art. 5.53.1.1 § 1) that must have a measuring device under art. 5.53.3.1: a groundwater extraction, unless it is operated only by a hand, foot or nose pump; by derogation from art. 5.53.3.1, drainages of subrubric 53.3 need no measuring device (art. 5.53.6.1/2.3).","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"No measuring device is required for a groundwater extraction operated only by a hand, foot or nose pump (art. 5.53.3.1).","evidenceIds":["e4"]},{"text":"By derogation from art. 5.53.3.1, the obligation to provide a measuring device does not apply to drainages of subrubric 53.3 of the classification list (art. 5.53.6.1/2.3, version from 6 October 2024; that exemption is stated on its own in lk-440f909f-6cb9-4470-8f39-052bc6265508).","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.3.2 and 5.53.3.3 in their versions from 6 October 2024 and arts. 5.53.1.1 and 5.53.3.1 in their versions from 26 November 2022 and art. 5.53.6.1/2.3 in its version from 6 October 2024, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text and permit conditions were not checked. Special rules for particular subrubrics (for example art. 5.53.6.2.4 on extractions pumping in several directions) are not stated.","The last sentence of § 2 allows the supervising officials to seal the possibility of switching off, resetting or otherwise changing the indicated volume; it is a power of those officials and is not stated as a duty of the operator. Paragraph 2 contains no 'unless the permit states otherwise' clause of its own. The other paragraphs of art. 5.53.3.3 (technical file, safe reading, recalibration, removal and replacement, sealing, register) are not stated. The permitted meter types (art. 5.53.3.2 § 1) are in lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d.","LR5 improvement 2026-12-25: split from the compound record lk-5330707d-f3f9-4867-adaf-19901f1f3faf; this record states art. 5.53.3.3 § 2 (measurement, totalisation and on-site reading). Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: added the art. 5.53.6.1/2.3 exemption of subrubric 53.3 drainages from the art. 5.53.3.1 measuring device to the scope condition and the exceptions.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5330707d-f3f9-4867-adaf-19901f1f3faf","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.3.3 § 2 (meter function)."}]}
```

## lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10

- inputSha256: `96aa4f411da32bfc8d58fc58d3756a4530070ca783f40e9f168b26226eca554d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-68ca1dfd2e8d66f27330c037 (cited), flemish-vlarem-ii-1995/p-d3f9e0a5bf0e10eb91aef969 (cited), flemish-vlarem-ii-1995/p-24c934246efdd847667575d5 (cited), flemish-vlarem-ii-1995/p-d03b634d01b0d16ad2f819b9 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-1995/p-f56c4d71e20a7ddb7a5234b2 (context), flemish-vlarem-ii-1995/p-f5c36cd1fcec142f7ef44543 (cited), flemish-vlarem-ii-1995/p-0e9db84cb237e9642be7e03e (context), flemish-vlarem-ii-1995/p-c3abc7ad3902d7fc9b3b6fa4 (context), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (cited), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (context), flemish-vlarem-ii-1995/p-291f901eb8866f8f2efb11ff (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-38a7810f60b05bad2e4408fa (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd80f0ade0773ec46a574d8a (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bf2a3d108e46d82c59dbecac (context), flemish-vlarem-ii-1995/p-dd80d0b977ea1a66a5b73c85 (context), flemish-vlarem-ii-1995/p-e4b39dd5f777c1d214d91bc8 (cited), flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10","kind":"obligation","title":"VLAREM II art. 5.2.4.6.1, §§ 1 and 2 (section 5.2.4, landfills; installations of rubrics 2.3.6 and 2.4.4): the landfill operator carries out a control and supervision programme in the operation and aftercare phases, whose control procedures check at least waste acceptance, the landfill processes, the environmental protection systems and the permit conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de processen op de stortplaats naar wens verlopen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-24c934246efdd847667575d5","versionStart":"2008-05-21","quote":"§ 2. De exploitant van een stortplaats voert in de exploitatie- en nazorgfase een controle- en toezichtprogramma uit, als verder bepaald."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5c36cd1fcec142f7ef44543","quote":"Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c608d367eeaccc16ad48542e","quote":"[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-68ca1dfd2e8d66f27330c037","versionStart":"2008-05-21","quote":"ART. 5.2.4.6.1. (vanaf 2008-05-21)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd80f0ade0773ec46a574d8a","quote":"5.2.4.6.1. (21/05/2008 - ...)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:"}],"actor":{"text":"Operator (exploitant) of a landfill under section 5.2.4 of VLAREM II, which applies to installations of rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1).","evidenceIds":["e6","e7","e8"]},"action":{"text":"Carries out a control and supervision programme in the operation and aftercare phases, as further laid down in subsection 5.2.4.6. Under § 1 the control procedures of that subsection are the minimum needed to check that the waste is accepted for disposal in line with the criteria for the landfill class concerned, that the processes on the landfill run as intended, that the environmental protection systems work fully as expected and that the permit conditions for the landfill are met.","evidenceIds":["e6","e1","e2","e3","e4","e5","e9"]},"conditions":[{"text":"Landfill within section 5.2.4 (installations of rubric 2.3.6 or 2.4.4 of the classification list, art. 5.2.4.0.1).","evidenceIds":["e7","e8"]}],"timing":[{"text":"During the operation phase and the aftercare phase of the landfill.","evidenceIds":["e6","e9"]},{"text":"Art. 5.2.4.6.1 in the version from 21 May 2008, listed with no end date in the Codex copy of 13 December 2026 (21/05/2008 - ...); art. 5.2.4.0.1 in the version from 20 September 2013.","evidenceIds":["e10","e11","e7"]},{"text":"Art. 5.2.4.0.3 (version from 23 February 2017) holds transitional provisions, among them rules for landfills permitted before 16 July 2001; their effect on the control and supervision programme was not assessed.","evidenceIds":["e12"]}],"limitations":["Paragraph 1 sets out what the control procedures of subsection 5.2.4.6 must at least check and imposes no duty by itself; the duty to carry out the programme is in § 2. The procedures themselves are in the further articles of subsection 5.2.4.6 (from art. 5.2.4.6.2), which were not read for this record. Paragraphs 3 (notifying significant adverse environmental effects and following the corrective measures decided by the supervising authority) and 4 (analyses by a recognised laboratory) are not stated here.","Whether the transitional provisions of art. 5.2.4.0.3 still limit the control and supervision programme for any landfill was not assessed.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts, the permit and the wording of rubrics 2.3.6 and 2.4.4 of the classification list were not read.","LR5 improvement 2026-12-25: the actor (landfill operator, § 2), the operation and aftercare phases, the section scope (art. 5.2.4.0.1), the transitional article and the dated version check were added; § 1 is now stated as the minimum content of the programme, not as a duty of an unnamed party.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c

- inputSha256: `e3a50eac9f940e836f166bdc97be589bcfc97b1466df8339340d86ced575727d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-481470b23c2c3003af4328e0 (context), flemish-vlarem-ii-1995/p-d552c45d03d3b6d875316c0a (cited), flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-8338d6c5bf7e885f921630eb (context), flemish-vlarem-ii-1995/p-6a66051fed10cef1619dca2e (cited), flemish-vlarem-ii-1995/p-f6bdfd88eced5cdfa1908858 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-782ce479f1ad7ea19f0ab8f4 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-e7fb8ed43c6d5f0885c7a6f8 (context), flemish-vlarem-ii-1995/p-0d99a9b0ea761f5340d79af9 (context), flemish-vlarem-ii-1995/p-9e36bb5ba682e445a3b4b41e (cited), flemish-vlarem-ii-1995/p-dd581538131ff379102787c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c","kind":"obligation","title":"VLAREM II art. 5.9.8.3, § 3 (chapter 5.9, animal installations of sub-rubrics 9.1 to 9.9 and attached manure stores of sub-rubric 28.2): the animal manure produced is disposed of in an ecologically responsible way in accordance with the decree of 22 December 2006 on the protection of water against nitrate pollution from agricultural sources and its implementing decrees","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d552c45d03d3b6d875316c0a","versionStart":"2009-03-01","quote":"§ 3. De geproduceerde dierlijke mest dient overeenkomstig het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen en zijn uitvoeringsbesluiten afgezet op een ecologisch verantwoorde wijze."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a66051fed10cef1619dca2e","quote":"HOOFDSTUK 5.9. DIEREN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-782ce479f1ad7ea19f0ab8f4","quote":"5.9.8.3. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e36bb5ba682e445a3b4b41e","versionStart":"2009-03-01","quote":"ART. 5.9.8.3. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of an installation within chapter 5.9 of VLAREM II (art. 5.9.1.1); § 3 is worded passively and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Disposes of the animal manure produced in an ecologically responsible way, in accordance with the decree of 22 December 2006 on the protection of water against nitrate pollution from agricultural sources and its implementing decrees.","evidenceIds":["e1"]},"conditions":[{"text":"Installation within chapter 5.9 (animals) of VLAREM II: installations of sub-rubrics 9.1 to 9.9 of the classification list and the animal-manure stores of sub-rubric 28.2 attached to them (art. 5.9.1.1).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 5.9.8.3 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); art. 5.9.1.1 in the version from 26 November 2022.","evidenceIds":["e5","e4","e2"]}],"limitations":["The substantive disposal rules are those of the decree of 22 December 2006 and its implementing decrees, which are not archived here; what ecologically responsible disposal requires under them remains UNKNOWN. Art. 5.9.8.3, § 1 (spreading or storage within the installation outside the storage spaces) is a separate rule; § 2 is shown only as '...' in the archived text.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts, the permit and the wording of the sub-rubrics of the classification list were not read.","LR5 improvement 2026-12-25: the article, the scope of chapter 5.9 (art. 5.9.1.1) and the dated version check were added, the actor was limited to installations within that chapter, and the decree referred to is marked as not archived.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06

- inputSha256: `9da09b0d2cebda65cf21f4e0d8ddc3c82efca5f9d0b86a8629f56611e7216fc0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a16ab65609c3a35481795600 (cited), flemish-vlarem-ii-1995/p-d657040b2ecca8ba919f03ff (cited), flemish-vlarem-ii-1995/p-fcc06d362265375889d07314 (context), flemish-vlarem-ii-1995/p-e874801a24d931b5a507af4f (context), flemish-vlarem-ii-1995/p-2028f61479d1caa06b6fd320 (cited), flemish-vlarem-ii-1995/p-59c7dd957a403bd65679a653 (context), flemish-vlarem-ii-1995/p-b757187bc15609654ca50251 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-bc18d7a1d5af757a2bebec70 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4bc63fdea77236223e7f850e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5353781ffd25a425dae5e4d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06","kind":"obligation","title":"VLAREM II annex 5.17.5 (corrosion and corrosion protection), point 3.4.1: if a check shows that the cathodic protection of an underground metal storage tank does not meet the requirements, the cathodic protection system must be repaired, replaced or readjusted immediately (addressee and binding scope not established)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d657040b2ecca8ba919f03ff","quote":"Indien na een controle blijkt dat de bescherming niet aan de gestelde eisen voldoet, moet het kathodisch beschermingssysteem onmiddellijk worden hersteld, vervangen of bij geregeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2028f61479d1caa06b6fd320","quote":"BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a16ab65609c3a35481795600","quote":"3.4. FUNCTIONELE CONTROLE EN ONDERHOUD"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a16ab65609c3a35481795600","quote":"3.4.1. Criteria"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a16ab65609c3a35481795600","quote":"De bereikte potentiaal van de metalen opslagtank is het doorslaggevende criterium dat zal gehanteerd worden voor het bepalen van de goede werking en het effect van de kathodische bescherming."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4bc63fdea77236223e7f850e","versionStart":"2015-06-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4bc63fdea77236223e7f850e","versionStart":"2015-06-01","quote":"Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4bc63fdea77236223e7f850e","versionStart":"2015-06-01","quote":"Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV."}],"actor":{"text":"Not named: point 3.4.1 of annex 5.17.5 is worded passively. It concerns the cathodic protection system of an underground metal storage tank; who must act depends on the provision that makes this point applicable, which was not established. Art. 5.17.3.1.7, for underground gas reservoirs placed after 1 January 2009, refers to annex 5.17.5 for the methods of determining soil corrosivity and itself sets the protection potential.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8"]},"action":{"text":"Immediately repair, replace or readjust the cathodic protection system if a check shows that the protection does not meet the requirements set.","evidenceIds":["e1"]},"conditions":[{"text":"A check of the cathodic protection (functional control and maintenance, point 3.4 of annex 5.17.5) shows that the protection does not meet the requirements set; under point 3.4.1 the potential reached by the metal storage tank is the decisive criterion for its proper functioning.","evidenceIds":["e1","e3","e4","e5"]}],"timing":[{"text":"Immediately after adverse inspection finding.","evidenceIds":["e1"]}],"limitations":["Annex 5.17.5 is a technical annex. The archived text shows it as replaced by the Flemish government decree of 19 January 1999, art. 299, in force on 1 May 1999, and gives its text no version start date. In the Codex copy of 13 December 2026 the articles that refer to annex 5.17.5 (arts. 5.6.1.2.4, 5.17.3.1.7 and 5.17.4.2.4) do so for the methods of determining and categorising soil corrosivity; a search of that copy for references to annex 5.17.5 found none to point 3.4.1. Whether, and for which installations, this sentence binds on its own is UNKNOWN.","For underground gas reservoirs placed after 1 January 2009, art. 5.17.3.1.7 itself sets the protection potential (-850 mV or more negative against a Cu/CuSO4 reference electrode, at least -950 mV in anaerobic soils); this record does not state that article. The passage index labels the annex passage 'Art. 2.3.7.9.1'; that label is mechanical and the sentence belongs to annex 5.17.5, point 3.4.1.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts and the codes of good practice were not read.","LR5 improvement 2026-12-25: the annex and its point 3.4.1, the functional-control context, the version information and the provisions that refer to the annex were added; the actor is no longer an undefined party and the binding scope is marked UNKNOWN.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d72ab8a6-af57-4589-a25f-d358a7c49b22

- inputSha256: `0441ad3be334616afde2fc49745ab827c62c09ce0032860a57fd5d2ca2330bcd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (context), flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (cited), flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d947a77fef4f29dffe75fa28 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2017aed61506e6027dc736dd (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1d30507da1cb9fc087cb820c (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (context), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (cited), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d72ab8a6-af57-4589-a25f-d358a7c49b22","kind":"threshold","title":"VLAREM II art. 6.5.3.3, first paragraph (chapter 6.5, private heating-oil storage installations whose tank holds less than 5,000 kg; section 6.5.3, installations with underground tanks): the tank lies at least 1 m from the boundaries of third-party plots and more than 0.75 m from underground constructions not belonging to the storage installation, and tanks are at least 0.50 m apart","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d72ab8a6af570589a25fd358","versionStart":"2009-03-01","quote":"De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"6.5.3.3. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d72ab8a6af570589a25fd358","versionStart":"2009-03-01","quote":"ART. 6.5.3.3. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c947bf759a4d40ece351b1a","versionStart":"2025-01-01","quote":"Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"}],"actor":{"text":"Whoever places a private heating-oil storage installation with an underground tank under chapter 6.5 (art. 6.5.1.1); the article names no addressee, and the installation is placed under the supervision of a recognised technician or an environmental expert in the discipline of containers for gases or dangerous substances (art. 6.5.4.1).","evidenceIds":["e1","e2","e3","e9"]},"action":{"text":"Places the tank so that it keeps the prescribed distances from the boundaries of third-party plots, from underground constructions that do not belong to the storage installation and from other tanks.","evidenceIds":["e1"]},"conditions":[{"text":"Private storage installation whose heating-oil tank holds less than 5,000 kg, serving the heating of an immovable property used mainly as a dwelling (art. 6.5.1.1), with an underground tank (section 6.5.3).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Existing tanks, meaning tanks first filled before 1 August 1995: the provisions of chapter 6.5 on ban and/or distance rules do not apply to them. A tank that replaces an existing tank must meet the chapter except for the ban and/or distance rules, so these distances do not apply to it either (art. 6.5.7.1).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Art. 6.5.3.3 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); arts. 6.5.1.1, 6.5.4.1 and 6.5.7.1 in the version from 1 January 2025.","evidenceIds":["e5","e4","e10","e6","e9"]}],"quantities":[{"text":"At least 1 m to third-party property boundaries; more than 0.75 m to unrelated underground structures; at least 0.50 m between tanks.","evidenceIds":["e1"]}],"limitations":["Tanks outside chapter 6.5 (art. 6.5.1.1), such as fuel storage that does not serve the heating of a building used mainly as a dwelling, fall under other provisions that are not covered here. The second paragraph of art. 6.5.3.3 (contents of the pit, pipes through its walls, free space around tanks of more than 2,000 litres) is not stated in this record.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts, annex 5.17.2 and the codes of good practice were not read.","LR5 improvement 2026-12-25: the scope article 6.5.1.1, the section heading on underground tanks, the supervised placement (art. 6.5.4.1), the existing-tank exception (art. 6.5.7.1) and the dated version check were added; the title and actor no longer state a rule for any fuel tank.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d9494604-7e0b-434d-a710-812badd21ebe

- inputSha256: `8c49bc0816ad3a322897d4bfdb1930e6514ba5d93d7005815107d04cea095155`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (cited), flemish-vlarem-ii-1995/p-2d72fa730f31273990bc64b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9494604-7e0b-434d-a710-812badd21ebe","kind":"definition","title":"VLAREM II art. 4.2.1.2, second paragraph, first and second sentences (chapter 4.2 on discharges of waste water, version from 8 April 2025): a mixture of dewatering water with rainwater that has not been in contact with polluting substances, discharged together without the streams being separately controllable, counts entirely as dewatering water; the environmental permit may then set the emission limit values on the basis of the ratio between the streams","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"ART. 4.2.1.2. (vanaf 2025-04-08)"}],"actor":{"text":"Whoever discharges dewatering water of rubric 3.8 mixed with unpolluted rainwater (the deeming rule), and the authority granting the environmental permit (the power to set emission limit values by stream ratio).","evidenceIds":["e2","e3"]},"action":{"text":"The mixture is regarded as dewatering water in its entirety, so that the rules for dewatering water apply to the whole discharge; the environmental permit for the classified installation or activity may in that case set the emission limit values on the basis of the ratio between the streams.","evidenceIds":["e3"]},"conditions":[{"text":"Chapter 4.2 applies, among other discharges, to the discharge of dewatering water mentioned in rubric 3.8 (listed with industrial waste water and cooling water of rubrics 3.4, 3.5 and 3.7) (art. 4.2.1.1).","evidenceIds":["e1","e2"]},{"text":"The dewatering water and rainwater not in contact with polluting substances are discharged together, without the different streams being separately controllable.","evidenceIds":["e3"]}],"timing":[{"text":"Article versions from 8 April 2025.","evidenceIds":["e1","e4"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 4.2.1.1 and 4.2.1.2 in their versions from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both articles with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text, the VLAREM I wording of rubrics 3.8 and 53.5 and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The first paragraph of art. 4.2.1.2 (mixtures with industrial waste water counted as industrial waste water) is not stated here. For a rubric 53.5 dewatering of existing constructions the permit or the acknowledgement of the notification may instead set a method to apportion the streams and the emission limit values (third sentence), stated in lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461. The chapter scope of art. 4.2.1.1 is kept as a condition here rather than as a separate record, because only its rubric 3.8 entry bears on this rule; the content of rubric 3.8 is in VLAREM I and was not checked.","LR5 improvement 2026-12-25: split from lk-f519654b-f34b-43ee-9451-8083497ceba6 by sentence: the deeming rule with the permit's power to set limits by stream ratio (first and second sentences of the second paragraph) is kept apart from the rubric 53.5 apportioning method (third sentence), which is a power of the permit or the acknowledgement of the notification for one kind of dewatering, not an exception to the deeming rule. Quotations re-checked against the archived text.","Research proposition, not validated. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f519654b-f34b-43ee-9451-8083497ceba6","evidenceIds":["e3"],"note":"Atomic successor: art. 4.2.1.2, second paragraph, first and second sentences (mixture counted as dewatering water; permit limits by stream ratio)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e4","e3"],"note":"Start of the archived version of art. 4.2.1.2. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dd581538-131f-4379-b027-87c8b8d51c1b

- inputSha256: `f9fe1d91d64d9eedc2f893ca79ebed43aa5d5db2033e5aa38c5caefbf3a76560`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e36bb5ba682e445a3b4b41e (cited), flemish-vlarem-ii-1995/p-dd581538131ff379102787c8 (cited), flemish-vlarem-ii-1995/p-481470b23c2c3003af4328e0 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-8338d6c5bf7e885f921630eb (context), flemish-vlarem-ii-1995/p-6a66051fed10cef1619dca2e (cited), flemish-vlarem-ii-1995/p-f6bdfd88eced5cdfa1908858 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-782ce479f1ad7ea19f0ab8f4 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-e7fb8ed43c6d5f0885c7a6f8 (context), flemish-vlarem-ii-1995/p-0d99a9b0ea761f5340d79af9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd581538-131f-4379-b027-87c8b8d51c1b","kind":"prohibition","title":"VLAREM II art. 5.9.8.3, § 1 (chapter 5.9, animal installations of sub-rubrics 9.1 to 9.9 and attached manure stores of sub-rubric 28.2): spreading or storing solid animal manure or slurry within the installation outside the storage spaces specially provided for it is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd581538131ff379102787c8","versionStart":"2009-03-01","quote":"§ 1. Het uitspreiden of opslaan van vaste dierlijke mest of mengmest binnen de inrichting bui-ten de daartoe speciaal voorziene opslagruimten is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a66051fed10cef1619dca2e","quote":"HOOFDSTUK 5.9. DIEREN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-782ce479f1ad7ea19f0ab8f4","quote":"5.9.8.3. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e36bb5ba682e445a3b4b41e","versionStart":"2009-03-01","quote":"ART. 5.9.8.3. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of an installation within chapter 5.9 of VLAREM II (art. 5.9.1.1); § 1 states a prohibition without naming an addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Do not spread or store solid animal manure or slurry within the facility outside specially designated storage spaces.","evidenceIds":["e1"]},"conditions":[{"text":"Installation within chapter 5.9 (animals) of VLAREM II: installations of sub-rubrics 9.1 to 9.9 of the classification list and the animal-manure stores of sub-rubric 28.2 attached to them (art. 5.9.1.1).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 5.9.8.3 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); art. 5.9.1.1 in the version from 26 November 2022.","evidenceIds":["e5","e4","e2"]}],"limitations":["'Within the installation' (binnen de inrichting) refers to an installation within chapter 5.9; spreading of manure outside the installation is not governed by this paragraph. Art. 5.9.8.3, § 3 (disposal under the decree of 22 December 2006) is a separate rule; § 2 is shown only as '...' in the archived text.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts, the permit and the wording of the sub-rubrics of the classification list were not read.","LR5 improvement 2026-12-25: the article, the scope of chapter 5.9 (art. 5.9.1.1) and the dated version check were added, and the actor names that scope instead of referring to the article.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10

- inputSha256: `977bc3f5448104c906e5da92d35d7673065e7e2907d4f0c43dc16a6a158b375a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (context), flemish-vlarem-ii-1995/p-ddf2acf31cd476ccdc04d058 (cited), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-1995/p-e3b259889d8b41eb4b62671d (context), flemish-vlarem-ii-1995/p-7d34be821ce8d29350b201c6 (cited), flemish-vlarem-ii-1995/p-8e17f33505cf159ab6990cfa (context), flemish-vlarem-ii-1995/p-bafafebf4adb1e49a3e2e706 (context), flemish-vlarem-ii-1995/p-45d850d575a5309bdf13ea51 (cited), flemish-vlarem-ii-1995/p-fcd145bacb30f3341b9b5ba3 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b97e1e7f2f88bda7bf35fb29 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3b4f15f6e4e91547a616f526 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-66200e048a640e2254cbcc43 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10","kind":"obligation","title":"VLAREM II art. 5.2.6.4.1 (section 5.2.6, extractive waste; installations of rubric 2.3.11): when extractive waste is put back into excavation voids created by surface or underground extraction for rehabilitation and construction purposes, appropriate measures are taken to secure its stability, prevent soil and water pollution and monitor the waste and the void","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7d34be821ce8d29350b201c6","versionStart":"2019-01-01","quote":"§ 3. De exploitant is verantwoordelijk voor het onderhoud, de monitoring, de controle en corrigerende maatregelen van de afvalvoorziening in de fase na de sluiting. Die periode bedraagt ten minste dertig jaar."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45d850d575a5309bdf13ea51","quote":"[Subafdeling 5.2.6.4. Uitgegraven ruimten]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3b4f15f6e4e91547a616f526","quote":"5.2.6.4.1. (25/08/2008 - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen"}],"actor":{"text":"Operator (exploitant) of an installation of rubric 2.3.11 of the classification list, to which section 5.2.6 applies (art. 5.2.6.0.1, § 1); art. 5.2.6.4.1 is worded passively and names no addressee.","evidenceIds":["e1","e5","e9"]},"action":{"text":"Take appropriate measures to ensure stability, prevent soil and water pollution and monitor the waste and excavated space.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Installation of rubric 2.3.11 of the classification list (art. 5.2.6.0.1, § 1).","evidenceIds":["e5"]},{"text":"Extractive waste is put back, for rehabilitation and construction purposes, into excavation voids created by surface or underground extraction; the provisions referred to in points 1° to 3° apply mutatis mutandis.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Art. 5.2.6.0.1, § 2 disapplies art. 5.2.6.6.1 as a whole for inert waste and for waste from the extraction, treatment and storage of peat, and art. 5.2.6.6.1, §§ 3 and 4 for non-hazardous non-inert waste, in each case unless the waste is deposited in a category A waste facility. Art. 5.2.6.4.1 itself is not listed there. Whether these exclusions also remove the monitoring measure of point 3°, which applies art. 5.2.6.6.1, § 3 mutatis mutandis, is not settled by the text and remains UNKNOWN; no reading is adopted here.","evidenceIds":["e6","e7","e4","e8"]}],"timing":[{"text":"Art. 5.2.6.4.1 in the version from 25 August 2008, listed with no end date in the Codex copy of 13 December 2026 (25/08/2008 - ...). The transitional rule of art. 5.2.6.10.1, § 1 (waste facilities permitted or operating on 1 May 2008 had to comply with the section by 1 May 2012 at the latest, with other dates for some facilities) sets dates that have passed.","evidenceIds":["e10","e11"]}],"limitations":["Points 1° and 2° refer to art. 5.2.6.5.1, §§ 1 and 2 and art. 5.2.6.7.1, §§ 1 and 3, which are not among the provisions disapplied by art. 5.2.6.0.1, § 2 (that list names art. 5.2.6.5.1, § 3 and art. 5.2.6.7.1, § 4). The texts of art. 5.2.6.5.1 and art. 5.2.6.7.1 were not read for this record; art. 5.2.6.6.1, § 3 places maintenance, monitoring, control and corrective measures in the after-closure phase on the operator for at least thirty years, and how that applies mutatis mutandis to a backfilled void is not settled by the text.","Section 5.2.6 governs only installations of rubric 2.3.11; backfilling outside such an installation, for example with other material from building works, is not governed by this article.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts, the permit and the wording of rubric 2.3.11 of the classification list were not read.","LR5 improvement 2026-12-25: the section scope (rubric 2.3.11), the operator as actor, the exclusions of art. 5.2.6.0.1, § 2 with the open question on point 3°, the transitional rule and the dated version check were added.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f519654b-f34b-43ee-9451-8083497ceba6

- inputSha256: `c1d0d3971cb89fee93caa29f2435eead955d331ac615ab11f70373467ea022e4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (cited), flemish-vlarem-ii-1995/p-2d72fa730f31273990bc64b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f519654b-f34b-43ee-9451-8083497ceba6","kind":"definition","title":"VLAREM II arts. 4.2.1.1 and 4.2.1.2 (version from 8 April 2025): the surface-water discharge chapter covers dewatering water (bemalingswater) of rubric 3.8; dewatering water discharged together with uncontaminated rainwater without separate control of the streams counts entirely as dewatering water, and for a rubric 53.5 dewatering needed to use existing constructions or sites the permit or notification acknowledgement may set a method to apportion the streams","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen."}],"actor":{"text":"Operator discharging dewatering water from a classified dewatering, alone or mixed with rainwater.","evidenceIds":["e2","e3"]},"action":{"text":"A mixture of dewatering water and rainwater that has not been in contact with polluting substances, discharged together without the streams being separately controllable, is treated as dewatering water in its entirety; the permit may set emission limits based on the ratio of the streams.","evidenceIds":["e3"]},"conditions":[{"text":"The chapter on surface-water discharges applies to the discharge of dewatering water mentioned in rubric 3.8 (listed with industrial waste water and cooling water of rubrics 3.4, 3.5 and 3.7).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For a rubric 53.5 dewatering needed to make or keep possible the use or operation of constructions or sites already built, the permit or notification acknowledgement may set a method to determine each stream's share of the daily and annual flow and the emission limits.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.1.1 and 4.2.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The content of rubrics 3.8, 53.2 and 53.5 is in the VLAREM I classification list, which is not part of this source and was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-25: split by sentence into lk-d9494604-7e0b-434d-a710-812badd21ebe (art. 4.2.1.2, second paragraph, first and second sentences: the mixture of dewatering water and unpolluted rainwater counts entirely as dewatering water, and the permit may set limits by stream ratio) and lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461 (third sentence: for a rubric 53.5 dewatering of existing constructions, the permit or the acknowledgement of the notification may set a method to apportion the streams and the emission limit values; a power, not an exception). The chapter 4.2 scope of art. 4.2.1.1 is a condition of both. The dated Codex copy of 13 December 2026 shows both articles with the same wording and the same open-ended versions from 8 April 2025. This record keeps its original meaning and history and is no longer the record to cite."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the deeming rule for mixtures of dewatering water and unpolluted rainwater, with the permit's power to set limits by stream ratio, and the separate power of the permit or notification acknowledgement for rubric 53.5 dewatering to set an apportioning method, which differ in scope and addressee. Original meaning and history are kept.","successorIds":["lk-d9494604-7e0b-434d-a710-812badd21ebe","lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-8b0742966925110d35627a22 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
ART. 5.53.2.2. (vanaf 2024-10-06)
Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-e134a9e5c214bd1d237095e7 (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
ART. 5.53.3.2. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-7ee5286c659bd263c4a4e843 (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:
1° een vleugelradmeter of meter met schroef van het Woltman type;
2° een dynamische turbinemeter;
3° een elektromagnetische meter;
4° een ultrasone meter;
5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
```

### flemish-vlarem-ii-1995 p-f0d19b57d60b06f9c4398ba1 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 2....
```

### flemish-vlarem-ii-1995 p-c6ae632584b3dad89292cb6d (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.3.1. (vanaf 2022-11-26)
De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Indien zich tussen de debietmeter en de kop van de put enig verwijderbaar stuk bevindt kan dit door de met toezicht belaste ambtenaren verzegeld worden. Na elke debietmeter wordt een kraan geplaatst met een inwendige schroefdraad geschikt voor de aansluiting van een buis met uitwendige diameter van één duim.
```

### flemish-vlarem-ii-1995 p-57d5ade63fb89a6a55777762 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.5.2. (vanaf 2022-11-26)
De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c8eb700680193220d0870d35 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.6.2.1. (vanaf 2025-04-08)
Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, en rubriek 53.6, 2°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-e517171b6597abbe70e9f07e (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
Artikel 5.53.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“Art. 5.53.2.2. Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d84b8e628dc600f92183834c (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
ART 19. (vanaf 2024-10-06)
In artikel 5.53.3.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden “De meetinrichting is” vervangen door de zinsnede “Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting”;
2° paragraaf 2 wordt opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5db11d8d594b93ed784f2803 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
ART 20. (vanaf 2024-10-06)
In artikel 5.53.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. De meters worden geplaatst, periodiek gecontroleerd en onderhouden volgens de code van goede praktijk voor installatie, onderhoud en controle van meetinrichtingen voor opgepompt grondwater. Per meter wordt overeenkomstig die code van goede praktijk een technisch dossier aangelegd dat ter inzage ligt bij de exploitant en op eenvoudig verzoek kan worden opgevraagd door de ambtenaren die met het toezicht zijn belast. Voor debietmeters die verplicht waren voor 1 juli 2025, bevat het technisch dossier minstens de gegevens vanaf de datum van 1 juli 2025.”;
2° paragraaf 4 wordt vervangen door wat volgt:
“§4. De aanduidingen die noodzakelijk zijn voor het technische dossier, vermeld in paragraaf 1, zijn op elke meter permanent leesbaar.”;
3° in paragraaf 5 wordt de zin “De exploitant houdt van elke ijking een attest bij dat op eenvoudig verzoek aan de met toezicht belaste ambtenaren wordt voorgelegd.” opgeheven;
4° in paragraaf 6 wordt tussen de zinsnede “aan de toezichthouders.” en de woorden “De stand van de meter” de zin “Voor bemalingen die in rubriek 53.2 van de indelingslijst zijn ingedeeld, kan dat via een webapplicatie van de Databank Ondergrond Vlaanderen worden meegedeeld.” ingevoegd;
5° in paragraaf 7 wordt de zinsnede “het afdelingshoofd van de afdeling, bevoegd voor milieuhandhaving” vervangen door de woorden “de toezichthouder”;
6° paragraaf 8 wordt vervangen door wat volgt:
“§8. De stand van iedere debietmeter wordt genoteerd in een register op de laatste dag van elk jaar waarin grondwater is opgepompt en telkens als, om welke reden ook, de debietmeter verwijderd of herplaatst wordt.”;
7° paragraaf 9 wordt opgeheven.
```

### flemish-vlarem-ii-1995 p-2120cfb36ecbd76aaa64ad80 (context by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7, lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
ART. 5.9.11.1. (vanaf 2009-03-01)
De exploitant houdt een register bij van de mestbewerking en/of mestverwerking.
```

### flemish-vlarem-ii-1995 p-f1f4d7ddbbcae6c739923629 (cited by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
ART. 5.16.1.3. (vanaf 2009-03-01)
De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven.
```

### flemish-vlarem-ii-1995 p-ae3701476f7e79e5faa5231a (context by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
ART. 5.18.3.1. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-b9ff6bea8141a2cec9e1897e (context by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
ART. 5.16.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-25899327a8da70b915a15994 (cited by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0ac84703a9f7f2fadcf00d22 (context by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
§ 2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:
1° de vaste reservoirs op de in de melding of vergunningsaanvraag aangeduide plaats.
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461, lk-d9494604-7e0b-434d-a710-812badd21ebe, lk-f519654b-f34b-43ee-9451-8083497ceba6)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461, lk-d9494604-7e0b-434d-a710-812badd21ebe, lk-f519654b-f34b-43ee-9451-8083497ceba6)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (cited by lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461, lk-d9494604-7e0b-434d-a710-812badd21ebe, lk-f519654b-f34b-43ee-9451-8083497ceba6)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-2d72fa730f31273990bc64b4 (context by lk-7efb5954-442c-4a3e-a0f1-fff94ccb8461, lk-d9494604-7e0b-434d-a710-812badd21ebe, lk-f519654b-f34b-43ee-9451-8083497ceba6)

```text
ART. 4.2.6.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-5829ddef002ea86939b960f7 (cited by lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.3.3. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-8b2349def96e30da584c932b (context by lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§1. De meters worden geplaatst, periodiek gecontroleerd en onderhouden volgens de code van goede praktijk voor installatie, onderhoud en controle van meetinrichtingen voor opgepompt grondwater. Per meter wordt overeenkomstig die code van goede praktijk een technisch dossier aangelegd dat ter inzage ligt bij de exploitant en op eenvoudig verzoek kan worden opgevraagd door de ambtenaren die met het toezicht zijn belast. Voor debietmeters die verplicht waren voor 1 juli 2025, bevat het technisch dossier minstens de gegevens vanaf de datum van 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-380d3c87ca72fe574fc7b03a (cited by lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist). De mogelijkheid voor het uitschakelen, herzetten of op enige andere wijze wijzigen van de aanduiding van het onttrokken volume kan verzegeld worden door de met toezicht belaste ambtenaren.
```

### flemish-vlarem-ii-1995 p-15e1b946640b58900f7538e3 (context by lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 3. Elke meter wordt geplaatst zodanig dat een aflezing steeds in alle veiligheid kan plaatsvinden en dat beschadiging of verstoring van de meting vermeden wordt.
```

### flemish-vlarem-ii-1995 p-68ca1dfd2e8d66f27330c037 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.6.1. (vanaf 2008-05-21)
```

### flemish-vlarem-ii-1995 p-d3f9e0a5bf0e10eb91aef969 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:
- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;
- of de processen op de stortplaats naar wens verlopen;
- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;
- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is.
```

### flemish-vlarem-ii-1995 p-24c934246efdd847667575d5 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 2. De exploitant van een stortplaats voert in de exploitatie- en nazorgfase een controle- en toezichtprogramma uit, als verder bepaald.
```

### flemish-vlarem-ii-1995 p-d03b634d01b0d16ad2f819b9 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 3. De exploitant stelt de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaat­schappij in kennis van alle significante nadelige milieueffecten die bij de controle- en toezichtprocedures aan het licht zijn gekomen en geeft gevolg aan het besluit van de toezichthoudende overheid over de aard en het tijdstip van de uit te voeren corrigerende maatregelen. Deze maatregelen worden op kosten van de exploitant genomen.
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995 p-f56c4d71e20a7ddb7a5234b2 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.3bis.4.14. (20/09/2013 - ...)
5.2.3bis.4.15.
5.2.3bis.4.15. (20/09/2013 - ...)
5.2.3bis.4.16.
5.2.3bis.4.16. (20/09/2013 - ...)
5.2.3bis.4.17.
5.2.3bis.4.17. (20/09/2013 - ...)
5.2.3bis.4.18.
5.2.3bis.4.18. (20/09/2013 - ...)
5.2.3bis.4.18bis.
5.2.3bis.4.18bis. (20/09/2013 - ...)
5.2.3bis.4.19.
5.2.3bis.4.19. (20/09/2013 - ...)
5.2.3bis.4.19bis.
5.2.3bis.4.19bis. (20/09/2013 - ...)
5.2.3bis.4.20.
5.2.3bis.4.20. (20/09/2013 - ...)
5.2.3bis.4.20bis.
5.2.3bis.4.20bis. (20/09/2013 - ...)
5.2.3bis.4.21.
```

### flemish-vlarem-ii-1995 p-f5c36cd1fcec142f7ef44543 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.3bis.4.21. (20/09/2013 - ...)
5.2.3bis.4.22.
5.2.3bis.4.22. (20/09/2013 - ...)
Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]
5.2.4.0.1.
5.2.4.0.1. (20/09/2013 - ...)
5.2.4.0.2.
5.2.4.0.2. (... - ...)
5.2.4.0.3.
5.2.4.0.3. (23/02/2017 - ...)
Subafdeling 5.2.4.1. [De aanvaarding van afvalstoffen op de stortplaats]
5.2.4.1.1.
5.2.4.1.1. (01/08/2006 - ...)
5.2.4.1.2.
5.2.4.1.2. (23/02/2017 - ...)
A. Procedure voor het aanvaarden van afvalstoffen op stortplaatsen
5.2.4.1.3.
5.2.4.1.3. (04/10/2014 - ...)
5.2.4.1.4.
5.2.4.1.4. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-0e9db84cb237e9642be7e03e (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.1.5.
5.2.4.1.5. (04/10/2014 - ...)
B. Criteria voor de aanvaarding van afvalstoffen
5.2.4.1.6.
5.2.4.1.6. (04/10/2014 - ...)
5.2.4.1.7.
5.2.4.1.7. (08/04/2024 - ...)
5.2.4.1.8.
5.2.4.1.8. (08/04/2024 - ...)
5.2.4.1.9.
5.2.4.1.9. (01/10/2019 - ...)
5.2.4.1.10.
5.2.4.1.10. (01/10/2019 - ...)
5.2.4.1.11.
5.2.4.1.11. (04/10/2014 - ...)
5.2.4.1.11/1.
5.2.4.1.11/1. (20/09/2013 - ...)
C. Bemonsterings- en testmethoden
5.2.4.1.12
5.2.4.1.12. (14/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-c3abc7ad3902d7fc9b3b6fa4 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
Subafdeling 5.2.4.4. [De uitbating]
5.2.4.4.1.
5.2.4.4.1. (23/02/2017 - ...)
5.2.4.4.2.
5.2.4.4.2. (01/01/2019 - ...)
5.2.4.4.3.
5.2.4.4.3. (... - ...)
5.2.4.4.4.
5.2.4.4.4. (... - ...)
5.2.4.4.5.
5.2.4.4.5. (23/02/2017 - ...)
5.2.4.4.6.
5.2.4.4.6. (23/02/2017 - ...)
5.2.4.4.7.
5.2.4.4.7. (... - ...)
5.2.4.4.8.
5.2.4.4.8. (... - ...)
Subafdeling 5.2.4.5. [De afwerking en nazorg]
5.2.4.5.1.
5.2.4.5.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-c608d367eeaccc16ad48542e (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
```

### flemish-vlarem-ii-1995 p-a0b74376fdcf3c78108c966e (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
5.2.5.3.1.
5.2.5.3.1. (25/07/2009 - ...)
```

### flemish-vlarem-ii-1995 p-291f901eb8866f8f2efb11ff (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 4.4.5.5. (vanaf 2008-05-21)
De Afdeling, bevoegd voor milieuhandhaving deelt aan de betrokken exploitanten mee wanneer de waarschu-wingsfase of de alarmfase ingaan en ook wanneer ze eindigen. Deze gegevens worden tegelijkertijd meegedeeld aan de andere gewesten, aan de buurlanden en aan de pers.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-38a7810f60b05bad2e4408fa (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.3.8.
5.2.4.3.8. (... - ...)
Subafdeling 5.2.4.4. [De uitbating]
5.2.4.4.1.
5.2.4.4.1. (23/02/2017 - ...)
5.2.4.4.2.
5.2.4.4.2. (01/01/2019 - ...)
5.2.4.4.3.
5.2.4.4.3. (... - ...)
5.2.4.4.4.
5.2.4.4.4. (... - ...)
5.2.4.4.5.
5.2.4.4.5. (23/02/2017 - ...)
5.2.4.4.6.
5.2.4.4.6. (23/02/2017 - ...)
5.2.4.4.7.
5.2.4.4.7. (... - ...)
5.2.4.4.8.
5.2.4.4.8. (... - ...)
Subafdeling 5.2.4.5. [De afwerking en nazorg]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd80f0ade0773ec46a574d8a (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.5.1.
5.2.4.5.1. (23/02/2017 - ...)
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bf2a3d108e46d82c59dbecac (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
```

### flemish-vlarem-ii-1995 p-dd80d0b977ea1a66a5b73c85 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART 2.8.2.3. (vanaf 2017-02-23)
Er wordt een stuurgroep opgericht. Die stuurgroep wordt voorgezeten door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bestaat uit vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, en de afdeling Milieu-Inspectie. De stuurgroep bepaalt de richtlijnen en de werkwijze van de informatie-uitwisseling. De stuurgroep maakt een voorstel op van het werkprogramma van de door de Vlaamse Regering aangewezen onderzoeksinstelling om Vlaamse BBT-studies op te stellen of te herzien.
De stuurgroep consulteert jaarlijks de leden van de Milieu- en Natuurraad van Vlaanderen over het voorstel van het werkprogramma voor het komende jaar.
De stuurgroep legt het voorstel van het werkprogramma voor het komende jaar ter goedkeuring voor aan de Vlaamse minister.
```

### flemish-vlarem-ii-1995 p-e4b39dd5f777c1d214d91bc8 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.0.3. (vanaf 2017-02-23)
Overgangsbepalingen
1. Overgangsbepalingen d.d. 1 juni 1995 (samen te lezen met de tekst van het besluit van de Vlaamse regering van 1 juni 1995 B.S., 31 juli 1995).
In afwijking van het bepaalde in artikel 3.2.1.2. gelden voor bestaande stortplaatsen de volgende overgangsbepalingen:
1. de verbodsbepalingen van art. 5.2.4.1.2. en de aanvaardingscriteria van art. 5.2.4.1.3.§ 3 en van art. 5.2.4.1.4. § 2 voor afvalstoffen op stortplaatsen gelden voor alle bestaande stortplaatsen vanaf 1 januari 1997;
2. de bepalingen inzake de periode van nazorg en de nazorgactiviteiten op stortplaatsen (art. 5.2.4.4.6.) gelden vanaf 1 januari 1996 voor de stortplaatsen die niet definitief zijn afgewerkt op 31 december 1995;
3. het jaarlijks rapport waarin verslag wordt uitgebracht van de stortexploitatie of de nazorgactiviteit (art. 5.2.4.4.8.) wordt voor alle bestaande stortplaatsen een eerste maal ingediend 18 maanden na de datum van in werking treden van dit besluit.
2. Overgangsbepalingen in het kader van de implementatie van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:
1. De voorwaarden inzake inrichting en infrastructuur zijn van kracht voor die stortplaatsen of die gedeelten van de stortplaatsen die worden ingericht na 16 juli 2001.
De voorwaarden inzake de uitbating van de stortplaats en de aanvaarding van afvalstoffen op de stortplaats met inbegrip van de algemene bepalingen van afdeling 5.2.1 worden voor alle bestaande stortplaatsen van kracht de eerste van de vierde maand volgend op datum van publicatie van dit besluit in het Belgisch Staatsblad.
De voorwaarden inzake afwerking en nazorg worden van kracht voor die gedeelten van de stortplaats die:
- worden ingericht na 16 juli 2001, of
- worden in gebruik genomen na publicatie van dit besluit in het Belgisch Staatsblad, of
- niet definitief zijn afgewerkt op 31 december 2005.
2. De exploitant stelt een aanpassingsplan op.
Dit aanpassingsplan dient volgende gegevens te bevatten:
° een toetsing van de bestaande exploitatievoorwaarden aan de bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en afdeling 5.2.4;
° de nodige corrigerende maatregelen om de bestaande exploitatie in overeenstemming te brengen met de nieuwe bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en van afdeling 5.2.4;
° een plan met de aanduiding van het gedeelte van de stortplaats dat zal worden afgewerkt volgens de oude voorwaarden en van het gedeelte dat volgens de nieuwe voorwaarden zal worden afgewerkt;
```

### flemish-vlarem-ii-1995 p-6518232bcec7a36ed158dfcb (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
° een voorstel tot financiële zekerheid overeenkomstig de bepalingen van deze afdeling.
Uiterlijk 16 juli 2002 wordt dit aanpassingsplan in 4 exemplaren ingediend bij de Bestendige Deputatie van de provincie tot wiens ambtsgebied de percelen van de stortplaats behoren.
De vergunningverlenende overheid maakt één exemplaar van het aanpassingsplan over aan de Openbare Vlaamse Afvalstoffenmaatschappij en de afdeling Milieu, bevoegd voor de omgevingsvergunning met de vraag om advies en aan de afdeling, bevoegd voor milieuhandhaving met de vraag om een verslag. De adviezen en het verslag worden binnen de 2 maanden uitgebracht.
Op basis van het aanpassingsplan beslist de vergunningverlenende overheid of de exloitatie al dan niet mag worden voortgezet. Op basis van het goedgekeurde aanpassingsplan voor de stortplaats geeft de vergunningverlenende overheid toestemming voor de noodzakelijke werkzaamheden en bepaalt zij een overgangsperiode voor de uitvoering van het plan. Deze overgangsperiode kan uiterlijk tot 16 juli 2009 lopen. Het door de vergunningverlenende overheid goedgekeurde aanpassingsplan geldt als aanpassing van de lopende vergunning met behoud van de looptijd van de vergunning.
De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure.
Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden.
3. Overgangsbepalingen met betrekking tot subafdeling 5.2.4.1 in het kader van de implementatie van de Europese beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen.
a) Overeenkomstig artikel 7 van de Europese beschikking 2003/33/EG heeft de subafdeling 5.2.4.1 en de bijlage 5.2.4.1 uitwerking met ingang van 16 juli 2004, met uitzondering van de criteria van punt B die van kracht worden op 16 juli 2005.
b) Voor de op 16 juli 2005 bestaande en vergunde stortplaatsen waarvoor een toelating tot verdere uitbating is verleend met toepassing van de overgangsbepalingen van punt 2 van onderhavig artikel, gelden de volgende overgangsbepalingen :
1) de stortplaatsen die onder de vroegere subrubriek 2.3.6, a) als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, a) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 3 zijn hierop van toepassing;
2) de bestaande en vergunde stortplaatsen voor asbestcementafval die als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund, opgesplitst in enerzijds onder de nieuwe subrubriek 2.3.6.c).3) als monostortplaats voor asbesthoudend bouwmateriaal waarin asbest in gebonden vorm aanwezig is en anderzijds onder de nieuwe subrubriek 2.3.6.a).1) als stortplaats voor inerte afvalstoffen;
3) de stortplaatsen die onder de vroegere subrubriek 2.3.6, b) als categorie 2-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 2 zijn hierop van toepassing;
4) de stortplaatsen die onder de vroegere subrubriek 2.3.6, c) als categorie 1-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund als opgesplitst in enerzijds een categorie 1-stortplaats en anderzijds een categorie 2-stortplaats onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 1 respectievelijk stortplaatsen categorie 2 zijn hierop van toepassing;
5) voor alle bestaande vergunde stortplaatsen geldt dat enkel die afvalstoffen of groepen van afvalstoffen mogen worden aanvaard waarvoor in de milieuvergunning expliciet vergunning is verleend;
6) de exploitant van een stortplaats als bedoeld in punt 3) of 4) is er toe gehouden uiterlijk voor 1 december 2006 bij wijze van mededeling kleine verandering aan de vergunning verlenende overheid kenbaar te maken onder welke subcategorieën van categorie 2 en/of van categorie 1 de bestaande stortplaats valt.
```

### flemish-vlarem-ii-1995 p-481470b23c2c3003af4328e0 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-d552c45d03d3b6d875316c0a (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
§ 3. De geproduceerde dierlijke mest dient overeenkomstig het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen en zijn uitvoeringsbesluiten afgezet op een ecologisch verantwoorde wijze.
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995 p-8338d6c5bf7e885f921630eb (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
5.7.10.1.
5.7.10.1. (03/11/2026 - ...)
Afdeling 5.7.11. ...
5.7.11.1.
5.7.11.1. (04/10/2014 - 11/12/2026)
Afdeling 5.7.12. Productie van caprolactam
5.7.12.1.
5.7.12.1. (... - ...)
Afdeling 5.7.13. Productie van polyacrylonitril-kunststoffen
5.7.13.1.
5.7.13.1. (04/10/2014 - ...)
Afdeling 5.7.14. Productie en verwerking van viskose
5.7.14.1.
5.7.14.1. (04/10/2014 - 11/12/2026)
[Afdeling 5.7.15. Productie van email]
5.7.15.1.
5.7.15.1. (... - ...)
5.7.15.2.
5.7.15.2. (23/02/2017 - ...)
[Afdeling 5.7.16. Batchprocessen in de fijnchemie en de farmacie]
```

### flemish-vlarem-ii-1995 p-6a66051fed10cef1619dca2e (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
5.7.16.1.
5.7.16.1. (... - ...)
[Afdeling 5.7.17. Productie van soda (ing. BVR 16 mei 2014, art. 174, I: 4 oktober 2014)]
5.7.17.1.
5.7.17.1. (03/11/2026 - ...)
5.7.17.2.
5.7.17.2. (04/10/2014 - ...)
HOOFDSTUK 5.8. DIAMANTBEWERKING
5.8.0.1.
5.8.0.1. (04/10/2014 - ...)
HOOFDSTUK 5.9. DIEREN
Afdeling 5.9.1. Toepassingsgebied
5.9.1.1.
5.9.1.1. (26/11/2022 - ...)
5.9.1.2.
5.9.1.2. (01/03/2009 - ...)
Afdeling 5.9.2. [Bijkomende voorwaarden voor de beperking van ammoniakemissie (verv. BVR 18 maart 2016, art. 53, I: 5 september 2016)]
Stallen
5.9.2.1.
5.9.2.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-f6bdfd88eced5cdfa1908858 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
Bijkomende [constructie- en gebruiksvoorwaarden (verv. BVR 7 juni 2013, art. 133, I: 20 september 2013)] voor stallen met betrekking tot de beperking van ammoniakemissie
5.9.2.1bis.
5.9.2.1bis. (16/10/2023 - ...)
Opslagplaatsen voor vaste dierlijke mest buiten de stal
5.9.2.2.
5.9.2.2. (01/10/2019 - ...)
Opslagplaatsen voor mengmest
5.9.2.3.
5.9.2.3. (... - ...)
5.9.2.3. (23/02/2017 - ...)
[Plaatsen voorzien voor mestbewerkings of mestverwerkingsinstallaties]
5.9.2.4.
5.9.2.4. (... - ...)
Afdeling 5.9.3. Algemene voorwaarden met betrekking tot de ligging van stallen
5.9.3.1.
5.9.3.1. (01/03/2009 - ...)
Afdeling 5.9.4. Bijkomende voorwaarden met betrekking tot de ligging van varkensstallen
Waarderingspunten
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b71f7b37dbcf6dd2d5f21a8f (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.4.2.
5.9.4.2. (... - ...)
Verbods- en afstandsregels
5.9.4.3.
5.9.4.3. (05/03/2010 - ...)
5.9.4.4.
5.9.4.4. (05/03/2010 - ...)
5.9.4.5.
5.9.4.5. (01/03/2009 - ...)
5.9.4.6.
5.9.4.6. (05/03/2010 - ...)
Afdeling 5.9.5. Bijkomende voorwaarden met betrekking tot de ligging van pluimveestallen
Waarderingspunten
5.9.5.1.
5.9.5.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.5.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-782ce479f1ad7ea19f0ab8f4 (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
5.9.5.2. (01/10/2019 - ...)
Verbods- en afstandsregels
5.9.5.3.
5.9.5.3. (16/10/2023 - ...)
Afdeling 5.9.6. Bijkomende voorwaarden met betrekking tot de ligging van stallen, andere dan varkens- en pluimveestallen
5.9.6.1.
5.9.6.1. (01/10/2019 - ...)
Afdeling 5.9.7. Voorwaarden met betrekking tot controle-inrichtingen
5.9.7.1.
5.9.7.1. (06/10/2024 - ...)
Afdeling 5.9.8. Voorwaarden met betrekking tot de beperking van de milieuhinder
Voorkoming van geurhinder bij verluchting van stallen
5.9.8.1.
5.9.8.1. (... - ...)
Voorkoming van stofhinder afkomstig van droogvoeder
5.9.8.2.
5.9.8.2. (... - ...)
Dierlijke mest
5.9.8.3.
5.9.8.3. (01/03/2009 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e7fb8ed43c6d5f0885c7a6f8 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
Algemene milieuhygiënische maatregelen
5.9.8.4.
5.9.8.4. (01/10/2019 - ...)
Afvalwaters
5.9.8.5.
5.9.8.5. (23/02/2017 - ...)
Afdeling 5.9.9. Voorwaarden met betrekking tot het toezicht
5.9.9.1.
5.9.9.1. (... - ...)
5.9.9.2.
5.9.9.2. (04/10/2014 - ...)
5.9.9.3.
5.9.9.3. (... - ...)
5.9.9.4.
5.9.9.4. (20/09/2013 - ...)
Afdeling 5.9.10. Voorwaarden met betrekking tot bestaande stallen en mestopslagplaatsen
5.9.10.1.
5.9.10.1. (23/02/2017 - ...)
[Afdeling 5.9.11. Bijkomende voorwaarden met betrekking tot mestbewerking en/of mestverwerking bij stallen (ing. B.V.R. 19 september 2003, art. 19)]
5.9.11.1.
```

### flemish-vlarem-ii-1995 p-0d99a9b0ea761f5340d79af9 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.4.5. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-9e36bb5ba682e445a3b4b41e (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.8.3. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-dd581538131ff379102787c8 (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c, lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
§ 1. Het uitspreiden of opslaan van vaste dierlijke mest of mengmest binnen de inrichting bui-ten de daartoe speciaal voorziene opslagruimten is verboden.
```

### flemish-vlarem-ii-1995 p-a16ab65609c3a35481795600 (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
De ondergrondse kabels naar de anoden (positieve geleiders) moeten met bijzondere zorg worden geïnstalleerd, teneinde beschadiging van de isolatie te voorkomen, omdat aan deze elektrode snelle corrosie kan (zal) optreden.
Voor het aansluiten van voedingskabels op de kathodisch te beschermen tank, geldt verder hetzelfde als voor het aansluiten van meetdraden (cfr. 3.2.3.).
3.4. FUNCTIONELE CONTROLE EN ONDERHOUD
3.4.1. Criteria
Nadat de installatie is ingeschakeld moet worden nagegaan of deze doelmatig functioneert. Hiertoe
kunnen worden bepaald:
- potentiaal van de ondergrondse tank,
- beschermstroom,
- goede werking van de isolatie stukken,
- afwezig zijn van nadelige interferenties op andere ondergrondse constructies.
De bereikte potentiaal van de metalen opslagtank is het doorslaggevende criterium dat zal gehanteerd worden voor het bepalen van de goede werking en het effect van de kathodische bescherming.
In TABEL 3 zijn de grenswaarden van de potentiaal van verschillende metalen tén opzichte van de koper/kopersulfaat en de standaard waterstof (SHE) referentie-elektroden opgenomen. Een volledige bescherming wordt pas bereikt als op alle delen van de tank of de ondergrondse structuur de potentiaal gelijk is aan of negatiever is dan de waarden voor de bovengrens; voor aluminium geldt bovendien dat de potentiaal niet negatiever mag zijn dan de in Tabel 3 vermelde ondergrens.
Een te negatieve potentiaal moet hoe dan ook vermeden worden, omdat anders de uitwendige bekleding kan loskomen. Hierdoor kan de goede werking van de kathodische bescherming verloren gaan.
Tabel 3 Grenswaarden van de KB beschermingspotentiaal (in Volt)
Metaal of Legering | Koper/kopersulfaat (verzadigd) | Standaard waterstof-elektrode (SHE)
Staal/ijzer
bovengrens in:
* aërobe bodem | 0,85 | 0,53
* anaërobe bodem | 0,95 | 0,63
Koper/koperlegeringen
```

### flemish-vlarem-ii-1995 p-d657040b2ecca8ba919f03ff (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
bovengrens | -0,25 | + 0,07
Aluminium
bovengrens | 0,95 | 0,62
ondergrens | 1,20 | 0,88
Indien na een controle blijkt dat de bescherming niet aan de gestelde eisen voldoet, moet het kathodisch beschermingssysteem onmiddellijk worden hersteld, vervangen of bij geregeld.
3.4.2. Potentiaalmeting
De potentiaal van de ondergrondse metalen opslagtank wordt gemeten m.b.v. een gecalibreerde referentie -elektrode en een hoog-ohmige millivoltmeter.
Teneinde een voldoend nauwkeurige meting te kunnen uitvoeren moet de millivoltmeter normaliter een ingangsimpedantie bezitten van minstens 1 megaohm en geschikt zijn voor metingen in het veld.
De onnauwkeurigheid van de potentiaalaflezing Doet alleszins kleiner zijn dan 2% en de meter moet regelmatig op zijn nauwkeurigheid worden onderzocht.
De keuze van de referentie-elektrode voor de potentiaalmeting is in principe vrij. Veelal wordt voor metingen in de grond echter de (verzadigde) koper/kopersulfaat elektrode gebruikt, alhoewel de calomel elektrode (kwik/kwikchloride) of de zilver/zilver-chloride elektrode meer precies zijn (doch vaak ook minder robuust). De bevoegde corrosiedeskundige of het bevoegde corrosiebureau zal zorg dragen voor een regelmatige ijking van de referentie-elektrode (i.e. ten opzichte van de standaard waterstofelektrode) en voor de controle van de goede werking (minstens maandelijks). Een logboek van deze controles zal worden bijgehouden. Referentie-elektroden die een afwijking van meer dan 20 mV (koper/kopersulfaat) of 10 mV (calomel of zilver/zilver-chloride) t.o.v. de theoretische waarde vertonen zullen niet meer worden gebruikt. Theoretische waarden voor de verschillende referentieelektroden t.o.v. de standaard waterstof elektrode bij 25°C(SHE) worden gegeven in TABEL 4.
Tabel 4: Referentie-elektrode potentialen t.o.v. SHE (25°C)
Electrode | Potentiaal (in Volt vs.SHE)
Calomel (0,1 molair KCI) | + 0,334
Calomel (1 molair KCI) | + 0,280
Calomel (verzadigd KCI) | + 0,242
Zilver/Zilverchloride (0,1 molair KCI) | + 0,288
Zilver/Zilverchloride (1 molair KCI) | + 0,235
Zilver/Zilverchloride (3,6 molair KCI) | +0,211
Koper/Kopersulfaat (verzadigd CuS04) | + 0,32
Bij de meting van de potentiaal van een ondergrondse opslagtank dient de referentie-elektrode zo dicht mogelijk bij de tank te worden geplaatst. Tevens moet met het spanningsverlies in de bodem worden gerekend. In het algemeen blijkt het voldoende de referentie-elektrode recht boven de tank aan het grondoppervlak te plaatsen (Figuur 4). Een bruikbare methode voor het bepalen van het spanningsverlies is het voor korte tijd uitschakelen van de KB installatie. De toelaatbare onderbrekingsduur is afhankelijk van de zgn. depolarisatie, die o.m. door milieuomstandigheden wordt bepaald. Onder extreme omstandigheden (bv. zandgrond met hoge weerstand) moet die beperkt blijven tot max. 1 seconde per minuut.
```

### flemish-vlarem-ii-1995 p-fcc06d362265375889d07314 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
Afgezien van de verplichte controles, is het een goede praktijk bij wijze van onderhoud de KB installatie regelmatig te inspecteren: bv. een jaarlijkse inspectie bij installaties gelegen op rustige plaatsen, d.w.z. waar niet gegraven of gebouwd wordt, en een halfjaarlijkse inspectie -zonodig vakerop plaatsen met veel bouw- of graafwerk, evenals in die gevallen waarin de continuïteit van de kathodische bescherming, bv. door zwerfstromen, wordt bedreigd.
Figuur 4: Bepaling van de potentiaal van een ondergrondse opslagtank. (niet opgenomen)
BIJLAGE 5.20.2. (vanaf )
[… (opgeh. B.V.R. 23 april 2004, art. 13, I: 30 juni 2004)]
BIJLAGE 5.51.1. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.2. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.4. (tab 4.2) (vanaf )
Tabel 4.2 : Technische karakteristieken, veiligheidsuitrusting en werkpraktijken in animalaria
De onderstaande criteria zijn van toepassing op dierenverblijven voor genetisch gemodificeerde dieren en voor dieren die op experimentele wijze geïnfecteerd werden met pathogene en/of genetisch gemodificeerde micro-organismen of organismen.
Het animalarium is een gebouw of een aparte zone in een gebouw voorzien van lokalen of installaties die gebruikt worden voor huisvesting en manipulatie van proefdieren, inclusief andere lokalen of installaties zoals kleedkamers, douches, autoclaven, zones voor opslag van voeder, enz. In het bioveiligheidsdossier en in de toelating is het nodig in voorkomend geval de criteria te vermelden die enerzijds betrekking hebben op het animalarium als geheel en anderzijds op de lokalen of installaties die gebruikt worden voor huisvesting of manipulatie van proefdieren (verzorging, staalname, chirurgische ingrepen, necropsie enz.).
4.2.1 Inrichting en technische karakteristieken
Maatregelen | Inperkingsniveau
A1 | A2 | A3 | A4
1 | het animalarium is gescheiden van de andere werkzones in hetzelfde gebouw of is in een afzonderlijk gebouw gelegen | niet vereist | vereist | vereist | vereist
2 | toegang via sas | niet vereist | aanbevolen | vereist | vereist (met drie compartimenten)
3 | vergrendelbare toegangsdeur(en) | vereist | vereist | vereist | vereist
4 | zelfsluitende toegangsdeur(en) | niet vereist | vereist | vereist | vereist
5 | vaste ramen | niet vereist | niet vereist, maar aanbevolen om te sluiten tijdens de proefneming | vereist | vereist (en onbreekbaar)
```

### flemish-vlarem-ii-1995 p-e874801a24d931b5a507af4f (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
Bijlage 5.16.3.
5.16.3. (01/06/2015 - ...)
BIJLAGE 5.16.4.
Bijlage 5.16.4.
5.16.4. (01/03/2009 - ...)
BIJLAGE 5.16.5. Lijst van gefluoreerde broeikasgassen
Bijlage 5.16.5.
5.16.5. (03/05/2013 - ...)
BIJLAGE 5.16.6. Standaardcriteria en minimale technische eisen voor LPG-stations
Bijlage 5.16.6.
5.16.6. (05/09/2016 - ...)
BIJLAGE 5.16.7. Keuringsschema aardgastankstations
Bijlage 5.16.7.
5.16.7. (20/09/2013 - ...)
[BIJLAGE 5.16.8. De elementen van de keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 12 kW in gebouwen, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4° (ing. BVR 8 januari 2021, art. 4, I: 7 maart 2021)]
Bijlage 5.16.8.
5.16.8. (01/01/2026 - ...)
BIJLAGE 5.17.1. Afstandentabel voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen
Bijlage 5.17.1.
5.17.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-2028f61479d1caa06b6fd320 (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
BIJLAGE 5.17.2. [Codes van goede praktijk inzake bouw en controle van vaste houders (verv. B.V.R. 15 juni 1999, art. 14, I: 1 mei 1999)]
Bijlage 5.17.2.
5.17.2. (01/01/2025 - ...)
BIJLAGE 5.17.3. Het permanent lekdetectiesysteem
Bijlage 5.17.3.
5.17.3. (01/01/2025 - ...)
BIJLAGE 5.17.4. Bepaling van water en slib in de houder en verontreiniging buiten de houder
Bijlage 5.17.4.
5.17.4. (... - ...)
BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.5.
5.17.5. (... - ...)
[BIJLAGE 5.17.6. Ontwerp en uitvoering van een groeve (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.6.
5.17.6. (23/02/2017 - ...)
BIJLAGE 5.17.7. Overvulbeveiliging
Bijlage 5.17.7.
5.17.7. (01/01/2025 - ...)
BIJLAGE 5.17.8. [Aanvraagformulier bevoegde deskundige (verv. BVR 3 mei 2019, art. 205, I: 1 oktober 2019)]
Bijlage 5.17.8.
```

### flemish-vlarem-ii-1995 p-59c7dd957a403bd65679a653 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
5.17.8. (01/10/2019 - ...)
BIJLAGE 5.17.9. Emissiebeperkingen VOS [- Damprecuperatie fase 1 (ing. B.V.R. 20 april 2001, art. 14, I: 10 september 2001)]
Bijlage 5.17.9.
5.17.9. (01/10/2019 - ...)
BIJLAGE 5.17.10. Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.10
5.17.10. (01/06/2015 - ...)
BIJLAGE 5.17.11 Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.11.
5.17.11. (01/06/2015 - ...)
BIJLAGE 5.17.12. Berekening van de emissies van vluchtige organische stoffen door op- en overslagactiviteiten
Bijlage 5.17.12.
5.17.12. (07/09/2009 - ...)
[BIJLAGE 5.17.13. Voorwaarden voor het meten van de damp-benzineverhouding door een hersteller (ing. BVR 1 maart 2013, art. 32)]
Bijlage 5.17.13.
5.17.13. (05/09/2016 - ...)
BIJLAGE 5.20.2.
Bijlage 5.20.2.
5.20.2. (... - ...)
BIJLAGE 5.20.6.1. Richtwaarden voor windturbinegeluid
```

### flemish-vlarem-ii-1995 p-b757187bc15609654ca50251 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06; excerpt; retrieve the complete passage with source.passages)

```text
Een galvanische anode (ook "opofferende anode" genoemd) bestaat uit een sterk onedel metaal, dat bij koppeling met de te beschermen structuur preferentieel door de corrosiereactie wordt aangetast. Door dergelijke koppeling met een onedel of elektronegatief materiaal, wordt de potentiaal van de te beschermen structuur verlaagd, waardoor zijn corrosie vertraagt. Bij voldoend lage potentiaal (zie 3.4.1) is vrijwel algehele corrosiebescherming mogelijk. Bij deze configuratie creëert men dus een galvanische cel, waarbij het onedele metaal fungeert als anode en de te beschermen structuur als kathode (vandaar de naam "kathodische bescherming") - zie Figuur 2.
Figuur 2: Schematische voorstelling van een kathodische beschermingsinstallatie m.b.v. galvanische anode. (niet opgenomen)
Als galvanische anoden voor de bescherming van ondergrondse structuren kunnen magnesium- of zink-legeringen worden gebruikt.
De stroomafgifte door een galvanische anode wordt bepaald door de potentiaal t.o.v. de te beschermen constructie en de weerstand in de stroomkring (cfr. o.m. toestand van de bekleding en resistiviteit van de bodem). De levensduur van een anode bij een bepaalde stroomafgifte hangt af van het anodemateriaal en de anodemassa. Een typische levensduur voor een magnesiumanode van 10 kg is 15 jaar. De stroomafgifte van een dergelijke anode kan 15 à 200 mA bedragen, afhankelijk van de resistiviteit van de bodem. Het theoretische verbruik bedraagt voor magnesium 8 kg/A.jaar en voor zink 11,3 kg/A.jaar.
De stroomafgifte van galvanische anoden kan in de meeste grondsoorten worden verhoogd door een speciaal materiaal rond de anode te storten ("backfill"). Vaak worden galvanische anodes volledig geassembleerd verkocht, inclusief de vereiste aansluitingskabel en omringd met een geschikt backfill materiaal, aangebracht in een textiel zak rond de galvanische anode.
Galvanische anoden die met backfill en al worden geplaatst, worden ingebed met oorspronkelijke grond, die goed wordt aangestampt, zodat de overgangsweerstand laag blijft.
Indien de anode en het backfill materiaal afzonderlijk worden geleverd, moet de anode goed in dit materiaal worden gecentreerd en opgesloten. Tijdens het aanvullen dient er nauwkeurig op te worden gelet dat de draden van de anoden en de verbindingen met de constructie niet worden beschadigd.
3.3.3. Opgedrukte stroom
Bij opgedrukte-stroom technieken wordt de potentiaal van de te beschermen ondergrondse structuur artificieel verlaagd door een koppeling van de structuur met de negatieve (-) pool van een uitwendige gelijkstroombron. De positieve (+) pool van de gelijkstroombron wordt gekoppeld aan een (inerte) hulpelektrode. Men creëert hierbij een elektrolytische cel, waarbij de te beschermen structuur fungeert als kathode en de hulpelektrode als anode; zie Figuur 3. Bij voldoend lage potentiaal (zie 3.4.1) is vrijwel algehele corrosiebescherming mogelijk.
Figuur 3: Schematische voorstelling van een kathodische beschermingsinstallatie m.b.v. opgedrukte
stroom. (niet opgenomen)
Teneinde een lange levensduur, met een miniumum aan onderhoud, te bekomen, moeten de anodematerialen voor een KB installatie met opgedrukte stroom, een zeer hoge corrosieresistentie hebben.
Traditioneel gebruikte men grafiet of siliciumgietijzer. Nieuwere materialen omvatten (geactiveerd) titanium of geleidende polymeren. De laatste materialen worden vaak in draad- of kabelvorm aangewend en kunnen daarbij als horizontale anode optimaal omheen de te beschermen structuur worden geplaatst. Dit geeft normaliter een verbeterde stroomverdeling en een meer optimale bescherming.
De levensduur van de anoden kan worden verlengd (en de stroomverdeling - verder - verbeterd) door er speciaal - elektrisch geleidend - materiaal omheen te storten ("grondbed" of "anodebed"). Cokes en grafiet worden hiervoor het meest gebruikt. Kant-en-klare systemen zijn beschikbaar, waarbij bv. anodekabels vervaardigd uit geleidend polymeer reeds omhuld zijn met het koolstofmateriaal en het geheel verpakt is in een doorlatende nylon hoes.
Omdat de opgedrukte-stroom anode elektrische stroom van een uitwendige bron afgeeft aan de te beschermen ondergrondse structuur, kan de stroomafgifte in principe vele malen groter zijn dan die van een galvanische anode (tot enkele amperes).
Anoden bestemd voor KB systemen met opgedrukte stroom kunnen verticaal of horizontaal worden geplaatst. Steeds moet de grond zodanig worden aangevuld, dat geen lucht bij de anoden wordt ingesloten. Waar ten gevolge van een anodische reactie gasontwikkeling kan worden verwacht (bv. zuurstofontwikkeling, of vorming van chloor bij hoge chloride-concentraties), moeten passende maatregelen worden genomen om dit gas te laten ontwijken. Er moet worden op gelet dat de grond omheen de anoden vochtig is en blijft. In droge gronden kiest men zo nodig meer dan één anode, of een horizontale. anode die een lagere anodestroomdichtheid geeft.
De gelijkrichterinstallaties moeten aan alle toepasselijke elektrische voorschriften voldoen. De uitgangsspanning van de gelijkrichter moet regelbaar zijn. De uitgaande stroom en spanning moeten gemakkelijk afleesbaar zijn met een meetfout van maximaal 2,5%. Het is aan te bevelen dat de wisselspanningscomponent (rimpel) van de secundaire spanning bij de ongunstigste belasting niet meer zou bedragen dan 10% van de afgegeven gelijkspanning dit met het oog op elektromagnetische storingen en beperking van de behoefte aan beschermstroom. Treden desondanks nog storingen op, bv. in communicatiesystemen, dan moeten deze worden geëlimineerd.
Voordat de stroom wordt ingeschakeld moet worden nagegaan of inderdaad de geleider naar de te beschermen ondergrondse opslagtank met de minpool (-) en de geleider naar het anodebed met de pluspool (+) is verbonden. Klemmen en draden moeten dienovereenkomstig duidelijk worden gemerkt.
3.3.4. Voedingskabels
Verbindingen in de voedingskabels moeten mechanisch voldoende sterk zijn, een goede elektrische geleiding waarborgen en b
[... 195 more characters]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bc18d7a1d5af757a2bebec70 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4bc63fdea77236223e7f850e (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5353781ffd25a425dae5e4d5 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-e8d1f4c179641346b27c22a1 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.2. (vanaf 2009-03-01)
De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa.
```

### flemish-vlarem-ii-1995 p-d72ab8a6af570589a25fd358 (cited by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.3. (vanaf 2009-03-01)
De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen.
De groeve mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houders mogen door de wanden van de groeve gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de groeve gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders, rekening houdend met het eventuele aanvullingsmateriaal. Wanneer de houder een inhoud heeft van meer dan 2.000 liter, moet tussen de wanden van de houder en de wanden van de groeve een vrije ruimte bestaan van minstens 0,50 m breedte om het onderzoek van de houder mogelijk te maken; indien de groeve wordt opgevuld dient deze ruimte minstens 0,30 m te bedragen.
```

### flemish-vlarem-ii-1995 p-2004d9b3c754b0decca56af1 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.4. (vanaf 2009-03-01)
Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d947a77fef4f29dffe75fa28 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
6.3.0.4. (... - ...)
6.3.0.5.
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2017aed61506e6027dc736dd (cited by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1d30507da1cb9fc087cb820c (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
6.5.4.3. (05/09/2016 - ...)
6.5.4.4.
6.5.4.4. (01/01/2025 - ...)
Afdeling 6.5.5. Periodieke controles, onderhoud en buitengebruikstelling
6.5.5.1.
6.5.5.1. (01/01/2025 - ...)
6.5.5.2.
6.5.5.2. (01/01/2025 - ...)
6.5.5.3.
6.5.5.3. (01/01/2025 - ...)
6.5.5.4.
6.5.5.4. (01/01/2025 - ...)
6.5.5.5.
6.5.5.5. (01/01/2025 - ...)
Afdeling 6.5.6. Erkende technici [... (geschr. BVR 1 maart 2013, art. 20)]
6.5.6.1.
6.5.6.1. (01/01/2025 - ...)
6.5.6.2.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-236d1a6e0ea211886920556c (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden. Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder.
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (cited by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-57f9242f2f2c88889da5e59f (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART 6.5.4.1/1. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-ddf2acf31cd476ccdc04d058 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.4.1. (vanaf 2008-08-25)
Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :
1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;
2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;
3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-1991621b8bbbadb164d30096 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.8.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-e3b259889d8b41eb4b62671d (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 2. Een afvalvoorziening mag pas als definitief gesloten worden beschouwd nadat zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling bevoegd, voor natuurlijke rijkdommen, zonder onnodig uitstel een eindinspectie heeft uitgevoerd op het terrein dat door de afvalvoorziening wordt aangetast, alle rapporten heeft beoordeeld die door de exploitant zijn ingediend, officieel heeft verklaard dat het terrein is gerehabiliteerd en aan de exploitant heeft medegedeeld dat ze de sluiting goedkeurt.
Die goedkeuring doet niets af aan de verplichtingen van de exploitant die volgen uit de vergunningsvoorwaarden of andere wettelijke bepalingen.
```

### flemish-vlarem-ii-1995 p-7d34be821ce8d29350b201c6 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 3. De exploitant is verantwoordelijk voor het onderhoud, de monitoring, de controle en corrigerende maatregelen van de afvalvoorziening in de fase na de sluiting. Die periode bedraagt ten minste dertig jaar.
Om te voldoen aan de relevante milieuvoorwaarden, vermeld in dit besluit en het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, zal de exploitant onder meer de fysische en chemische stabiliteit van de voorziening onder controle houden en eventuele negatieve milieueffecten tot een minimum beperken, in het bijzonder met betrekking tot het oppervlaktewater en grondwater, door te verzekeren dat :
1° alle structuren die deel uitmaken van de voorziening, worden gemonitord en in stand gehouden, met controle en meetapparatuur die altijd gebruiksklaar is;
2° als dat van toepassing is, overloopkanalen en afvoerkanalen schoon en vrij worden gehouden.
```

### flemish-vlarem-ii-1995 p-8e17f33505cf159ab6990cfa (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 4. Na de sluiting van de afvalvoorziening brengt de exploitant zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling, bevoegd voor natuurlijke rijkdommen, onmiddellijk op de hoogte van alle gebeurtenissen of ontwikkelingen die van invloed kunnen zijn op de stabiliteit van een voorziening, alsook van alle belangrijke nadelige milieueffecten die bij de relevante controle- en monitoringsprocedures aan het licht komen. De exploitant voert het interne noodplan, indien van toepassing, uit en volgt alle overige instructies van de toezichthoudende overheid voor de te treffen correctieve maatregelen.
De exploitant betaalt de kosten van de te treffen maatregelen.
Alle monitoringsresultaten die zijn opgesteld op basis van verzamelde gegevens, moeten met een frequentie die is opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, gerapporteerd worden aan de afdeling, bevoegd voor milieuhandhaving, en de afdeling, bevoegd voor natuurlijke rijkdommen, dit om aan te tonen dat wordt voldaan aan de voorschriften van de vergunning en om de kennis van het gedrag van afval en afvalvoorzieningen te vergroten.
```

### flemish-vlarem-ii-1995 p-bafafebf4adb1e49a3e2e706 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.5.6.6. (01/10/2019 - ...)
5.2.5.6.7.
5.2.5.6.7. (01/10/2019 - ...)
[Subafdeling 5.2.5.7. Financiële zekerheid (ing. BVR 23 december 2011, art. 63, I: 31 maart 2012)]
5.2.5.7.1.
5.2.5.7.1. (23/02/2017 - ...)
5.2.5.7.2.
5.2.5.7.2. (31/03/2012 - ...)
[Afdeling 5.2.6. Afval van winningsindustrieën]
5.2.6.0.1.
5.2.6.0.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.1. Algemene voorschriften]
5.2.6.1.1.
5.2.6.1.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.2. Afvalbeheersplan]
5.2.6.2.1.
5.2.6.2.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.3. Preventie van zware ongevallen]
5.2.6.3.1.
5.2.6.3.1. (25/08/2008 - ...)
```

### flemish-vlarem-ii-1995 p-45d850d575a5309bdf13ea51 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.6.3.2.
5.2.6.3.2. (03/11/2026 - ...)
[Subafdeling 5.2.6.4. Uitgegraven ruimten]
5.2.6.4.1.
5.2.6.4.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.5. Bouw en beheer van afvalvoorzieningen]
5.2.6.5.1.
5.2.6.5.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.6. Procedures voor de sluiting van de afvalvoorzieningen en de fase na de sluiting]
5.2.6.6.1.
5.2.6.6.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.7. Preventie van de verslechtering van de toestand van het water, van lucht- en bodemverontreiniging]
5.2.6.7.1.
5.2.6.7.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.8. Financiële zekerheid]
5.2.6.8.1.
5.2.6.8.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.9. Inspecties door de bevoegde autoriteit]
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
```

### flemish-vlarem-ii-1995 p-fcd145bacb30f3341b9b5ba3 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
5.3.1.3.
5.3.1.3. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b97e1e7f2f88bda7bf35fb29 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.5.6.5. (01/10/2019 - ...)
5.2.5.6.6.
5.2.5.6.6. (01/10/2019 - ...)
5.2.5.6.7.
5.2.5.6.7. (01/10/2019 - ...)
[Subafdeling 5.2.5.7. Financiële zekerheid (ing. BVR 23 december 2011, art. 63, I: 31 maart 2012)]
5.2.5.7.1.
5.2.5.7.1. (23/02/2017 - ...)
5.2.5.7.2.
5.2.5.7.2. (31/03/2012 - ...)
[Afdeling 5.2.6. Afval van winningsindustrieën]
5.2.6.0.1.
5.2.6.0.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.1. Algemene voorschriften]
5.2.6.1.1.
5.2.6.1.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.2. Afvalbeheersplan]
5.2.6.2.1.
5.2.6.2.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.3. Preventie van zware ongevallen]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3b4f15f6e4e91547a616f526 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.6.3.1.
5.2.6.3.1. (25/08/2008 - ...)
5.2.6.3.2.
5.2.6.3.2. (03/11/2026 - ...)
[Subafdeling 5.2.6.4. Uitgegraven ruimten]
5.2.6.4.1.
5.2.6.4.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.5. Bouw en beheer van afvalvoorzieningen]
5.2.6.5.1.
5.2.6.5.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.6. Procedures voor de sluiting van de afvalvoorzieningen en de fase na de sluiting]
5.2.6.6.1.
5.2.6.6.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.7. Preventie van de verslechtering van de toestand van het water, van lucht- en bodemverontreiniging]
5.2.6.7.1.
5.2.6.7.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.8. Financiële zekerheid]
5.2.6.8.1.
5.2.6.8.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.9. Inspecties door de bevoegde autoriteit]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-66200e048a640e2254cbcc43 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
```

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

