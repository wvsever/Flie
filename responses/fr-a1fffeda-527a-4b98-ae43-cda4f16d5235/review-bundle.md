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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 }
]
```

## lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d

- inputSha256: `a948ba2c4ec3052a27f1cecd666bc490acba0a8f66e42ab14d1b164109efae0f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (cited), flemish-vlarem-ii-1995/p-7ee5286c659bd263c4a4e843 (cited), flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d","kind":"obligation","title":"VLAREM II art. 5.53.3.2 § 1 (chapter 5.53, classified groundwater extractions, version from 6 October 2024): unless the environmental permit states otherwise, the measuring device of a groundwater extraction is a Woltman vane or screw meter, a dynamic turbine meter, an electromagnetic meter, an ultrasonic meter or a combined meter of these types in one housing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e134a9e5c214bd1d237095e7","versionStart":"2024-10-06","quote":"ART. 5.53.3.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ee5286c659bd263c4a4e843","versionStart":"2024-10-06","quote":"§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:\n1° een vleugelradmeter of meter met schroef van het Woltman type;\n2° een dynamische turbinemeter;\n3° een elektromagnetische meter;\n4° een ultrasone meter;\n5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater."}],"actor":{"text":"Operator of a groundwater extraction classified under rubric 53 that must be fitted with a measuring device (art. 5.53.3.1).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Uses as measuring device a Woltman-type vane or screw meter, a dynamic turbine meter, an electromagnetic meter, an ultrasonic meter, or a combined meter that combines these types in one housing.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to installations of rubric 53 of the classification list (chapter 5.53, art. 5.53.1.1 § 1) that must have a measuring device under art. 5.53.3.1: every groundwater extraction except one operated only by a hand, foot or nose pump.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation or activity may provide otherwise.","evidenceIds":["e2"]},{"text":"No measuring device is required for a groundwater extraction operated only by a hand, foot or nose pump (art. 5.53.3.1).","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.3.2 and 5.53.3.3 in their versions from 6 October 2024 and arts. 5.53.1.1 and 5.53.3.1 in their versions from 26 November 2022, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text and permit conditions were not checked. Special rules for particular subrubrics (for example art. 5.53.6.2.4 on extractions pumping in several directions) are not stated.","Art. 5.53.3.2 § 2 is shown only as '...' in the archived copies; its content stays unknown. The requirements on what every meter must measure and how it is installed (art. 5.53.3.3 § 2) are in lk-ad220bef-ecc8-4694-83ad-5763ff18a250.","LR5 improvement 2026-12-25: split from the compound record lk-5330707d-f3f9-4867-adaf-19901f1f3faf; this record states art. 5.53.3.2 § 1 (permitted meter types, with the permit exception). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5330707d-f3f9-4867-adaf-19901f1f3faf","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.3.2 § 1 (meter types)."}]}
```

## lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f

- inputSha256: `33b7d8fbf946d55c2cfbce472a8d040892aee8053962cef2bb2a0f162a574239`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 5 (geotechnical borings for ground-stability investigation, version from 1 October 2019): immediately after the tests a clear sketch with usable references is made and a digital photo taken of every boring, and the main data of the test are summarised in a technical sheet with the label of the investigation point, the specifications of the tests, measurements or sampling and a clear photo of the location","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"- het label van het onderzoekspunt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);\n- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Of every boring, makes a clear sketch with usable references and takes a digital photo immediately after the tests; summarises the main data of the test and its investigation location in a technical sheet showing the label of the investigation point, the specifications of the in-situ tests, measurements or sampling carried out (date, depth, findings) and a clear photo of the location with some clear, lasting reference points in the background.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Sketch and digital photo immediately after the tests; the text sets no separate time for the technical sheet.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Other requirements of points 5 and 6 of chapter 4 are in lk-a120f31b-fff7-4e1e-87d4-d856975f6961 (field boring log), lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 (campaign report), lk-98d52685-15c2-439f-ae59-63b42699ae2f (DOV data delivery).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states point 5 of chapter 4 (sketch, photo and technical sheet). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 5 (sketch, photo and technical sheet)."}]}
```

## lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12

