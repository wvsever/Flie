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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 }
]
```

## lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be

- inputSha256: `937534a4d66373ae7dc94b49766171f123e52822132d844933339e53cc612fb4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context), flemish-vlarem-ii-1995/p-a783767d004529cb8cfae335 (cited), flemish-vlarem-ii-1995/p-f774c254dc9bd083620d9643 (cited), flemish-vlarem-ii-1995/p-ebf0de7125a59d718274109e (context), flemish-vlarem-ii-1995/p-c1b8263da9b39dd08ffdd0bd (cited), flemish-vlarem-ii-1995/p-f37022dfce21877f1d50eaf6 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be","kind":"deadline","title":"VLAREM II art. 6.5.5.2, § 3 (private heating-oil storage, chapter 6.5, version from 1 January 2025): an orange plate, given after the periodic control under § 1, means that the storage installation does not meet chapter 6.5 but that the defects found cannot cause pollution outside the tank; it can be given once for the defects found and is followed by a green or red plate; the installation may be filled or topped up during a transition period of at most six months from the first day of the month after the month on the plate, during which the operator takes all necessary measures under the report of the recognised technician or environmental expert to restore it, and it is controlled again before the period ends; by derogation, the technician or expert may exceptionally extend the period for measures that cannot be carried out within six months, recording measures and terms in writing, continues to follow up their implementation and decides whether more frequent interim controls are needed; if the period ends with the initial defects unrepaired, tank and installation get a red sticker or plate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a783767d004529cb8cfae335","versionStart":"2025-01-01","quote":"ART. 6.5.5.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f774c254dc9bd083620d9643","versionStart":"2025-01-01","quote":"§1. Na de controle, vermeld in artikel 6.5.5.1, reikt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest uit waaruit ondubbelzinnig blijkt of de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f774c254dc9bd083620d9643","versionStart":"2025-01-01","quote":"Naargelang het resultaat van de controle wordt de houder gemerkt met een duidelijk leesbare en onuitwisbare groene, oranje of rode merkplaat."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"§3. Een oranje merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, maar dat de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"Er kan één keer een oranje merkplaat worden verleend voor de vastgestelde gebreken. Het voormelde betekent dat de oranje merkplaat, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit hoofdstuk, gevolgd wordt door een groene of rode merkplaat."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"De opslaginstallatie kan worden gevuld of bijgevuld tijdens een overgangsperiode van maximaal zes maanden, die ingaat op de eerste dag van de maand die volgt op de maand die is vermeld op de oranje merkplaat. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen om de opslaginstallatie weer in goede staat te brengen. Vóór de overgangsperiode is verstreken, wordt de opslaginstallatie opnieuw aan een controle onderworpen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1b8263da9b39dd08ffdd0bd","versionStart":"2025-01-01","quote":"In afwijking van het derde lid kan de overgangsperiode van zes maanden door de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen uitzonderlijk verlengd worden voor maatregelen die niet binnen die zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dat geval schriftelijk vastgelegd. De erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles van de betrokken houder en de installatie nodig zijn. Als de overgangsperiode is afgelopen en de initieel vastgestelde gebreken niet zijn verholpen, krijgen de houder en de installatie een rode klever of plaat."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"The operator of a private heating-oil storage installation that received an orange plate; the recognised technician or environmental expert in the discipline tanks for gases or dangerous substances who controls it.","evidenceIds":["e6","e7","e8"]},"action":{"text":"During the transition period, takes all necessary measures under the technician's or expert's report to restore the installation, which may still be filled or topped up, and has it controlled again before the period ends.","evidenceIds":["e4","e6"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose fuel-oil tank holds less than 5,000 kg, the installation serving to heat a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e8"]},{"text":"Precondition (art. 6.5.5.2, § 1): after the periodic control of art. 6.5.5.1 the technician or expert issues a certificate showing unambiguously whether the installation meets chapter 6.5, and the tank is marked with a clearly legible, indelible green, orange or red plate according to the result.","evidenceIds":["e2","e3"]},{"text":"Orange means the installation does not meet chapter 6.5 but the defects cannot cause pollution outside the tank; it can be given once for the defects found and is followed by green or red depending on whether those defects then meet the chapter.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The technician or expert may exceptionally extend the six-month period for measures that cannot be carried out within it; measures and terms are then recorded in writing, the technician or expert continues to follow up their implementation and decides whether more frequent interim controls of the tank and installation are needed. If the period ends and the initial defects are not remedied, tank and installation get a red sticker or plate.","evidenceIds":["e7"]}],"timing":[{"text":"Filling allowed for at most six months from the first day of the month following the month on the orange plate; new control before the period ends.","evidenceIds":["e6"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Six months.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the quoted articles are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.5.1, 6.5.5.2 and 6.5.7.2 as (01/01/2025 - ...) in its table of contents, with no later version, and contains the quoted text of those articles unchanged; the archived Codex text of the amending decree of 6 September 2024 (numac 2024009829, Belgisch Staatsblad 30 October 2024) replaces arts. 6.5.5.1, 6.5.5.2 and 6.5.7.2 with the quoted wording and, under its art. 72, enters into force on 1 January 2025. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Chapter 6.5 is in part 6 (rules for installations that are not classified); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Art. 6.5.5.2, §§ 2 and 4-6 (passages p-ebf0de7125a59d718274109e, p-f37022dfce21877f1d50eaf6, p-bd4ee306f6371a70a33b263d, p-16b379fdfbeda21d91791e40) were read for context in the original record and are not claimed. The certificate and plate rule of § 1 is quoted only as the precondition of this regime; no record states it as its own rule. The five-yearly periodic control is stated in lk-9416b8b4-ea67-4093-b390-e3681d0cf08c.","For Flie: the plate colour and the end of the transition period could be stored as the company's own notes for a client's tank; Flie must not decide the colour or claim that a tank may be filled.","LR5 improvement 2026-12-24: split from lk-cba02c0f-c6b1-4717-b899-b922b9785039, which joined the five-yearly periodic control of art. 6.5.5.1, § 1 with the orange-plate regime of art. 6.5.5.2, § 3 (different triggers and consequences); a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split, and both blind Opus reviews and a GPT-6.2 review found the art. 6.5.7.2 transitional rule missing. Following a GPT-6.2 review, the technician's or expert's follow-up of the measures and the decision on more frequent interim controls are now stated in the exception.","LR5 improvement 2026-12-24: following both final reviews of package lp-ba25ee1f1f1e3bdecc460be6 (claude-w25-rev-a, claude-w25-rev-b), the currency note is narrowed to the 13 December 2026 consolidation and the amending decree of 6 September 2024.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cba02c0f-c6b1-4717-b899-b922b9785039","evidenceIds":["e4","e6"],"note":"Atomic successor: art. 6.5.5.2, § 3 (orange-plate regime)."}]}
```

## lk-9416b8b4-ea67-4093-b390-e3681d0cf08c

- inputSha256: `478d54f4de3497ec79d9be1aaf594abfba7d9855604b1f1111819807c4b714c4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a415c60624b0f3d74a573ed0 (context), flemish-vlarem-ii-1995/p-9133059840163eac5e6d5a88 (cited), flemish-vlarem-ii-1995/p-78498d83e9de3a3fd789bb48 (cited), flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9416b8b4-ea67-4093-b390-e3681d0cf08c","kind":"deadline","title":"VLAREM II art. 6.5.5.1, § 1 (private heating-oil storage, chapter 6.5, version from 1 January 2025): storage installations with underground tanks undergo a periodic control every five years from the date of placement, carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances; by derogation (art. 6.5.7.2), installations with underground tanks put into use before 1 January 2025 keep the date of their next control and follow the five-yearly periodicity after that control","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9133059840163eac5e6d5a88","versionStart":"2025-01-01","quote":"ART. 6.5.5.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.\nNa de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Not named: the paragraph is passive ('worden ... onderworpen'); the control is carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances. The installation is a private heating-oil storage installation of chapter 6.5.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Storage installations with underground tanks undergo a periodic control every five years from the date of placement, carried out by a recognised technician or an environmental expert in the discipline tanks for gases or dangerous substances.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose fuel-oil tank holds less than 5,000 kg, the installation serving to heat a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 6.5.7.2: by derogation from art. 6.5.5.1, storage installations with underground tanks put into use before 1 January 2025 keep the date of their next control; after that control the periodic controls follow the periodicity of art. 6.5.5.1. For those installations the next due date is not computed from the date of placement.","evidenceIds":["e4"]}],"timing":[{"text":"Every five years from the date of placement; for installations with underground tanks put into use before 1 January 2025, first the next control date they already had, then every five years.","evidenceIds":["e2","e4"]},{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the quoted articles are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.5.1, 6.5.5.2 and 6.5.7.2 as (01/01/2025 - ...) in its table of contents, with no later version, and contains the quoted text of those articles unchanged; the archived Codex text of the amending decree of 6 September 2024 (numac 2024009829, Belgisch Staatsblad 30 October 2024) replaces arts. 6.5.5.1, 6.5.5.2 and 6.5.7.2 with the quoted wording and, under its art. 72, enters into force on 1 January 2025. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Chapter 6.5 is in part 6 (rules for installations that are not classified); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","The derogation of art. 6.5.7.2 is also stated in lk-2d3cfaa0-27cc-4bd9-b9a8-ceb160d28f96; it is quoted here so that this record does not present the five-year interval without it. No typed edge is added from that record, which is outside this package.","§ 2 of art. 6.5.5.1 (what the control covers) and the certificate and plate rules of art. 6.5.5.2 were read and are not claimed here; the orange-plate regime of art. 6.5.5.2, § 3 is stated in lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be. The control interval for above-ground private tanks is not stated in these passages and was not established. The duty-holder for having the control carried out is not named in § 1; art. 6.5.5.4 (read, not quoted) addresses the operator's general care for the installation.","For Flie: the next-control date could be stored as the company's own note for a client's tank; Flie must not compute it from the placement date for an installation put into use before 1 January 2025.","LR5 improvement 2026-12-24: split from lk-cba02c0f-c6b1-4717-b899-b922b9785039, which joined the five-yearly periodic control of art. 6.5.5.1, § 1 with the orange-plate regime of art. 6.5.5.2, § 3 (different triggers and consequences); a blind Opus initial review (claude-w25-rev-b, package lp-b64aca53a888bf72f3d697cd) and a GPT-6.2 review asked for a split, and both blind Opus reviews and a GPT-6.2 review found the art. 6.5.7.2 transitional rule missing. This successor states art. 6.5.5.1, § 1 with art. 6.5.7.2 as an exception (passage p-fd31c82a7a5c35d1e4e534e7).","LR5 improvement 2026-12-24: following both final reviews of package lp-ba25ee1f1f1e3bdecc460be6 (claude-w25-rev-a, claude-w25-rev-b), the currency note is narrowed to the 13 December 2026 consolidation and the amending decree of 6 September 2024.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cba02c0f-c6b1-4717-b899-b922b9785039","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 6.5.5.1, § 1 (five-yearly periodic control), with the art. 6.5.7.2 derogation."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-48ead7d927e1c88ddc1ddafc (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
§2. De periodieke controle, vermeld in paragraaf 1, omvat:
1° een controle van de opslaginstallatie met inbegrip van een controle van de wanden van de houder als dat niet het uitgraven van de houder of het verwijderen van het aanvullingsmateriaal vereist;
2° een controle op verontreiniging in de directe omgeving van de opslaginstallatie;
3° een controle van het systeem tegen overvulling;
4° een controle op de aanwezigheid van water en slib in de houder;
5° een controle van de doeltreffendheid van het eventueel aanwezige lekdetectiesysteem;
6° een controle van het attest van de vorige controle;
7° als dat mogelijk is, een meting van het potentiaalverschil tussen de rechtstreeks in de grond ingegraven metalen houder en de omhullende bodem of aanvulling;
8° de uitvoering van een dichtheidsbeproeving op rechtstreeks in de grond ingegraven houders die niet zijn uitgerust met een permanent lekdetectiesysteem en de niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders of het classificeren van houders naargelang de kwaliteitstoestand. De voormelde dichtheidsbeproeving wordt uitgevoerd conform een code van goede praktijk die de afdeling Milieu, bevoegd voor de omgevingsvergunning, heeft aanvaard.
```

### flemish-vlarem-ii-1995 p-a783767d004529cb8cfae335 (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
ART. 6.5.5.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f774c254dc9bd083620d9643 (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§1. Na de controle, vermeld in artikel 6.5.5.1, reikt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest uit waaruit ondubbelzinnig blijkt of de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk.
Het attest, vermeld in het eerste lid, vermeldt al de volgende gegevens:
1° de naam, het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die de controle heeft uitgevoerd;
2° de datum van de controle en de uiterste datum van de eerstvolgende controle.
De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
Naargelang het resultaat van de controle wordt de houder gemerkt met een duidelijk leesbare en onuitwisbare groene, oranje of rode merkplaat. Op de voormelde merkplaat wordt onuitwisbaar het erkenningsnummer van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, de datum van de controle en de uiterste datum van de eerstvolgende controle aangebracht.
```

### flemish-vlarem-ii-1995 p-ebf0de7125a59d718274109e (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§2. Een groene merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie voldoet aan de bepalingen, vermeld in dit hoofdstuk, en kan worden gevuld, bijgevuld en verder gebruikt.
```

### flemish-vlarem-ii-1995 p-c1b8263da9b39dd08ffdd0bd (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§3. Een oranje merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, maar dat de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder.
Er kan één keer een oranje merkplaat worden verleend voor de vastgestelde gebreken. Het voormelde betekent dat de oranje merkplaat, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit hoofdstuk, gevolgd wordt door een groene of rode merkplaat.
De opslaginstallatie kan worden gevuld of bijgevuld tijdens een overgangsperiode van maximaal zes maanden, die ingaat op de eerste dag van de maand die volgt op de maand die is vermeld op de oranje merkplaat. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen om de opslaginstallatie weer in goede staat te brengen. Vóór de overgangsperiode is verstreken, wordt de opslaginstallatie opnieuw aan een controle onderworpen.
In afwijking van het derde lid kan de overgangsperiode van zes maanden door de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen uitzonderlijk verlengd worden voor maatregelen die niet binnen die zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dat geval schriftelijk vastgelegd. De erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles van de betrokken houder en de installatie nodig zijn. Als de overgangsperiode is afgelopen en de initieel vastgestelde gebreken niet zijn verholpen, krijgen de houder en de installatie een rode klever of plaat.
```

### flemish-vlarem-ii-1995 p-f37022dfce21877f1d50eaf6 (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be)

```text
§4. Een rode merkplaat als vermeld in paragraaf 1, vierde lid, betekent dat de opslaginstallatie niet voldoet aan de bepalingen, vermeld in dit hoofdstuk, of dat volgend op een periode van maximaal zes maanden met oranje merkplaat nog altijd dezelfde gebreken aan de houder en de installatie worden vastgesteld. De exploitant treft alle nodige maatregelen, overeenkomstig het verslag van de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, om de opslaginstallatie weer in goede staat te brengen. Daarna wordt de opslaginstallatie opnieuw aan een controle onderworpen. Binnen veertien dagen nadat een rode merkplaat is aangebracht, brengt de erkende technicus of milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de toezichthouder daarvan op de hoogte en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, wordt ook de betrokken drinkwatermaatschappij op de hoogte gebracht.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-8992bebf-7e6a-4b71-866f-d4b0dbd754be, lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-a415c60624b0f3d74a573ed0 (context by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.4.4. (vanaf 2025-01-01)
Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het attest van de installatie samen met de attesten of de beproevingsverslagen van de onderdelen ervan. De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het attest van de installatie.
```

### flemish-vlarem-ii-1995 p-9133059840163eac5e6d5a88 (cited by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.5.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-78498d83e9de3a3fd789bb48 (cited by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle.
De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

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

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-9416b8b4-ea67-4093-b390-e3681d0cf08c)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