- inputSha256: `9d573d02d6a49265b3e27c7b624700f288965337495c054115ee46a7ab18459c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (cited), flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (cited), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-1995/p-ca218ef03b41c02d4bdccda2 (context), flemish-vlarem-ii-1995/p-f3c31035d6bd16f1f0309ea1 (cited), flemish-vlarem-ii-1995/p-babac1b7475ab9c097dcd10e (context), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12","kind":"deadline","title":"VLAREM II art. 4.2.2.3.3 (subsection 4.2.2.3, discharge of company wastewater without dangerous substances, version from 1 August 2008): for existing permitted or notified discharges, the conditions of the subsection that are stricter than the situation before the final adoption of the municipal zoning plan take effect on the first day of the 29th month after that final adoption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ade900fb6d850442a939c75","versionStart":"2008-08-01","quote":"Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-878ac20ba193d46bbf327089","versionStart":"2008-08-01","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1."}],"actor":{"text":"Operator of an existing permitted or notified discharge of company wastewater that contains no dangerous substances, governed by subsection 4.2.2.3 (arts. 4.2.2.3.1 and 4.2.2.3.2), in a municipality whose municipal zoning plan has been finally adopted. The article does not name the responsible person.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Meets the conditions of subsection 4.2.2.3 that are stricter than the situation before the final adoption of the municipal zoning plan from the first day of the 29th month after that final adoption.","evidenceIds":["e1"]},"conditions":[{"text":"Subsection 4.2.2.3 is headed 'Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering'. Its conditions apply in a municipality whose municipal zoning plan has been finally adopted: art. 4.2.2.3.1 to discharges in the central area, the collectively optimised outer area and/or the collectively to be optimised outer area (general conditions), art. 4.2.2.3.2 to discharges in the individually to be optimised outer area (conditions of art. 4.2.2.1.1).","evidenceIds":["e2","e3","e4"]},{"text":"Only discharges that were already permitted or notified ('bestaande vergunde of gemelde lozingen') and only conditions that are stricter than the situation before the final adoption of the zoning plan.","evidenceIds":["e1"]}],"timing":[{"text":"First day of the 29th month after the final adoption of the municipal zoning plan of the municipality concerned.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.2.2.3.3 and art. 4.2.2.3.2 in their versions from 1 August 2008 and art. 4.2.2.3.1 in its version from 19 April 2014, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text, permit conditions and the dates on which municipal zoning plans were finally adopted were not checked. Actor may be implicit. Empty arrays are not findings of absence. No executable rule.","The transition runs from the final adoption of each municipal zoning plan and is open-ended in the archived text, so it also applies to plans adopted later; it is not limited to a past date. The text does not say how it applies to conditions added by later versions of art. 4.2.2.3.1.","LR5 improvement 2026-12-25: the scope of subsection 4.2.2.3 (heading and arts. 4.2.2.3.1 and 4.2.2.3.2) was added to the title, actor and conditions; the statement that the rule is only a historical transition was replaced by the running transition from each plan's final adoption."]}
```

## lk-5330707d-f3f9-4867-adaf-19901f1f3faf

- inputSha256: `075917ca97e2435e40855c5c02d3fbfa026ebdfcbe4677d7cbbb354eda15c008`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (cited), flemish-vlarem-ii-1995/p-7ee5286c659bd263c4a4e843 (cited), flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-1995/p-5829ddef002ea86939b960f7 (cited), flemish-vlarem-ii-1995/p-8b2349def96e30da584c932b (context), flemish-vlarem-ii-1995/p-380d3c87ca72fe574fc7b03a (cited), flemish-vlarem-ii-1995/p-15e1b946640b58900f7538e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5330707d-f3f9-4867-adaf-19901f1f3faf","kind":"obligation","title":"VLAREM II arts. 5.53.3.2 § 1 and 5.53.3.3 § 2 (version from 6 October 2024): unless the permit states otherwise, the flow meter of a groundwater extraction is a Woltman (vane or screw) meter, dynamic turbine meter, electromagnetic meter, ultrasonic meter or a combination in one housing; every meter measures and totalises all water flowing through, is easily readable on site and its reset or other change of the indicated volume can be sealed by the supervising officials","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e134a9e5c214bd1d237095e7","versionStart":"2024-10-06","quote":"ART. 5.53.3.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ee5286c659bd263c4a4e843","versionStart":"2024-10-06","quote":"§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:\n1° een vleugelradmeter of meter met schroef van het Woltman type;\n2° een dynamische turbinemeter;\n3° een elektromagnetische meter;\n4° een ultrasone meter;\n5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5829ddef002ea86939b960f7","versionStart":"2024-10-06","quote":"ART. 5.53.3.3. (vanaf 2024-10-06)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-380d3c87ca72fe574fc7b03a","versionStart":"2024-10-06","quote":"§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist). De mogelijkheid voor het uitschakelen, herzetten of op enige andere wijze wijzigen van de aanduiding van het onttrokken volume kan verzegeld worden door de met toezicht belaste ambtenaren."}],"actor":{"text":"Operator of a classified groundwater extraction, including a construction dewatering.","evidenceIds":["e2","e4"]},"action":{"text":"Uses one of the listed meter types and installs it so that all water passing is measured and totalised and the total can easily be read on site.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Supervising officials may seal the possibility to switch off, reset or otherwise change the indicated volume.","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may allow another measuring device.","evidenceIds":["e2"]}],"timing":[{"text":"Article versions from 6 October 2024.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.3.2 and 5.53.3.3 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Other paragraphs of art. 5.53.3.3 (technical file, recalibration, removal and replacement reporting via the Databank Ondergrond Vlaanderen for rubric 53.2, year-end readings) were read as context but are outside the batch and not restated.","LR5 improvement 2026-12-25: split into lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d (art. 5.53.3.2 § 1, meter types) and lk-ad220bef-ecc8-4694-83ad-5763ff18a250 (art. 5.53.3.3 § 2, meter function). The original text is kept for history.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two articles with different exception structures: art. 5.53.3.2 § 1 (permitted meter types, unless the permit states otherwise) and art. 5.53.3.3 § 2 (measuring, totalising and on-site reading by every meter, without a permit clause). Split by article; the original text and history are kept.","successorIds":["lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d","lk-ad220bef-ecc8-4694-83ad-5763ff18a250"]}}
```

## lk-5a5fff11-acd7-456a-a4a3-deae62d18378

- inputSha256: `3e351178590ab90eed55531a96fe90df360760ca4e5bf9116e3e4d7fe3143999`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","kind":"deadline","title":"VLAREM archived geotechnical boring records and report deadlines","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd."}],"actor":{"text":"Contractor (opdrachtnemer) carrying out geotechnical borings.","evidenceIds":["e3"]},"action":{"text":"Make a sketch and digital photo of each boring, keep a field boring log, deliver a paper and digital report to the client after each campaign with locations in Lambert 72 and TAW level, and supply boring data in the Databank Ondergrond Vlaanderen format.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Sketch and photo immediately after the tests.","evidenceIds":["e1"]},{"text":"Field boring log shown at the site visit or sent to the client within one week after each boring ends.","evidenceIds":["e2"]},{"text":"Report within fifteen working days after each campaign.","evidenceIds":["e3"]}],"quantities":[{"text":"Report in duplicate, paper and digital.","evidenceIds":["e3"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","The DOV XML guidelines and website referenced in the passage were not consulted. Whether the client or the contractor submits the data to DOV is not stated in the quoted sentence.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-25: split into lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f (point 5), lk-a120f31b-fff7-4e1e-87d4-d856975f6961 (field boring log), lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 (campaign report) and lk-98d52685-15c2-439f-ae59-63b42699ae2f (DOV data delivery). The original text is kept for history.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining separate requirements of annex 5.53.1, chapter 4 (geotechnical borings) with different triggers and deadlines: sketch, photo and technical sheet immediately after the tests (point 5), the field boring log within a week (point 6, first sentence), the campaign report within fifteen working days (point 6, second sentence) and the DOV data delivery (point 6, last paragraph). Split by requirement; the original text and history are kept.","successorIds":["lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f","lk-a120f31b-fff7-4e1e-87d4-d856975f6961","lk-fed8c22b-f362-4d88-a6cc-41aec3abc573","lk-98d52685-15c2-439f-ae59-63b42699ae2f"]}}
```

## lk-98d52685-15c2-439f-ae59-63b42699ae2f

- inputSha256: `f80f619bfee23e234d961364211c0431f0dc9c0f694709ae2d2520adf85643e2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98d52685-15c2-439f-ae59-63b42699ae2f","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 6, last paragraph (geotechnical borings for ground-stability investigation, version from 1 October 2019): boring data are also delivered digitally in the format set by the Databank Ondergrond Vlaanderen, as XML files meeting the DOV guidelines; only validated data meet this requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Not named: the paragraph is worded passively ('worden bezorgd'). It concerns geotechnical borings for the investigation of ground stability.","evidenceIds":["e1","e3"]},"action":{"text":"Delivers the boring data also digitally in the format set by the Databank Ondergrond Vlaanderen, as XML files meeting the guidelines published by DOV on http://dov.vlaanderen.be.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"The requirement is met only for data validated according to the DOV guidelines.","evidenceIds":["e3"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The paragraph does not say who delivers the data, to whom or by when. The DOV guidelines and website were not consulted. Other requirements of points 5 and 6 of chapter 4 are in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f (sketch, photo and technical sheet), lk-a120f31b-fff7-4e1e-87d4-d856975f6961 (field boring log), lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 (campaign report).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states the DOV data delivery of point 6 of chapter 4. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 6, last paragraph (DOV data delivery)."}]}
```

## lk-a120f31b-fff7-4e1e-87d4-d856975f6961

- inputSha256: `5dabe723479f124308f1f72aaf821b30d1989f482da18dbd7bcbff94a44628ec`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a120f31b-fff7-4e1e-87d4-d856975f6961","kind":"deadline","title":"VLAREM II annex 5.53.1, chapter 4, point 6, first sentence (geotechnical borings for ground-stability investigation, version from 1 October 2019): a field boring log is made while the boring is carried out and is shown at the site visit of the client and supervisor or sent to the client within a week after each boring ends","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The sentence is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Makes a field boring log (terreinboorstaat) while carrying out the boring, and either shows it at the site visit of the client and supervisor or sends it to the client within a week after each boring ends.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Made during the boring; shown at the site visit of the client and supervisor, or sent to the client within one week after the end of each boring.","evidenceIds":["e3"]}],"quantities":[{"text":"Within one week.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Other requirements of points 5 and 6 of chapter 4 are in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f (sketch, photo and technical sheet), lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 (campaign report), lk-98d52685-15c2-439f-ae59-63b42699ae2f (DOV data delivery).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states the first sentence of point 6 of chapter 4 (field boring log). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 6, first sentence (field boring log)."}]}
```

## lk-ad220bef-ecc8-4694-83ad-5763ff18a250

- inputSha256: `a90405f65064e5c0ff81d170971064981326af30a3649bf190c7c6c9eaf775d7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-1995/p-5829ddef002ea86939b960f7 (cited), flemish-vlarem-ii-1995/p-8b2349def96e30da584c932b (context), flemish-vlarem-ii-1995/p-380d3c87ca72fe574fc7b03a (cited), flemish-vlarem-ii-1995/p-15e1b946640b58900f7538e3 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad220bef-ecc8-4694-83ad-5763ff18a250","kind":"obligation","title":"VLAREM II art. 5.53.3.3 § 2 (chapter 5.53, classified groundwater extractions, version from 6 October 2024): every meter measures and totalises the volume of water flowing through, the total volume can easily be read on site, and the meter is placed and connected so that all water flowing through is measured","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5829ddef002ea86939b960f7","versionStart":"2024-10-06","quote":"ART. 5.53.3.3. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-380d3c87ca72fe574fc7b03a","versionStart":"2024-10-06","quote":"§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater."}],"actor":{"text":"Operator of a groundwater extraction classified under rubric 53 that must be fitted with a measuring device (art. 5.53.3.1).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Ensures that every meter measures and totalises the volume of water flowing through, that the total volume can easily be read at the place of measurement, and that the meter is placed and connected so that all water flowing through is measured, in particular where the measurement needs electricity.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to installations of rubric 53 of the classification list (chapter 5.53, art. 5.53.1.1 § 1) that must have a measuring device under art. 5.53.3.1: every groundwater extraction except one operated only by a hand, foot or nose pump.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"No measuring device is required for a groundwater extraction operated only by a hand, foot or nose pump (art. 5.53.3.1).","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.3.2 and 5.53.3.3 in their versions from 6 October 2024 and arts. 5.53.1.1 and 5.53.3.1 in their versions from 26 November 2022, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text and permit conditions were not checked. Special rules for particular subrubrics (for example art. 5.53.6.2.4 on extractions pumping in several directions) are not stated.","The last sentence of § 2 allows the supervising officials to seal the possibility of switching off, resetting or otherwise changing the indicated volume; it is a power of those officials and is not stated as a duty of the operator. Paragraph 2 contains no 'unless the permit states otherwise' clause of its own. The other paragraphs of art. 5.53.3.3 (technical file, safe reading, recalibration, removal and replacement, sealing, register) are not stated. The permitted meter types (art. 5.53.3.2 § 1) are in lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d.","LR5 improvement 2026-12-25: split from the compound record lk-5330707d-f3f9-4867-adaf-19901f1f3faf; this record states art. 5.53.3.3 § 2 (measurement, totalisation and on-site reading). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5330707d-f3f9-4867-adaf-19901f1f3faf","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.3.3 § 2 (meter function)."}]}
```

## lk-fed8c22b-f362-4d88-a6cc-41aec3abc573

- inputSha256: `b9c532e2cdafb2028e8ee5b4556cb542b5b9532a303a11b21171cd46ff4282d1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fed8c22b-f362-4d88-a6cc-41aec3abc573","kind":"deadline","title":"VLAREM II annex 5.53.1, chapter 4, point 6, second sentence and list (geotechnical borings for ground-stability investigation, version from 1 October 2019): after each boring campaign the contractor delivers a paper and a digital report in duplicate to the client within fifteen working days, with at least the listed contents, including the coordinates of the locations (Lambert 72 + TAW level)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:\n- het referentienummer van het rapport;\n- de datum waarop het rapport opgesteld werd;\n- de eventueel gewijzigde inplanting van de uitvoeringslocaties;\n- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);\n- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);\n- de bij de uitvoering aangemaakte terreinboorstaten;\n- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;\n- de opgemeten waterpeilen;\n- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:\n- het referentienummer van het onderzoekspunt;\n- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);\n- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"The contractor (opdrachtnemer) carrying out geotechnical borings for the investigation of ground stability.","evidenceIds":["e1","e3"]},"action":{"text":"After each boring campaign, delivers to the client within fifteen working days a paper and a digital report, in duplicate, containing at least: the report reference number; the date of the report; any changed layout of the locations; the coordinates of the locations (Lambert 72 + TAW level); a description of the execution (sampling method, set-up); the field boring logs; all other relevant findings, incidents and remarks for interpreting the borings; the measured water levels; and per location a technical sheet (reference number of the investigation point, specifications of the boring(s): date, depth, findings, type, borehole diameter, method of backfilling; a clear photo with reference points). The report also contains any data asked for in the contract documents.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Within fifteen working days after each boring campaign.","evidenceIds":["e3"]}],"quantities":[{"text":"In duplicate, one paper and one digital report; within fifteen working days.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","'In tweevoud een papieren en een digitaal rapport' is read as the report delivered in two forms, paper and digital; the text does not say more. Other requirements of points 5 and 6 of chapter 4 are in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f (sketch, photo and technical sheet), lk-a120f31b-fff7-4e1e-87d4-d856975f6961 (field boring log), lk-98d52685-15c2-439f-ae59-63b42699ae2f (DOV data delivery).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states the campaign report of point 6 of chapter 4 with its minimum contents. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 6, second sentence (campaign report)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-8b0742966925110d35627a22 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
ART. 5.53.2.2. (vanaf 2024-10-06)
Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-e134a9e5c214bd1d237095e7 (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
ART. 5.53.3.2. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-7ee5286c659bd263c4a4e843 (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:
1° een vleugelradmeter of meter met schroef van het Woltman type;
2° een dynamische turbinemeter;
3° een elektromagnetische meter;
4° een ultrasone meter;
5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
```

### flemish-vlarem-ii-1995 p-f0d19b57d60b06f9c4398ba1 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-5330707d-f3f9-4867-adaf-19901f1f3faf, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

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

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-5a5fff11-acd7-456a-a4a3-deae62d18378, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-5a5fff11-acd7-456a-a4a3-deae62d18378, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond
Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond. Het beschrijft de technische bepalingen bij geotechnische monsterontnames met als doel het onderkennen van de ondergrond, en eventueel monsternamen voor verdere beproeving in een geotechnisch laboratorium en licht de uitvoering van boringen voor de plaatsing van geotechnische monitoringapparatuur toe.
Samenvattend gaat het om de uitvoering van geotechnische boringen:
• met continue en discontinue monstername;
• voor de plaatsing van peilfilters;
• voor de plaatsing van waterspanningsmeters;
• voor de plaatsing van gronddrukmeters;
• voor de plaatsing van inclinometers;
• voor de plaatsing van extensometers;
Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025. De uitvoering is in elk geval conform :
• ISO 22475-1:2006 – Deel 1
• ISO/TS 22475-2:2006 – Deel 2
• Hoofdstuk 22 van het Standaardbestek voor Kunstwerken en Waterbouw SB260 (Belgisch Staatsblad: 29 juni 2012).
1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c).
Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006).
2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden.
3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen.
4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet. Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen. Uit de rapportering van het terreinonderzoek moeten de aantallen en de lengtes van de boringen kunnen worden afgeleid.
5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het label van het onderzoekspunt;
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (cited by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-5a5fff11-acd7-456a-a4a3-deae62d18378, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);
- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond.
6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever. Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever. Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:
- het referentienummer van het rapport;
- de datum waarop het rapport opgesteld werd;
- de eventueel gewijzigde inplanting van de uitvoeringslocaties;
- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);
- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);
- de bij de uitvoering aangemaakte terreinboorstaten;
- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;
- de opgemeten waterpeilen;
- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het referentienummer van het onderzoekspunt;
- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);
- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond.
Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen
Dit hoofdstuk handelt over boringen in het kader van kathodische bescherming van gasleidingen.
Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties. Die informatie, samen met de waarden van de drukweerstand van de conus tijdens het boren, bepaalt de aanwezigheid en exacte diepte van kwetsbare watervoerende lagen. Die informatie is noodzakelijk om de nodige kleistoppen op de juiste positie te kunnen plaatsen om zo watervoerende grondlagen niet met elkaar in contact te brengen.
```

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (context by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-5a5fff11-acd7-456a-a4a3-deae62d18378, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst. Die loopt tot aan de onderzijde van de boring. Met behulp van stortbuisjes wordt de ruimte rondom de anodestaaf opgevuld met cokes, die vooraf met zuiver water werden gemengd. Die cokes zijn noodzakelijk voor de optimale werking van de kathodische bescherming. Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd
doorboord, wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag. Die kleistoppen onderbreken desgewenst de cokeskolom waarmee het boorgat wordt opgevuld. Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast.
3. Tegelijkertijd met de anodestaaf wordt ook een ontluchtingsbuis geplaatst, in de vorm van een (geperforeerde) polyethyleenbuis. Die dient om eventuele ontstane gassen, tengevolge van de chemische reactie die plaatsvindt bij kathodische bescherming, via een geleid systeem tot aan de oppervlakte te brengen. Om eventuele vermenging van watervoerende lagen te voorkomen, wordt de polyethyleenbuis vanaf de onderzijde van elke kleistop tot aan het maaiveld niet geperforeerd. Elke bijkomende cokeskolom die zich boven een kleistop bevindt, bevat dus een nieuwe polyethyleenbuis. Die buis wordt geperforeerd over de volledige lengte van de cokeskolom, te beginnen vanaf de onderzijde van de cokeskolom tot de onderzijde van de volgende kleistop. Vanaf daar tot aan het maaiveld is de polyethyleenbuis opnieuw niet meer geperforeerd. In het uitzonderlijke geval dat de ontluchtingsbuis in een artesische watervoerende laag wordt geplaatst, wordt de ontluchtingsbuis afgesloten met een kraan en bijvoorbeeld eenmaal per jaar ontlucht.
4. Het boorgat wordt met cokes opgevuld tot aan de bovenzijde van de anodestaaf. Het boorgat wordt vanaf dit punt vervolgens opgevuld met zwelklei, tot ongeveer een meter onder het maaiveld.
5. Nadat de zwelklei aangebracht is, wordt de boorput voor de laatste meter afgewerkt met de eerder verwijderde teelaarde. De plaats van de boring wordt zo goed mogelijk in zijn oorspronkelijke staat hersteld. Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden. De ontluchtingsbuis wordt boven het maaiveld ondergebracht in een paaltje.
6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren. Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort.
Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)
* Met ingang van 23 februari 2017 worden de volgende wijzigingen aangebracht:
In hoofdstuk 1, deel II, punt 11 wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"
(Zie BVR 10 februari 2017, B.S. 23 februari 2017, art. 64, I: 23 februari 2017)
* Met ingang van 1 oktober 2019 worden de volgende wijzigingen aangebracht:
1° in hoofdstuk 1, deel II, 7, wordt in het tweede lid tussen de woorden "inert aanvulzand" en de woorden "dat wordt aangevoerd" de zinsnede "of fijn aanvulgrind (2-10 mm)" ingevoegd;
2° in hoofdstuk 1, deel IV, wordt in het tweede lid de zin "Het boorverslag met boorstaat en putschema dient door de exploitant te worden aangeleverd bij de aanvraag of melding van een grondwaterwinning of boring ingedeeld in VLAREM." opgeheven;
3° in hoofdstuk 2, 2.3, worden de zinnen "De wet voorziet hierin geen bepalingen. Het wordt aangeraden de opvulling te laten uitvoeren door een deskundige firma met referenties ter zake." vervangen door de zin "Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL." (Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019).
```

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-7dd52f5af161c5e386c953b0 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
4.1.12.5. (20/09/2013 - ...)
[Afdeling 4.1.13. GPBV-installaties (ing. BVR 7 juni 2013, art. 74, I: 1 september 2013)]
4.1.13.1.
4.1.13.1. (02/10/2014 - ...)
4.1.13.2.
4.1.13.2. (02/10/2014 - ...)
4.1.13.3.
4.1.13.3. (02/10/2014 - ...)
4.1.13.4.
4.1.13.4. (02/10/2014 - ...)
4.1.13.5.
4.1.13.5. (02/10/2014 - ...)
HOOFDSTUK 4.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 4.2.1. Toepassingsgebied en algemene bepalingen
4.2.1.1.
4.2.1.1. (08/04/2025 - ...)
4.2.1.2.
4.2.1.2. (08/04/2025 - ...)
4.2.1.3.
4.2.1.3. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8c6590ee880f7a94eb9e9b61 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
4.2.1.4.
4.2.1.4. (03/11/2026 - ...)
TUSSENTITEL: LOZING VAN BEDRIJFSAFVALWATER EN KOELWATER
Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.2.1.
4.2.2.1. (23/02/2017 - ...)
Subafdeling 4.2.2.1. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat in de gewone oppervlaktewateren [... (geschr. BVR 23 december 2011, art. 40, I: 31 maart 2012)]
4.2.2.1.1.
4.2.2.1.1. (31/03/2012 - ...)
Subafdeling 4.2.2.2. [... (opgeh. BVR 23 december 2011, art. 42, I: 31 maart 2012)]
4.2.2.2.1.
4.2.2.2.1. (31/03/2012 - ...)
4.2.2.2.2.
4.2.2.2.2. (31/03/2012 - ...)
Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]
4.2.2.3.1.
4.2.2.3.1. (19/04/2014 - ...)
4.2.2.3.2.
4.2.2.3.2. (01/08/2008 - ...)
4.2.2.3.3.
```

### flemish-vlarem-ii-1995 p-89e4683ae3557a04d5534fc0 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
4.2.2.3.3. (01/08/2008 - ...)
Afdeling 4.2.3. Lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.3.1.
4.2.3.1. (01/01/2019 - ...)
[Afdeling 4.2.3bis. Werking en onderhoud van een koolwaterstofafscheider (ing. BVR 3 mei 2019, art. 18, I: 1 oktober 2019)]
4.2.3bis.1.
4.2.3bis.1. (01/10/2019 - ...)
4.2.3bis.2.
4.2.3bis.2. (01/10/2019 - ...)
4.2.3bis.3.
4.2.3bis.3. (01/10/2019 - ...)
4.2.3bis.4.
4.2.3bis.4. (01/10/2019 - ...)
4.2.3bis.5.
4.2.3bis.5. (01/01/2025 - ...)
Afdeling 4.2.4. Lozing van koelwater
4.2.4.1.
4.2.4.1. (23/02/2017 - ...)
TUSSENTITEL: METINGEN EN CONTROLE BIJ LOZING VAN BEDRIJFSAFVALWATER, BEMALINGSWATER, KOELWATER EN INFLUENT/EFFLUENT VAN WATERZUIVERINGSINSTALLATIES
Afdeling 4.2.5. Metingen en controle
```

### flemish-vlarem-ii-1995 p-ca218ef03b41c02d4bdccda2 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 5.32.5bis.2. (vanaf 2014-02-22)
Het geluidzorgsysteem, vermeld in artikel 5.32.5bis.1., eerste lid, bestaat uit maatregelen die betrekking hebben op het onderhoud en de kalibratie van de zalen, en op instellingen van het digitale geluidsysteem. Dat geluidzorgsysteem bevat ook meet- en registratieverplichtingen, indicatieve geluidsniveaus en maatregelen die de bewustmaking van de bioscoopbezoeker beogen.
```

### flemish-vlarem-ii-1995 p-f3c31035d6bd16f1f0309ea1 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.2.3.1. (vanaf 2014-04-19)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :
1° de pH van het geloosde bedrijfsafvalwater ligt tussen 6 en 9,5;
2° de temperatuur van het geloosde bedrijfsafvalwater bedraagt maximaal 45° C;
3° de afmetingen van de zwevende stoffen die in het geloosde bedrijfsafvalwater aanwezig zijn, zijn maximaal 1 cm. Die stoffen hinderen de goede werking van de pomp- en zuiveringsstations niet door hun structuur;
4° het geloosde bedrijfsafvalwater bevat geen opgeloste, ontvlambare of ontplofbare gassen, noch producten die de afscheiding van dergelijke gassen kunnen teweegbrengen. Het geloosde bedrijfsafvalwater veroorzaakt geen verspreiding van uitwasemingen waardoor het milieu wordt bedorven;
5° in het geloosde bedrijfsafvalwater worden de volgende gehaltes niet overschreden :
a) 1 g/l zwevende stoffen;
b) 0,5 g/l stoffen, extraheerbaar met petroleumether;
6° het geloosde bedrijfsafvalwater bevat zonder uitdrukkelijke vergunning geen stoffen die :
a) een gevaar betekenen voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
b) de leidingen kunnen beschadigen of verstoppen;
c) een beletsel vormen voor de goede werking van de pomp- en zuiveringsinstallaties;
d) een zware verontreiniging van het ontvangende oppervlaktewater kunnen veroorzaken of die het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, zwaar kunnen verontreinigen;
7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-babac1b7475ab9c097dcd10e (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 1.2.2bis.1. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-5829ddef002ea86939b960f7 (cited by lk-5330707d-f3f9-4867-adaf-19901f1f3faf, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.3.3. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-8b2349def96e30da584c932b (context by lk-5330707d-f3f9-4867-adaf-19901f1f3faf, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§1. De meters worden geplaatst, periodiek gecontroleerd en onderhouden volgens de code van goede praktijk voor installatie, onderhoud en controle van meetinrichtingen voor opgepompt grondwater. Per meter wordt overeenkomstig die code van goede praktijk een technisch dossier aangelegd dat ter inzage ligt bij de exploitant en op eenvoudig verzoek kan worden opgevraagd door de ambtenaren die met het toezicht zijn belast. Voor debietmeters die verplicht waren voor 1 juli 2025, bevat het technisch dossier minstens de gegevens vanaf de datum van 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-380d3c87ca72fe574fc7b03a (cited by lk-5330707d-f3f9-4867-adaf-19901f1f3faf, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist). De mogelijkheid voor het uitschakelen, herzetten of op enige andere wijze wijzigen van de aanduiding van het onttrokken volume kan verzegeld worden door de met toezicht belaste ambtenaren.
```

### flemish-vlarem-ii-1995 p-15e1b946640b58900f7538e3 (context by lk-5330707d-f3f9-4867-adaf-19901f1f3faf, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 3. Elke meter wordt geplaatst zodanig dat een aflezing steeds in alle veiligheid kan plaatsvinden en dat beschadiging of verstoring van de meting vermeden wordt.
```

